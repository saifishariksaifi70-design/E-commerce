import React, { useContext } from 'react'
import { FaCartShopping } from 'react-icons/fa6'
import { DataContext } from '../Context/DataContext'
import Swal from 'sweetalert2/dist/sweetalert2.js'
import 'sweetalert2/src/sweetalert2.scss'

function ProductCard({product}) {
  const { addToCart, deleteCart,cart } = useContext(DataContext)
  const checkItm = cart.find((obj)=>obj.id === product.id)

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
    <div className='border relative border-gray-100 rounded-2xl 
    cursor-pointer hover:scale-105 transition-all shadow-2xl p-2 h-max overflow-hidden'>
        <img src={product.images?.[0]} alt={product.title} 
        className='w-full h-48 object-contain rounded-xl bg-gray-100 aspect-square px-2 py-1'/>

        <h1 className='line-clamp-2 gap-1 font-semibold'>{product.title}</h1>
        <p className='my-1 text-lg text-gray-800 font-bold'>${product.price}</p>
       {checkItm ? 
        (<button className='flex justify-center items-center gap-2 bg-red-500 rounded-md px-6 py-1 cursor-pointer'
        onClick={()=> handleDelete(product.id)}>
          <FaCartShopping />
          <h1 className='text-center text-white'>Remove Cart</h1>
          </button>) :
           (<button className='flex justify-center items-center gap-2 bg-red-500 rounded-md px-8 py-1 cursor-pointer'
        onClick={()=>addToCart(product)}>
          <FaCartShopping />
          <h1 className='text-center text-white'>Add To Cart</h1>
          </button>) }
    </div>
  )
}

export default ProductCard