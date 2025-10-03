Write-Host "Enabling repository hooks (git config core.hooksPath .githooks)"
git config core.hooksPath .githooks
if ($LASTEXITCODE -eq 0) { Write-Host "Hooks enabled." } else { Write-Host "Failed to enable hooks." }
