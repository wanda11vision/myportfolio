import React, { useState } from 'react'
import Data from '../Data'
import Nav from './Nav'
import './home.css'
import { NavLink } from 'react-router-dom'

function Home({ addcart }) {

  let [search, setsearch] = useState('')

  let d123 = Data.filter((d) => {
    return d.name.includes(search)                     
    
    // data  search karine shodhvanu hoy ta filter no use karvanu & return ma includes no
  })


  return (
    <div className='main'>
      <Nav />
      <input placeholder='Search...' onChange={(x) => setsearch(x.target.value)} />
      <div className='hom1'>

        {
          d123.map((d)=>{
            if(search!==''){
              return (
                <NavLink className='card' to={`/detail/${d.name}`}>
                  <img src={d.image} alt={d.title} />
                  <h1>{d.name}</h1>
                  <h1>${d.price}</h1>
                  <button onClick={() => addcart(d)}>Add to Cart</button>
                </NavLink>
              )
            }
            return null;
          })
        }

        {
          Data.map((d) => {
            if(search ===''){
              return (
                <NavLink className='card' to={`/detail/${d.name}`}>
                  <img src={d.image} alt={d.title} />
                  <h1>{d.name}</h1>
                  <h1>$ {d.price}</h1>
                  <button onClick={() => addcart(d)}>Add to Cart</button>
  
  
                </NavLink>
              )
            }
            return null;
          })
        }
      </div>

    </div>
  )
}

export default Home
