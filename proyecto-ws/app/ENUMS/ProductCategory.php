<?php

namespace App\Enums;

enum ProductCategory: string
{
    case PROTEINA = 'proteina';
    case CREATINA = 'creatina';
    case VITAMINAS = 'vitaminas';
    case SUPLEMENTOS = 'suplementos';
    case BCAA = 'bcaa';

    public static function values(): array
    {
        return [
            self::PROTEINA->value,
            self::CREATINA->value,
            self::VITAMINAS->value,
            self::SUPLEMENTOS->value,
            self::BCAA->value,
        ];
    }
}
