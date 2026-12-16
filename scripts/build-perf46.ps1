param(
    [Parameter(Mandatory)][string]$Label,
    [switch]$Baseline,
    [switch]$Diagnostic
)

$ErrorActionPreference = 'Stop'
if ($Label -notmatch '^[a-zA-Z0-9][a-zA-Z0-9-]*$') { throw 'Use an alphanumeric label with optional hyphens.' }
$root = Split-Path -Parent $PSScriptRoot
Push-Location $root
try {
    $env:ANDROID_HOME = Join-Path $env:LOCALAPPDATA 'Android\Sdk'
    $env:ANDROID_USER_HOME = (New-Item -ItemType Directory -Force output/perf46/android-user).FullName
    $tools = Join-Path $env:ANDROID_HOME 'build-tools\36.0.0'
    $out = Join-Path $root "output/perf46/builds/$Label"
    if (Test-Path -LiteralPath $out) { throw "Build label already exists: $Label" }
    New-Item -ItemType Directory $out -Force | Out-Null
    git rev-parse HEAD > "$out/commit.txt"
    if ($LASTEXITCODE) { throw 'Could not identify the Git checkpoint.' }
    git status --short > "$out/git-status.txt"

    npm.cmd ci *> "$out/npm-ci.log"
    if ($LASTEXITCODE) { throw 'npm ci failed.' }
    npm.cmd test *> "$out/node.log"
    if ($LASTEXITCODE) { throw 'Node tests failed.' }
    npm.cmd run build *> "$out/generate.log"
    if ($LASTEXITCODE) { throw 'Web and native source generation failed.' }
    node --check www/js/app-alpha1.js
    if ($LASTEXITCODE) { throw 'Generated JavaScript failed syntax check.' }

    $config = (Resolve-Path capacitor.config.json).Path
    $original = [IO.File]::ReadAllBytes($config)
    $text = [Text.Encoding]::UTF8.GetString($original)
    if ($text -notmatch '"webContentsDebuggingEnabled"\s*:\s*false') {
        throw 'Expected WebView debugging to be off in the source configuration.'
    }
    try {
        if ($Diagnostic) {
            [IO.File]::WriteAllText($config, ($text -replace '("webContentsDebuggingEnabled"\s*:\s*)false', '$1true'))
        }
        npx.cmd --no-install cap sync android *> "$out/capacitor.log"
        if ($LASTEXITCODE) { throw 'Capacitor sync failed.' }
        $gradleArgs = @('-p', 'android', 'assembleDebug', '--console=plain')
        if (!$Baseline) { $gradleArgs += '-PmjPerfTest' }
        & ./android/gradlew.bat @gradleArgs *> "$out/gradle.log"
        if ($LASTEXITCODE) { throw 'Gradle failed.' }
    } finally {
        if ($Diagnostic) {
            [IO.File]::WriteAllBytes($config, $original)
            npx.cmd --no-install cap copy android *> "$out/restore-capacitor.log"
        }
    }

    $kind = if ($Diagnostic) { 'DIAGNOSTIC' } else { 'test' }
    $apk = Join-Path $out "MomentJournal-$Label-v49-$kind.apk"
    Copy-Item android/app/build/outputs/apk/debug/app-debug.apk $apk
    & "$tools/apksigner.bat" verify --verbose --print-certs $apk > "$out/apk-signature.txt"
    if ($LASTEXITCODE) { throw 'APK signature verification failed.' }
    & "$tools/aapt2.exe" dump badging $apk > "$out/apk-info.txt"
    if ($LASTEXITCODE) { throw 'APK badging failed.' }
    $badge = Get-Content "$out/apk-info.txt" -TotalCount 1
    $suffix = if ($Baseline) { '-trial06-b8' } else { '-codex-perf46-local' }
    if ($badge -notmatch "name='com\.qneruck\.momentjournal' versionCode='49' versionName='[^']+$suffix'") {
        throw "Unexpected package, version code or version suffix: $badge"
    }
    $archive = [IO.Compression.ZipFile]::OpenRead($apk)
    try {
        $reader = [IO.StreamReader]::new($archive.GetEntry('assets/capacitor.config.json').Open())
        try { $packagedConfig = $reader.ReadToEnd() | ConvertFrom-Json } finally { $reader.Dispose() }
        if ($packagedConfig.android.webContentsDebuggingEnabled -ne $Diagnostic.IsPresent) {
            throw 'Unexpected WebView diagnostic flag in APK.'
        }
    } finally {
        $archive.Dispose()
    }
    "$( (Get-FileHash -LiteralPath $apk).Hash.ToLowerInvariant() )  $(Split-Path -Leaf $apk)" > "$out/SHA256SUMS.txt"
    Write-Output $apk
} finally {
    Pop-Location
}
