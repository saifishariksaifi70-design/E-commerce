import React from 'react'
import banner from '../assets/Banner2.jpg'
import { Link } from 'react-router-dom'

function Banner() {
  return (
    <div className='bg-gray-100 p-3 sm:p-4 md:p-5'>

      <div
        className='
          relative
          max-w-7xl
          mx-auto

          h-[400px]
          sm:h-[450px]
          md:h-[500px]

          rounded-xl
          md:rounded-2xl

          overflow-hidden
        '
        style={{
          backgroundImage: `url(${banner})`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          backgroundAttachment: 'fixed'
        }}
      >

        <div
          className='
            absolute
            inset-0
            bg-black/60

            rounded-xl
            md:rounded-2xl

            flex
            justify-center
            items-center

            px-4
            sm:px-8
          '
        >

          <div
            className='
              text-center
              text-white
              max-w-3xl

              space-y-5
              sm:space-y-6
              md:space-y-8
            '
          >

            <h1
              className='
                text-2xl
                sm:text-3xl
                md:text-4xl
                lg:text-5xl

                font-bold
                leading-tight
              '
            >
              Upgrade Your Lifestyle with Smart Technology
            </h1>

            <p
              className='
                text-sm
                sm:text-base
                md:text-lg

                text-gray-300
                leading-relaxed

                max-w-2xl
                mx-auto
              '
            >
              Discover the latest gadgets and electronics at unbeatable prices.
              Shop premium products with fast and reliable delivery.
            </p>

            <Link to="/ProductsItem">

              <button
                className='
                  border-2
                  border-black

                  rounded-md

                  px-5
                  py-2

                  font-bold
                  cursor-pointer

                  hover:bg-white
                  hover:text-black

                  transition-all
                  duration-300
                '
              >
                Shop Now
              </button>

            </Link>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Banner