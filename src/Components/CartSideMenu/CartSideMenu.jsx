import React, { useContext, useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import { Context } from '../../ContextApi/Context';
import { useMediaQuery } from '@mui/material';
import './CartsideMenu.css'; 
import CloseIcon from '@mui/icons-material/Close';
import cartImage1 from '../../assets/cart-image1.webp';
import cartImage2 from '../../assets/cart-image2.webp';  
import cartImage3 from '../../assets/cart-image3.webp';
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';

function CartSideMenu() {

  const { isDrawerOpen, toggleDrawer } = useContext(Context);
  const isMobile = useMediaQuery('(max-width:600px)');
  const [quantity, setQuantity] = useState(1);


  const handleIncrease = () => {
        setQuantity(quantity + 1);
    };

    const handleDecrease = () => {
        if (quantity > 1) {
            setQuantity(quantity - 1);
        }
    };

    useEffect(() => {
        if (isDrawerOpen) {
          document.body.style.overflow = 'hidden'; // Disable scrolling
          document.body.style.position = 'fixed'; // Lock the scroll position
          document.body.style.width = '100%'; // Maintain the width
        } else {
          document.body.style.overflow = ''; // Enable scrolling
          document.body.style.position = ''; // Reset position
        }
    
        // Cleanup function to reset styles
        return () => {
          document.body.style.overflow = ''; // Ensure styles are reset on unmount
          document.body.style.position = '';
        };
    }, [isDrawerOpen]);
    
  

  return (
    <div>
      <Drawer
        anchor="right"
        open={isDrawerOpen}
        onClose={() => toggleDrawer(false)} >
        <Box
          sx={{ width: isMobile ? '90vw' : 400 }}
          role="presentation"
          onKeyDown={() => toggleDrawer(false)} >
          <div className="cart-menu-header">
            <h3>BAG</h3>
            <CloseIcon className='b-Close-icon' sx={{ fontSize: 30 }} onClick={() => toggleDrawer(false)}></CloseIcon>
          </div>

          <hr className="cart-menu-divider" />

          <div className="cart-item-container">

            <div className="b-cart-card">
                <img src={cartImage1} alt='cart-img' className='b-cart-image'></img>
                <div className="b-card-content">
                    <h5>Poloshique Cream Plain Polo T-Shirt</h5>
                    <p>Color : <span>Creame</span></p>
                    <p>Size : <span>L</span></p>
                    <p className="b-price">INR 1,999</p>
                    <div className="quantity-selector d-flex align-items-center">
                      <button className="btn btn-dark"
                        onClick={handleDecrease}
                        disabled={quantity <= 1}><RemoveIcon sx={{ fontSize: 16 }}/></button>
                        <input 
                        type="text" 
                        className="form-control text-center mx-2 qty-field" 
                        value={quantity} 
                        readOnly 
                        />
                        <button 
                        className="btn btn-dark" 
                        onClick={handleIncrease}><AddIcon sx={{ fontSize: 16 }}/></button>
                    </div> 
                </div>
            </div>

            <div className="b-cart-card">
                <img src={cartImage2} alt='cart-img' className='b-cart-image'></img>
                <div className="b-card-content">
                    <h5>Embrace Change Pink Oversized T-Shirt</h5>
                    <p>Color : <span>Pink</span></p>
                    <p>Size : <span>L</span></p>
                    <p className="b-price">INR 1,299</p>
                    <div className="quantity-selector d-flex align-items-center">
                      <button className="btn btn-dark"
                        onClick={handleDecrease}
                        disabled={quantity <= 1}><RemoveIcon sx={{ fontSize: 16 }}/></button>
                        <input 
                        type="text" 
                        className="form-control text-center mx-2 qty-field" 
                        value={quantity} 
                        readOnly 
                        />
                        <button 
                        className="btn btn-dark" 
                        onClick={handleIncrease}><AddIcon sx={{ fontSize: 16 }}/></button>
                    </div> 
                </div>
            </div>

            <div className="b-cart-card">
                <img src={cartImage3} alt='cart-img' className='b-cart-image'></img>
                <div className="b-card-content">
                    <h5>Black Stitchless Polo T-Shirt</h5>
                    <p>Color : <span>Black</span></p>
                    <p>Size : <span>L</span></p>
                    <p className="b-price">INR 999</p>
                    <div className="quantity-selector d-flex align-items-center">
                      <button className="btn btn-dark"
                        onClick={handleDecrease}
                        disabled={quantity <= 1}><RemoveIcon sx={{ fontSize: 16 }}/></button>
                        <input 
                        type="text" 
                        className="form-control text-center mx-2 qty-field" 
                        value={quantity} 
                        readOnly 
                        />
                        <button 
                        className="btn btn-dark" 
                        onClick={handleIncrease}><AddIcon sx={{ fontSize: 16 }}/></button>
                    </div> 
                </div>
            </div>

            

            

          </div>

          <div className="b-total-container">
            <div className="b-header">
                <h5>SUBTOTAL</h5>
                <h5>INR 4,199</h5>
            </div>
            <p>Shipping, taxes, and discount codes calculated at checkout.</p>
            <button className="btn btn-dark">PROCEED TO CHECKOUT</button>
          </div>
          
        </Box>
      </Drawer>
    </div>
  );
}

export default CartSideMenu;
