<?php

namespace Database\Seeders;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use App\Models\Coach;
use App\Enums\UserRole;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     *
     * @return void
     */
    public function run()
    {
        // \App\Models\User::factory(10)->create();

        // Admin
        $admin = User::factory()->create([
            'name' => 'Super',
            'surname' => 'Admin',
            'email' => 'admin@mail.com',
            'password' => Hash::make('12345678'),
            'role' => UserRole::ADMIN->value,
            'image' => null,
        ]);

        // Coach
        $coachUser = User::factory()->create([
            'name' => 'Carlos',
            'surname' => 'Entrenador',
            'email' => 'coach@mail.com',
            'password' => Hash::make('12345678'),
            'role' => UserRole::COACH->value,
            'image' => null,
        ]);

        Coach::create([
            'user_id' => $coachUser->id,
            'description' => 'Entrenador personal con 5 años de experiencia en musculación.',
            'fee' => 35.00,
            'experience' => 5,
        ]);

        // Usuarios normales
        User::factory()->create([
            'name' => 'Laura',
            'surname' => 'López',
            'email' => 'laura@mail.com',
            'password' => Hash::make('12345678'),
            'role' => UserRole::CLIENT->value,
            'image' => null,
        ]);

        User::factory()->create([
            'name' => 'Miguel',
            'surname' => 'Pérez',
            'email' => 'miguel@mail.com',
            'password' => Hash::make('12345678'),
            'role' => UserRole::CLIENT->value,
            'image' => null,
        ]);

            $this->call([
        ProductSeeder::class,
    ]);
    }
}
