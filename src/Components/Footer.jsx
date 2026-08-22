import React from 'react'
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaVoicemail
} from 'react-icons/fa6'

function Footer() {

  return (

    <footer className='bg-[#101829] text-white'>

      <div
        className='
          max-w-7xl
          mx-auto

          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-4

          gap-8
          md:gap-10

          px-5
          sm:px-8
          lg:px-10

          py-10
          md:py-14
        '
      >

        {/* SHOP */}

        <div className='space-y-3'>

          <h1 className='text-3xl md:text-4xl font-bold text-red-700'>
            Shop
          </h1>

          <p className='text-gray-400 text-sm md:text-base'>
            Powering your World with the best in Product
          </p>

          <p className='text-gray-400 text-sm md:text-base'>
            121 Ballabhgarh Faridabad, Haryana IND
          </p>

          <p className='text-gray-400 text-sm md:text-base break-words'>
            Email: saifishariksaifi70@gmail.com
          </p>

          <p className='text-gray-400 text-sm md:text-base'>
            Phone: (123) 8465-65465
          </p>

        </div>


        {/* CUSTOMER SERVICE */}

        <div className='space-y-3'>

          <h1 className='text-2xl md:text-3xl text-white font-semibold'>
            Customer Service
          </h1>

          <p className='text-gray-400 hover:text-white cursor-pointer'>
            Contact Us
          </p>

          <p className='text-gray-400 hover:text-white cursor-pointer'>
            Shipping
          </p>

          <p className='text-gray-400 hover:text-white cursor-pointer'>
            FAQs
          </p>

          <p className='text-gray-400 hover:text-white cursor-pointer'>
            Order Tracking
          </p>

          <p className='text-gray-400 hover:text-white cursor-pointer'>
            Size Guide
          </p>

        </div>


        {/* FOLLOW US */}

        <div className='space-y-4'>

          <h1 className='text-2xl font-bold text-white'>
            Follow Us
          </h1>

          <div className='flex gap-4'>

            <FaFacebook
              size={25}
              className='text-gray-400 hover:text-white cursor-pointer transition'
            />

            <FaInstagram
              size={25}
              className='text-gray-400 hover:text-white cursor-pointer transition'
            />

            <FaTwitter
              size={25}
              className='text-gray-400 hover:text-white cursor-pointer transition'
            />

            <FaVoicemail
              size={25}
              className='text-gray-400 hover:text-white cursor-pointer transition'
            />

          </div>

        </div>


        {/* SUBSCRIBE */}

        <div className='space-y-4'>

          <h1 className='text-2xl font-semibold text-white'>
            Stay in the Loop
          </h1>

          <p className='text-gray-400'>
            Subscribe to get special offers,
            free giveaways and more.
          </p>


          <div className='flex flex-col sm:flex-row gap-3'>

            <input
              type='email'
              className='
                w-full
                border
                border-gray-400
                rounded-md
                px-3
                py-2

                bg-transparent
                text-white

                outline-none
                focus:border-red-500
              '
              placeholder='Email'
            />

            <button
              className='
                text-white
                font-semibold

                px-4
                py-2

                rounded-md

                bg-red-600
                border
                border-red-600

                hover:bg-red-700

                transition
              '
            >
              Subscribe
            </button>

          </div>

        </div>

      </div>


      {/* COPYRIGHT */}

      <div className='border-t border-gray-700 text-center py-5 px-4'>

        <p className='text-gray-500 text-sm'>
          © 2026 Shop. All Rights Reserved.
        </p>

      </div>

    </footer>

  )
}

export default Footer