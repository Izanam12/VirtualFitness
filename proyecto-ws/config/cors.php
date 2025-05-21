<?php

return [

    'paths' => ['api/*', 'sanctum/csrf-cookie'],

    'allowed_methods' => ['*'],

    'allowed_origins' => [
         'http://localhost:3000',
         'http://127.0.0.1:3000',
         'http://localhost:5173',
         'http://127.0.0.1:5173',
         'http://192.168.1.134:3000',
         'http://192.168.8.221:3000',
    ],

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    // Si tu API devuelve el token en un header (p.ej. Authorization),
    // podrías exponerlo aquí. En tu caso el token va en el body y cookie,
    // así que puede quedarse vacío o usar ['*'].
    'exposed_headers' => [],

    'max_age' => 0,

    'supports_credentials' => true,  // necesario si usas credentials: 'include'

];
