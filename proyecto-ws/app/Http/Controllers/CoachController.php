<?php

namespace App\Http\Controllers;

use App\Models\Coach;
use App\Http\Controllers\Controller;
use App\Http\Requests\StoreCoachRequest;
use App\Http\Requests\UpdateCoachRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;

class CoachController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $coaches = Coach::with('user')->get();

        $coaches->map(function ($coach) {
            if ($coach->user && $coach->user->image) {
                $coach->user->image = asset('storage/' . $coach->user->image);
            }
            return $coach;
        });

        return response()->json($coaches);
    }

    public function show($id)
    {
        $coach = Coach::with('user')->findOrFail($id);
        $coach->user->image = $coach->user->image ? asset('storage/' . $coach->user->image) : null;
        return response()->json($coach);
    }

   public function availableHours($id, Request $request)
{
    $date = $request->query('date'); // YYYY-MM-DD

    if (!$date) {
        return response()->json(['error' => 'Fecha requerida'], 400);
    }

    $coach = Coach::with('bookings')->findOrFail($id);
    $carbonDate = Carbon::parse($date);
    $dayOfWeek = strtolower($carbonDate->format('l')); // e.g. 'monday'

    // Debug log
    logger("Evaluando fecha: $date ($dayOfWeek)");
    logger("Días laborales del coach: " . json_encode($coach->work_days));
    logger("Festivos: " . json_encode($coach->holidays));

    // Verifica que sea día laboral y no festivo
    if (!in_array($dayOfWeek, $coach->work_days ?? [])) {
        logger("El día $dayOfWeek no está en work_days");
        return response()->json(['available_hours' => []]);
    }

    if (in_array($date, $coach->holidays ?? [])) {
        logger("El día $date es un festivo");
        return response()->json(['available_hours' => []]);
    }

    $workingHours = $coach->working_hours ?? ['start' => '09:00', 'end' => '17:00'];
    $start = Carbon::createFromFormat('H:i', $workingHours['start']);
    $end = Carbon::createFromFormat('H:i', $workingHours['end']);

    $availableHours = [];

    while ($start < $end) {
        $time = Carbon::parse("$date " . $start->format('H:i'));

        $availableHours[] = [
            'time' => $time->format('H:i'),
            'available' => $coach->isAvailableAt($time),
        ];

        $start->addMinutes(60); // o 30 si prefieres media hora
    }

    return response()->json(['available_hours' => $availableHours]);
}

}
