
import React, { useState } from 'react'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import Home from './pages/Home'
import Cart from './pages/Cart'
import Detail from './pages/Detail'

function App() {

  const [kart,setkart]=useState([])

  let addcart = (x)=>{
    setkart((p)=>[...p,x])
  }


  let a = createBrowserRouter([
    {
      path:'/',
      element:<Home addcart={addcart}/>
    },
    {
      path:'/cart',
      element:<Cart c={kart}/>
    },
    {
      path:'/detail/:abc',
      element:<Detail/>
    }
    ])
  return (
    <div>
      <RouterProvider router={a}/>
    </div>
  )
}

export default App
