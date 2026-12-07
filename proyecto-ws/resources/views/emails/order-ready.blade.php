<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Pedido listo</title>
</head>

<body style="margin: 0; padding: 0; background-color: #1f2937; font-family: Arial, sans-serif; color: #f9fafb;">
    <table align="center" width="100%" style="padding: 40px 0;">
        <tr>
            <td>
                <table align="center" width="600" cellpadding="0" cellspacing="0"
                    style="background-color: #111827; border-radius: 10px; overflow: hidden; box-shadow: 0 0 10px rgba(0,0,0,0.5);">
                    <tr>
                        <td style="padding: 30px;">
                            <h1 style="color: #f9fafb; text-align: center;">¡Hola {{ $order->user->name }}!</h1>
                            <p style="font-size: 16px; color: #d1d5db; text-align: center;">
                                Tu pedido #{{ $order->id }} ya está <strong>listo para ser recogido</strong>.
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

                            <p
                                style="font-size: 18px; font-weight: bold; color: #f9fafb; margin-top: 20px; text-align: center;">
                                Total: € {{ number_format($order->total, 2) }}
                            </p>

                            <!-- Código QR para verificación -->
                            <h2 style="color: #ef4444; margin-top: 40px;">Verificación del pedido</h2>
                            <p style="text-align: center; color: #d1d5db; font-size: 14px;">Muestra este código al
                                recoger tu pedido:</p>
                            <div style="text-align: center; margin-top: 16px;">
                                <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data={{ urlencode(url('http://192.168.1.134:3000/verify/' . $order->id)) }}"
                                    alt="Código QR"
                                    style="max-width: 200px; border-radius: 6px; background: white; padding: 8px;">
                            </div>


                            <!-- Mapa de ubicación -->
                            <h2 style="color: #ef4444; margin-top: 40px;">Lugar de recogida</h2>
                            <p style="text-align: center; color: #d1d5db; font-size: 14px;">Virtual Fitness, Sant Boi de Llobregat</p>
                            <div style="text-align: center; margin-top: 16px;">
                                <a href="https://maps.app.goo.gl/RWKTjjz6MAExGwVv6" target="_blank">
                                    <img src="https://maps.googleapis.com/maps/api/staticmap?center=41.348008,2.027833&zoom=15&size=600x300&markers=color:red%7C41.348008,2.027833&key={{ config('services.google_maps.key') }}"
                                        alt="Mapa de recogida" width="100%"
                                        style="border-radius: 8px; border: 1px solid #374151;">
                                </a>
                            </div>

                            <hr style="margin: 30px 0; border: none; border-top: 1px solid #374151;">
                            <p style="font-size: 14px; color: #6b7280; text-align: center;">
                                ¿Tienes preguntas? Contáctanos en
                                <a href="mailto:soporte@virtualfitness.com"
                                    style="color: #ef4444;">soporte@virtualfitness.com</a>
                            </p>
                            <p style="font-size: 12px; color: #4b5563; text-align: center;">
                                &copy; {{ date('Y') }} Virtual Fitness. Todos los derechos reservados.
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>

</html>
