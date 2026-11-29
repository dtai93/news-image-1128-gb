$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root
node E:/makefun/bin/gshot.mjs "$root\build" "?" "$root\build\raw.png" 1024 1024 90 2500
python "$root\build\pack.py"
