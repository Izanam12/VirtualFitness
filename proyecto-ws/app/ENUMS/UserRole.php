<?php

namespace App\Enums;

enum UserRole: string
{
    case CLIENT = 'client';
    case COACH = 'coach';
    case ADMIN = 'admin';

    public static function values(): array
    {
        return [
            self::CLIENT->value,
            self::COACH->value,
            self::ADMIN->value,
        ];
    }
}
