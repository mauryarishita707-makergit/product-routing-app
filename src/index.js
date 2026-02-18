import React from 'react';
import ReactDOM from 'react-dom/client';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import '../node_modules/bootstrap/dist/js/bootstrap.min.js'
import '../node_modules/bootstrap-icons/font/bootstrap-icons.min.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App.jsx';
import Home from './Components/Home.jsx';
import Product from './Components/Product.jsx';
import Contact from './Components/Contact.jsx';
import ProductDetails from './Components/ProductDetails.jsx';

let myRoutes=createBrowserRouter([
  {
    path:"/",
    element:<App/>,
    children:[
      {element:<Home/>,index:true},
      {path:"/product",element:<Product/>},
      {path:"/contact",element:<Contact/>},
      {path:"/product/:id",element:<ProductDetails/>}
    ]
  }
])

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
<RouterProvider router={myRoutes}/>
);

