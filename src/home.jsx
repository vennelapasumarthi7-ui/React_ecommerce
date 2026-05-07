import React from 'react'
import { useNavigate } from 'react-router-dom'
function Home(){
    const navigate=useNavigate()
 return (
<div>Home
    <p>welcome to bokka thokka</p>
    <button onClick={()=>{navigate('/Contact')}}>customer/support</button>
</div>
    )
   
}


export default Home