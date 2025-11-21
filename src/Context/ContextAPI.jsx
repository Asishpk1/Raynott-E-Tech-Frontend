import { createContext, useState } from "react"

export const ResponseContext = createContext()
const ContextAPI = ({children}) => {

    const [removeWishlistResponse,setRemoveWishlistResponse] = useState({})
    const [addWishlistResponse,setaddWishlistResponse] = useState({})
    const [removeCartResponse,setRemoveCartResponse] = useState({})
    const [addCartResponse,setaddCartResponse] = useState({})
  return (
    <>
    <ResponseContext.Provider value={{removeWishlistResponse,setRemoveWishlistResponse,addWishlistResponse,setaddWishlistResponse,removeCartResponse,setRemoveCartResponse,addCartResponse,setaddCartResponse}}>
        {children}
    </ResponseContext.Provider>
    </>
  )
}

export default ContextAPI