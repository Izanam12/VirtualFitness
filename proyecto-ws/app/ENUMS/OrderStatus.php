<?php

namespace App\Enums;

enum OrderStatus: string
{
    case PENDING = 'pending';
    case PROCESSING = 'processing';
    case READY = 'ready';
    case COMPLETED = 'completed';
    case CANCELLED = 'cancelled';

    public static function values(): array
    {
        return [
            self::PENDING->value,
            self::PROCESSING->value,
            self::READY->value,
            self::COMPLETED->value,
            self::CANCELLED->value,
        ];
    }
}
