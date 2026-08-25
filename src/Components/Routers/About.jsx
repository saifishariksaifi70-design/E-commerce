import React from 'react'
import CarousalAbout from '../CarousalAbout'
import Enjoy from '../../assets/Enjoyable.jpg'
import { FaAward } from 'react-icons/fa6'
import { Link } from 'react-router-dom'

const About = () => {
  return (
    <div className='max-w-full bg-gray-100 mx-auto'>

      <CarousalAbout/>

      <div className='flex flex-col lg:flex-row justify-between items-center gap-10 overflow-hidden w-full h-max px-5 sm:px-8 lg:px-10 py-10'>

        <div className='w-full lg:w-1/2 space-y-3'>

          <p className='text-red-500 font-semibold text-lg sm:text-xl'>
            Who We Are
          </p>

          <h1 className='text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight'>
            We Make Shopping <br />
            Easy & Enjoyable
          </h1>

          <p className='text-base sm:text-lg leading-relaxed'>
            From everyday essentials to your favorite products, we bring everything
            <br className='hidden md:block' />
            you need under one roof with great quality, affordable prices, and a
            <br className='hidden md:block' />
            shopping experience you can truly enjoy.
          </p>

         <Link to='/About'>
          <button className='border rounded-md px-5 py-2 text-lg sm:text-xl cursor-pointer'>
            Learn more About Us
          </button>
         </Link>

        </div>


        <div className='w-full lg:w-1/2 flex items-center justify-center relative'>

          <img
            src={Enjoy}
            alt=""
            className='w-full max-w-[500px] h-[280px] sm:h-[350px] lg:h-[400px] object-cover rounded-lg'
          />

          <div className='absolute top-73 left-20 -translate-x-1/2 -translate-y-1/2 border-2 border-white/40 w-[150px] h-[150px] sm:w-[180px] sm:h-[180px] lg:w-[200px] lg:h-[200px] rounded-full bg-white flex flex-col items-center justify-center text-center'>

            <FaAward
              size={40}
              className='text-red-600'
            />

            <p className='text-sm sm:text-lg font-semibold'>
              Trusted By
            </p>

            <h1 className='text-2xl sm:text-3xl font-bold text-gray-900'>
              10,000 +
            </h1>

            <p className='text-sm sm:text-xl font-semibold'>
              Customers
            </p>

          </div>

        </div>

      </div>
      

    </div>
  )
}

export default About