$ErrorActionPreference = 'Stop'
$store = $env:MJ_CI_DEBUG_STORE
if (-not $store) {
    $dir = Join-Path $env:USERPROFILE '.android'
    if ($env:ANDROID_USER_HOME) { $dir = $env:ANDROID_USER_HOME }
    $store = Join-Path $dir 'debug.keystore'
}
if (-not (Test-Path -LiteralPath $store -PathType Leaf)) {
    throw 'Original signing key was not found. Set MJ_CI_DEBUG_STORE to its full local path. No replacement key will be generated.'
}
$certFile = Join-Path ([IO.Path]::GetTempPath()) (([Guid]::NewGuid().ToString()) + '.cer')
try {
    & "$env:JAVA_HOME\bin\keytool.exe" -exportcert -keystore $store -alias androiddebugkey -storepass android -file $certFile
    if ($LASTEXITCODE -ne 0) { throw 'Could not read original signing certificate.' }
    $actual = (Get-FileHash -LiteralPath $certFile -Algorithm SHA256).Hash
    if ($actual -ne 'd74868f7242a1fdb915eb672bd4fc196bbf9f73cd49ad73fdbfdeb57d90c6023') { throw 'Certificate differs from V125. Stop. Keep the existing app installed.' }
    Write-Host 'PASS original signing certificate'
} finally {
    if (Test-Path -LiteralPath $certFile) { Remove-Item -LiteralPath $certFile -Force }
}
