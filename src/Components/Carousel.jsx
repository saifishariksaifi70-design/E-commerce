import React, { useContext, useEffect, useState } from 'react'
import { DataContext } from '../Context/DataContext'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'

import Category from './Category'
import ProductDetails from './ProductDetails'


const Carousel = () => {

  const { products, fecthAllProducts } = useContext(DataContext)

  const [selectedProduct, setSelectProduct] = useState(null)


  useEffect(() => {
    fecthAllProducts()
  }, [])


  const handleShowCard = (product) => {
    setSelectProduct(product)
  }


  return (

    <div>

      <Swiper
        modules={[Navigation, Pagination, Autoplay]}

        direction='horizontal'

        spaceBetween={20}

        slidesPerView={1}

        navigation

        pagination={{ clickable: true }}

        loop={true}

        speed={800}

        autoplay={{
          delay: 1000,
          disableOnInteraction: false,
        }}
      >

        {products?.slice(5, 11)?.map((product) => (

          <SwiperSlide key={product.id}>

            {/* HERO */}

            <div
              className='
              min-h-[550px]
              md:h-[600px]

              flex flex-col
              md:flex-row

              justify-center
              items-center

              gap-8
              md:gap-16

              px-6
              md:px-10

              py-10

              bg-gradient-to-r
              from-blue-900
              via-purple-900
              to-blue-950
              '
            >

              {/* TEXT */}

              <div
                className='
                w-full
                md:w-1/2

                max-w-xl

                text-center
                md:text-left

                space-y-4
                md:space-y-5
                '
              >

                <h1
                  className='
                  text-red-500
                  text-base
                  sm:text-lg
                  md:text-xl
                  '
                >
                  Powering your World with the best in Product
                </h1>


                <h1
                  className='
                  text-2xl
                  sm:text-3xl
                  md:text-4xl
                  font-bold
                  text-white
                  '
                >
                  {product.title}
                </h1>


                <p
                  className='
                  text-sm
                  sm:text-base
                  md:text-xl

                  text-gray-300

                  font-semibold

                  line-clamp-3
                  md:line-clamp-none
                  '
                >
                  {product.description}
                </p>


                {/* SHOP NOW */}

                <button
                  onClick={() => handleShowCard(product)}

                  className='
                  bg-gradient-to-r
                  from-red-500
                  to-purple-800

                  rounded-md

                  px-4
                  py-2

                  hover:scale-105

                  transition-all

                  cursor-pointer
                  '
                >

                  <span className='text-white font-semibold'>
                    Shop Now
                  </span>

                </button>

              </div>


              {/* IMAGE */}

              <div
                className='
                w-full
                md:w-1/2

                flex
                justify-center
                items-center
                '
              >

                <img
                  src={product.images?.[0]}
                  alt={product.title}

                  className='
                  w-48
                  h-48

                  sm:w-60
                  sm:h-60

                  md:w-72
                  md:h-72

                  lg:w-80
                  lg:h-80

                  rounded-full

                  object-contain

                  hover:scale-105

                  transition-all

                  drop-shadow-[0_0_25px_rgba(150,125,255,1)]
                  '
                />

              </div>

            </div>

          </SwiperSlide>

        ))}

      </Swiper>


      {/* CATEGORY */}

      <Category />


      {/* PRODUCT DETAILS POPUP */}

      {selectedProduct && (

        <ProductDetails
          product={selectedProduct}
          closeDetails={() => setSelectProduct(null)}
        />

      )}

    </div>
  )
}


export default Carousel