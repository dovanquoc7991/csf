<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\PostController;
use App\Http\Controllers\Api\AuthController;

// Public routes - Dành cho trang danh sách và chi tiết bài viết
Route::get('/posts', [PostController::class, 'index']);
Route::get('/posts/{id}', [PostController::class, 'show']);

// Admin routes - Bảo mật bằng Sanctum (nếu bạn đã cài đặt)
// Trong ví dụ này tôi để route post trực tiếp để bạn test với form hiện tại
Route::post('/posts', [PostController::class, 'store']);
Route::put('/posts/{id}', [PostController::class, 'update']);
Route::delete('/posts/{id}', [PostController::class, 'destroy']);

// Nếu bạn muốn bảo vệ route bằng login admin:
// Route::middleware('auth:sanctum')->post('/posts', [PostController::class, 'store']);

Route::post('/login', [AuthController::class, 'login']);