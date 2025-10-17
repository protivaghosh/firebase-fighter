import React from 'react';
import { createBrowserRouter } from "react-router";
import Home from '../Home/Home';
import Homepage from '../Pages/HomePage';
import AboutUs from '../Pages/AboutUs';
import Profile from '../Pages/Profile';

const Router =createBrowserRouter([
    {
        path: "/",
        element:<Home></Home>,
        children:[
            {
                path:"/",
                element:<Homepage></Homepage>
            },
            {
                path:"/about-us",
                element:<AboutUs></AboutUs>
            },
            {
                path:"/profile",
                element:<Profile></Profile>
            }
        ]
    }
]);
   



export default Router;