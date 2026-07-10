import React from 'react'
import './SearchPage.css'
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import tshirt1 from '../../assets/tshirt1.webp';
import tshirt2 from '../../assets/tshirt2.webp';
import tshirt3 from '../../assets/tshirt3.webp';
import tshirt4 from '../../assets/tshirt4.webp';
import tshirt5 from '../../assets/tshirt5.webp';
import Rating from '@mui/material/Rating';

function SearchPage() {
  return (
    <div className="container-fluid search-container">
      <div className="row d-flex justify-content-center">
        <div className="col-12 d-flex justify-content-center">
          <div className="search-tab">
            <div className="search-input-wrapper">
              <span className='mobile-back-icon'>
                <ArrowBackIcon sx={{ fontSize: 30 }}/>
              </span>
              <span className="search-icon">
                <SearchIcon sx={{ fontSize: 28 }}/>
              </span>
              <input
                type="text"
                className="search-input"
                placeholder="Search"
              />
              <span className="search-close-icon">
                <CloseIcon  fontSize="large"/>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="row d-flex justify-content-center search-row-two">
        <div className="col-12 col-md-4 d-flex justify-content-start search-first-col">
          <div className="search-first-col-content">
            <h5>Popular Searches</h5>
            <p>full sleeve</p>
            <p>t shirt</p>
            <p>hoodies</p>
            <p>oversized</p>
            <p>Polo</p>
            <p>black tees</p>
            <p>white shirt</p>
          </div>
        </div>

        <div className="col-12 col-md-8 d-flex justify-content-center search-second-col">
          <div className="search-second-col-content">
            <h5>Products</h5>
            <div className="row d-flex">
              <div className="col-12 col-md-4 d-flex justify-content-center mb-2">
                <div className="search-card-content">
                  <img src={tshirt1} alt='Card-img' className='search-card-img img-fluid'></img>
                  <div className="card-inside-content">
                    <p>Seacrust Black Shirt</p>
                    <div className="rating">
                    <Rating name="readOnly" value={4} readOnly sx={{ '& .MuiRating-icon': { fontSize: '1.3rem' } }} /> 
                    </div>
                    <span>INR 1,399</span>
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-4 d-flex justify-content-center mb-2">
                <div className="search-card-content">
                  <img src={tshirt2} alt='Card-img' className='search-card-img img-fluid'></img>
                  <div className="card-inside-content">
                    <p>Seacrust Black Shirt</p>
                    <div className="rating">
                    <Rating name="readOnly" value={4} readOnly sx={{ '& .MuiRating-icon': { fontSize: '1.3rem' } }} /> 
                    </div>
                    <span>INR 1,399</span>
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-4 d-flex justify-content-center mb-2">
                <div className="search-card-content">
                  <img src={tshirt3} alt='Card-img' className='search-card-img img-fluid'></img>
                  <div className="card-inside-content">
                    <p>Seacrust Black Shirt</p>
                    <div className="rating">
                    <Rating name="readOnly" value={3} readOnly sx={{ '& .MuiRating-icon': { fontSize: '1.3rem' } }} /> 
                    </div>
                    <span>INR 1,399</span>
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-4 d-flex justify-content-center mb-2">
                <div className="search-card-content">
                  <img src={tshirt4} alt='Card-img' className='search-card-img img-fluid'></img>
                  <div className="card-inside-content">
                    <p>Seacrust Black Shirt</p>
                    <span>INR 1,399</span>
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-4 d-flex justify-content-center mb-2">
                <div className="search-card-content">
                  <img src={tshirt5} alt='Card-img' className='search-card-img img-fluid'></img>
                  <div className="card-inside-content">
                    <p>Seacrust Black Shirt</p>
                    <div className="rating">
                    <Rating name="readOnly" value={3} readOnly sx={{ '& .MuiRating-icon': { fontSize: '1.3rem' } }} /> 
                    </div>
                    <span>INR 1,399</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SearchPage