import React, { useState } from 'react'
import './Wishlist.css'
import wishimage1 from './../../assets/wishlist-image1.avif'
import Form from 'react-bootstrap/Form';
import { useSwipeable } from 'react-swipeable';
import coins from './../../assets/coins-solid.svg';
import heart from './../../assets/heart-solid.svg';
import info from './../../assets/circle-info-solid.svg';
import user from './../../assets/user-solid.svg';
import address from './../../assets/address-book-solid.svg';
import shirt from './../../assets/shirt-solid.svg';
import eye from './../../assets/eye-solid.svg';
import userGroup from './../../assets/user-group-solid.svg';
import { useNavigate } from 'react-router-dom';


function Wishlist() {

    const [index, setIndex] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const Navigate = useNavigate();


  // Data for swiping contents
  const swipeContents = [
    "My Profile",
    "Delivery Address",
    "My Orders",
    "My Credits",
    "How To Earn",
    "How To Spend",
    "My Wishlist",
    "Recently Viewed",
    "Refer a Friend",
    "Change Password",
    "Logout"
  ];

  const swipeIcons = [
    user,
    address,
    shirt,
    coins,
    info,
    info,
    heart,
    eye,
    userGroup,
    user, // Assuming Change Password and Logout can share the user icon, update as needed
    user
  ];

  const chunkArray = (array, size) => {
    const result = [];
    for (let i = 0; i < array.length; i += size) {
      result.push(array.slice(i, i + size));
    }
    return result;
  };

  // Chunk the swipeContents array into sets of 3
  const chunkedContents = chunkArray(swipeContents, 3);
  const chunkedIcons = chunkArray(swipeIcons, 3);


  const handleSwipe = (direction) => {
    if (direction === 'left') {
      setIndex((prevIndex) => (prevIndex + 1) % chunkedContents.length);
    } else if (direction === 'right') {
      setIndex((prevIndex) => (prevIndex - 1 + chunkedContents.length) % chunkedContents.length);
    }
  };

  const swipeHandlers = useSwipeable({
    onSwipedLeft: () => handleSwipe('left'),
    onSwipedRight: () => handleSwipe('right'),
  });

  const handleProfilePage = ()=> {
    Navigate('/Profile')
  }

    const handleIncrease = () => {
        setQuantity(quantity + 1);
    };

    const handleDecrease = () => {
        if (quantity > 1) {
            setQuantity(quantity - 1);
        }
    };


  return (
    <>
        <div className="container-fluid">
            <div className="row d-flex w-row-1">
                <div className="col-12 col-md-3 d-flex justify-content-end">

                    <div className="wishlist-profile-container">
                        <div className="w-profile-head">
                            <div className="w-profile">
                                <span>GV</span>
                            </div>
                            <div className="w-profile-detail">
                                <span>Gokul Virat</span>
                                <span>01:15:25 PM</span>
                            </div>
                        </div>
                        <div className="w-main-content">
                            <div className="w-content">
                                <div className="w-inner-content" onClick={()=>handleProfilePage()}>
                                    <img src={user} alt="svg-Icon" className="w-svg-icon" />
                                    <p>My Profile</p>
                                </div>
                                <div className="w-inner-content">
                                    <img src={address} alt="svg-Icon" className="w-svg-icon" />
                                    <p>Delivery Address</p>
                                </div>
                            </div>
                            <div className="w-content">
                                 <div className="w-inner-content">
                                    <img src={shirt} alt="svg-Icon" className="w-svg-icon" />
                                    <p>My Orders</p>
                                </div> 
                            </div>
                            <div className="w-content">
                                <div className="w-inner-content">
                                    <img src={coins} alt="svg-Icon" className="w-svg-icon" />
                                    <p>My Credits</p>
                                </div> 
                                <div className="w-inner-content">
                                    <img src={info} alt="svg-Icon" className="w-svg-icon" />
                                    <p>How To Earn</p>
                                </div> 
                                <div className="w-inner-content">
                                    <img src={info} alt="svg-Icon" className="w-svg-icon" />
                                    <p>How To Spend</p>
                                </div>  
                            </div>
                            <div className="w-content">
                                <div className="w-inner-content">
                                    <img src={heart} alt="svg-Icon" className="w-svg-icon" />
                                    <p>My Wishlist</p>
                                </div>  
                                <div className="w-inner-content">
                                    <img src={eye} alt="svg-Icon" className="w-svg-icon" />
                                    <p>Recently Viewed</p>
                                </div>
                            </div>
                            <div className="w-content">
                                <div className="w-inner-content">
                                    <img src={userGroup} alt="svg-Icon" className="w-svg-icon" />
                                    <p>Refer a Friend</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="wishlist-profile-container-mobile" {...swipeHandlers}>
                        <div className="swipe-content">
                            {chunkedContents[index].map((content, i) => (
                            <div key={i} className="swipe-item">
                                {/* Displaying the corresponding icon */}
                                <img src={chunkedIcons[index][i]} alt={`${content} Icon`} className="swipe-icon" />
                                <h4>{content}</h4>
                            </div>
                            ))}
                        </div>
                    </div>

                </div>
                <div className="col-12 col-md-9 d-flex justify-content-center">
                    <div className="w-products-main-container">
                        <h5>Good Evening ! Gokul</h5>
                        <div className="w-products-container">
                            <div className="row">
                                <div className="col-6 col-md-4 d-flex justify-content-center mb-4">
                                    <div className="w-card">
                                        <div className="w-remove-btn">
                                            <span>X</span>
                                        </div>
                                        <p className='w-p-name'>Light Blue Abstract Shirt</p>
                                        <img src={wishimage1} alt='Card-image' className='w-card-img image-fluid'></img>
                                        <p className='w-price'>INR 1,199</p>
                                        {/* <div className="w-size-selector">
                                            <Form.Select aria-label="Default select example">
                                                <option>Beige / XL</option>
                                                <option value="1">Beige / S</option>
                                                <option value="2">Beige / M</option>
                                                <option value="3">Beige / L</option>
                                            </Form.Select>
                                        </div>
                                        <div className="quantity-selector d-flex align-items-center">
                                            <button className="btn btn-dark"
                                                onClick={handleDecrease}
                                                disabled={quantity <= 1}>-</button>
                                            <input 
                                                type="text" 
                                                className="form-control text-center mx-2 qty-field" 
                                                value={quantity} 
                                                readOnly 
                                                />
                                            <button 
                                                className="btn btn-dark" 
                                                onClick={handleIncrease}>+</button>
                                        </div> */}
                                        <button className='btn btn-dark w-bag-btn'>Add to bag</button>
                                    </div>
                                </div>
                                <div className="col-6 col-md-4 d-flex justify-content-center mb-4">
                                    <div className="w-card">
                                        <div className="w-remove-btn">
                                            <span>X</span>
                                        </div>
                                        <p className='w-p-name'>Light Blue Abstract Shirt</p>
                                        <img src={wishimage1} alt='Card-image' className='w-card-img image-fluid'></img>
                                        <p className='w-price'>INR 1,199</p>
                                        {/* <div className="w-size-selector">
                                            <Form.Select aria-label="Default select example">
                                                <option>Beige / XL</option>
                                                <option value="1">Beige / S</option>
                                                <option value="2">Beige / M</option>
                                                <option value="3">Beige / L</option>
                                            </Form.Select>
                                        </div>
                                        <div className="quantity-selector d-flex align-items-center">
                                            <button className="btn btn-dark"
                                                onClick={handleDecrease}
                                                disabled={quantity <= 1}>-</button>
                                            <input 
                                                type="text" 
                                                className="form-control text-center mx-2 qty-field" 
                                                value={quantity} 
                                                readOnly 
                                                />
                                            <button 
                                                className="btn btn-dark" 
                                                onClick={handleIncrease}>+</button>
                                        </div> */}
                                        <button className='btn btn-dark w-bag-btn'>Add to bag</button>
                                    </div>
                                </div>
                                <div className="col-6 col-md-4 d-flex justify-content-center mb-4">
                                    <div className="w-card">
                                        <div className="w-remove-btn">
                                            <span>X</span>
                                        </div>
                                        <p className='w-p-name'>Light Blue Abstract Shirt</p>
                                        <img src={wishimage1} alt='Card-image' className='w-card-img image-fluid'></img>
                                        <p className='w-price'>INR 1,199</p>
                                        {/* <div className="w-size-selector">
                                            <Form.Select aria-label="Default select example">
                                                <option>Beige / XL</option>
                                                <option value="1">Beige / S</option>
                                                <option value="2">Beige / M</option>
                                                <option value="3">Beige / L</option>
                                            </Form.Select>
                                        </div>
                                        <div className="quantity-selector d-flex align-items-center">
                                            <button className="btn btn-dark"
                                                onClick={handleDecrease}
                                                disabled={quantity <= 1}>-</button>
                                            <input 
                                                type="text" 
                                                className="form-control text-center mx-2 qty-field" 
                                                value={quantity} 
                                                readOnly 
                                                />
                                            <button 
                                                className="btn btn-dark" 
                                                onClick={handleIncrease}>+</button>
                                        </div> */}
                                        <button className='btn btn-dark w-bag-btn'>Add to bag</button>
                                    </div>
                                </div>
                                <div className="col-6 col-md-4 d-flex justify-content-center mb-4">
                                    <div className="w-card">
                                        <div className="w-remove-btn">
                                            <span>X</span>
                                        </div>
                                        <p className='w-p-name'>Light Blue Abstract Shirt</p>
                                        <img src={wishimage1} alt='Card-image' className='w-card-img image-fluid'></img>
                                        <p className='w-price'>INR 1,199</p>
                                        {/* <div className="w-size-selector">
                                            <Form.Select aria-label="Default select example">
                                                <option>Beige / XL</option>
                                                <option value="1">Beige / S</option>
                                                <option value="2">Beige / M</option>
                                                <option value="3">Beige / L</option>
                                            </Form.Select>
                                        </div>
                                        <div className="quantity-selector d-flex align-items-center">
                                            <button className="btn btn-dark"
                                                onClick={handleDecrease}
                                                disabled={quantity <= 1}>-</button>
                                            <input 
                                                type="text" 
                                                className="form-control text-center mx-2 qty-field" 
                                                value={quantity} 
                                                readOnly 
                                                />
                                            <button 
                                                className="btn btn-dark" 
                                                onClick={handleIncrease}>+</button>
                                        </div> */}
                                        <button className='btn btn-dark w-bag-btn'>Add to bag</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}

export default Wishlist