import React from 'react'
import './homepage.css'
import solLogo from '../../assets/LOGO-lemuria.png'; 
import Button from 'react-bootstrap/Button';
import posterTshirt from '../../assets/poster-tshirt.png';
import LargeCards from '../../Components/LargeCards/LargeCards';
import Slider from "react-slick";
import tshirt1 from '../../assets/tshirt1.webp';
import tshirt2 from '../../assets/tshirt2.webp';
import tshirt3 from '../../assets/tshirt3.webp';
import tshirt4 from '../../assets/tshirt4.webp';
import tshirt5 from '../../assets/tshirt5.webp';
import { useNavigate } from 'react-router-dom';
import oversized from '../../assets/oversizedtee.webp';
import polo from '../../assets/polotee.webp';
import roundneck from '../../assets/roundnecktee.webp';
import fullsleeve from '../../assets/fullsleevetee.webp';
import posterImage1 from '../../assets/poster1-image-snitch.webp';




function Home() {

  const Navigate = useNavigate();

    const settings = {
       
        infinite: true,
        speed: 500,
        slidesToShow: 5,
        slidesToScroll: 1,
        responsive: [
          {
            breakpoint: 1024,
            settings: {
              slidesToShow: 4,
              slidesToScroll: 1,
              infinite: true,
              dots: true
            }
          },
          {
            breakpoint: 768,
            settings: {
              slidesToShow: 3,
              slidesToScroll: 1,
              initialSlide: 2
            }
          },
          {
            breakpoint: 480,
            settings: {
              slidesToShow: 2,
              slidesToScroll: 2
            }
          }
        ]
      };


      const handleProductClick = ()=> {
        Navigate('/ProductPage')
      }
      const handleAllProducts = ()=> {
        Navigate('/Allproducts')
      }
      

  return (

    <>
        <div className='container-fluid' id='home-container'>

            <div className='row justify-content-center' id='row-1'>
                <div className='col-12 d-flex justify-content-center' id='row-1-col-1'>
                    <div className='poster'>
                        <div className='poster-left-content'>
                            <img src={solLogo} alt="Logo" className="poster-image" />
                            <h6 className='description'>Discover our exclusive collection of t-shirts that speak your style.</h6>  
                        </div>
                        <div className='right-content'>
                            <img src={posterTshirt} alt="Logo" className="poster-tshirt" />
                        </div>
                    </div>
                </div>
            </div>

            <div className='row justify-content-center' id='row-2'>
                <div className='col-12 d-flex justify-content-center' id='row-1-col-1'>
                    <h4 className='sub-heading'>New Launches</h4>
                </div>
            </div>

        <div className='row justify-content-center' id='row-3'>
          <div className='col-12 justify-content-center'>
            <Slider {...settings} className='slider-div'>
              <div className='card-item'>
                <LargeCards 
                  cardimage={tshirt5} 
                  title="Zigovenue Olive Stripe Shirt" 
                  description="INR 1,199" 
                />
              </div>
              <div className='card-item'>
                <LargeCards 
                  cardimage={tshirt2} 
                  title="life in the slow lane oversized t-shirt" 
                  description="INR 1,199" 
                />
              </div>
              <div className='card-item'>
                <LargeCards 
                  cardimage={tshirt4} 
                  title="balmy green sweater" 
                  description="INR 1,199" 
                />
              </div>
              <div className='card-item' onClick={()=>handleProductClick()}>
                <LargeCards 
                  cardimage={tshirt3} 
                  title="baldassare beige knitted polo t-shirt" 
                  description="INR 1,199" 
                />
              </div>
              <div className='card-item'>
                <LargeCards 
                  cardimage={tshirt1} 
                  title="no bad vibes blue oversized t-shirt" 
                  description="INR 1,199" 
                />
              </div>
            </Slider>
          </div>
        </div>

            <div className='row justify-content-center' id='row-4'>
                <div className='col-12 d-flex justify-content-center' id='row-1-col-1'>
                <Button variant="outline-dark" className='home-btn' onClick={()=>handleAllProducts()}>View All</Button>{' '}
                </div>
            </div>

            <div className='row' id='row-5'>
                <div className='col-12 d-flex justify-content-center' >
                  <h5 className='cat-img-title'>Seasonal Fav ☀️</h5>
                </div>
              <div className='col-6 col-md-3 category-col'>
                <div className='image-container'>
                  <img src={oversized} alt="category-image" className="category-image img-fluid" />
                  <p className='img-text'>Oversized Tees</p>
                </div>
              </div>
              <div className='col-6 col-md-3 category-col'>
                <div className='image-container'>
                  <img src={polo} alt="category-image" className="category-image img-fluid" />
                  <p className='img-text'>Overshirts</p>
                </div>
              </div>
              <div className='col-6 col-md-3 category-col'>
                <div className='image-container'>
                  <img src={fullsleeve} alt="category-image" className="category-image img-fluid" />
                  <p className='img-text'>Printed Shirts</p>
                </div>
              </div>
              <div className='col-6 col-md-3 category-col'>
                <div className='image-container'>
                  <img src={roundneck} alt="category-image" className="category-image img-fluid" />
                  <p className='img-text'>All black</p>
                </div>
              </div>
            </div>

            <div className='row' id='row-6'>
              <div className="col-12 ">
                <img src={posterImage1} alt="poster-image" className="poster1-image img-fluid" />
              </div>
            </div>

            <div className="row justify-content-center" id='row-7'>
              <div className="col-12 d-flex justify-content-center">
                <div className="btn-groups">
                  <button className='cat-btn'>Full Sleeve</button>
                  <button className='cat-btn'>Polo</button>
                  <button className='cat-btn'>Hoodies</button>
                </div>
              </div>
            </div>

            <div className='row justify-content-center' id='row-8'>
          <div className='col-12 justify-content-center'>
            <Slider {...settings} className='slider-div'>
              <div className='card-item'>
                <LargeCards 
                  cardimage={tshirt5} 
                  title="Zigovenue Olive Stripe Shirt" 
                  description="INR 1,199" 
                />
              </div>
              <div className='card-item'>
                <LargeCards 
                  cardimage={tshirt2} 
                  title="life in the slow lane oversized t-shirt" 
                  description="INR 1,199" 
                />
              </div>
              <div className='card-item'>
                <LargeCards 
                  cardimage={tshirt4} 
                  title="balmy green sweater" 
                  description="INR 1,199" 
                />
              </div>
              <div className='card-item' onClick={()=>handleProductClick()}>
                <LargeCards 
                  cardimage={tshirt3} 
                  title="baldassare beige knitted polo t-shirt" 
                  description="INR 1,199" 
                />
              </div>
              <div className='card-item'>
                <LargeCards 
                  cardimage={tshirt1} 
                  title="no bad vibes blue oversized t-shirt" 
                  description="INR 1,199" 
                />
              </div>
            </Slider>
          </div>
        </div>

            

        </div>
    </>
  )
}

export default Home