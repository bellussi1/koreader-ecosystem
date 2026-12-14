$ErrorActionPreference = "Stop"
$desktop = Join-Path $PSScriptRoot "../desktop"
$manifest = Get-Content -LiteralPath (Join-Path $desktop "package.json") -Raw | ConvertFrom-Json
$releaseOutputDirectory = Join-Path $desktop "out/v$($manifest.version)-release"
$profile = Join-Path $desktop "out/smoke-profile"

$applicationCandidates = @(
    Get-ChildItem -LiteralPath $releaseOutputDirectory -Filter "KOReaderEcosystem.exe" -File -Recurse |
        Where-Object { $_.FullName -notmatch "(?i)[\\/]make[\\/]" }
)
if ($applicationCandidates.Count -ne 1) {
    throw "Expected one packaged Electron executable for the smoke test."
}

$applicationDirectory = Split-Path -Parent $applicationCandidates[0].FullName
$smokeProcess = Start-Process `
    -FilePath $applicationCandidates[0].FullName `
    -ArgumentList "--smoke-test", "`"--user-data-dir=$profile`"" `
    -WorkingDirectory $applicationDirectory `
    -WindowStyle Hidden `
    -PassThru `
    -Wait
if ($smokeProcess.ExitCode -ne 0) {
    throw "The packaged Electron app failed its status-only smoke test."
}

$outputRoot = [System.IO.Path]::GetFullPath($releaseOutputDirectory)
$orphanedSidecars = Get-CimInstance Win32_Process |
    Where-Object {
        $_.Name -eq "KOReaderEcosystem-Service.exe" -and
        $_.ExecutablePath -and
        $_.ExecutablePath.StartsWith($outputRoot, [System.StringComparison]::OrdinalIgnoreCase)
    }
if ($orphanedSidecars) {
    throw "The smoke test left a KOReaderEcosystem-Service.exe process running."
}
