<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use App\Enums\UserRole;
use Laravel\Cashier\Billable;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable, Billable;

    protected $fillable = [
        'image',
        'name',
        'surname',
        'email',
        'password',
        'role',
        'verification_code',
        'email_verified_at',
        'verification_code_expires_at',
    ];

    protected $hidden = [
        'password'
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'verification_code_expires_at' => 'datetime',
        'role' => UserRole::class,
    ];

    protected $attributes = [
        'role' => UserRole::CLIENT,
    ];
    public function coach()
    {
        return $this->hasOne(Coach::class);
    }
}
