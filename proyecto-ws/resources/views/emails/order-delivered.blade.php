<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Pedido entregado</title>
</head>
<body style="margin: 0; padding: 0; background-color: #1f2937; font-family: Arial, sans-serif; color: #f9fafb;">
    <table align="center" width="100%" style="padding: 40px 0;">
        <tr>
            <td>
                <table align="center" width="600" cellpadding="0" cellspacing="0"
                       style="background-color: #111827; border-radius: 10px; overflow: hidden; box-shadow: 0 0 10px rgba(0,0,0,0.5);">
                    <tr>
                        <td style="padding: 30px; text-align: center;">
                            <h1 style="font-size: 28px; font-weight: bold; color: #10b981; margin-bottom: 20px;">
                                ¡Pedido entregado! 🎉
                            </h1>
                            <p style="font-size: 16px; color: #d1d5db;">
                                Hola {{ $order->user->name }}, tu pedido <strong>#{{ $order->id }}</strong> ha sido <strong>entregado con éxito</strong>.
                            </p>

                            <h2 style="color: #ef4444; margin-top: 30px;">Resumen del pedido</h2>

                            <table width="100%" cellpadding="0" cellspacing="0"
                                   style="margin: 20px auto; font-size: 14px; color: #f9fafb; border-collapse: collapse;">
                                <thead>
                                    <tr style="border-bottom: 1px solid #374151;">
                                        <th align="left" style="padding: 8px;">Producto</th>
                                        <th align="center" style="padding: 8px;">Cantidad</th>
                                        <th align="right" style="padding: 8px;">Precio</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    @foreach ($order->items as $item)
                                        <tr style="border-bottom: 1px solid #374151;">
                                            <td style="padding: 8px 0;" align="left">{{ $item->product->name }}</td>
                                            <td style="padding: 8px 0;" align="center">{{ $item->qty }}</td>
                                            <td style="padding: 8px 0;" align="right">€
                                                {{ number_format($item->price * $item->qty, 2) }}</td>
                                        </tr>
                                    @endforeach
                                </tbody>
                            </table>

                            <p style="font-size: 18px; font-weight: bold; color: #f9fafb; margin-top: 20px;">
                                Total pagado: € {{ number_format($order->total, 2) }}
                            </p>

                            <p style="font-size: 16px; color: #d1d5db; margin-top: 30px;">
                                ¡Gracias por confiar en <strong>Virtual Fitness</strong>!<br>
                                Esperamos que disfrutes de tus productos 💪
                            </p>

                            <a href="http://localhost:3000"
                               style="display: inline-block; background-color: #ef4444; color: white; padding: 14px 28px; text-decoration: none; font-weight: bold; font-size: 16px; border-radius: 6px; margin-top: 30px;">
                                Volver al sitio
                            </a>

                            <hr style="margin: 40px 0; border: none; border-top: 1px solid #374151;">

                            <p style="font-size: 14px; color: #6b7280;">
                                ¿Tienes dudas? Contáctanos en
                                <a href="mailto:soporte@virtualfitness.com" style="color: #ef4444;">soporte@virtualfitness.com</a>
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
