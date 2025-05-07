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
    ];

    protected $casts = [
        'work_days' => 'array',
        'holidays' => 'array',
    ];

    protected $attributes = [
        'work_days' => '["monday", "tuesday", "wednesday", "thursday", "friday"]',
        'holidays' => '["2025-12-25", "2025-12-31", "2025-01-08"]',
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
        $day = strtolower($time->format('l'));
        $date = $time->format('Y-m-d');

        return in_array($day, $this->work_days ?? [])
            && !in_array($date, $this->holidays ?? [])
            && !$this->hasBookingAt($time);
    }
}
