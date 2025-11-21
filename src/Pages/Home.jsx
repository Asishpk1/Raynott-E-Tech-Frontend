import { Search, ShoppingCart, User, Menu, X, ChevronRight, Star, Heart, Truck, Shield, Headphones, CreditCard, ArrowRight, Smartphone, Laptop, Watch, Speaker, Camera, Gamepad2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../Components/Header';

const Home = () => {
  return (
    <>
    <Header />
      <div>


        {/* First Section */}
        <div className="hero-gradient p-5">
          <button className='p-2 px-3 my-5 border-0' style={{ backgroundColor: 'rgb(255,255,255,0.2)', borderRadius: '40px' }}>
            ✨ Limited Time Offer
          </button>
          <h1 className='fw-bold blink-fade'>Winter Sale</h1>
          <h4 className='fw-normal opacity-75'>Up to 40% off on selected items</h4>
          <div className='d-flex gap-4 mb-5'>
            <Link to={'/products'}><button className='btn btn-light p-3 px-5 mt-4 scale-pulse' style={{ borderRadius: '40px', fontWeight: '500',color:'rgba(154, 88, 240, 1)' }}>Explore <i className='fa-solid fa-arrow-right'></i></button></Link>
            <Link to={'/about'}>
            <button className='btn border border-3 border-light border-opacity-25 p-3 px-5 mt-4' style={{ borderRadius: '40px', fontWeight: '500' }}>Learn More</button></Link>
          </div>
          <p className='text-center'>🎉 Free shipping on orders over $99 | Use code RAYNOTT20 for 20% off</p>
        </div>

        {/* Second Section */}
        <div className='d-flex align-items-center justify-content-center container-fluid p-0'>
          <div className='row w-50 d-flex align-items-center justify-content-center bg-primary p-4 mt-5' style={{borderRadius:'50px',border:'solid 3px rgba(192, 147, 251, 0.4)'}}>
            <div className="col-md-5 d-flex flex-column gap-4">
              <div className='gap-3 d-flex align-items-center'>
                <div className='p-3 rounded-4' style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}><Truck style={{ color: 'rgba(192, 147, 251, 1)' }} /></div>
                <div className='d-flex flex-column'>
                  <span className='fw-bold'>Free Shipping</span>
                  <span className='fw-light' style={{ fontSize: '14px' }}>On orders over $99</span>
                </div>
              </div>
              <div className='gap-3 d-flex align-items-center'>
                <div className='p-3 rounded-4' style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}><Headphones style={{ color: 'rgba(192, 147, 251, 1)' }} /></div>
                <div className='d-flex flex-column'>
                  <span className='fw-bold'>24/7 Support</span>
                  <span className='fw-light' style={{ fontSize: '14px' }}>Dedicated Support</span>
                </div>
              </div>
            </div>
            <div className="col-md-4 d-flex flex-column gap-4">
              <div className='gap-3 d-flex align-items-center'>
                <div className='p-3 rounded-4' style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}><Shield style={{ color: 'rgba(192, 147, 251, 1)' }} /></div>
                <div className='d-flex flex-column'>
                  <span className='fw-bold'>Secure Payment</span>
                  <span className='fw-light' style={{ fontSize: '14px' }}>100% Protected</span>
                </div>
              </div>
              <div className='gap-3 d-flex align-items-center'>
                <div className='p-3 rounded-4' style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}><CreditCard style={{ color: 'rgba(192, 147, 251, 1)' }} /></div>
                <div className='d-flex flex-column'>
                  <span className='fw-bold'>Easy Returns</span>
                  <span className='fw-light' style={{ fontSize: '14px' }}>30-day returns</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Third Section */}
        <div className='mt-5 p-5'>
          <h2 className='fw-bold text-center'>Shop by Category</h2>
          <Link to={'/products'} className='text-decoration-none'><h6 className='text-center' style={{ color: 'rgba(192, 147, 251, 1)' }}>View All <i className='fa-solid fa-angle-right'></i></h6></Link>
          <div className='row d-flex flex-wrap gap-4 justify-content-center mt-md-5'>
            <div className='col-md-3 p-4 rounded-5' style={{
              background: "radial-gradient(circle at 30% 40%, rgba(255, 255, 255, 0.15), transparent 60%), linear-gradient(90deg, #328df5ff 0%, #21aee2ff 40%, #38aef2ff 100%)"
            }}>
              <Link to={'/products'} className='text-light'><Smartphone size={40} /></Link>
              <h5 className='m-0 mt-2' style={{fontSize:'16px'}}>Smartphones</h5>
              <span className='fw-light' style={{fontSize:'13px'}}>250+ Products</span>
            </div>
            <div className='col-md-3 p-4 rounded-5' style={{
              background: "radial-gradient(circle at 30% 40%, rgba(255, 255, 255, 0.15), transparent 60%), linear-gradient(90deg, #d532f5ff 0%, #b221e2ff 40%, #a816d8ff 100%)"
            }}>
              <Link to={'/products'} className='text-light'><Laptop size={40} /></Link>
              <h5 className='m-0 mt-2' style={{fontSize:'16px'}}>Laptops</h5>
              <span className='fw-light' style={{fontSize:'13px'}}>180+ Products</span>
            </div>
            <div className='col-md-3 p-4 rounded-5' style={{
              background: "radial-gradient(circle at 30% 40%, rgba(255, 255, 255, 0.15), transparent 60%), linear-gradient(90deg, #0ccf84ff 0%, #21e285ff 40%, #1fdd7bff 100%)"
            }}>
              <Link to={'/products'} className='text-light'><Watch size={40} /></Link>
              <h5 className='m-0 mt-2' style={{fontSize:'16px'}}>Smartwatches</h5>
              <span className='fw-light' style={{fontSize:'13px'}}>120+ Products</span>
            </div>
            <div className='col-md-3 p-4 rounded-5' style={{
              background: "radial-gradient(circle at 30% 40%, rgba(255, 255, 255, 0.15), transparent 60%), linear-gradient(90deg, #fa811eff 0%, #e29230ff 40%, #e19b39ff 100%)"
            }}>
              <Link to={'/products'} className='text-light'><Speaker size={40} /></Link>
              <h5 className='m-0 mt-2' style={{fontSize:'16px'}}>Audio</h5>
              <span className='fw-light' style={{fontSize:'13px'}}>300+ Products</span>
            </div>
            <div className='col-md-3 p-4 rounded-5' style={{
              background: "radial-gradient(circle at 30% 40%, rgba(255, 255, 255, 0.15), transparent 60%), linear-gradient(90deg, #f53260ff 0%, #e22148ff 40%, #f2384bff 100%)"
            }}>
              <Link to={'/products'} className='text-light'><Camera size={40} /></Link>
              <h5 className='m-0 mt-2' style={{fontSize:'16px'}}>Cameras</h5>
              <span className='fw-light' style={{fontSize:'13px'}}>90+ Products</span>
            </div>
            <div className='col-md-3 p-4 rounded-5' style={{
              background: "radial-gradient(circle at 30% 40%, rgba(255, 255, 255, 0.15), transparent 60%), linear-gradient(90deg, #7032f5ff 0%, #4b21e2ff 40%, #6638f2ff 100%)"
            }}>
              <Link to={'/products'} className='text-light'><Gamepad2 size={40} /></Link>
              <h5 className='m-0 mt-2' style={{fontSize:'16px'}}>Gaming</h5>
              <span className='fw-light' style={{fontSize:'13px'}}>200+ Products</span>
            </div>

          </div>
        </div>

        {/* Fourth Section */}
        <div className='d-flex justify-content-center mt-md-5 mb-5'>
          <div className='p-5' style={{background: "radial-gradient(circle at 30% 40%, rgba(255, 255, 255, 0.15), transparent 60%), linear-gradient(90deg, #7032f5ff 0%, #4b21e2ff 40%, #6638f2ff 100%)",width:'90%',borderRadius:'40px'}}>
            <h2>Stay in the loop</h2>
            <p>Subscribe for exclusive deals, new arrivals, and tech news</p>
            <div className='d-flex gap-4 justify-content-center'>
              <input type="text" className='form-control w-25' placeholder='Enter your Email' style={{border:'solid 2px rgb(255,255,255,0.3)',borderRadius:'30px',fontWeight:'500',backgroundColor:'rgb(255,255,255,0.1)'}}/>
              <button className='btn btn-light p-3 px-5' style={{ borderRadius: '40px', fontWeight: '500',color:'rgba(88, 81, 227, 1)' }}>Subscribe</button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home