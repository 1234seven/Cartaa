@echo off
REM Script para preparar o repositório para GitHub

echo Inicializando Git repositorio...
git init

echo Configurando Git user...
git config user.name "Your Name"
git config user.email "your.email@example.com"

echo Adicionando arquivos...
git add .

echo Fazendo primeiro commit...
git commit -m "Initial commit: romantic letter site for Helen"

echo.
echo Proximo passo: Criar repositorio no GitHub
echo.
echo 1. Acesse https://github.com/new
echo 2. Nome: carta
echo 3. Descricao: A romantic letter site for Helen
echo 4. Escolha se quer Public ou Private
echo 5. NAO inicie com README (ja temos um)
echo.
echo 6. Depois de criar, execute:
echo    git remote add origin https://github.com/SEU_USER/carta.git
echo    git branch -M main
echo    git push -u origin main
echo.
echo Para GitHub Pages, no repositorio vá em Settings > Pages
echo e selecione "Deploy from a branch" com "main" branch
echo.
pause
