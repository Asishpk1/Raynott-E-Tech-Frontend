import {ToastContainer} from 'react-toastify'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'

import Footer from './Components/Footer'
import Products from './Pages/Products'
import Wishlist from './Pages/Wishlist'
import Cart from './Pages/Cart'
import About from './Pages/About'
import Contact from './Pages/Contact'


function App() {
  

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
  
  <ToastContainer
    position="top-center"
    autoClose={5000}
    hideProgressBar={false}
    newestOnTop={false}
    closeOnClick={false}
    rtl={false}
    pauseOnFocusLoss
    draggable
    pauseOnHover
    theme="colored"
  />

  

  <div style={{ flex: 1 }}>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/products' element={<Products/>} />
      <Route path='/wishlist' element={<Wishlist/>} />
      <Route path='/cart' element={<Cart/>} />
      <Route path='/about' element={<About/>} />
      <Route path='/contact' element={<Contact/>} />
    </Routes>
  </div>

  <Footer />

</div>
  )
}

export default App
