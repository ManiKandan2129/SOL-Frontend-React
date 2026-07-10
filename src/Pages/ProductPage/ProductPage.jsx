import React from 'react'
import './ProductPage.css'
import Button from 'react-bootstrap/Button';
import tshirt5 from '../../assets/tshirt5.webp';
import tshirt4 from '../../assets/tshirt4.webp';
import tshirt3 from '../../assets/tshirt3.webp';
import tshirt2 from '../../assets/tshirt2.webp';
import tshirt1 from '../../assets/tshirt1.webp';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import favouriteIconBlack from '../../assets/favourite-black.png'
import tape from "../../assets/tape-measure.png"


function ProductPage() {
  return (
    <div className="container-fluid my-5 px-3">
      <div className="row">
        {/* Product Image */}
        <div className="col-md-6 mb-4 mb-md-0">
          <img 
            src={tshirt5}
            alt="Product" 
            className="img-fluid w-100"
            id='prd-img'
          />
        </div>

        {/* Product Details */}
        <div className="col-md-6">

          <h2 className='prd-name'>Nordic Orange Polo T-Shirt</h2>
          
          <div className="mb-2" id='price'>
            <h5>INR 699</h5>
            <p className='text-muted'>(incl. of all taxes)</p>
          </div>

          <p className="text-muted">Product description goes here. This section can have details about the product, its features, and other important information.</p>
          
          
          
          <div className="mb-4" id='prdclrgroup-image'>
              <img 
                src={tshirt5}
                alt="Product-Color" 
                id='prdclr-img'/>

              <img 
                src={tshirt4}
                alt="Product-Color" 
                id='prdclr-img'/>

              <img 
                src={tshirt3}
                alt="Product-Color" 
                id='prdclr-img'/>

              <img 
                src={tshirt2}
                alt="Product-Color" 
                id='prdclr-img'/>
          </div>


          <div className="mb-5">
            <p>SELECT A SIZE</p>
            <div className='size-btnsgrp'>
              <Button variant="outline-dark" id='size-btn'>S</Button>
              <Button variant="outline-dark" id='size-btn'>M</Button>
              <Button variant="outline-dark" id='size-btn'>L</Button>
              <Button variant="outline-dark" id='size-btn'>XL</Button>
              <Button variant="outline-dark" id='size-btn'>XXL</Button>
            </div>
            <Button size='lg' className="w-100" id='sizechart-btn'>
            SIZE CHART
            </Button>
          </div>

  

          <Button variant="dark" size='lg' className="w-100 d-none d-md-block" id='addcart-btn'>ADD TO BAG</Button>
          <Button variant="outline-dark" size='lg' className="w-100 d-none d-md-block" id='wish-btn'>
            <img src={favouriteIconBlack} alt="Logo" className="icon-heart" />
            Add to Wishlist
          </Button>

          <div className='pincode-container'>
            <h6>Estimated Delivery Date & COD Checker</h6>
            <InputGroup className="mb-3">
              <Form.Control
                placeholder="Enter your Pincode"
                aria-label="Enter your Pincode"
                aria-describedby="basic-addon2"/>
              <Button variant="dark" id="button-addon2">check</Button>
            </InputGroup>
          </div>

        </div>
      </div>

      <div className="bottom-nav d-md-none">
        <Button variant="outline-dark" className='nav-wish-button'>
          <img src={favouriteIconBlack} alt="Logo" className="icon-heart" />
        </Button>
        <Button variant="dark" className='nav-cart-button'>ADD TO BAG</Button>
      </div>
  

    </div>
  )
}

export default ProductPage