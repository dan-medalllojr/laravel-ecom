import { Link } from "@inertiajs/react"

const Footer = () => {
  return (
    <div className="bg-gray-800 text-white py-4">
      <div className="container mx-auto text-center">
        <h3 className="text-lg font-semibold">LaraStore</h3>
        <p>A modern e-commerce solution</p>
      </div>
      <div className="container mx-auto text-center mt-4">
        <Link href="/" className="text-gray-400 hover:text-white mx-2">Home</Link>
        <Link href="/products" className="text-gray-400 hover:text-white mx-2">Products</Link>
        <Link href="/cart" className="text-gray-400 hover:text-white mx-2">Cart</Link>
      </div>
      <div className="container mx-auto text-center mt-4">
        <p>&copy; {new Date().getFullYear()} LaraStore. All rights reserved.</p>
      </div>
    </div>

  )
}

export default Footer