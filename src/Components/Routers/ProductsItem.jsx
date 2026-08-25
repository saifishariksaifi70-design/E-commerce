import React, { useContext, useEffect, useState } from 'react'
import { DataContext } from '../../Context/DataContext'
import FilterSection from '../FilterSection'
import Loading from '../../assets/Loading4.webm'
import ProductCard from '../ProductCard'

function ProductsItem() {

  const { products, fecthAllProducts } = useContext(DataContext)

  const [selectCategory, setSelectCategory] = useState("All")
  const [price, setPrice] = useState(5000)
  const [search, setSearch] = useState("")
  const [brand, setBrand] = useState("All")

  useEffect(() => {
    fecthAllProducts()
  }, [])

  const handleCategory = (category) => {
    setSelectCategory(category)
  }

  const filterProduct = products?.filter((item) => {

    const categoryMatch =
      selectCategory === "All" ||
      item.category.name === selectCategory

    const brandMatch =
      brand === "All" ||
      item.brand === brand

    const priceMatch =
      item.price <= price

    const searchMatch =
      item.title
        .toLowerCase()
        .includes(search.toLowerCase())

    return (
      categoryMatch &&
      priceMatch &&
      searchMatch &&
      brandMatch
    )
  })

  return (
    <div className="w-full">

      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 mb-10">

        {
          products?.length > 0 ? (

            <div className="
              flex
              flex-col
              lg:flex-row
              gap-5
              lg:gap-8
              w-full
            ">

              {/* FILTER */}
              <div className="
                w-full
                lg:w-64
                lg:flex-shrink-0
              ">
                <FilterSection
                  selectCategory={selectCategory}
                  handleCategory={handleCategory}
                  price={price}
                  setPrice={setPrice}
                  search={search}
                  setSearch={setSearch}
                  Product={products}
                  brand={brand}
                  setBrand={setBrand}
                />
              </div>


              {/* PRODUCTS */}
              <div className="
                flex-1
                min-w-0
              ">

                {
                  filterProduct?.length > 0 ? (

                    <div className="
                      grid
                      grid-cols-1
                      min-[480px]:grid-cols-2
                      md:grid-cols-2
                      lg:grid-cols-3
                      gap-4
                      sm:gap-5
                    ">

                      {
                        filterProduct.map((product) => (

                          <ProductCard
                            key={product.id}
                            product={product}
                          />

                        ))
                      }

                    </div>

                  ) : (

                    <div className="
                      flex
                      justify-center
                      items-center
                      min-h-[300px]
                      w-full
                    ">

                      <p className="text-gray-500 text-lg">
                        No Products Found
                      </p>

                    </div>

                  )
                }

              </div>

            </div>

          ) : (

            /* LOADING */
            <div className="
              flex
              justify-center
              items-center
              min-h-[400px]
              w-full
            ">

              <video
                muted
                autoPlay
                loop
                playsInline
                className="
                  w-40
                  sm:w-52
                  md:w-60
                  max-w-full
                "
              >
                <source
                  src={Loading}
                  type="video/webm"
                />
              </video>

            </div>

          )
        }

      </div>

    </div>
  )
}

export default ProductsItem