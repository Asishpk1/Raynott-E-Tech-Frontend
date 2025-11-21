import Card from 'react-bootstrap/Card';
import { ShoppingCart, Heart } from 'lucide-react';
import { addCartAPI, addWishlistAPI, deleteWishlistAPI } from '../Service/allAPI';
import { toast } from 'react-toastify';
import { Button } from 'bootstrap';
import { useContext } from 'react';
import { ResponseContext } from '../Context/ContextAPI';

export const ProductCard = ({ item,isWishlist }) => {

    const {setRemoveWishlistResponse,setaddWishlistResponse,setaddCartResponse} = useContext(ResponseContext)

    const productImage = item?.image || item?.images?.[0] || item?.thumbnail
    

    const addToWishlist = async() =>{
        try{
            const result = await addWishlistAPI(item)
            console.log(result);
            if(result.status==200){
                toast.success(`${result.data.title} added to Wishlist`)
                setaddWishlistResponse(result)
            }
            if(result.status == 401){
                toast.warning(`${result.response.data}`)
            }
            
        }
        catch(err){
            console.log(err);
            
        }
    }

    const deleteFromWishlist = async(id) =>{
        try{
            const result = await deleteWishlistAPI(id)
            console.log(result);
            if(result.status ==200){
                setRemoveWishlistResponse(result)
                toast.success(`${result.data.title} deleted from Wishlist`)
            }
            if(result.status == 401){
                console.log(result.response.data);
                
            }
            
        }
        catch(err){
            console.log(err);
            
        }
    }

    const addToCart = async (reqBody)=>{
        try{
            const result = await addCartAPI(reqBody)
            console.log(result);
            if(result.status == 200){
                toast.success(`${result.data.title} added to Cart`)
                setaddCartResponse(result)
            }
            if(result.status == 401){
                toast.warning(result.response.data)
            }
            
        }
        catch(err){
            console.log(err);
            
        }
    }
    return (
        <div>
            <Card className='p-2' bg='primary' style={{ width: '16rem', backgroundColor: 'rgba(20, 28, 43,0.8)', border: 'solid 3px rgba(192, 147, 251, 0.2)', borderRadius: '30px' }}>
                <Card.Img variant="top" src={productImage} className='w-100' />
                <Card.Body className='py-0'>
                    <Card.Title className='d-flex align-items-center justify-content-between m-0'>
                        <span className='text-truncate'>{item?.title}</span>
                        {isWishlist?
                        <button onClick={()=>deleteFromWishlist(item._id)} className='btn'><i className='fa-solid fa-heart-circle-minus'></i></button> 
                    :<button onClick={addToWishlist} className='btn'><Heart /></button>}
                    </Card.Title>
                    <Card.Text>
                        ⭐ {item?.rating} <span className='opacity-50'>(2847 reviews)</span>

                    </Card.Text>
                    <div className='d-flex align-items-center justify-content-between'>
                        <div className='d-flex align-items-center gap-2'>
                            <h4 className='m-0' style={{ color: 'rgba(163, 127, 211, 1)' }}>${item?.price}</h4>
                            <h6 className=' opacity-50 fw-light m-0'>{item?.discountPercentage
                            }% off</h6>
                        </div>
                        <button onClick={()=>addToCart(item)} className='btn rounded-4' style={{ background: "radial-gradient(circle at 30% 40%, rgba(255, 255, 255, 0.15), transparent 60%), linear-gradient(90deg, #7032f5ff 0%, #5726e7ff 100%)" }}><ShoppingCart /></button>
                    </div>
                </Card.Body>
            </Card>
        </div>
    )
}
