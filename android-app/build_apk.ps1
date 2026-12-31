$ErrorActionPreference = "Stop"

$AppDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$RootDir = Split-Path -Parent $AppDir
$OutApk = Join-Path $RootDir "RijalAlFajr.apk"

$env:JAVA_HOME = "C:\Program Files\Android\Android Studio\jbr"
$env:PATH = "$env:JAVA_HOME\bin;$env:PATH"

$SdkDir = "$env:LOCALAPPDATA\Android\Sdk"
$BuildTools = Join-Path $SdkDir "build-tools\36.1.0"
$PlatformJar = Join-Path $SdkDir "platforms\android-36.1\android.jar"

$Aapt2 = Join-Path $BuildTools "aapt2.exe"
$D8 = Join-Path $BuildTools "d8.bat"
$ZipAlign = Join-Path $BuildTools "zipalign.exe"
$ApkSigner = Join-Path $BuildTools "apksigner.bat"
$Javac = Join-Path $env:JAVA_HOME "bin\javac.exe"
$Keytool = Join-Path $env:JAVA_HOME "bin\keytool.exe"

$Keystore = Join-Path $AppDir "rijal-alfajr.keystore"
$KeyAlias = if ($env:RIJAL_KEY_ALIAS) { $env:RIJAL_KEY_ALIAS } else { "rijalalfajr" }
$KeyPass = $env:RIJAL_KEY_PASS
$SigningLocal = Join-Path $AppDir "signing.local.ps1"
if (Test-Path $SigningLocal) { . $SigningLocal }
if (-not $KeyPass) { throw "Missing keystore password: set android-app/signing.local.ps1 or RIJAL_KEY_PASS env var." }

$BuildDir = Join-Path $AppDir "build"
$AssetsDir = Join-Path $AppDir "assets"

if (Test-Path $BuildDir) { Remove-Item $BuildDir -Recurse -Force }
New-Item -ItemType Directory -Force -Path $BuildDir, "$BuildDir\gen", "$BuildDir\classes", "$BuildDir\dex", $AssetsDir | Out-Null

# 1. Copy latest web assets (100% offline capable)
Write-Host "[1/6] Copying web assets..."
Copy-Item (Join-Path $RootDir "index.html") (Join-Path $AssetsDir "index.html") -Force
Copy-Item (Join-Path $RootDir "icons.js") (Join-Path $AssetsDir "icons.js") -Force
Copy-Item (Join-Path $RootDir "three.min.js") (Join-Path $AssetsDir "three.min.js") -Force
Copy-Item (Join-Path $RootDir "GLTFLoader.js") (Join-Path $AssetsDir "GLTFLoader.js") -Force
Copy-Item (Join-Path $RootDir "tafsir_muyassar.js") (Join-Path $AssetsDir "tafsir_muyassar.js") -Force
Copy-Item (Join-Path $RootDir "v13_features.js") (Join-Path $AssetsDir "v13_features.js") -Force
Copy-Item (Join-Path $RootDir "ramadan_event.js") (Join-Path $AssetsDir "ramadan_event.js") -Force
Copy-Item (Join-Path $RootDir "ramadan_world.js") (Join-Path $AssetsDir "ramadan_world.js") -Force
$AssetsModels = Join-Path $AssetsDir "models"
if (Test-Path $AssetsModels) { Remove-Item $AssetsModels -Recurse -Force }
Copy-Item (Join-Path $RootDir "models") $AssetsModels -Recurse -Force

# 2. Ensure persistent signing keystore exists
if (-not (Test-Path $Keystore)) {
    Write-Host "[2/6] Generating signing keystore..."
    & $Keytool -genkeypair -v -keystore $Keystore -alias $KeyAlias `
        -keyalg RSA -keysize 2048 -validity 10000 `
        -storepass $KeyPass -keypass $KeyPass `
        -dname "CN=Rijal Al-Fajr, O=Rijal Al-Fajr, C=JO" | Out-Null
    if ($LASTEXITCODE -ne 0) { throw "keytool failed" }
} else {
    Write-Host "[2/6] Reusing existing keystore..."
}

# 3. Compile & link resources with aapt2
Write-Host "[3/6] Compiling and linking Android resources..."
$ResZip = Join-Path $BuildDir "res.zip"
$UnalignedApk = Join-Path $BuildDir "unaligned.apk"
& $Aapt2 compile --dir (Join-Path $AppDir "res") -o $ResZip
if ($LASTEXITCODE -ne 0) { throw "aapt2 compile failed" }

$ManifestPath = Join-Path $AppDir "AndroidManifest.xml"
[xml]$ManifestXml = Get-Content $ManifestPath -Raw -Encoding UTF8
$VersionCode = $ManifestXml.manifest.GetAttribute("versionCode", "http://schemas.android.com/apk/res/android")
$VersionName = $ManifestXml.manifest.GetAttribute("versionName", "http://schemas.android.com/apk/res/android")
if (-not $VersionCode) { $VersionCode = "1" }
if (-not $VersionName) { $VersionName = "1.0" }
Write-Host "    Version: $VersionName (code $VersionCode)"

& $Aapt2 link -o $UnalignedApk -I $PlatformJar `
    --manifest $ManifestPath `
    --java (Join-Path $BuildDir "gen") `
    --min-sdk-version 24 --target-sdk-version 34 `
    --version-code $VersionCode --version-name $VersionName `
    -A $AssetsDir $ResZip
if ($LASTEXITCODE -ne 0) { throw "aapt2 link failed" }

# 4. Compile Java sources
Write-Host "[4/6] Compiling Java sources..."
$JavaFiles = @(Get-ChildItem -Path (Join-Path $BuildDir "gen"), (Join-Path $AppDir "src") -Filter "*.java" -Recurse | Select-Object -ExpandProperty FullName)
& $Javac --release 11 -encoding UTF-8 -classpath $PlatformJar -d (Join-Path $BuildDir "classes") $JavaFiles
if ($LASTEXITCODE -ne 0) { throw "javac failed" }

# 5. Convert bytecode to DEX with d8
Write-Host "[5/6] Dexing bytecode with d8..."
$ClassFiles = @(Get-ChildItem -Path (Join-Path $BuildDir "classes") -Filter "*.class" -Recurse | Select-Object -ExpandProperty FullName)
& $D8 --min-api 24 --lib $PlatformJar --output (Join-Path $BuildDir "dex") $ClassFiles
if ($LASTEXITCODE -ne 0) { throw "d8 failed" }

# Package classes.dex cleanly by repacking zip (preserves stored entries like resources.arsc with zero header mismatch)
$RepackedApk = Join-Path $BuildDir "repacked.apk"
python -c "
import zipfile
with zipfile.ZipFile(r'$UnalignedApk', 'r') as zin, zipfile.ZipFile(r'$RepackedApk', 'w') as zout:
    for info in zin.infolist():
        if info.filename == 'classes.dex':
            continue
        data = zin.read(info.filename)
        zinfo = zipfile.ZipInfo(info.filename, date_time=info.date_time)
        zinfo.compress_type = info.compress_type
        zinfo.external_attr = info.external_attr
        zout.writestr(zinfo, data)
    zout.write(r'$BuildDir\dex\classes.dex', 'classes.dex', compress_type=zipfile.ZIP_DEFLATED)
"
if ($LASTEXITCODE -ne 0) { throw "repacking classes.dex failed" }

# 6. Zipalign & Sign APK (v1 + v2 + v3 for maximum APKPure compatibility)
Write-Host "[6/6] Aligning and signing APK..."
$AlignedApk = Join-Path $BuildDir "aligned.apk"
& $ZipAlign -f -p 4 $RepackedApk $AlignedApk
if ($LASTEXITCODE -ne 0) { throw "zipalign failed" }

& $ApkSigner sign --v1-signing-enabled true --v2-signing-enabled true --v3-signing-enabled true `
    --ks $Keystore --ks-key-alias $KeyAlias `
    --ks-pass "pass:$KeyPass" --key-pass "pass:$KeyPass" `
    --out $OutApk $AlignedApk
if ($LASTEXITCODE -ne 0) { throw "apksigner sign failed" }

$SizeKB = [math]::Round((Get-Item $OutApk).Length / 1KB, 1)
Write-Host "SUCCESS! Built signed APK: $OutApk ($SizeKB KB)"
