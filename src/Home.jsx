import React, { useEffect, useState } from "react"
import { Link } from "react-router-dom"

function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const res = await fetch("https://fakestoreapi.com/products")
      const data = await res.json()
      setProducts(data)
    } catch (error) {
      console.error("Error fetching products:", error)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  // Filter products
  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(search.toLowerCase()) ||
    product.category.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-blue-600 text-xl">
        Loading products...
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Fake Store Products
        </h1>
        
        <div className="flex gap-4 mb-6 justify-center">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 w-64 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={fetchProducts}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Refresh
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white p-5 rounded-xl shadow-md hover:shadow-xl transition flex flex-col"
            >
              <div className="h-48 flex items-center justify-center mb-4">
                <img
                  src={product.image}
                  alt={product.title}
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              <h2 className="text-lg font-semibold mb-2 line-clamp-2">
                {product.title}
              </h2>
              
              <p className="text-sm text-gray-500 mb-2 capitalize">
                {product.category}
              </p>
              
              <div className="flex items-center justify-between mb-4 mt-auto">
                <span className="text-xl font-bold text-green-600">
                  ${product.price}
                </span>
                <div className="flex items-center">
                  <span className="text-yellow-500">★</span>
                  <span className="ml-1 text-gray-600">
                    {product.rating.rate} ({product.rating.count})
                  </span>
                </div>
              </div>

              <Link
                to={`/product/${product.id}`}
                className="block text-center bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && !loading && (
          <div className="text-center text-gray-500 mt-10">
            No products found. Try a different search.
          </div>
        )}
      </div>
    </div>
  )
}

export default Home