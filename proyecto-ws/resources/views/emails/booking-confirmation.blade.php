<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Reserva Confirmada - Virtual Fitness</title>
</head>
<body style="margin: 0; padding: 0; background-color: #0f172a; font-family: 'Segoe UI', sans-serif; color: #f8fafc;">
    <table align="center" width="100%" style="padding: 40px 0;">
        <tr>
            <td>
                <table align="center" width="600" cellpadding="0" cellspacing="0"
                       style="background-color: #1e293b; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 30px rgba(0,0,0,0.4);">
                    <tr>
                        <td style="padding: 40px; text-align: center;">
                            <h1 style="font-size: 28px; font-weight: 700; color: #f8fafc; margin-bottom: 16px;">
                                ¡Reserva Confirmada! ✅
                            </h1>
                            <p style="font-size: 18px; color: #cbd5e1; margin-bottom: 30px;">
                                Hola <strong>{{ $booking->user->name }}</strong>, tu sesión ha sido reservada con éxito.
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

                            <a href="http://localhost:3000/mi-perfil"
                               style="display: inline-block; background-color: #ef4444; color: white; padding: 14px 28px; text-decoration: none; font-weight: bold; font-size: 16px; border-radius: 6px; box-shadow: 0 3px 10px rgba(239,68,68,0.4); margin-bottom: 20px;">
                                Ver mis reservas
                            </a>

                            @php
                                $title = urlencode("Sesión de entrenamiento - Virtual Fitness");
                                $start = $booking->start_time->format('Ymd\THis');
                                $end = $booking->start_time->copy()->addHour()->format('Ymd\THis');
                                $details = urlencode("Entrenador: {$booking->coach->user->name}\nReserva hecha en Virtual Fitness.");
                                $location = urlencode('Virtual Fitness, Carrer Rosselló, 64, 08830 Sant Boi de Llobregat, Barcelona, España');
                                $googleCalendarUrl = "https://www.google.com/calendar/render?action=TEMPLATE"
                                    . "&text=$title"
                                    . "&dates=$start/$end"
                                    . "&details=$details"
                                    . "&location=$location"
                                    . "&sf=true&output=xml";
                            @endphp

                            <table cellpadding="0" cellspacing="0" align="center" style="margin-top: 10px; margin-bottom: 40px;">
                                <tr>
                                    <td style="background-color: #10b981; border-radius: 12px; padding: 16px 28px; text-align: center; box-shadow: 0 4px 16px rgba(16,185,129,0.5);">
                                        <a href="{{ $googleCalendarUrl }}"
                                           target="_blank"
                                           rel="noopener noreferrer"
                                           style="color: white; text-decoration: none; display: inline-flex; align-items: center; font-size: 16px; font-weight: 600;">
                                            <img src="https://img.icons8.com/color/28/google-calendar--v1.png"
                                                 alt="Google Calendar" width="28" height="28" style="margin-right: 12px;">
                                            Añadir a Google Calendar
                                        </a>
                                    </td>
                                </tr>
                            </table>

                            <hr style="margin: 40px 0; border: none; border-top: 1px solid #334155;">

                            <p style="font-size: 14px; color: #94a3b8;">
                                ¿Tienes preguntas? Escríbenos a <a href="mailto:soporte@virtualfitness.com" style="color: #38bdf8;">soporte@virtualfitness.com</a>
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
