<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Verificación de correo</title>
</head>
<body style="margin: 0; padding: 0; background-color: #1f2937; font-family: Arial, sans-serif; color: #f9fafb;">
    <table align="center" width="100%" style="padding: 40px 0;">
        <tr>
            <td>
                <table align="center" width="600" cellpadding="0" cellspacing="0" style="background-color: #111827; border-radius: 10px; overflow: hidden; box-shadow: 0 0 10px rgba(0,0,0,0.5);">
                    <tr>
                        <td style="padding: 30px; text-align: center;">
                            <h1 style="color: #f9fafb; margin-bottom: 10px;">Hola {{ $user->name }} 👋</h1>
                            <p style="font-size: 16px; color: #d1d5db;">
                                Gracias por registrarte en <strong>Virtual Fitness</strong>.
                                Tu código de verificación es:
                            </p>
                            <p style="font-size: 36px; color: #ef4444; font-weight: bold; margin: 30px 0;">
                                {{ $user->verification_code }}
                            </p>
                            <p style="color: #9ca3af;">
                                Este código es válido por <strong>10 minutos</strong>. Si no lo solicitaste, puedes ignorar este mensaje.
                            </p>
                            <hr style="margin: 30px 0; border: none; border-top: 1px solid #374151;">
                            <p style="font-size: 14px; color: #6b7280;">
                                ¿Tienes problemas? Contáctanos en soporte@virtualfitness.com
                            </p>
                            <p style="font-size: 12px; color: #4b5563;">&copy; {{ date('Y') }} Virtual Fitness. Todos los derechos reservados.</p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
