import React, { useContext, useEffect } from 'react'
import { DataContext } from '../Context/DataContext'

function Category() {

  const { products, fecthAllProducts } = useContext(DataContext)

  useEffect(() => {
    fecthAllProducts()
  }, [])


  const getCategory = (products) => {

    let newVal = products?.map((item) => {
      return item.category.name
    })

    newVal = [...new Set(newVal)]

    return newVal
  }


  const categoryData = getCategory(products)


  return (

    <div className='bg-[#101829] py-5'>

      <div
        className='
        max-w-7xl
        mx-auto

        grid
        grid-cols-2
        sm:grid-cols-3
        md:grid-cols-4
        lg:grid-cols-5

        gap-3
        sm:gap-4

        px-4
        sm:px-6
        '
      >

        {
          categoryData?.slice(1, 6).map((item, index) => (

            <div key={index}>

              <button
                className='
                w-full

                uppercase

                bg-gradient-to-r
                from-red-500
                to-purple-800

                text-white

                px-3
                py-2

                rounded-md

                cursor-pointer

                text-sm
                sm:text-base

                hover:scale-105
                transition-all
                duration-300
                '
              >

                <h1 className='truncate'>
                  {item}
                </h1>

              </button>

            </div>

          ))
        }

      </div>

    </div>
  )
}

export default Category