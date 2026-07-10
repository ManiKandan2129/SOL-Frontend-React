import React, { useState } from 'react'
import './Footer.css'
import Button from 'react-bootstrap/Button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebook, faSquareInstagram, faLinkedin, faSquareTwitter, faTelegram, faYoutube } from "@fortawesome/free-brands-svg-icons"
import solLogo from '../../assets/sol-black.png'; 
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import EmailIcon from '@mui/icons-material/Email';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import XIcon from '@mui/icons-material/X';
import YouTubeIcon from '@mui/icons-material/YouTube';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import PinterestIcon from '@mui/icons-material/Pinterest';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';




function Footer() {

  const [dropdownOpen, setDropdownOpen] = useState({
    order: false,
    knowUs: false,
    customerCare: false
  });

  const toggleDropdown = (dropdown) => {
    
    setDropdownOpen((prevState) => ({
      ...prevState,
      [dropdown]: !prevState[dropdown]
    }));
  };


  return (
    <>
        <div className="container" id='footer'>
            <div className="row" id='row'>
                <div className="col-md-4" id='left-col'>
                  <div className="left-content">

                    <div className="col-one">
                    <img src={solLogo} alt = "icon" className='img'></img>
                    </div>

                    <div className='col-two'>
                      <h6>Sign up and save</h6>
                      <p>Sign up now and be the first to know about exclusive offers, latest fashion trends & style tips!</p>
                    </div>

                    <div className="col-three">
                      <Box sx={{ display: 'flex', alignItems: 'flex-end' }}>
                        <EmailIcon sx={{ color: '#000000', mr: 1, my: 0.5 }} />
                        <TextField
                          id="input-with-sx"
                          label="Mail"
                          variant="standard"
                          sx={{ input: { color: '#000000' },
                            '& .MuiInputLabel-root': { color: '#000000' },
                            '& .MuiInput-underline:before': { borderBottomColor: '#000000' }, 
                            '& .MuiInput-underline:hover:before': { borderBottomColor: '#000000' }, 
                            '& .MuiInput-underline:after': { borderBottomColor: '#000000' }, 
                          }}
                        />
                      </Box>
                      <button className='sub-btn'>Subscribe</button>
                    </div>

                    
                    </div>
                </div>

                <div className="col-md-8" id='right-col'>
                  <div className="row">

                    <div className="col-4" id='right-txt'>
                      <h6 className='f-title'>TRACK OR RETURN/EXCHANGE ORDER</h6>
                      <p className='f-sub'>TRACK ORDER</p>
                      <p className='f-sub'>PLACE RETURN/EXCHANGE REQUEST</p>
                      <p className='f-sub'>RETURNS/EXCHANGE POLICY</p>
                    </div>

                    <div className="col-4" id='right-txt'>
                      <h6 className='f-title'>GET TO KNOW US</h6>
                      <p className='f-sub'>Contact Us</p>
                      <p className='f-sub'>FAQ's</p>
                      <p className='f-sub'>Blogs</p>
                      <p className='f-sub'>Terms & Conditions</p>
                    </div>
                    
                    <div className="col-4" id='right-txt'>
                      <h6 className='f-title'>CUSTOMER CARE</h6>
                      <p className='f-sub'>Timings: 10 AM - 7 PM (Mon - Sat)</p>
                      <p className='f-sub'>Whatsapp : +91 8668067425</p>
                      <p className='f-sub'>Instagram: @gokul_virat_1818</p>
                    </div>

                  </div>
                </div>

            </div>

            <div className="row">
              <hr className='vertical'></hr>
              <div className="col" id='bottom-col'>
              <div className='col-four'>
                      <InstagramIcon sx={{ color: '#000000', mr: 1}} />
                      <FacebookIcon sx={{ color: '#000000', mr: 1}} />
                      <XIcon sx={{ color: '#000000', mr: 1}} />
                      <YouTubeIcon sx={{ color: '#000000', mr: 1}} />
                      <LinkedInIcon sx={{ color: '#000000', mr: 1}} />
                      <PinterestIcon sx={{ color: '#000000', mr: 1}} />
                      
                    </div>

                <h6 className='bottom-txt'>© 2024 SOL</h6>
                <h6 className='bottom-txt'>Made in India, for the World 🌍</h6>
              </div>
            </div>
        </div>


       {/* Mobile Header */}
      <div className="mobile-header">
        <div className="mobile-dropdown" onClick={() => toggleDropdown('order')}>
          TRACK OR RETURN/EXCHANGE ORDER
          <ExpandMoreIcon className={`dropdown-icon ${dropdownOpen.order ? 'open' : ''}`} />
        </div>
        <div className={`mobile-dropdown-content ${dropdownOpen.order ? 'open' : ''}`}>
          <p className='f-sub'>TRACK ORDER</p>
          <p className='f-sub'>PLACE RETURN/EXCHANGE REQUEST</p>
          <p className='f-sub'>RETURNS/EXCHANGE POLICY</p>
        </div>

        <div className="mobile-dropdown" onClick={() => toggleDropdown('knowUs')}>
          GET TO KNOW US
          <ExpandMoreIcon className={`dropdown-icon ${dropdownOpen.knowUs ? 'open' : ''}`} />
        </div>
        <div className={`mobile-dropdown-content ${dropdownOpen.knowUs ? 'open' : ''}`}>
          <p className='f-sub'>Contact Us</p>
          <p className='f-sub'>FAQ's</p>
          <p className='f-sub'>Blogs</p>
          <p className='f-sub'>Terms & Conditions</p>
        </div>

        <div className="mobile-dropdown" onClick={() => toggleDropdown('customerCare')}>
          CUSTOMER CARE
          <ExpandMoreIcon className={`dropdown-icon ${dropdownOpen.customerCare ? 'open' : ''}`} />
        </div>
        <div className={`mobile-dropdown-content ${dropdownOpen.customerCare ? 'open' : ''}`}>
          <p className='f-sub'>Timings: 10 AM - 7 PM (Mon - Sat)</p>
          <p className='f-sub'>Whatsapp: +91 8668067425</p>
          <p className='f-sub'>Instagram: @gokul_virat_1818</p>
        </div>
        <div className="row">
              <div className="col" id='bottom-col'>
              <div className='col-four'>
                      <InstagramIcon sx={{ color: '#000000', mr: 1}} />
                      <FacebookIcon sx={{ color: '#000000', mr: 1}} />
                      <XIcon sx={{ color: '#000000', mr: 1}} />
                      <YouTubeIcon sx={{ color: '#000000', mr: 1}} />
                      <LinkedInIcon sx={{ color: '#000000', mr: 1}} />
                      <PinterestIcon sx={{ color: '#000000', mr: 1}} />
                      
                    </div>

                <h6 className='bottom-txt'>© 2024 SOL</h6>
                <h6 className='bottom-txt'>Made in India, for the World 🌍</h6>
              </div>
            </div>
      </div>
    </>
  )
}

export default Footer