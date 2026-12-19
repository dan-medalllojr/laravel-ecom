import MainLayout from '@/Components/Layout/MainLayout';
import {CartItem as CartItemType} from '@/types';
import {Head, router} from '@inertiajs/react';
import { Trash2 } from 'lucide-react';


export interface CartProps {
    cartItems: CartItemType[];
    subtotal: number;
}
const Cart = ({ cartItems, subtotal }: CartProps) => {

    const handleClearCart = () => {
        router.delete('/cart/clear', {
            preserveScroll: true,
        });
    };
  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>
        {cartItems.length > 0 && (
          <button onClick={handleClearCart} className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 transition-colors rounded-lg bg-red-50 rounded-md hover:bg-red-70">
            <Trash2 className="w-4 h-4" />
            Clear Cart
          </button>
          
        )}
        </div>
      </div>
    </MainLayout>
  )
}

export default Cart