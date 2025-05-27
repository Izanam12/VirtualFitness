<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;
use App\Enums\BookingStatus;
use Illuminate\Support\Facades\Log;

class Booking extends Model
{
    use HasFactory;

    protected $fillable = [
        'start_time',
        'status',
        'notes',
        'user_id',
        'coach_id',
        'delegated_to_coach_id',
    ];

    protected $casts = [
        'start_time' => 'datetime',
        'status' => BookingStatus::class,
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function coach()
    {
        return $this->belongsTo(Coach::class);
    }

    public function delegatedTo()
    {
        return $this->belongsTo(Coach::class, 'delegated_to_coach_id');
    }

    public function getEndTime(): Carbon
    {
        return $this->start_time->copy()->addHour();
    }

   public function isCancelable(): bool
{
    return now()->lt($this->start_time->copy()->subHours(24));
}


    public function isFinished(): bool
    {
        if(now()->gt($this->getEndTime() && $this->status == BookingStatus::Completada)){
            return true;
        };
        return false;
    }

    public function canBeScheduled(): bool
    {
        return $this->coach && $this->coach->isAvailableAt($this->start_time);
    }

    public function delegateTo(Coach $otherCoach): bool
    {
        if ($otherCoach->isAvailableAt($this->start_time)) {
            $this->delegated_to_coach_id = $otherCoach->id;
            $this->save();
            return true;
        }
        return false;
    }

    public function addNote(string $note): bool
    {
        if ($this->isFinished()) {
            $this->notes = $note;
            $this->save();
            return true;
        }
        return false;
    }
}
