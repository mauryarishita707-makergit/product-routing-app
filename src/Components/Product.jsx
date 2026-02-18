import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Product() 
{
  let [products, setProducts]=useState(null)
  useEffect(()=>
  {
    async function fetchData()
    {
      let responseObject=await fetch("https://dummyjson.com/products")
      let data=await responseObject.json()
      setProducts(data.products)
    }
    fetchData()
  },[]) 
 
 
  return (
    <div className='container'>
      <div className='row'>
            {/* {products && products.map(()=>{})} */}
            {products===null? "Loading...": products.map((product)=>
              {
                return(
                  <div className='col-3 mb-3'>
                    <div className="card" style={{width:"15rem"}}>
                      <img src={product.thumbnail} className="card-img-top" alt="..." style={{height:"200px",width:"200px"}}/>
                      <div className="card-body">
                        <h5 className="card-title">{product.title.slice(0,20)}</h5>
                        <p className="card-text">{product.description.slice(0,100)}...</p>
                        <Link to={`/product/${product.id}`} className="btn btn-primary w-100">View More</Link>
                      </div>
                    </div>
                  </div>
                )
              })}
        </div>
    </div>
  )
}
