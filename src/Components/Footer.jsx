import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
     <>
    <div className='mt-sm-5 container-fluid footer bg-primary'>
        <div className='d-flex justify-content-around pt-4 row w-100 m-0 sec-section'>

        {/* Raynott Section   */}
        <div className='col-md-5 px-3 px-sm-0'>
           <Link className='text-decoration-none text-light' to={'/'}>
            <i style={{fontSize:'30px', fontWeight:'600'}} className="fa-brands fa-resolving"></i>
            <span className='ms-3' style={{fontSize:'30px', fontWeight:'600'}}>Raynott E Tech</span>
           </Link> <br /> <br />
            <p className='text-secondary m-0' style={{textAlign:'justify'}}>Your trusted destination for premium electronics and gadgets.</p>
            <p className='text-secondary' style={{textAlign:'justify'}}>Where innovation meets quality for all your smart essentials.</p>
        </div>

        {/* Shop Section */}
        <div className='col-md-1 mt-3 px-3 px-sm-0 text-light'>
            <h5 className='fw-bold'>Shop</h5>
            <Link className='text-secondary' style={{textDecoration:'none'}} to={'/'}>Home</Link> <br />
            <Link className='text-secondary' style={{textDecoration:'none'}} to={'/products'}>All Products</Link> <br />
            <Link className='text-secondary' style={{textDecoration:'none'}} to={'/wishlist'}>Wishlist</Link> <br />
            <Link className='text-secondary' style={{textDecoration:'none'}} to={'/cart'}>Cart</Link> <br />
        </div>

        {/* Support Section */}
        <div className='col-md-1 mt-3 px-3 px-sm-0'>
            <h5 className='fw-bold text-light'>Support</h5>
            <Link className='text-secondary' style={{textDecoration:'none'}} to={'/about'}>Privacy Policy</Link> <br />
            <Link className='text-secondary' style={{textDecoration:'none'}} to={'/about'}>FAQs</Link> <br />
            <Link className='text-secondary' style={{textDecoration:'none'}} to={'/about'}>Returns</Link> <br />
            <Link className='text-secondary' style={{textDecoration:'none'}} to={'/contact'}>Contact Us</Link>
        </div>
    </div>
    
    <p className='text-center w-100 p-0 m-0 text-secondary mt-5 pb-md-3'>Copyright &copy; 2025 <strong>Raynott</strong> | Designed by <strong>Asish</strong></p>
    </div>
    </>
  )
}

export default Footer