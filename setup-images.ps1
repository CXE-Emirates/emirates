# CXE Emirates — Image Setup Script
# Right-click this file → "Run with PowerShell"

$dest = "$PSScriptRoot\images"
$jpg = "$dest\cxe_face_cream.jpg"
$png = "$dest\cxe_face_cream.png"
$brainImg = "C:\Users\pc\.gemini\antigravity-ide\brain\71bfa0f3-5dde-4b58-9919-42567584bd4b\media__1786027443668.jpg"

if (Test-Path $brainImg) {
    Copy-Item $brainImg $png -Force
    Copy-Item $brainImg $jpg -Force
    Write-Host "✓ Successfully updated cxe_face_cream.png and cxe_face_cream.jpg!" -ForegroundColor Green
} elseif (Test-Path $jpg) {
    Copy-Item $jpg $png -Force
    Write-Host "✓ Successfully copied cxe_face_cream.jpg to cxe_face_cream.png!" -ForegroundColor Green
}


