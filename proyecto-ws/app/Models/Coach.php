<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\Booking;
use Illuminate\Support\Carbon;

class Coach extends Model
{
    use HasFactory;
    protected $fillable = [
        'user_id',
        'description',
        'fee',
        'experience',
        'work_days',
        'holidays',
        'working_hours',
    ];

    protected $casts = [
        'work_days' => 'array',
        'holidays' => 'array',
        'working_hours' => 'array',
    ];

    protected $attributes = [
        'work_days' => '["monday", "tuesday", "wednesday", "thursday", "friday"]',
        'holidays' => '["2025-12-25", "2025-12-31", "2025-01-08"]',
        'working_hours' => '{"start": "09:00", "end": "17:00"}',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }

    public function hasBookingAt(Carbon $time): bool
    {
        return $this->bookings()
            ->where('start_time', $time)
            ->where('status', '!=', 'cancelada')
            ->exists();
    }

  public function isAvailableAt(Carbon $time): bool
{
    $now = now(config('app.timezone'));

    $day = strtolower($time->format('l'));
    $date = $time->format('Y-m-d');
    $hour = $time->format('H:i');

    $workingHours = $this->working_hours ?? ['start' => '00:00', 'end' => '23:59'];
    $startHour = $workingHours['start'] ?? '00:00';
    $endHour = $workingHours['end'] ?? '23:59';

    if ($time->isToday() && $time->lt($now)) {
        return false;
    }

    return in_array($day, $this->work_days ?? [])
        && !in_array($date, $this->holidays ?? [])
        && !$this->hasBookingAt($time)
        && $hour >= $startHour
        && $hour < $endHour;
}



}
