import React,{useContext,useState} from 'react'
import {useParams} from 'react-router-dom'
import {HelloContext} from './App';
function Products() {
    const{cart,setCart}=useContext(HelloContext)
    const[search,setSearch]=useState('');
    const[products,setProducts]=useState([
        {id:1,productName:"AC",price:50000,p_img:"https://tse2.mm.bing.net/th/id/OIP.errQJUuRIqXxhazbthZeegHaE7?pid=Api&P=0&h=180"},
        {id:2,productName:"Refrigerator",price:70000,p_img:"https://tse1.mm.bing.net/th/id/OIP.fVOkkMa1j3kNVU_q3fGcoAHaHa?pid=Api&P=0&h=180"},
        {id:3,productName:"Laptop",price:100000,p_img:"https://tse4.mm.bing.net/th/id/OIP.ydFGo_XoPbbWmTJb4mCEPgHaFS?pid=Api&P=0&h=180"},
        {id:4,productName:"Watch",price:5000,p_img:"https://tse4.mm.bing.net/th/id/OIP.jeMDSHZLTaBYjUFBQOs4yQHaHa?pid=Api&P=0&h=180"},
        {id:5,productName:"Waching Machine",price:40000,p_img:"https://tse2.mm.bing.net/th/id/OIP.YtP6te_hpRPhdYnB1ItkfgHaKS?pid=Api&P=0&h=180"},
    ])
    function addToCart(produce){
        setCart(previous=>[...previous,produce])
    }
    const filteredProducts=products.filter(
        (item)=>item.productName.toLowerCase().includes(search.toLowerCase())
    )
    return (
        <>
            <h1>Products</h1>
            <input
            type="text" 
            placeholder='Enter to Search the products' 
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
            />
            {
                filteredProducts.length===0?
                (<p>Product Unavailable</p>):(
                    <h1>Branded Products</h1>
                )
            }

            {products.length===0 ? (<p>No Products Available</p>):(
              <>
              <div id="products">
                {
                filteredProducts.map((v)=>(
                  <div key={v.id}>
                    <li>{v.productName}</li>
                    <li>{v.price}₹</li>
                    <img src={v.p_img} width="10%"/>
                    <button onClick={()=>addToCart(v)}>Add To Cart</button>
                  </div>
                ))
            }
            </div>
            {
                cart.length===0?(<p>No item Available in cart</p>):(
                    <>
                    <h1>CART ITEMS</h1>
                    {
                        cart.map((v)=>(
                            <div key={v.id}>
                                <h1>{v.productName}</h1>
                            </div>
                        ))
                    }
                </>)
            }
            </>
            )}
            </>
)
}
export default Products