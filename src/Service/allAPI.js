import commonAPI from "./commonAPI"
import SERVER_URL from "./serverUrl"


//API Call for adding to Wishlist
export const addWishlistAPI = async (reqBody)=>{
    return await commonAPI('POST',`${SERVER_URL}/add-wishlist`,reqBody)
}

//API Call for getting Wishlist Products
export const getWishlistAPI = async ()=>{
    return await commonAPI('GET',`${SERVER_URL}/get-wishlist`,{})
}

//API Call for Deleteing Wishlist Products
export const deleteWishlistAPI = async (id)=>{
    return await commonAPI('DELETE',`${SERVER_URL}/delete-wishlist/${id}`,{})
}

//API Call for adding to Cart
export const addCartAPI = async (reqBody)=>{
    return await commonAPI('POST',`${SERVER_URL}/add-cart`,reqBody)
}

//API Call for getting Cart
export const getCartAPI = async ()=>{
    return await commonAPI('GET',`${SERVER_URL}/get-cart`,{})
}

//API Call for Deleteing Cart Products
export const deleteCartAPI = async (id)=>{
    return await commonAPI('DELETE',`${SERVER_URL}/delete-cart/${id}`,{})
}

//API Call for Clearing Cart Products
export const clearCartAPI = async ()=>{
    return await commonAPI('DELETE',`${SERVER_URL}/empty-cart/`,{})
}