@echo off
cd /d "%~dp0"

if not exist node_modules (
  echo Instalando dependencias por primera vez...
  call pnpm install --registry=https://registry.npmmirror.com
  if errorlevel 1 goto :error
)

echo.
echo ============================================
echo  Rick and Morty Manager - modo local
echo ============================================
echo.
echo Abre en tu navegador: http://127.0.0.1:5173
echo Los cambios se ven al instante.
echo Para detenerlo, cierra esta ventana o pulsa Ctrl+C.
echo.
call pnpm dev --host 127.0.0.1 --port 5173
exit /b 0

:error
echo.
echo Hubo un error al instalar las dependencias.
pause
exit /b 1
