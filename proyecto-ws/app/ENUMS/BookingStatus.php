<?php

namespace App\Enums;

enum BookingStatus: string
{
    case Pendiente = 'pendiente';
    case Completada = 'completada';
    case Cancelada = 'cancelada';
}
