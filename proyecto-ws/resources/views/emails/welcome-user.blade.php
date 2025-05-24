<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Bienvenido a Virtual Fitness</title>
</head>

<body style="margin: 0; padding: 0; background-color: #1f2937; font-family: Arial, sans-serif; color: #f9fafb;">
    <table align="center" width="100%" style="padding: 40px 0;">
        <tr>
            <td>
                <table align="center" width="600" cellpadding="0" cellspacing="0"
                    style="background-color: #111827; border-radius: 10px; overflow: hidden; box-shadow: 0 0 10px rgba(0,0,0,0.5);">
                    <tr>
                        <td style="padding: 30px; text-align: center;">
                            <h1 style="color: #f9fafb; margin-bottom: 10px;">¡Bienvenid@, {{ $user->name }}! 🎉</h1>
                            <p style="font-size: 16px; color: #d1d5db;">
                                Gracias por unirte a <strong>Virtual Fitness</strong>. Tu cuenta ha sido creada con
                                éxito.
                            </p>
                            <p style="font-size: 16px; color: #9ca3af; margin: 30px 0;">
                                Ahora puedes acceder a nuestras clases, entrenamientos personalizados y mucho más.
                            </p>
                            <a href="http://localhost:3000"
                                style="display: inline-block; background-color: #ef4444; color: white; padding: 12px 24px; text-decoration: none; font-weight: bold; border-radius: 5px; margin-top: 10px;">
                                Empieza ahora
                            </a>

                            <hr style="margin: 30px 0; border: none; border-top: 1px solid #374151;">
                            <p style="font-size: 14px; color: #6b7280;">
                                ¿Tienes alguna pregunta? Escríbenos a soporte@virtualfitness.com
                            </p>
                            <p style="font-size: 12px; color: #4b5563;">&copy; {{ date('Y') }} Virtual Fitness.
                                Todos los derechos reservados.</p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>

</html>
