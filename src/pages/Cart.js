import React from 'react'
import Nav from './Nav'
import './cart.css'

function Cart({ c }) {
    return (
        <div className='cartmain'>
            <Nav />
            <div className='cart1'>
            {
                c.map((d) => {
                        return (
                            <div className='cartcard'>
                                <img src={d.image} alt={d.title}/>
                                <h1>{d.name}</h1>
                                <h1>{d.price}</h1>
                                <button>Buy Now</button>
                            </div>
                        )
                    }
                )
            }
            </div>  
        </div>
    )
}

export default Cart
