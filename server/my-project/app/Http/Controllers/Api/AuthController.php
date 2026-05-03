<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'password' => 'required|string',
        ]);

        // Tìm user admin trong database (mặc định dùng email đã seed)
        $user = User::where('email', 'admin@example.com')->first();

        if ($user && Hash::check($request->password, $user->password)) {
            return response()->json([
                'message' => 'Đăng nhập thành công',
                'admin' => $user->name
            ], 200);
        }

        return response()->json([
            'message' => 'Mật khẩu không chính xác'
        ], 401);
    }
}