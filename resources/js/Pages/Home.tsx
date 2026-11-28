import MainLayout from '@/Components/Layout/MainLayout'
import {Head} from '@inertiajs/react'
import {Product} from '@/types'
import { Link } from "@inertiajs/react"
import ProductGrid from '@/Components/Product/ProductGrid'

interface HomeProps {
  featuredProducts: Product[];
  newProducts: Product[];

}

const Home = ({ featuredProducts, newProducts }: HomeProps) => {
  return (
    <MainLayout>
      <Head title="Home" />
      <section className="relative overflow-hidden bg-gray-900">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8f00ff_0%,#8f00ff_100%)]"></div>
        </div>
        <div className="relative px-4 py-20 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">Simple <br/> 
            <span className="text-blue-400">is More</span>
            </h1>
            <p className="text-gray-300 mt-4">Discover our curated collection of high-quality products.</p>
            <div className="flex flex-wrap gap-4 mt-7">
              <Link href="/products" className="px-6 py-3 text-lg font-medium text-white bg-blue-400 rounded-md hover:bg-blue-700">Shop Now</Link>
              <Link href="/about" className="px-6 py-3 text-lg font-medium text-white bg-blue-400 rounded-md hover:bg-gray-100">View Collection</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">New Arrivals</h2>
          <Link href="/products" className="text-blue-500 hover:text-blue-700">View All</Link>
        </div>
        <ProductGrid products={newProducts} />
      </section>

      <section className="px-4 py-16 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
          <Link href="/products" className="text-blue-500 hover:text-blue-700">View All</Link>
        </div>
        <ProductGrid products={featuredProducts} />
      </section>
    </MainLayout>
  )
}

export default Home