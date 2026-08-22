import React, { useContext } from 'react'
import { DataContext } from '../Context/DataContext'
import { FaXmark, FaCartShopping } from 'react-icons/fa6'

function ProductDetails({ product, closeDetails }) {
    const { addToCart,deleteCart,cart } = useContext(DataContext)
    const checkItm = cart.find((obj)=>obj.id === product.id)
  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex justify-center items-center p-5">

      <div className="relative bg-white w-full max-w-4xl rounded-2xl shadow-2xl p-7">

        {/* Close Button */}
        <button
          onClick={closeDetails}
          className="absolute right-5 top-5 text-2xl text-gray-700 hover:text-red-500 cursor-pointer"
        >
          <FaXmark />
        </button>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Product Image */}
          <div className="bg-gray-100 rounded-xl flex justify-center items-center p-5">

            <img
              src={product.images?.[0]}
              alt={product.title}
              className="w-full h-80 object-contain"
            />

          </div>

          {/* Product Details */}
          <div className="flex flex-col justify-center">

            <p className="text-purple-600 font-semibold uppercase">
              {product.category?.name}
            </p>

            <h1 className="text-3xl font-bold mt-2">
              {product.title}
            </h1>

            <h2 className="text-2xl font-bold text-red-500 mt-4">
              ${product.price}
            </h2>

            <p className="text-gray-600 mt-5 leading-7">
              {product.description}
            </p>

            <div className="mt-4">
              ⭐ {product.rating || "4.5"}
            </div>

            {/* Add To Cart */}
            {checkItm ? (
                <button
              onClick={() => deleteCart(product.id)}
              className="flex items-center justify-center gap-2
              bg-red-500 text-white px-7 py-3
              rounded-lg mt-6 w-fit hover:bg-red-600"
            >
              <FaCartShopping />
              Remove Cart
            </button>
            ) : (
                <button
              onClick={() => addToCart(product)}
              className="flex items-center justify-center gap-2
              bg-red-500 text-white px-7 py-3
              rounded-lg mt-6 w-fit hover:bg-red-600"
            >
              <FaCartShopping />
              Add To Cart
            </button>
            )}

          </div>

        </div>

      </div>

    </div>
  )
}

export default ProductDetails