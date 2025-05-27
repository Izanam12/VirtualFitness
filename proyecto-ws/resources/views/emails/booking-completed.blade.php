<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Sesión Completada - Virtual Fitness</title>
</head>
<body style="margin: 0; padding: 0; background-color: #0f172a; font-family: 'Segoe UI', sans-serif; color: #f8fafc;">
    <table align="center" width="100%" style="padding: 40px 0;">
        <tr>
            <td>
                <table align="center" width="600" cellpadding="0" cellspacing="0"
                       style="background-color: #1e293b; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 30px rgba(0,0,0,0.4);">
                    <tr>
                        <td style="padding: 40px; text-align: center;">
                            <h1 style="font-size: 28px; font-weight: 700; color: #10b981; margin-bottom: 16px;">
                                ¡Sesión Completada! 💪
                            </h1>
                            <p style="font-size: 18px; color: #cbd5e1; margin-bottom: 30px;">
                                Hola <strong>{{ $booking->user->name }}</strong>, tu sesión de entrenamiento con <strong>{{ $booking->coach->user->name }}</strong> ha finalizado con éxito.
                            </p>

                            <table cellpadding="0" cellspacing="0" align="center" width="100%" style="background-color: #0f172a; border-radius: 10px; margin-bottom: 30px;">
                                <tr>
                                    <td style="padding: 20px; text-align: left; color: #e2e8f0;">
                                        <p style="margin: 0 0 12px 0;"><strong>Entrenador:</strong> {{ $booking->coach->user->name }}</p>
                                        <p style="margin: 0 0 12px 0;"><strong>Fecha:</strong> {{ $booking->start_time->format('d/m/Y') }}</p>
                                        <p style="margin: 0;"><strong>Hora:</strong> {{ $booking->start_time->format('H:i') }}</p>
                                    </td>
                                </tr>
                            </table>

                            @if (!empty($booking->notes))
                            <div style="background-color: #0f172a; border-left: 4px solid #10b981; padding: 20px; margin-bottom: 30px; text-align: left; color: #e2e8f0;">
                                <h3 style="margin-top: 0; margin-bottom: 12px; color: #10b981;">Nota del entrenador</h3>
                                <p style="margin: 0; font-size: 15px; line-height: 1.5;">
                                    {{ $booking->notes }}
                                </p>
                            </div>
                            @endif

                            <p style="font-size: 16px; color: #cbd5e1; margin-bottom: 30px;">
                                ¡Esperamos que hayas disfrutado tu entrenamiento y sigas avanzando hacia tus objetivos! 💥
                            </p>

                            <a href="{{ config('app.url') }}/mi-perfil"
                               style="display: inline-block; background-color: #ef4444; color: white; padding: 14px 28px; text-decoration: none; font-weight: bold; font-size: 16px; border-radius: 6px; box-shadow: 0 3px 10px rgba(239,68,68,0.4); margin-bottom: 20px;">
                                Ver mis sesiones
                            </a>

                            <hr style="margin: 40px 0; border: none; border-top: 1px solid #334155;">

                            <p style="font-size: 14px; color: #94a3b8;">
                                ¿Tienes comentarios o sugerencias? Escríbenos a <a href="mailto:soporte@virtualfitness.com" style="color: #38bdf8;">soporte@virtualfitness.com</a>
                            </p>
                            <p style="font-size: 12px; color: #64748b;">&copy; {{ date('Y') }} Virtual Fitness. Todos los derechos reservados.</p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
