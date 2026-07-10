import React, {  useState, useContext, useEffect } from 'react';
import { Context } from '../../ContextApi/Context';
import './SideMenu.css'
import { faBars, faCartShopping, faHeart, faSearch, faUser, faX, faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import profileIcon from '../../assets/account-profile.png'
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import XIcon from '@mui/icons-material/X';
import YouTubeIcon from '@mui/icons-material/YouTube';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import PinterestIcon from '@mui/icons-material/Pinterest';



function SideMenu() {



  const { isSidebarOpen, toggleSideMenu } = useContext(Context);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false); 

  
  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
    console.log(isDropdownOpen)
  };


  useEffect(() => {
    if (isSidebarOpen) {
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
}, [isSidebarOpen]);


  return (
    <>
    {isSidebarOpen && <div className="overlay" onClick={toggleSideMenu}></div>}
    <div className={`side-menu ${isSidebarOpen ? 'open' : ''}`}>
      <FontAwesomeIcon icon={faX} size="lg" color="#ffffff" className='CloseIcon' onClick={toggleSideMenu} />

      <div className='profile-container'>
        <img src={profileIcon} alt="Logo" className="sidebar-profile-icon" />
        <h4 className='account-text'>My Account</h4>
      </div>

      <ul className="side-menu-content">
      <li className="menu-item">Home</li>
      <li className="menu-item">New Arrivals</li>
      <li className="menu-item">Best Selling</li>

      <li onClick={toggleDropdown} className="menu-item dropdown-toggle">
        Shop
        <FontAwesomeIcon icon={isDropdownOpen ? faChevronUp : faChevronDown} className="dropdown-icon" />
      </li>

      {isDropdownOpen && (
        <ul className="dropdown-content">
          <li>Polo's</li>
          <li>Drop Shoulders</li>
          <li>Round Neck</li>
          <li>Solid Tshirt's</li>
          <li>Accessories</li>
        </ul>
      )}

      <li className="menu-item">Track Order</li>
      <li className="menu-item">Place a Return / Exchange Request</li>
      <li className="menu-item">Customer Support</li>
    </ul>


      <div className="sideMenu-bottom-social">
        <div className="row">
          <div className="col-4 d-flex justify-content-center sideMenu-bottom-icon">
            <InstagramIcon />
          </div>
          <div className="col-4 d-flex justify-content-center sideMenu-bottom-icon">
            <XIcon />
          </div>
          <div className="col-4 d-flex justify-content-center sideMenu-bottom-icon">
            <PinterestIcon />
          </div>
          <div className="col-4 d-flex justify-content-center sideMenu-bottom-icon">
            <LinkedInIcon />
          </div>
          <div className="col-4 d-flex justify-content-center sideMenu-bottom-icon">
            <FacebookIcon />
          </div>
          <div className="col-4 d-flex justify-content-center sideMenu-bottom-icon">
            <YouTubeIcon />
          </div>
        </div>
      </div>

      

    </div>
    </>
  )
}

export default SideMenu;