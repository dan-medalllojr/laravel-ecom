<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use App\Models\Product;

class CartController extends Controller
{
    public function index() : Response
    {
        $cart = $this->getCart();
        $cartItems = $this->getCartWithProducts($cart);
        $subtotoal = $this->calculateSubtotal($cartItems);
        
        return Inertia::render('Cart', [
            'cartItems' => $cartItems,
            'subtotal' => $subtotoal,
        ]);
    }

    public function add(Request $request) : RedirectResponse
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'required|integer|min:1',
        ]);

        $cart = $this->getCart();
        $productId = $request->input('product_id');
        $quantity = $request->input('quantity');

        if (isset($cart[$productId])) {
            $cart[$productId]['quantity'] += $quantity;
        } else {
            $cart[$productId] = [
                'id' => $productId,
                'quantity' => $quantity,
            ];
        }

        session()->put('cart', $cart);

        return redirect()->route('cart.index')->with('success', 'Product added to cart.');
    }

    public function getCart()
    {
        return session()->get('cart', []);
    }

    private function getCartWithProducts(array $cart) : array
    {
        if(empty($cart)) {
            return [];
        }

        $productIds = collect($cart)->pluck('id')->toArray();
        $products = Product::whereIn('id', $productIds)->get()->keyBy('id');

        return collect($cart)->map(function ($item) use ($products) {
            $product = $products->get($item['id']);
            if (!$product) {
                return null;
            }
            return [
                'product' => $product,
                'quantity' => $item['quantity'],
            ];
        })->filter()->values()->toArray();
    }

    private function calculateSubtotal(array $cartItems) : float
    {
        return collect($cartItems)->reduce(function ($subtotal, $item) {
            return $subtotal + ($item['product']->price * $item['quantity']);
        }, 0);
    }
}
