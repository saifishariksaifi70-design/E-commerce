import React from 'react'
import {
  FaClock,
  FaLock,
  FaRecycle,
  FaTruck
} from 'react-icons/fa6'

function Feature() {

  return (

    <div className='bg-gray-100 px-4 py-8 sm:px-6 md:px-8'>

      <div
        className='
          max-w-7xl
          mx-auto

          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-4

          gap-6
          md:gap-8
          lg:gap-10
        '
      >

        {/* Free Shipping */}

        <div className='flex items-center gap-3'>

          <FaTruck
            size={30}
            className='text-gray-600 shrink-0'
          />

          <div>

            <span className='font-bold text-base md:text-lg'>
              Free Shipping
            </span>

            <p className='text-gray-700 text-sm md:text-base'>
              On order over $100
            </p>

          </div>

        </div>


        {/* Secure Payment */}

        <div className='flex items-center gap-3'>

          <FaLock
            size={30}
            className='text-gray-600 shrink-0'
          />

          <div>

            <span className='font-bold text-base md:text-lg'>
              Secure Payment
            </span>

            <p className='text-gray-700 text-sm md:text-base'>
              100% Protected Payment
            </p>

          </div>

        </div>


        {/* Easy Return */}

        <div className='flex items-center gap-3'>

          <FaRecycle
            size={30}
            className='text-gray-600 shrink-0'
          />

          <div>

            <span className='font-bold text-base md:text-lg'>
              Easy Return
            </span>

            <p className='text-gray-700 text-sm md:text-base'>
              30-day return policy
            </p>

          </div>

        </div>


        {/* 24/7 Support */}

        <div className='flex items-center gap-3'>

          <FaClock
            size={30}
            className='text-gray-600 shrink-0'
          />

          <div>

            <span className='font-bold text-base md:text-lg'>
              24/7 Support
            </span>

            <p className='text-gray-700 text-sm md:text-base'>
              Dedicated customer service
            </p>

          </div>

        </div>

      </div>

    </div>

  )
}

export default Feature