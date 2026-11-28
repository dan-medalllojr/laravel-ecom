import {Product} from '@/types';
import { Link, router } from "@inertiajs/react";
import { ShoppingCart } from 'lucide-react';
interface ProductCardProps {       
    product: Product; 
}

const ProductCard = ({ product }: ProductCardProps) => {

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      e.stopPropagation();
      router.post("/cart/add", { product_id: product.id, quantity: 1 },{
        preserveScroll: true,
      })
  };
  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.key === 'Enter' || e.key === ' ') {
        router.post("/cart/add", { product_id: product.id, quantity: 1 },{
          preserveScroll: true,
        })
      }
  };
  return (
    <article className="relative bg-white rounded-lg shadow-md overflow-hidden transition-shadow group rounded-xl hover:shadow-xl">

      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative w-full h-64">
          {product.image ? (
            
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" loading="lazy" />
          ) : (
            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
              <span className="text-gray-500">No Image</span>
            </div>
          )}
        </div>
        <div className="p-4">
          {product.brand && <p className="text-sm text-gray-500">{product.brand}</p>}
          <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
          <div className="flex items-center justify-between">
            <p className="text-xl font-bold text-gray-900">SGD {Number(product.price).toFixed(2)}</p>
            {product.stock > 0 && product.stock <= 15 && (
            <span className="text-sm text-amber-600">
              {product.stock} item left
            </span>)}
          </div>
        </div>
      </Link>
      <div className="px-4 pb-4"> 
          <button type="button" 
          onClick={handleAddToCart}
           onKeyDown={handleKeyDown}
           disabled={product.stock == 0} className={`w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white rounded-md ${product.stock == 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-700'}`}>
            <ShoppingCart className="w-4 h-4" />
            {product.stock == 0 ? "Out of Stock" : "Add to Cart"}
          </button>
      </div>
    </article>
  )
}

export default ProductCard