import { useContext, useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './Pages/HomePage/Home'
import NavBar from './Pages/Navbar/NavBar'
import { ContextData } from './ContextApi/Context'
import SideMenu from './Components/SideMenu/SideMenu'
import Footer from './Components/Footer/Footer'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Routes, Route, useLocation } from 'react-router-dom'
import ProductPage from './Pages/ProductPage/ProductPage'
import BottomNav from './Components/BottomNav/BottomNav'
import OfferTab from './Components/OfferTab/OfferTab'
import AllProductsPage from './Pages/AllProductsPage/AllProductsPage'
import SearchPage from './Components/SearchPage/SearchPage'
import Wishlist from './Pages/Wishlist/Wishlist'
import ProfilePage from './Pages/ProfilePage/ProfilePage'
import AddressPage from './Pages/AddressPage/AddressPage'
import CartSideMenu from './Components/CartSideMenu/CartSideMenu'


function App() {

  const location = useLocation();

  const hideBottomNavOnPaths = ['/ProductPage',];
  const shouldHideBottomNav = hideBottomNavOnPaths.includes(location.pathname);


  return (
    <>
    <ContextData>   

        <OfferTab></OfferTab>
        <NavBar></NavBar>
        <SideMenu></SideMenu>
        <CartSideMenu></CartSideMenu>

        <div className="main-content">
          <Routes>
            <Route path='/' Component={Home} />
            <Route path='/ProductPage' Component={ProductPage} />
            <Route path="/Allproducts" Component={AllProductsPage} /> 
            <Route path="/Search" Component={SearchPage} /> //want to change it later for fast opening
            <Route path="/Wishlist" Component={Wishlist} />
            <Route path="/Profile" Component={ProfilePage} />
            <Route path="/Address" Component={AddressPage} />
          </Routes>
        </div>

        {!shouldHideBottomNav && <BottomNav />}
        
        <Footer></Footer> 
         
    </ContextData>
    </>
  )
}

export default App
