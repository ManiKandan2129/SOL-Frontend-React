import React, { useState } from 'react'
import './ProfilePage.css'
import { useSwipeable } from 'react-swipeable';
import coins from './../../assets/coins-solid.svg';
import heart from './../../assets/heart-solid.svg';
import info from './../../assets/circle-info-solid.svg';
import user from './../../assets/user-solid.svg';
import address from './../../assets/address-book-solid.svg';
import shirt from './../../assets/shirt-solid.svg';
import eye from './../../assets/eye-solid.svg';
import userGroup from './../../assets/user-group-solid.svg';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import { useNavigate } from 'react-router-dom';


function ProfilePage() {


    const [index, setIndex] = useState(0);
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

    const handleAddressPage = ()=> {
       Navigate('/Address')
    }
  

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
                                <div className="w-inner-content">
                                    <img src={user} alt="svg-Icon" className="w-svg-icon" />
                                    <p>My Profile</p>
                                </div>
                                <div className="w-inner-content" onClick={()=> handleAddressPage()}>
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
                    <div className="p-products-main-container">
                        <h5>Good Evening! Gokul</h5>
                        <div className="p-products-container">
                        <Form>
                            <Row className="mb-3">
                                <Form.Group as={Col} xs={12} md={6} controlId="formGridFirstName"  className="mb-3 mb-md-0">
                                    <Form.Label className='custom-label'>First Name</Form.Label>
                                    <Form.Control type="text" placeholder="Enter First Name" className='custom-input'/>
                                </Form.Group>

                                <Form.Group as={Col} xs={12} md={6} controlId="formGridLastName"  >
                                    <Form.Label className='custom-label'>Last Name</Form.Label>
                                    <Form.Control type="text" placeholder="Enter Last Name" className='custom-input'/>
                                </Form.Group>
                            </Row>

                            <Row className="mb-3">
                                <Form.Group as={Col} xs={12} md={6} controlId="formGridEmail"  className="mb-3 mb-md-0">
                                    <Form.Label className='custom-label'>Email</Form.Label>
                                    <Form.Control type="email" placeholder="Enter Email" className='custom-input'/>
                                </Form.Group>

                                <Form.Group as={Col} xs={12} md={6} controlId="formGridContact"  >
                                    <Form.Label className='custom-label'>Contact Number</Form.Label>
                                    <Form.Control type="text" placeholder="Enter Contact Number" className='custom-input'/>
                                </Form.Group>
                            </Row>

                            <Row className="mb-3">
                            <Form.Group as={Col} controlId="formGridDate">
                                <Form.Label className="custom-label">Date</Form.Label>
                                <Form.Select defaultValue="Choose..." className="custom-input">
                                <option>Choose...</option>
                                <option>...</option>
                                </Form.Select>
                            </Form.Group>

                            <Form.Group as={Col} controlId="formGridMonth">
                                <Form.Label className="custom-label">Month</Form.Label>
                                <Form.Select defaultValue="Choose..." className="custom-input">
                                <option>Choose...</option>
                                <option>...</option>
                                </Form.Select>
                            </Form.Group>

                            <Form.Group as={Col} controlId="formGridYear">
                                <Form.Label className="custom-label">Year</Form.Label>
                                <Form.Select defaultValue="Choose..." className="custom-input">
                                <option>Choose...</option>
                                <option>...</option>
                                </Form.Select>
                            </Form.Group>
                            </Row>

                            <Form.Group as={Row} className="mb-3" controlId="formGridGender">
                            <Form.Label className="col-sm-2 col-form-label custom-label">Gender</Form.Label>
                            <Col sm={10} className="d-flex align-items-center">
                                <Form.Check type="radio" inline label="Male" name="gender" />
                                <Form.Check type="radio" inline label="Female" name="gender" />
                                <Form.Check type="radio" inline label="Others" name="gender" />
                            </Col>
                            </Form.Group>

                            {/* Centering the submit button */}
                            <div className="d-flex justify-content-center">
                            <Button variant="dark" type="submit" className="custom-button">
                                Submit
                            </Button>
                            </div>
                        </Form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}

export default ProfilePage;