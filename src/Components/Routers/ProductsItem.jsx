
  import React, { useContext, useEffect, useState } from 'react'
  import { DataContext } from '../../Context/DataContext'
  import FilterSection from '../FilterSection'
  import Loading from '../../assets/Loading4.webm'
  import { DotLottieReact } from '@lottiefiles/dotlottie-react'
  import ProductCard from '../ProductCard'

  function ProductsItem() {

    const {products,fecthAllProducts} = useContext(DataContext)
    const [selectCategory , setSelectCategory] = useState("All")
    const [price, setPrice] = useState(5000)
    const [search, setSearch] = useState("")
    const [brand, setBrand] = useState("All")

    useEffect(()=>{
      fecthAllProducts()
    },[])

    const handleCategory = (category) =>{
      setSelectCategory(category)

    }
    const filterProduct = products?.filter((item)=>{
      const categoryMatch = 
      selectCategory === "All" ||
      item.category.name === selectCategory

      const brandMatch = 
      brand === "All" ||
      item.brand === brand

      const priceMatch = 
      item.price <= price


      const searchMatch = 
          item.title.toLowerCase().includes(search.toLocaleLowerCase())

          return categoryMatch && priceMatch && searchMatch && brandMatch
    })
    return (
      <div>
        <div className='max-w-6xl mx-auto px-4 mb-10'>
          {
            products?.length> 0 ? (
              <div className='flex gap-8'>
                <FilterSection 
                selectCategory ={selectCategory}
                handleCategory ={handleCategory}
                price = {price}
                setPrice = {setPrice}
                search = {search}
                setSearch = {setSearch}
                Product = {products}
                brand = {brand}
                setBrand = {setBrand}
                />
                <div className='grid grid-cols-3 gap-5 p-5'>
                  {
                    filterProduct?.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))
                  }
                </div>

              </div>
            ) : (
              <div className='flex justify-center items-center h-[400px]'>
                <video muted autoPlay loop>
                  <source src={Loading} type='video/webm' />

                </video>
                
              </div>
            )
          }

        </div>
      </div>
    )
  }

  export default ProductsItem