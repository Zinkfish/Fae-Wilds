@echo off
set "SELF=%~f0"
set "MODPACK_DIR=%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$t = Get-Content -LiteralPath $env:SELF -Raw; $m = '::' + 'PS_START'; $p = $t.IndexOf($m); if ($p -ge 0) { Invoke-Expression $t.Substring($p + $m.Length) }"
echo.
pause
exit /b
::PS_START
$root = $env:MODPACK_DIR.TrimEnd('\')
$modsDir = Join-Path $root 'mods'
if (-not (Test-Path -LiteralPath $modsDir)) {
  Write-Host "ERROR: Could not find 'mods' folder next to this script ($modsDir)." -ForegroundColor Red
  exit 1
}

$names = New-Object System.Collections.Generic.List[string]
Get-ChildItem -LiteralPath $modsDir -Filter "*.jar" -File |
  Where-Object { $_.Extension -ieq '.jar' } |
  ForEach-Object { $names.Add([string]$_.Name) }

$names.Sort([System.StringComparer]::OrdinalIgnoreCase)

$outFile = Join-Path $root 'modlist.txt'
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$text = if ($names.Count -gt 0) { ($names -join "`n") + "`n" } else { "" }
[System.IO.File]::WriteAllText($outFile, $text, $utf8NoBom)
Write-Host "Wrote $($names.Count) mods to $outFile" -ForegroundColor Green