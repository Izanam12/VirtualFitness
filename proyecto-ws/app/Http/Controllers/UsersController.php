<?php

namespace App\Http\Controllers;

use App\Models\User;
use Exception;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\Hash;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use App\Models\Coach;
use App\Enums\UserRole;
use Illuminate\Support\Facades\Cache;

class UsersController extends Controller
{
    public function index(Request $request)
    {
        $page = $request->get('page', 1);
        $perPage = 10;

        $cacheKey = "users_index_page_{$page}";

        $users = Cache::remember($cacheKey, now()->addMinutes(5), function () use ($perPage) {
            return User::paginate($perPage)->through(function ($user) {
                $user->image = $user->image ? asset('storage/' . $user->image) : null;
                return $user;
            });
        });

        return response()->json($users);
    }


    public function indexByRole($role)
    {
        $roleEnum = UserRole::tryFrom($role);

        if (!$roleEnum) {
            return response()->json(['error' => 'Rol no válido'], 400);
        }

        $users = User::where('role', $roleEnum->value)->get();

        $users->map(function ($user) {
            $user->image = $user->image ? asset('storage/' . $user->image) : null;
            return $user;
        });

        return response()->json($users);
    }

    public function create(Request $request)
    {
        try {
            $request->validate([
                'name' => 'required|string|max:255',
                'surname' => 'required|string|max:255',
                'email' => 'required|string|email|max:255|unique:users',
                'role' => 'required|string',
                'password' => 'required|string|min:8',
                'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            ]);

            if (UserRole::tryFrom($request->role) === UserRole::COACH) {
                $request->validate([
                    'description' => 'required|string',
                    'fee' => 'required|numeric|min:0',
                    'experience' => 'required|string|max:255',
                ]);
            }

            $imagePath = $request->hasFile('image') ? $request->file('image')->store('users', 'public') : null;

            $user = User::create([
                'name' => $request->name,
                'surname' => $request->surname,
                'email' => $request->email,
                'role' => $request->role,
                'password' => Hash::make($request->password),
                'image' => $imagePath,
            ]);

            if (UserRole::tryFrom($request->role) === UserRole::COACH) {
                Coach::create([
                    'user_id' => $user->id,
                    'description' => $request->description,
                    'fee' => $request->fee,
                    'experience' => $request->experience,
                ]);
            }

            Cache::forget('users_index');

            return response()->json([
                'message' => 'Usuario creado exitosamente',
                'user' => $user
            ], 201);
        } catch (ValidationException $e) {
            return response()->json(['errors' => $e->errors()], 422);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $request->validate([
                'name' => 'string|max:255',
                'surname' => 'string|max:255',
                'email' => 'string|email|max:255|unique:users,email,' . $id,
                'role' => 'string',
                'password' => 'nullable|string|min:8',
                'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            ]);

            $user = User::findOrFail($id);

            if (UserRole::tryFrom($request->role) === UserRole::COACH) {
                $request->validate([
                    'description' => 'required|string',
                    'fee' => 'required|numeric|min:0',
                    'experience' => 'required|string|max:255',
                ]);

                $coach = Coach::where('user_id', $user->id)->first();

                if ($coach) {
                    $coach->update([
                        'description' => $request->description,
                        'fee' => $request->fee,
                        'experience' => $request->experience,
                    ]);
                } else {
                    Coach::create([
                        'user_id' => $user->id,
                        'description' => $request->description,
                        'fee' => $request->fee,
                        'experience' => $request->experience,
                    ]);
                }
            }

            if ($request->hasFile('image')) {
                if ($user->image) {
                    Storage::disk('public')->delete($user->image);
                }

                $imagePath = $request->file('image')->store('users', 'public');
                $user->image = $imagePath;
            }

            $user->fill($request->except('image'));

            if ($request->filled('password')) {
                $user->password = Hash::make($request->password);
            }

            $user->save();

            Cache::forget('users_index');

            return response()->json([
                'message' => 'Usuario actualizado exitosamente',
                'user' => $user
            ]);
        } catch (ValidationException $e) {
            return response()->json(['errors' => $e->errors()], 422);
        }
    }

    public function delete($id)
    {
        try {
            $user = User::findOrFail($id);

            if ($user->image) {
                Storage::disk('public')->delete($user->image);
            }

            $user->delete();
            Cache::forget('users_index');

            return response()->json(['response' => 'ok'], 200);
        } catch (Exception $e) {
            return response()->json(['response' => 'error'], 500);
        }
    }
}
