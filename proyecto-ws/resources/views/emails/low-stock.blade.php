<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Stock bajo</title>
</head>
<body style="margin: 0; padding: 0; background-color: #1f2937; font-family: Arial, sans-serif; color: #f9fafb;">
    <table align="center" width="100%" style="padding: 40px 0;">
        <tr>
            <td>
                <table align="center" width="600" cellpadding="0" cellspacing="0"
                       style="background-color: #111827; border-radius: 10px; overflow: hidden; box-shadow: 0 0 10px rgba(0,0,0,0.5);">
                    <tr>
                        <td style="padding: 30px; text-align: center;">
                            <h1 style="color: #ef4444; margin-bottom: 10px;">⚠️ Alerta de stock bajo</h1>

                            <p style="font-size: 16px; color: #d1d5db;">
                                El producto <strong>{{ $product->name }}</strong> tiene un stock bajo.
                            </p>

                            <p style="font-size: 36px; color: #fcd34d; font-weight: bold; margin: 30px 0;">
                                Stock actual: {{ $product->stock }}
                            </p>

                            <p style="color: #9ca3af;">
                                Por favor, considera reabastecer este producto lo antes posible para evitar interrupciones en las ventas.
                            </p>

                            <hr style="margin: 30px 0; border: none; border-top: 1px solid #374151;">

                            <p style="font-size: 14px; color: #6b7280;">
                                ¿Tienes preguntas? Contáctanos en <a href="mailto:soporte@virtualfitness.com" style="color: #ef4444;">soporte@virtualfitness.com</a>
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
