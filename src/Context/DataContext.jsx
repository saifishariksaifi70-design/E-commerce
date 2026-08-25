import { createContext, useState } from "react";
import axios from 'axios'
import toast from 'react-hot-toast'

export const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([]);

  // fecth All Products
  const fecthAllProducts = async() =>{
    try{
      const res = await axios.get(
        
        `https://api.escuelajs.co/api/v1/products`)
        
        
        setProducts(res.data);
        
      }
    catch (error) {
      console.log(error)
    }
  }

  const addToCart = (product) => {
    const existingProduct = cart.find(
      (item)=>item.id === product.id
      
    );
    
    if(existingProduct){
      toast.Error('Product Already Add !')
    
      return;

    }else {
      setCart([
        ...cart,
        {...product, qty:1}
      ])
      toast.success('Product Added Successfully !')
    }

  }
  const increaseQty = (id)=> {
    setCart(
      cart.map((item)=>
      item.id === id ?
      {...item , qty : item.qty + 1} :
      item
      )
    )

  }
  const decreaseQty = (id)=> {
    setCart(
      cart.map((item)=>
      item.id === id ?
      {...item , qty : item.qty - 1} :
      item
      )
      .filter((item)=>item.qty > 0)
    )

  }
  const deleteCart = (id) => {
    const updateCart = cart.filter((item)=>item.id !== id)
    setCart(updateCart);

  }



  return <DataContext.Provider value={{products, 
  setProducts, 
  fecthAllProducts,
  cart,
  addToCart,
  increaseQty,
  decreaseQty,
  deleteCart}}>
      {children}
  </DataContext.Provider>
}