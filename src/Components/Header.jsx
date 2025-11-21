import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom'
import { ShoppingCart, Heart } from 'lucide-react';
import { useContext, useEffect, useState } from 'react';
import { ResponseContext } from '../Context/ContextAPI';
import { getCartAPI, getWishlistAPI } from '../Service/allAPI';

const Header = () => {
  
  const [allWishlistItems,setAllWishlistItems] = useState([])
  const [Cart,setCart] = useState([])
  const{removeWishlistResponse,addWishlistResponse,addCartResponse,removeCartResponse} = useContext(ResponseContext)
  
      useEffect(() => {
        allWishlist()
      }, [removeWishlistResponse,addWishlistResponse])
      
  
      const allWishlist = async () =>{
          try{
              const result = await getWishlistAPI()
              // console.log(result);
              if(result.status == 200){
                  setAllWishlistItems(result.data)
              }
              if(result.status == 401){
                  console.log(result.response.data);
                  
              }
              
          }
          catch(err){
              console.log(err);
              
          }
      }

      useEffect(() => {
            getCart()
          }, [addCartResponse,removeCartResponse])
          
      
          const getCart = async () =>{
              try{
                  const result = await getCartAPI()
                  // console.log(result);
                  if(result.status ==200){
                      setCart(result.data)
                  }
                  if(result.status==401){
                      console.log(result.response.data);
                      
                  }
                  
              }
              catch(err){
                  console.log(err);
                  
              }
          }
  return (
    <>
    <Navbar expand='lg' className='p-3 shadow bg-primary' >
      <Container>
        <Link to={'/'}  className='text-decoration-none'><Navbar.Brand className='fs-4 fw-bold'> <i className="fa-brands fa-resolving"></i> Raynott <span className=' fs-5'>E Tech</span></Navbar.Brand></Link>
        <Navbar.Toggle />
        <Navbar.Collapse className="justify-content-end">
          <Navbar.Text className=' d-flex justify-content-center gap-sm-5 gap-2 flex-wrap' style={{fontWeight:'500'}}>
            <Link to={'/wishlist'} className=' text-decoration-none '><Heart/>
            <span className="bg-danger rounded-pill px-2 fw-normal">{allWishlistItems.length}</span></Link>
            <Link to={'/cart'} className=' text-decoration-none '><ShoppingCart/><span className="bg-success rounded-pill px-2 fw-normal">{Cart.length}</span></Link>
            <Link to={'/products'} className='text-decoration-none opacity-75'>All Products</Link>
            <Link to={'/about'} className=' text-decoration-none  opacity-75'>About</Link>
            <Link to={'/contact'} className=' text-decoration-none  opacity-75'>Contact</Link>
          </Navbar.Text>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </>
  )
}

export default Header