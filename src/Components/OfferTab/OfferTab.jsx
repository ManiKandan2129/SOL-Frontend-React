import React, { useEffect, useState } from 'react'
import './OfferTab.css'
import { useContext } from 'react';
import { Context } from '../../ContextApi/Context';

function OfferTab() {

    const { setNavBarTop } = useContext(Context);

    const [showOfferNav, setShowOfferNav] = useState(true);
    const [currentOfferIndex, setCurrentOfferIndex] = useState(0);
    const offers = [
        "🚀 Free Shipping on orders over $50!",
        "🎉 Buy 2 Get 1 Free on select items!",
        "⚡ Flash Sale: Up to 50% off!"
    ];


    useEffect(()=>{
        const handleScroll = ()=>{
          if(window.scrollY > 0){
            setShowOfferNav(false);
            setNavBarTop(0);
          } else {
            setShowOfferNav(true);
            setNavBarTop(28);
          }
        }
    
        window.addEventListener('scroll', handleScroll);
        return () =>{
          window.addEventListener('scroll', handleScroll);
        }
      },[])
    
      useEffect(() => {
        const interval = setInterval(() => {
          setCurrentOfferIndex((prevIndex) => (prevIndex + 1) % offers.length);
        }, 3000); // Change offer every 3 seconds
    
        return () => clearInterval(interval);
      }, [offers.length]);


  return (
    <>
        {showOfferNav && (
            <div className="offers-bar">
              {offers.map((offer, index) => (
                <div
                  key={index}
                  className={`offer-item ${index === currentOfferIndex ? 'visible' : ''}`}
                >
                  {offer}
                </div>
              ))}
            </div>
          )}

    </>
  )
}

export default OfferTab