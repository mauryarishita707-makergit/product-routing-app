import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function ProductDetails() 
{
  let parametersInURL=useParams()
  console.log(parametersInURL); //id:'1'
  let[product,setProduct]=useState(null)
  useEffect(()=>{
    async function fetchProductById()
    {
        let responseObject=await fetch(`https://dummyjson.com/products/${parametersInURL.id}`)
        let data=await responseObject.json()
        console.log(data);
        setProduct(data)  
    }
    fetchProductById()
  },[])
 
    return (
      <>
        {
        product===null?"Loading...": 
        <div className='container'>
            <div className='row'>
                <div className='col-8'>
                    <div class="card" style={{width:"18rem"}}>
                        <img src={product.thumbnail} class="card-img-top" alt="..."/>
                        <div class="card-body">
                            <h5 class="card-title">Card title</h5>
                            <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                            <a href="#" class="btn btn-primary">Go somewhere</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        }
    </>
  )
}

//code for github