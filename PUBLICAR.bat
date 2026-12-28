@echo off
cd /d "%~dp0"
set "PATH=%PATH%;C:\Users\leonel.romayh\AppData\Local\Programs\MinGit\cmd"

if not exist surge_token.txt (
  echo Falta el archivo surge_token.txt en esta carpeta.
  pause
  exit /b 1
)
set /p SURGE_TOKEN=<surge_token.txt

if not exist node_modules (
  echo Instalando dependencias por primera vez...
  call pnpm install --registry=https://registry.npmmirror.com
  if errorlevel 1 goto :error
)

echo.
echo [1/4] Compilando la aplicacion...
call pnpm build
if errorlevel 1 goto :error

echo [2/4] Preparando las rutas de la SPA...
copy /Y "dist\index.html" "dist\200.html" >nul
copy /Y "dist\index.html" "dist\404.html" >nul

echo [3/4] Publicando en Surge...
call pnpm dlx --registry=https://registry.npmmirror.com surge ./dist rick-morty-manager.surge.sh --token %SURGE_TOKEN%
if errorlevel 1 goto :error

echo [4/4] Subiendo cambios a GitHub...
git add -A
git diff --cached --quiet
if errorlevel 1 (
  git commit -m "Actualizar Rick and Morty Manager"
  git push origin main
  if errorlevel 1 goto :error
)

echo.
echo ============================================
echo  LISTO: https://rick-morty-manager.surge.sh
echo ============================================
pause
exit /b 0

:error
echo.
echo Hubo un error. Revisa el mensaje de arriba y vuelve a intentarlo.
pause
exit /b 1
