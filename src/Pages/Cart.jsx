import { Link, useNavigate } from 'react-router-dom'
import Header from '../Components/Header'
import { Button } from 'react-bootstrap'
import { Card, Table } from 'react-bootstrap'
import { useContext, useEffect, useState } from 'react'
import { clearCartAPI, deleteCartAPI, getCartAPI } from '../Service/allAPI'
import { toast } from 'react-toastify'
import { ResponseContext } from '../Context/ContextAPI'

const Cart = () => {


    const{setRemoveCartResponse} = useContext(ResponseContext)
    const [Cart,setCart] = useState([])
    console.log(Cart);

    const navigate = useNavigate()
    

    useEffect(() => {
      getCart()
    }, [])
    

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

    const deleteFromCart = async(id) =>{
            try{
                const result = await deleteCartAPI(id)
                console.log(result);
                if(result.status ==200){
                    getCart()
                    toast.success(`${result.data.title} deleted from Cart`)
                    setRemoveCartResponse(result)
                }
                if(result.status == 401){
                    console.log(result.response.data);
                    
                }
                
            }
            catch(err){
                console.log(err);
                
            }
        }

        const cleanCart = async() =>{
            try{
                const result = await clearCartAPI()
                console.log(result);
                if(result.status ==200){
                    getCart()
                    toast.success("Cart Cleared")
                }
                if(result.status == 401){
                    console.log(result.response.data);
                    
                }
                
            }
            catch(err){
                console.log(err);
                
            }
        }

        const handleCheckout = async () =>{
            try{
                const result = await clearCartAPI()
                if(result.status ==200){
                    getCart()
                    toast.success("Your Order have been Placed ! Thankyou for Shopping With Us")
                    setTimeout(() => {
                        navigate('/products')
                    }, 2000);
                }
                if(result.status == 401){
                    console.log(err);
                    
                }
            }
            catch(err){
                console.log(err);
            }
            
        }
  return (
    <>
          <Header />
      <div className='p-sm-5 p-2'>
        {Cart.length > 0 ?
          <div>
            <h1 className='mb-sm-3 text-primary fw-bold'>Cart Summary</h1>

            <div>
              <div className='row p-4 p-md-0 w-100 ms-1'>

                {/* Cart products table */}
                <div className='col-sm-8 p-4 border border-5 border-primary shadow' style={{ borderRadius: '30px'}}>

                  <Table responsive="md" className='align-middle '>
                    <thead>
                      <tr>
                        <th>Sl.no</th>
                        <th>Item</th>
                        <th>Preview</th>
                        <th>Price</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {Cart.map((product, Index) =>
                        <tr key={Index} className='text-nowrap'>
                          <td>{Index + 1}</td>
                          <td>{product?.title}</td>
                          <td><img src={product?.image} style={{ width: '45px' }} alt="" className='ms-2' /></td>
                          <td>${product?.price} </td>
                          <td onClick={()=>deleteFromCart(product._id)}><button className='btn text-primary'><i className="fa-solid fa-trash"></i></button></td>

                        </tr>
                      )}
                    </tbody>
                  </Table>

                  {/* Cart Buttons */}
                  <div className='text-end mt-1 mt-sm-0'>
                    <Button onClick={cleanCart} className='btn rounded-pill  py-2 px-3 border-0 get shadow fw-bold'>EMPTY CART</Button>
                    
                    <Link to={'/products'}><Button  className='btn rounded-pill ms-2 py-2 px-3 border border-3 border-primary shadow bg-transparent'>SHOP MORE</Button></Link>
                  </div>
                </div>

                {/* Checkout Section */}
                <div className='col-sm-4 my-3 my-sm-0 '>
                  <Card className=' p-2 border border-5 border-primary shadow' style={{ borderRadius: '30px'}}>
                    <Card.Body>
                      <Card.Title style={{ fontWeight: '500' }}>Total Items : <span>{Cart.length}</span></Card.Title>
                      <Card.Title> Total Amount : <span>$ {Cart.reduce((a, b) => a + b.price, 0).toFixed(2)}</span></Card.Title>
                      <Button onClick={handleCheckout} className='w-100 btn rounded-pill  py-2 px-3 border-0 shadow fw-bold'>CHECKOUT</Button>
                    </Card.Body>
                  </Card>
                </div>

              </div>
            </div>
          </div>
          :
          // Empty Cart preview
          <div className='d-flex flex-column align-items-center w-100 mb-4'>
            <h4 className='text-primary fw-bold'>Your Cart is empty</h4>
            <Link to={'/products'}><Button className='btn rounded-pill fw-bold  py-2 px-4 border-0  shadow mt-sm-2 mt-0'>Shop Products</Button></Link>
          </div>

        }
      </div>
    </>
  )
}

export default Cart