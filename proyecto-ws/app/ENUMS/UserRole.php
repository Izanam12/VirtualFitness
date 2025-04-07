<?php

namespace App\Enums;

enum UserRole: string
{
    case CLIENT = 'client';
    case COACH = 'coach';
    case NUTRITIONIST = 'nutritionist';
    case ADMIN = 'admin';

    public static function values(): array
    {
        return [
            self::CLIENT->value,
            self::COACH->value,
            self::NUTRITIONIST->value,
            self::ADMIN->value,
        ];
    }
}
