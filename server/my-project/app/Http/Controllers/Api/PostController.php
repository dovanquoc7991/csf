<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Post;
use Illuminate\Http\Request;

class PostController extends Controller
{
    public function index()
    {
        return response()->json(Post::orderBy('created_at', 'desc')->get());
    }

    public function show($id)
    {
        $post = Post::find($id);
        if (!$post) {
            return response()->json(['message' => 'Bài viết không tồn tại'], 404);
        }
        return response()->json($post);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|min:1',
            'excerpt' => 'required|string|min:1',
            'fullContent' => 'required|string|min:1',
            'image' => 'required|string', // Chuyển từ url sang string để tránh lỗi định dạng khắt khe
        ]);

        $post = Post::create($validated);

        return response()->json([
            'message' => 'Bài viết đã được tạo thành công!',
            'data' => $post
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $post = Post::find($id);
        if (!$post) {
            return response()->json(['message' => 'Bài viết không tồn tại'], 404);
        }

        $validated = $request->validate([
            'title' => 'required|string|min:5',
            'excerpt' => 'required|string|min:10',
            'fullContent' => 'required|string|min:20',
            'image' => 'required|string',
        ]);

        $post->update($validated);

        return response()->json([
            'message' => 'Cập nhật bài viết thành công!',
            'data' => $post
        ]);
    }

    public function destroy($id)
    {
        $post = Post::find($id);
        if (!$post) {
            return response()->json(['message' => 'Bài viết không tồn tại'], 404);
        }
        $post->delete();
        return response()->json(['message' => 'Đã xóa bài viết thành công']);
    }
}