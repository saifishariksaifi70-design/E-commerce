import React, { useContext, useEffect, useState } from 'react'
import { DataContext } from '../Context/DataContext'



function FilterSection({
  selectCategory,
  handleCategory,
  price,
  setPrice,
  search,
  setSearch,
  brand,
  setBrand
}) {
  const {products} = useContext(DataContext)
  

   const categoryData = [
  ...new Set(products?.map((item) => item.category.name))
]
   const brandData = products?.map((item) => item.brand).filter(
    (brand) => brand
   )

const uniqueBrands = [...new Set(brandData)]


   

  return (
    <div className='bg-gray-100 mt-10 p-4 rounded-md h-max'>
      <input type="text" placeholder='search'
      value={search}
      onChange={(e)=>setSearch(e.target.value)}
      className='bg-white px-2 py-1 rounded-md border-gray-400 border-2'/>
      <h1 className='mt-5 font-semibold text-xl'>Category</h1>

      <div className='flex flex-col gap-2 mt-3'>
       <div className='flex items-center gap-2'>
         <input type="checkbox" 
         checked={selectCategory === "All"}
         onChange={()=>handleCategory("All")}/>
        <span>All</span>
       </div>
        {
                categoryData.map((item)=>{
                    return <div key={item} className='flex items-center gap-2'>
                        <input type='checkbox'
                        checked={selectCategory === item} 
                        onChange={()=>handleCategory(item)}
                        className='px-3 py-1
                        rounded-md cursor-pointer'/>
                            <h1 className='uppercase'>{item}</h1>

                    </div>
                })
            }

      </div>
      <h1 className='mt-5 font-semibold text-xl py-2'>Brand</h1>
      <select name="" id="" 
      value={brand}
      onChange={(e)=>setBrand(e.target.value)}
      className='bg-white w-full px-2 py-1 border-gray-200 border-2 rounded-2xl uppercase'>
        <option value="All">All</option>
        {
          uniqueBrands?.map((item,index)=>(
              <option key={index} value={item} className='uppercase'>{item}</option>
          ))
        }
      </select>
      
      <h1 className='mt-5 font-semibold text-xl py-2'>Range</h1>
      <div className='mt-3'>

  <input
    type="range"
    value={price}
    min="0"
    max="5000"
    className='w-full cursor-pointer'
    onChange={(e)=>setPrice(Number(e.target.value))}

  />

  <div className='flex justify-between text-sm'>
    <span>$0</span>
    <span>$5000</span>
  </div>
        <p>₹ {price}</p>
  </div>
    </div>
  )
}

export default FilterSection