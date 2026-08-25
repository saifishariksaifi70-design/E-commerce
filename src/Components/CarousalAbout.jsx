import React from 'react'
import Banner1 from '../assets/Banner1.jpg'
import Banner3 from '../assets/Banner3.jpg'
import Banner4 from '../assets/Banner4.jpg'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa6'

function CarousalAbout() {
  return (
    <div className='bg-gray-100 p-3'>
        <Swiper
                modules={[Navigation, Pagination, Autoplay]}
        
                direction='horizontal'
        
                spaceBetween={20}
        
                slidesPerView={1}
        
                navigation
        
                pagination={{ clickable: true }}
        
                loop={true}
        
                speed={1000}
        
                autoplay={{
                  delay: 1000,
                  disableOnInteraction: false,
                }}
              >
                <SwiperSlide>
                 <div className='relative w-full h-[500px] bg-cover bg-no-repeat bg-center '
        style={{
            backgroundImage : `url(${Banner1})`,

        }}>
            <div className='absolute inset-0 bg-black/60 flex items-center justify-end px-15 bg-gradient-to-l from-black'>
            <div className='space-y-2'>
            <p className='text-xl font-semibold text-red-700'>Abour Our Shop</p>
            <h1 className='text-6xl font-bold text-white'>Your Trusted</h1>
            <h1 className='text-6xl font-bold text-white'>Shopping Partner</h1> <br />
            <p className='text-white'>Quality products, best prices and a  
                shopping experience you can trust</p><br />
                <Link to="/ProductsItem">
                <button className='bg-red-600 px-4 rounded-md py-2 text-xl text-white font-semibold 
                flex items-center gap-2 cursor-pointer'>
                  Explore Products <FaArrowRight />
                  </button>
                </Link>
                </div>
            </div>

        </div>
        
                </SwiperSlide>
                <SwiperSlide>
                 <div className='relative w-full h-[500px] bg-cover bg-no-repeat bg-center '
        style={{
            backgroundImage : `url(${Banner3})`,

        }}>
            <div className='absolute inset-0 bg-black/60 flex items-center justify-end px-15 bg-gradient-to-l from-black'>
            <div className='space-y-2'>
            <p className='text-xl font-semibold text-red-700'>Fast and free Delivery</p>
            <h1 className='text-6xl font-bold text-white'>Your Order</h1>
            <h1 className='text-6xl font-bold text-white'>At Your Doorstep</h1> <br />
            <p className='text-white'>We delivery your orders quickly and safety
              Free delivery on orders above $50</p><br />
                <button className='bg-red-600 px-4 rounded-md py-2 text-xl text-white font-semibold 
                flex items-center gap-2 cursor-pointer'>
                  Track Your Order <FaArrowRight />
                </button>
                </div>
            </div>

        </div>
        
                </SwiperSlide>
                <SwiperSlide>
                 <div className='relative w-full h-[500px] bg-cover bg-no-repeat bg-center '
        style={{
            backgroundImage : `url(${Banner4})`,

        }}>
            <div className='absolute inset-0 bg-black/60 flex items-center justify-end px-15 bg-gradient-to-l from-black/60'>
            <div className='space-y-2'>
            <p className='text-xl font-semibold text-red-700'>NEW Arrivals</p>
            <h1 className='text-6xl font-bold text-white'>Discover Our</h1>
            <h1 className='text-6xl font-bold text-white'>Latest Collection</h1> <br />
            <p className='text-white'>Explore the newest products and
              trending sytles. Only for you</p><br />
                <button className='bg-red-600 px-4 rounded-md py-2 text-xl text-white font-semibold 
                flex items-center gap-2 cursor-pointer'>
                  Shop New Arrivals <FaArrowRight />
                </button>
                </div>
            </div>

        </div>
        
                </SwiperSlide>
              </Swiper>
        
    </div>
  )
}

export default CarousalAbout