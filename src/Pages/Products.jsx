import React, { useEffect, useState } from 'react'
import { ProductCard } from '../Components/ProductCard'
import axios from 'axios';
import Header from '../Components/Header';

const Products = () => {
    const [products, setProducts] = useState([]);
    console.log(products);
    

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then(res => setProducts(res.data.products))
      .catch(err => console.error(err));
  }, []);

  return (
    <>
    <Header />
    <div className='mt-5 p-5 d-flex flex-wrap justify-content-around gap-3'>
        {products.length>0?
        products.map((item,index)=>(
            <ProductCard key={index} item={item}/>
        ))
    : <h1 className='text-secondary'>No Products found</h1> }
    </div>
    </>
  )
}

export default Products