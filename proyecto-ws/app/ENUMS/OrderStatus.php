<?php

namespace App\Enums;

enum OrderStatus: string
{
    case PENDING = 'pending';
    case PROCESSING = 'processing';
    case READY = 'ready';
    case DELIVERED = 'delivered';
    case CANCELLED = 'cancelled';

    public static function values(): array
    {
        return [
            self::PENDING->value,
            self::PROCESSING->value,
            self::READY->value,
            self::DELIVERED->value,
            self::CANCELLED->value,
        ];
    }
}
