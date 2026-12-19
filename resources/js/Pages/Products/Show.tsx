import { Product } from '@/types';
import MainLayout from '@/Components/Layout/MainLayout';
import {Head, Link, router} from '@inertiajs/react';
import { useState } from "react";
import { Minus, Plus } from 'lucide-react';

interface ProductShowProps {
    product: Product;
    relatedProducts: Product[];

}

const ProductShow = ( { product, relatedProducts }: ProductShowProps ) => {

    const [quantity, setQuantity] = useState(1);

    //handlers
    const  handleQuantityChange = (delta: number) => {
        const newQuantity = quantity + delta;
        if(newQuantity >= 1 && newQuantity <= product.stock){
            setQuantity(newQuantity);
        }
    }

    const handleAddToCart = () => {
        router.post(
            "/cart/add",
            {product_id: product.id, quantity },
            {
                preserveScroll: true,
            }
        );
    }
  return (
    <MainLayout>
        <Head title={product.name} />
        <div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        {product.image ? (
                            <img src={product.image} alt={product.name} className="w-full h-auto object-cover rounded-lg" />
                        ) : (
                            <div className="w-full h-64 bg-gray-200 flex items-center justify-center rounded-lg">
                                <span className="text-gray-500">No Image</span>
                            </div>
                        )}
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
                        <p className="text-xl text-blue-500 mt-4">SGD {Number(product.price).toFixed(2)}</p>
                        <p className="text-xs text-green-700 bg-green-100 border border-green-200 rounded-full inline px-2 font-semibold">{product.stock > 10 ? "In Stock" :
                         product.stock > 0 ? `${product.stock} item(s) left` : "Out of Stock"}</p>
                        <p className="text-gray-600 mt-4">{product.description}</p>
                          <div className="mt-3">
                    <div className="flex flex-row items-center grap-2"> 
                        <span className="text-sm">
                            Category:
                        </span>
                        <span className="text-xs">
                            {product.category}
                        </span>
                    </div>
                    <div className="flex flex-row items-center grap-2"> 
                        {product.brand && (
                            <span className="text-sm">
                            Brand:
                        </span>
                        )}
                        <span className="text-xs">
                            {product.brand}
                        </span>
                    </div>
                    <div className="flex flex-col gap-4 sm:flex-row">   
                        <div className="flex items-center">
                            <button className="p-3 text-gray-600" 
                            tabIndex={0}
                            onClick={() => handleQuantityChange(-1)}>    
                                <Minus />
                            </button>
                            <span>{" "}{quantity}</span>
                            <button className="p-3 text-gray-600"
                            tabIndex={0}
                            onClick={() => handleQuantityChange(1)}>     
                                <Plus />
                            </button>
                        </div>
                        <button type="button" className={`w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white rounded-md ${product.stock == 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-700'}`}>
                            {product.stock == 0 ? "Out of Stock" : "Add to Cart"}
                        </button>
                    </div>
                </div>

                    </div>
                    
                </div>
              
                {/* Related Products Section */}
                {relatedProducts.length > 0 && (
                    <div className="mt-12">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Related Products</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {relatedProducts.map((relatedProduct) => (
                                <div key={relatedProduct.id} className="bg-white rounded-lg shadow-md overflow-hidden transition-shadow group rounded-xl hover:shadow-xl">
                                    <Link href={`/products/${relatedProduct.slug}`} className="block">
                                        {relatedProduct.image ? (
                                            <img src={relatedProduct.image} alt={relatedProduct.name} className="w-full h-48 object-cover" />
                                        ) : (
                                            <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                                                <span className="text-gray-500">No Image</span>
                                            </div>
                                        )}
                                        <div className="p-4">
                                            <h3 className="text-lg font-semibold text-gray-900">{relatedProduct.name}</h3>
                                            <p className="text-gray-700 mt-2">SGD {Number(relatedProduct.price).toFixed(2)}</p>
                                        </div>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
            
        </div>
    </MainLayout>
  )
}

export default ProductShow