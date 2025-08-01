import React from 'react'
import data from '../Data'
import { useParams } from 'react-router-dom'
import './detail.css'

function Detail() {
    const { abc } = useParams()
    const prod = data.find((d1) => {
        return d1.name === abc
    })


    return (
        <div className='detailmain'>
            <div className='detail1'>
                <img src={prod.image} alt={prod.title} />
                <div className='detail2'>
                    <h1>{prod.name}</h1>
                    <h1>{prod.price}</h1>
                    <h1>{prod.Details}</h1>
                </div>
            </div>
        </div>
    )
}

export default Detail
