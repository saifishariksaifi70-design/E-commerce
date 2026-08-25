import React, { useContext, useState } from 'react'
import {
  FaCaretDown,
  FaLocationDot,
  FaBagShopping,
  FaCartShopping,
  FaBars,
  FaXmark
} from 'react-icons/fa6'

import { Link, NavLink } from 'react-router-dom'
import { Show, SignInButton, UserButton } from '@clerk/react'
import { DataContext } from '../Context/DataContext'


const Navbar = () => {

  const [lat, setLat] = useState(null)
  const [lon, setLon] = useState(null)
  const [address, setAddress] = useState("")
  const [menuOpen, setMenuOpen] = useState(false)

  const { cart } = useContext(DataContext)


  // ==============================
  // GET ADDRESS
  // ==============================

  const getAddress = async (lat, lon) => {

    try {

      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
      )

      const data = await response.json()

      console.log(data)

      setAddress(
        `${data.address?.suburb ||
          data.address?.village ||
          data.address?.neighbourhood ||
          ""}, 
        ${data.address?.city ||
          data.address?.town ||
          data.address?.state ||
          data.address?.city_district ||
          ""}`
      )

    } catch (error) {

      console.log("Address Error:", error)

    }

  }


  // ==============================
  // GET LOCATION
  // ==============================

  const getLocation = () => {

    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser")
      return
    }

    navigator.geolocation.getCurrentPosition(

      (position) => {

        const latitude = position.coords.latitude
        const longitude = position.coords.longitude

        setLat(latitude)
        setLon(longitude)

        getAddress(latitude, longitude)

      },

      (error) => {

        console.log("Location Error:", error.message)

      }

    )

  }


  // ==============================
  // CART COUNT
  // ==============================

  const cartCount = cart?.reduce(
    (total, item) => total + (item.qty || 0),
    0
  )


  return (

    <header className="bg-white shadow-lg sticky top-0 z-50">

      {/* ================= NAVBAR ================= */}

      <div className="
        max-w-7xl
        mx-auto
        px-4
        sm:px-6
        lg:px-8
        py-3
      ">

        <div className="
          flex
          justify-between
          items-center
          gap-4
        ">


          {/* ================= LOGO + LOCATION ================= */}

          <div className="
            flex
            items-center
            gap-4
            sm:gap-7
            min-w-0
          ">


            {/* LOGO */}

            <Link
              to="/"
              className="
                flex
                items-center
                gap-2
                shrink-0
              "
            >

              <h1 className="
                text-2xl
                sm:text-3xl
                font-bold
              ">

                <span className="
                  text-red-600
                  font-serif
                ">
                  S
                </span>

                hop

              </h1>

              <FaBagShopping
                size={25}
                className="sm:w-[30px] sm:h-[30px]"
              />

            </Link>


            {/* LOCATION */}

            <div className="
              hidden
              sm:flex
              items-center
              gap-2
              text-gray-500
              min-w-0
            ">

              <FaLocationDot
                size={15}
                className="text-red-600 shrink-0"
              />

              <span className="
                font-semibold
                text-sm
                truncate
                max-w-[180px]
                lg:max-w-[250px]
              ">

                {address || "Add address"}

              </span>

              <button
                onClick={getLocation}
                className="
                  cursor-pointer
                  shrink-0
                "
              >

                <FaCaretDown />

              </button>

            </div>

          </div>


          {/* ================= DESKTOP MENU ================= */}

          <nav className="
            hidden
            lg:flex
            items-center
            gap-7
          ">

            <ul className="
              flex
              items-center
              gap-7
            ">


              {/* HOME */}

              <li>

                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `font-semibold text-lg transition-all duration-300
                    ${isActive
                      ? "border-b-3 border-red-500"
                      : "text-black"
                    }`
                  }
                >
                  Home
                </NavLink>

              </li>


              {/* PRODUCTS */}

              <li>

                <NavLink
                  to="/ProductsItem"
                  className={({ isActive }) =>
                    `font-semibold text-lg transition-all duration-300
                    ${isActive
                      ? "border-b-3 border-red-500"
                      : "text-black"
                    }`
                  }
                >
                  Products
                </NavLink>

              </li>


              {/* ABOUT */}

              <li>

                <NavLink
                  to="/About"
                  className={({ isActive }) =>
                    `font-semibold text-lg transition-all duration-300
                    ${isActive
                      ? "border-b-3 border-red-500"
                      : "text-black"
                    }`
                  }
                >
                  About
                </NavLink>

              </li>


              {/* CONTACT */}

              <li>

                <NavLink
                  to="/Contact"
                  className={({ isActive }) =>
                    `font-semibold text-lg transition-all duration-300
                    ${isActive
                      ? "border-b-3 border-red-500"
                      : "text-black"
                    }`
                  }
                >
                  Contact
                </NavLink>

              </li>

            </ul>


            {/* CART */}

            <Link
              to="/Carts"
              className="relative"
            >

              <FaCartShopping size={25} />

              <span className="
                absolute
                -top-3
                -right-3
                bg-red-500
                text-white
                text-xs
                rounded-full
                w-5
                h-5
                flex
                justify-center
                items-center
              ">

                {cartCount}

              </span>

            </Link>


            {/* USER */}

            <div>

              <Show when="signed-out">

                <SignInButton
                  className="
                    border-2
                    border-black
                    rounded-md
                    px-5
                    py-1
                  "
                />

              </Show>


              <Show when="signed-in">

                <UserButton />

              </Show>

            </div>

          </nav>


          {/* ================= MOBILE MENU ================= */}

          <div className="
            lg:hidden
            flex
            items-center
            gap-4
          ">


            {/* CART */}

            <Link
              to="/Carts"
              className="relative"
            >

              <FaCartShopping size={23} />

              <span className="
                absolute
                -top-3
                -right-3
                bg-red-500
                text-white
                text-xs
                rounded-full
                w-5
                h-5
                flex
                justify-center
                items-center
              ">

                {cartCount}

              </span>

            </Link>


            {/* USER */}

            <Show when="signed-in">

              <UserButton />

            </Show>


            {/* MENU BUTTON */}

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="
                text-2xl
                cursor-pointer
              "
            >

              {menuOpen
                ? <FaXmark />
                : <FaBars />
              }

            </button>

          </div>

        </div>

      </div>


      {/* ================= MOBILE MENU ================= */}

      {menuOpen && (

        <div className="
          lg:hidden
          bg-white
          border-t
          border-gray-200
          shadow-lg
        ">

          <ul className="
            flex
            flex-col
            gap-5
            p-5
          ">


            <li>

              <NavLink
                to="/"
                onClick={() => setMenuOpen(false)}
                className="text-lg font-semibold"
              >
                Home
              </NavLink>

            </li>


            <li>

              <NavLink
                to="/ProductsItem"
                onClick={() => setMenuOpen(false)}
                className="text-lg font-semibold"
              >
                Products
              </NavLink>

            </li>


            <li>

              <NavLink
                to="/About"
                onClick={() => setMenuOpen(false)}
                className="text-lg font-semibold"
              >
                About
              </NavLink>

            </li>


            <li>

              <NavLink
                to="/Contact"
                onClick={() => setMenuOpen(false)}
                className="text-lg font-semibold"
              >
                Contact
              </NavLink>

            </li>


            <li>

              <Show when="signed-out">

                <SignInButton
                  className="
                    border-2
                    border-black
                    rounded-md
                    px-5
                    py-1
                  "
                />

              </Show>

            </li>


            {/* MOBILE LOCATION */}

            <li>

              <button
                onClick={getLocation}
                className="
                  flex
                  items-center
                  gap-2
                  text-gray-600
                  font-semibold
                "
              >

                <FaLocationDot className="text-red-600" />

                {address || "Add address"}

              </button>

            </li>

          </ul>

        </div>

      )}

    </header>

  )

}

export default Navbar