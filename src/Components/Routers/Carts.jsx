import React, { useContext } from "react";
import { DataContext } from "../../Context/DataContext";
import Swal from 'sweetalert2/dist/sweetalert2.js'
import 'sweetalert2/src/sweetalert2.scss'

const Carts = () => {

  const {
    cart,
    increaseQty,
    decreaseQty,
    deleteCart
  } = useContext(DataContext);

  const handleDelete = (id) => {
    Swal.fire({
  title: "Are you sure Delete?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) 
    deleteCart(id);
    Swal.fire({
    title: "Deleted!",
    text: "Your file has been deleted.",
    icon: "success"
  });
});

  }


  return (
    <div className="max-w-5xl mx-auto p-5">

      <h1 className="text-2xl font-bold mb-6">
        Our Cart
      </h1>
      <div className="flex justify-between items-center gap-20">
        {cart.length === 0 ? (

        <div className="text-center py-20">
          <h1 className="text-2xl font-semibold">
            Your Cart is Empty
          </h1>
        </div>

      ) : (

        <div className="space-y-4">

          {cart.map((item) => (

            <div
              key={item.id}
              className="rounded-lg border border-gray-200 p-4 shadow-sm md:p-6"
            >

              <div className="space-y-4 md:flex md:items-center md:justify-between md:gap-6 md:space-y-0">

                {/* Product Image */}
                <img
                  className="h-20 w-20 object-contain"
                  src={item.images}
                  alt={item.title}
                />

                {/* Quantity + Total */}
                <div className="flex items-center justify-between md:order-3 md:justify-end">

                  <div className="flex items-center">

                    {/* Minus */}
                    <button
                      type="button"
                      onClick={() => decreaseQty(item.id)}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-gray-300 bg-gray-100 hover:bg-gray-200"
                    >
                      <span className="text-lg font-bold">
                        −
                      </span>
                    </button>

                    {/* Quantity */}
                    <input
                      type="text"
                      className="w-12 shrink-0 border-0 bg-transparent text-center text-sm font-medium text-gray-900 focus:outline-none"
                      value={item.qty}
                      readOnly
                    />

                    {/* Plus */}
                    <button
                      type="button"
                      onClick={() => increaseQty(item.id)}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-gray-300 bg-gray-100 hover:bg-gray-200"
                    >
                      <span className="text-lg font-bold">
                        +
                      </span>
                    </button>

                  </div>

                  {/* Total Price */}
                  <div className="ml-8 text-end md:w-32">
                    <p className="text-base font-bold text-gray-900">
                      ${(item.qty * item.price).toFixed(2)}
                    </p>
                  </div>

                </div>

                {/* Product Details */}
                <div className="w-full min-w-0 flex-1 space-y-4 md:order-2 md:max-w-md">

                  <h2 className="text-base font-medium text-gray-900">
                    {item.title}
                  </h2>

                  <p className="text-gray-600">
                    Price: ${item.price}
                  </p>

                  <div className="flex items-center gap-4">

                    {/* Favorite */}
                    <button
                      type="button"
                      className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 hover:underline"
                    >
                      ❤️
                      <span className="ml-1">
                        Add to Favorites
                      </span>
                    </button>

                    {/* Remove */}
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className="inline-flex items-center text-sm font-medium text-red-600 hover:underline"
                    >
                      ✕
                      <span className="ml-1">
                        Remove
                      </span>
                    </button>

                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}
      <div className="bg-gray-800 border-2 border-blue-950 w-full h-max rounded-md">
        <p className="text-gray-100 text-center font-bold text-2xl">Order Summary</p>
        <div>
          <p>Original Price</p>
          <p>${Math.round(total)}</p>
        </div>

      </div>
      </div>

    </div>
  );
};

export default Carts;