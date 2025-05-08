<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('coaches', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->text('description')->nullable();
            $table->decimal('fee', 10, 2)->nullable();
            $table->integer('experience')->nullable();
            $table->json('work_days')->default(json_encode(['monday', 'tuesday', 'wednesday', 'thursday', 'friday']));
            $table->json('holidays')->default(json_encode(['2025-12-25', '2025-12-31', '2025-01-08']));
            $table->json('working_hours')->default(json_encode(['start' => '09:00', 'end' => '17:00']));
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('coaches');
    }
};
