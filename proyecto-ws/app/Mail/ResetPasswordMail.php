<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class ResetPasswordMail extends Mailable
{
    use Queueable, SerializesModels;

    public string $name;
    public string $resetUrl;

    public function __construct(string $name, string $resetUrl)
    {
        $this->name = $name;
        $this->resetUrl = $resetUrl;
    }

    public function build()
    {
        return $this->subject('Recupera tu contraseña')
                    ->markdown('emails.reset-password')
                    ->with([
                        'name' => $this->name,
                        'resetUrl' => $this->resetUrl,
                    ]);
    }
}

