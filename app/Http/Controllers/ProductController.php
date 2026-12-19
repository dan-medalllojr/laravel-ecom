<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use App\Models\Product;

class ProductController extends Controller
{
    public function home()
    {
        $featuredProducts = Product::where("is_featured", true)->take(4)->get();
        $newProducts = Product::where("is_new", true)->take(4)->get();
        return Inertia::render('Home', [
            'featuredProducts' => $featuredProducts,
            'newProducts' => $newProducts
        ]);
    }

    public function index(Request $request) : Response
    {
        [$column, $direction] = match ($request->sort) {
            'price_asc'  => ['price', 'asc'],
            'price_desc' => ['price', 'desc'],
            'name'       => ['name', 'asc'],
            default      => ['created_at', 'desc'],
        };

        $products = Product::query()
            ->when($request->filled('category'), fn ($q) => $q->where('category', $request->category))
            ->when($request->filled('brand'), fn ($q) => $q->where('brand', $request->brand))
            ->when($request->filled('search'), fn ($q) => $q->where('name', 'like', '%' . $request->search . '%'))
            ->orderBy($column, $direction)
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('Products/Index', [
            'products'   => $products,
            'categories' => Product::whereNotNull('category')->distinct()->orderBy('category')->pluck('category'),
            'brands'     => Product::whereNotNull('brand')->distinct()->orderBy('brand')->pluck('brand'),
            'filters'    => $request->only(['category', 'brand', 'search', 'sort']),
        ]);
    }

    public function show($slug)
    {
        $product = Product::where('slug', $slug)->firstOrFail();
        $relatedProducts = Product::where('category', $product->category)
            ->where('id', '!=', $product->id)
            ->take(4)
            ->get();
        return Inertia::render('Products/Show', [
            'product' => $product,
            'relatedProducts' => $relatedProducts
        ]);
    }

    public function addCart(Request $request)
    {
        $product = Product::create([
            "product_id" => $request->product_id,
            "quantity" => $request->quantity,
        ]);

        return Inertia::render("Product/Show",[
            "success" => 'success',
        ]);
    }
}
