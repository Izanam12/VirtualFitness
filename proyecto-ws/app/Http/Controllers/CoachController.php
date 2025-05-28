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
    $dayOfWeek = strtolower($carbonDate->format('l'));

    $workingHours = $coach->working_hours ?? ['start' => '09:00', 'end' => '17:00'];
    $start = Carbon::createFromFormat('H:i', $workingHours['start']);
    $end = Carbon::createFromFormat('H:i', $workingHours['end']);

$availableHours = [];
$currentTime = now(config('app.timezone'));

while ($start < $end) {
    $time = Carbon::createFromFormat('Y-m-d H:i', "$date " . $start->format('H:i'), config('app.timezone'));
    $blockEnd = $time->copy()->addMinutes(60);
    if ($currentTime->gte($time)) {
        $start->addMinutes(60);
        continue;
    }

    $availableHours[] = [
        'time' => $time->format('H:i'),
        'available' => $coach->isAvailableAt($time),
    ];

    $start->addMinutes(60);
}


    return response()->json(['available_hours' => $availableHours]);
}
public function addHoliday(Request $request, $id)
{
    $request->validate([
        'date' => 'required|date|after_or_equal:today',
    ]);

    $coach = Coach::where('user_id', $id)->first();

    if (!$coach) {
        return response()->json(['message' => 'Coach no encontrado'], 404);
    }

    $holidays = $coach->holidays ?? [];

    // Evita duplicados
    if (in_array($request->date, $holidays)) {
        return response()->json(['message' => 'Este día ya está registrado como festivo.'], 400);
    }

    $holidays[] = $request->date;
    $coach->holidays = $holidays;
    $coach->save();

    return response()->json([
        'message' => 'Día de fiesta añadido correctamente',
        'holidays' => $coach->holidays,
    ], 200);
}

}
