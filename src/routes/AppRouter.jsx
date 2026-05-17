import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Form from '../pages/Form'
import Home from '../pages/Home'
import Login from '../pages/Login'
import Result from '../pages/Result'

export const router=createBrowserRouter([
    {
        path:"/form",
        element:<Form/>
    },
    {
        path:"/",
        element:<Home/>
    },
    {
        path:"/login",
        element:<Login/>
    },
    {
        path:"/result",
        element:<Result/>
    }
])