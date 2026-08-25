<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::firstOrCreate(
            ['email' => 'test@example.com'],
            [
                'name' => 'Test User',
                'password' => 'password',
                'email_verified_at' => now(),
                'role' => 'user',
            ]
        );

        // Create an admin user
        User::firstOrCreate(
            ['email' => 'admin@example.com'],
            [
                'name' => 'Admin User',
                'password' => 'password',
                'email_verified_at' => now(),
                'role' => 'admin',
            ]
        );

        // Create operator users (BPS & Bappeda)
        User::firstOrCreate(
            ['email' => 'operator-bps@example.com'],
            [
                'name' => 'Operator BPS',
                'password' => 'password',
                'email_verified_at' => now(),
                'role' => 'operator',
                'organization' => 'BPS',
            ]
        );

        User::firstOrCreate(
            ['email' => 'operator-bappeda@example.com'],
            [
                'name' => 'Operator Bappeda',
                'password' => 'password',
                'email_verified_at' => now(),
                'role' => 'operator',
                'organization' => 'Bappeda',
            ]
        );

        $this->call(IkuSeeder::class);
    }
}
