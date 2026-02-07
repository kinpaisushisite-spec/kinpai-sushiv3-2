# Script para instalar todas as dependências do projeto Kinpai Sushi
# Execute no PowerShell na pasta do projeto (depois de ter Node.js instalado)

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

Write-Host "Verificando Node.js..." -ForegroundColor Cyan
try {
    $nodeVersion = node -v
    Write-Host "Node.js encontrado: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "ERRO: Node.js nao encontrado. Instale em https://nodejs.org e reinicie o terminal." -ForegroundColor Red
    exit 1
}

Write-Host "`nInstalando dependencias..." -ForegroundColor Cyan
if (Get-Command pnpm -ErrorAction SilentlyContinue) {
    pnpm install
} elseif (Get-Command npm -ErrorAction SilentlyContinue) {
    npm install
} else {
    Write-Host "Use: npm install" -ForegroundColor Yellow
    npm install
}

if ($LASTEXITCODE -eq 0) {
    Write-Host "`nTodas as dependencias foram instaladas com sucesso." -ForegroundColor Green
    Write-Host "Para iniciar o servidor: pnpm dev  ou  npm run dev" -ForegroundColor Cyan
} else {
    Write-Host "`nOcorreu um erro na instalacao." -ForegroundColor Red
    exit 1
}
