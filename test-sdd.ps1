# Iniciar servidor en segundo plano
$proc = Start-Process -FilePath "node" -ArgumentList "dist/main.js" -RedirectToOutput "server-output.log" -RedirectToError "server-error.log" -PassThru
Write-Host "Servidor iniciado con PID: $($proc.Id)"

# Esperar a que el servidor esté listo
Start-Sleep -Seconds 5

# Verificar si el servidor está escuchando
$portCheck = Get-NetTCPConnection -LocalPort 3000 -State Listen -ErrorAction SilentlyContinue
if ($portCheck) {
    Write-Host "Puerto 3000 está en uso"
} else {
    Write-Host "ADVERTENCIA: Puerto 3000 no está en uso. Verificando logs..."
    Get-Content "server-error.log" -ErrorAction SilentlyContinue | Select-Object -First 20
}

# Prueba 1: Registro exitoso
Write-Host "=== Prueba 1: Registro exitoso ==="
$body = @{ email="test@example.com"; password="password123" } | ConvertTo-Json
try {
    $resp = Invoke-RestMethod -Uri "http://localhost:3000/auth/register" -Method Post -Body $body -ContentType "application/json"
    Write-Host ("Resultado: " + ($resp | ConvertTo-Json -Depth 3))
} catch {
    Write-Host ("Error: " + $_.Exception.Response.StatusCode)
    if ($_.Exception.Response.StatusCode -eq 400) {
        Write-Host ($_.Exception.Response.GetResponseStream() | ... )
    }
}

# Detener servidor
Stop-Process -Id $proc.Id -ErrorAction SilentlyContinue
Write-Host "Servidor detenido"
