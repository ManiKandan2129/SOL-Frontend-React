import React, { useContext } from 'react'
import './BottomNav.css'
import HomeIconOutline from '../../assets/home-black-outline.png'
import StarsIconOutline from '../../assets/stars-black-outline.png'
import HeartIconOutline from '../../assets/favourite-black.png'
import ShopIconOutline from '../../assets/shop-black-outline.png'
import BagIconOutline from '../../assets/bag-black-outline.png'
import { Context } from '../../ContextApi/Context'
import Badge from '@mui/material/Badge';
import { useMediaQuery } from '@mui/material';




function BottomNav() {

    const { isDrawerOpen, toggleDrawer } = useContext(Context);

  return (
    <div className='Bottom-Nav d-md-none'>
        <div className='nav-item'>
            <img src={HomeIconOutline} alt='Nav-img' className='bottom-icon-home'></img> 
            <button>Home</button>
        </div>
        <div className='nav-item'>
            <img src={StarsIconOutline} alt='Nav-img' className='bottom-icon-star'></img>
            <button>New</button>
        </div>
        <div className='nav-item'>
            <img src={ShopIconOutline} alt='Nav-img' className='bottom-icon-shop'></img>
            <button>Shop</button>
        </div>
        <div className='nav-item'>
            <img src={HeartIconOutline} alt='Nav-img' className='bottom-icon-heart'></img>
            <button>Wishlist</button>
        </div>
        <div className='nav-item' onClick={() => toggleDrawer(true)}>
            <Badge badgeContent={3} sx={{'& .MuiBadge-badge': {backgroundColor: 'black', color: 'white'}}}>
                <img src={BagIconOutline} alt='Nav-img' className='bottom-icon-bag'></img>
            </Badge>
            <button>Bag</button>
        </div>
    </div>
  )
}

export default BottomNav