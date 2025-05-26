<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use App\Http\Controllers\Controller;
use App\Http\Requests\StoreBookingRequest;
use App\Http\Requests\UpdateBookingRequest;
use App\Enums\BookingStatus;
use Illuminate\Http\Request;
use App\Models\Coach;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Mail;
use App\Mail\BookingConfirmationMail;
use App\Mail\BookingCancelledMail;
use App\Mail\BookingCompleted;
use App\Models\User;
use App\Enums\UserRole;

class BookingController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $bookings = Booking::with(['user', 'coach.user'])->get();
        return response()->json($bookings);
    }


    public function getUserBookings()
    {
        $userId = auth()->id();
        $bookings = Booking::with('coach.user')
            ->where('user_id', $userId)
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($booking) {
                return [
                    'id' => $booking->id,
                    'start_time' => $booking->start_time->toDateTimeString(),
                    'status' => $booking->status->value,
                    'notes' => $booking->notes,
                    'coach_name' => $booking->coach && $booking->coach->user
                        ? $booking->coach->user->name . ' ' . $booking->coach->user->surname
                        : null,
                    'isCancelable' => $booking->isCancelable(),
                ];
            });

        return response()->json($bookings);
    }


    public function getCoachBookings()
    {
        $user = auth()->user();
        $coach = Coach::where('user_id', $user->id)->first();

        if (!$coach) {
            return response()->json(['error' => 'Este usuario no es un coach.'], 404);
        }

        $bookings = Booking::where('coach_id', $coach->id)->get();

        return response()->json($bookings);
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \App\Http\Requests\StoreBookingRequest  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'coach_id'   => 'required|exists:coaches,id',
            'start_time' => 'required|date|after:now',
        ]);

        $user = auth()->user();
        $coach = Coach::findOrFail($data['coach_id']);

        $startTime = Carbon::parse($data['start_time'])->setTimezone(config('app.timezone'));
        if (!$coach->isAvailableAt($startTime)) {
            return response()->json(['error' => 'El entrenador no está disponible en esa hora.'], 422);
        }
        $booking = Booking::create([
            'user_id' => $user->id,
            'coach_id' => $coach->id,
            'start_time' => $startTime,
            'status' => BookingStatus::Pendiente,
        ]);
        Mail::to($user->email)->send(new BookingConfirmationMail($booking));
        return response()->json($booking, 201);
    }


    public function cancel($bookingId)
    {
        $user = auth()->user();

        if (!$user) {
            return response()->json(['error' => 'No autenticado.'], 401);
        }


        if (!is_numeric($bookingId)) {
            return response()->json(['error' => 'ID de reserva inválido.'], 400);
        }


        $booking = Booking::find($bookingId);

        if (!$booking) {
            return response()->json(['error' => 'Reserva no encontrada.'], 404);
        }

        if ($booking->user_id !== $user->id) {
            return response()->json(['error' => 'No tienes permiso para cancelar esta reserva.'], 403);
        }

        if (!$booking->isCancelable()) {
            return response()->json(['error' => 'Solo puedes cancelar la cita con al menos 24 horas de antelación.'], 422);
        }

        $booking->status = BookingStatus::Cancelada;
        $booking->save();
        Mail::to($user->email)->send(new BookingCancelledMail($booking));
        return response()->json(['message' => 'Reserva cancelada con éxito.']);
    }

    public function delegate(Request $request, $id)
    {
        $request->validate([
            'new_coach_id' => 'required|exists:coaches,id',
        ]);

        $booking = Booking::findOrFail($id);
        $user = auth()->user();
        $isAdmin = $user->role == UserRole::ADMIN;
        $originalCoach = $user->coach ?? null;

        if (!$isAdmin && (!$originalCoach || $booking->coach_id !== $originalCoach->id)) {
            return response()->json(['error' => 'No tienes permiso para delegar esta reserva.'], 403);
        }

        if ($booking->status !== BookingStatus::Pendiente) {
            return response()->json(['error' => 'Solo se pueden delegar reservas pendientes.'], 422);
        }

        $newCoach = Coach::findOrFail($request->input('new_coach_id'));
        $startTime = Carbon::parse($booking->start_time);

        if (!$newCoach->isAvailableAt($startTime)) {
            return response()->json(['error' => 'El nuevo entrenador no está disponible a esa hora.'], 422);
        }

        $booking->coach_id = $newCoach->id;
        $booking->save();

        return response()->json(['message' => 'Reserva delegada correctamente.']);
    }

    public function addNote(Request $request, $id)
    {
        $request->validate([
            'note' => 'required|string|max:1000',
        ]);

        $booking = Booking::findOrFail($id);

        $booking->refresh();
        $user = auth()->user();
        $isAdmin = $user->role === UserRole::ADMIN;
        $userCoach = $user->coach;

        if (!$userCoach && !$isAdmin) {
            return response()->json(['error' => 'Solo los entrenadores o administradores pueden añadir notas.'], 403);
        }

        if (!$isAdmin && $booking->coach_id !== $userCoach->id) {
            return response()->json(['error' => 'No estás asignado a esta reserva.'], 403);
        }
        $booking->notes = $request->input('note');
        $booking->save();

        return response()->json(['message' => 'Nota añadida con éxito.']);
    }

    public function update(Request $request, Booking $booking)
    {
        $data = $request->validated();

        if (isset($data['coach_id'])) {
            $coach = Coach::findOrFail($data['coach_id']);
            $startTime = Carbon::parse($data['start_time']);
            if (!$coach->isAvailableAt($startTime)) {
                return response()->json(['error' => 'El entrenador no está disponible en esta hora.'], 422);
            }
            $booking->coach_id = $coach->id;
        }

        if (isset($data['start_time'])) {
            $booking->start_time = Carbon::parse($data['start_time']);
        }

        $booking->save();

        return response()->json(['message' => 'Reserva actualizada con éxito.', 'booking' => $booking]);
    }

    public function show($id)
    {
        $booking = Booking::with(['user', 'coach.user'])->find($id);

        if (!$booking) {
            return response()->json(['error' => 'Reserva no encontrada'], 404);
        }

        return response()->json($booking);
    }

    public function updateStatus(Request $request, $id)
    {
        $request->validate([
            'status' => ['required', 'in:pendiente,completada,cancelada'],
        ]);

        $booking = Booking::with(['user', 'coach.user'])->findOrFail($id);

        $booking->status = BookingStatus::from($request->status);
        $booking->save();

        if ($booking->status === BookingStatus::Completada) {
            Mail::to($booking->user->email)->send(new BookingCompleted($booking));
        }

        return response()->json(['message' => 'Estado actualizado con éxito.']);
    }
}
