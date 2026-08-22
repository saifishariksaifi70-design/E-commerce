
import './App.css'
import { BrowserRouter , Routes , Route } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Home from './Components/Routers/Home'
import ProductsItem from './Components/Routers/ProductsItem'
import About from './Components/Routers/About'
import Contact from './Components/Routers/Contact'
import Carts from './Components/Routers/Carts'
import Footer from './Components/Footer'
import productDetails from './Components/ProductDetails'

function App() {
 

  return (
    <>
     <BrowserRouter>
     <Navbar />
     <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/ProductsItem' element={<ProductsItem />} />
      <Route path='/About' element={<About />} />
      <Route path='/Contact' element={<Contact/>} />
      <Route path='/Carts' element={<Carts />} />
     </Routes>
     <Footer/>
     </BrowserRouter>
    </>
  )
}

export default App
