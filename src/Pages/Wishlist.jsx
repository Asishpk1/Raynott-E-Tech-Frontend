
import { useContext, useEffect, useState } from 'react'
import { getWishlistAPI } from '../Service/allAPI'
import { ProductCard } from '../Components/ProductCard'
import Header from '../Components/Header'
import { ResponseContext } from '../Context/ContextAPI'

const Wishlist = () => {

    const [allWishlistItems,setAllWishlistItems] = useState([])
    const{removeWishlistResponse} = useContext(ResponseContext)

    useEffect(() => {
      allWishlist()
    }, [removeWishlistResponse])
    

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
  return (
   <>
    <Header />
    <div className='p-5'>
        <h1 className='mb-5 fw-bold text-center text-primary'>Wishlist</h1>
        <div className='d-flex justify-content-around gap-4 flex-wrap'>
            {allWishlistItems.length>0?
            allWishlistItems.map((item,index)=>(
                <ProductCard key={index} item={item} isWishlist/>
            ))
        :
        <h1 className='text-secondary'>No Products found</h1> }
        </div>
    </div>
   </>
  )
}

export default Wishlist