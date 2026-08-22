
import React, { useState } from 'react'
import { FaCaretDown, FaMap, FaMapPin, FaShoppingBag, FaShoppingCart, FaBars, FaXmark } from 'react-icons/fa'
import { Link, NavLink } from 'react-router-dom'
import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/react'
import { useContext } from 'react'
import { DataContext } from '../Context/DataContext'

const Navbar = () => {
  const [lat, setLat] = useState(null);
  const [lon, setLon] = useState(null);
  const [address, setAddress] = useState("");
  const [menuOpen, setMenuOpen] = useState(false)
  const { cart } = useContext(DataContext)


  const getAddress = async (lat, lon) => {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
    );
    const data = await response.json();
    console.log(data);
    setAddress(
      `${data.address.suburb || data.address.village || data.address.neighbourhood || ""},
       ${data.address.city || data.address.town || data.address.state || data.address.city_district || ""}`
    );
  }
  const getLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        getAddress(latitude, longitude);

        setLat(latitude);
        setLon(longitude);
      },
      (error) => {
        console.log(error.message)
      }
    )
  }



  return (
    <div className='bg-white py-2 shadow-2xl '>
      <div className='max-w-full mx-auto flex justify-between items-center px-20 py-1'>
        {/* Logo */}
        <div className='flex gap-7 items-center'>
          <Link to={'/'} className='flex items-center gap-3' >
            <h1 className='text-3xl font-bold'>
              <span className='text-red-600 font-serif'>S</span>hop
            </h1>
            <FaShoppingBag size={30} />
          </Link>
          <div className='flex gap-2 cursor-pointer text-gray-400 items-center'>
            <FaMapPin size={15} className='text-red-600' />
            <span className='font-semibold'>
              {address ? address : "Add address"}
            </span>
            <button onClick={getLocation} className='cursor-pointer'>
              <FaCaretDown />
            </button>
          </div>
        </div>
        {/* Menu */}
        <nav className='hidden lg:flex gap-7 items-center '>
          <ul className='flex gap-7'>
            <li><NavLink to={"/"}
              className={({ isActive }) =>
                `${isActive ? "inline-block border-b-3 transition-all duration-300 border-red-500" : "text-black"} cursor-pointer`}>
              <h1 className='text-xl font-semibold'>Home</h1>
            </NavLink></li>
            <li><NavLink to={"/ProductsItem"}
              className={({ isActive }) =>
                `${isActive ? "inline-block border-b-3 transition-all duration-300 border-red-500" : "text-black"} cursor-pointer`}
            >
              <h1 className='text-xl font-semibold'>Products</h1>
            </NavLink></li>
            <li><NavLink to={"/About"}
              className={({ isActive }) =>
                `${isActive ? "inline-block border-b-3 transition-all duration-300 border-red-500" : "text-black"} cursor-pointer`}>
              <h1 className='text-xl font-semibold'>About</h1>
            </NavLink></li>
            <li><NavLink to={"/Contact"}
              className={({ isActive }) =>
                `${isActive ? "inline-block border-b-3 transition-all duration-300 border-red-500" : "text-black"} cursor-pointer`}>
              <h1 className='text-xl font-semibold'>Contact</h1>
            </NavLink></li>
          </ul>
          <Link to={"/Carts"} className='relative'>
            <FaShoppingCart size={25} />
            <span className='absolute -top-3 -right-3 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex justify-center items-center'>
              {cart.reduce((total, item) => total + item.qty, 0)}
            </span>
          </Link>
          <div>
            <Show when="signed-out">
              <SignInButton className='border-2 border-black rounded-md px-5 py-1' />

            </Show>
            <Show when="signed-in">
              <UserButton />
            </Show>


          </div>
        </nav>


        {/* Mobile / Tablet Menu Button */}

        <div className='lg:hidden flex items-center gap-4'>

          {/* Cart */}
          <Link to={"/Carts"} className='relative'>
            <FaShoppingCart size={23} />

            <span className='absolute -top-3 -right-3 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex justify-center items-center'>
              {cart.reduce((total, item) => total + item.qty, 0)}
            </span>
          </Link>

          {/* User */}
          <Show when="signed-in">
            <UserButton />
          </Show>

          {/* Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className='text-2xl cursor-pointer'
          >
            {menuOpen ? <FaXmark /> : <FaBars />}
          </button>

        </div>
        

      </div>
      {/* Mobile / Tablet Menu */}

        {menuOpen && (
          <div className='lg:hidden bg-white border-t border-gray-200 shadow-lg'>

            <ul className='flex flex-col gap-5 p-5'>

              <li>
                <NavLink
                  to="/"
                  onClick={() => setMenuOpen(false)}
                  className='text-lg font-semibold'
                >
                  Home
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/ProductsItem"
                  onClick={() => setMenuOpen(false)}
                  className='text-lg font-semibold'
                >
                  Products
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/About"
                  onClick={() => setMenuOpen(false)}
                  className='text-lg font-semibold'
                >
                  About
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/Contact"
                  onClick={() => setMenuOpen(false)}
                  className='text-lg font-semibold'
                >
                  Contact
                </NavLink>
              </li>

              <li>
                <Show when="signed-out">
                  <SignInButton
                    className='border-2 border-black rounded-md px-5 py-1'
                  />
                </Show>
              </li>

            </ul>

          </div>
        )}
    </div>

  )
}

export default Navbar