import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.avif';

import image1 from '../assets/images/p1.jpg';
import image2 from '../assets/images/p16.avif';
import image3 from '../assets/images/p18.jpg';
import image4 from '../assets/images/p19.avif';
import image5 from '../assets/images/p20.avif';
import image6 from '../assets/images/p6.avif';

import image7 from '../assets/images/p3.jpg';
import image8 from '../assets/images/p11.jpg';
import image9 from '../assets/images/p12.jpg';
import image10 from '../assets/images/p13.jpg';
import image11 from '../assets/images/p14.avif';
import image12 from '../assets/images/p21.jpg';


import image13 from '../assets/images/p2.jpg';
import image14 from '../assets/images/p4.avif';
import image15 from '../assets/images/p5.jpg';
import image16 from '../assets/images/p22.jpg';

import image17 from '../assets/images/p7.avif';
import image18 from '../assets/images/p8.avif';
import image19 from '../assets/images/p9.jpg';
import image20 from '../assets/images/p10.jpg';


function Products() {
  return (
    <>
    
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: 'pink'}}
      >
        <div className="container-fluid">
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              style={{ width: '45px', height: '45px', borderRadius: '10px' }}
            />
            FANCYNEST
          </Link>

          <button
            className="navbar-toggler bg-white"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav">
              <li className="nav-item mx-1">
                <Link to="/" className="nav-link text-white">Home</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/products" className="nav-link text-white">Collections</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/about" className="nav-link text-white">About Us</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/contact" className="nav-link text-white">Contact Us</Link>
              </li>
            
          
        

      

      {/* Search Bar */}
        <li className="nav-item mx-2 mb-3 px-2">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        
        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
      

      
      
          
    
    <div className="container py-5">

     
      <div className="row g-4">

       
        

        <div className="container bridalProducts">

  <h2 className="sectionTitle text-center">Our Bridal Collection</h2>

<h5 className="mt-2 mb-2">WEDDING SAREE</h5>
<br></br>
  <div className="row bridalGrid">

    {/* CARD */}
    <div className="col-6 col-lg-3">
      <div className="bridalCard">
        <img src={image1} alt="Silk Saree" />
        <div className="bridalInfo">
          <p>Silk Saree</p>
          <span>₹12,500</span>
        </div>
      </div>
    </div>

    <div className="col-6 col-lg-3">
      <div className="bridalCard">
        <img src={image2} alt="Lehenga" />
        <div className="bridalInfo">
          <p>Wedding grace saree</p>
          <span>₹18,900</span>
        </div>
      </div>
    </div>

    <div className="col-6 col-lg-3">
      <div className="bridalCard">
        <img src={image3} alt="Gown" />
        <div className="bridalInfo">
          <p>Golden border saree</p>
          <span>₹15,200</span>
        </div>
      </div>
    </div>

    <div className="col-6 col-lg-3">
      <div className="bridalCard">
        <img src={image4} alt="Half Saree" />
        <div className="bridalInfo">
          <p>Heritage silk Saree</p>
          <span>₹9,800</span>
        </div>
      </div>
    </div>


    <div className="col-6 col-lg-3">
      <div className="bridalCard">
        <img src={image5} alt="Gown" />
        <div className="bridalInfo">
          <p>Temple border saree</p>
          <span>₹9,200</span>
        </div>
      </div>
    </div>

    <div className="col-6 col-lg-3">
      <div className="bridalCard">
        <img src={image6} alt="Half Saree" />
        <div className="bridalInfo">
          <p>Kanchipuram Bridal</p>
          <span>₹11,800</span>
        </div>
      </div>
    </div>

  </div>
</div>

        
      </div>
    </div>
  

    
<h5>RECEPTION GOWNS</h5>

<br></br>
    
<div className="row bridalGrid">

    {/* CARD */}
    <div className="col-6 col-lg-3">
      <div className="bridalCard">
        <img src={image7} alt="Silk Saree" />
        <div className="bridalInfo">
          <p>ROYAL BRIDE GOWN</p>
          <span>₹11,100</span>
        </div>
      </div>
    </div>

    <div className="col-6 col-lg-3">
      <div className="bridalCard">
        <img src={image8} alt="Lehenga" />
        <div className="bridalInfo">
          <p>CLASSIC WEDDING GOWN</p>
          <span>₹12,900</span>
        </div>
      </div>
    </div>

    <div className="col-6 col-lg-3">
      <div className="bridalCard">
        <img src={image9} alt="Gown" />
        <div className="bridalInfo">
          <p>BRIDAL BLOOM GOWN</p>
          <span>₹13,200</span>
        </div>
      </div>
    </div>

    <div className="col-6 col-lg-3">
      <div className="bridalCard">
        <img src={image10} alt="Half Saree" />
        <div className="bridalInfo">
          <p>ELEGANT VOWS GOWN</p>
          <span>₹10,800</span>
        </div>
      </div>
    </div>


    <div className="col-6 col-lg-3">
      <div className="bridalCard">
        <img src={image11} alt="Gown" />
        <div className="bridalInfo">
          <p>HERTITAGE BRIDAL GOWN</p>
          <span>₹8,200</span>
        </div>
      </div>
    </div>

    <div className="col-6 col-lg-3">
      <div className="bridalCard">
        <img src={image12} alt="Half Saree" />
        <div className="bridalInfo">
          <p>PEARL SHINE GOWN</p>
          <span>₹11,200</span>
        </div>
      </div>
    </div>

  </div>

    <br></br>
    
    

<h5>LEHENGA COLLECTIONS</h5>

<br></br>
    
<div className="row bridalGrid">

    {/* CARD */}
    <div className="col-6 col-lg-3">
      <div className="bridalCard">
        <img src={image13} alt="Silk Saree" />
        <div className="bridalInfo">
          <p>VAIBHAVAM LEHENGA</p>
          <span>₹15,500</span>
        </div>
      </div>
    </div>

    
    <div className="col-6 col-lg-3">
      <div className="bridalCard">
        <img src={image14} alt="Half Saree" />
        <div className="bridalInfo">
          <p>CLASSIC SILK LEHENGA</p>
          <span>₹16,800</span>
        </div>
      </div>
    </div>


    <div className="col-6 col-lg-3">
      <div className="bridalCard">
        <img src={image15} alt="Gown" />
        <div className="bridalInfo">
          <p>GRACE BRIDE LEHENGA</p>
          <span>₹19,200</span>
        </div>
      </div>
    </div>

    <div className="col-6 col-lg-3">
      <div className="bridalCard">
        <img src={image16} alt="Half Saree" />
        <div className="bridalInfo">
          <p>MAHARANI LEHENGA</p>
          <span>₹17,800</span>
        </div>
      </div>
    </div>

  </div>

        
      

    


    



<div class="container py-4">
    <h2 class="text-center mb-4">PRE-WEDDING Collections</h2>

    <div class="row g-3">

      
        <div class="col-6 col-md-3">
            <div class="wedding-card">
                <img src={image17} class="img-fluid"/>
                <div class="overlay">
                    <h5>Mehendi dress</h5>
                    <button>Shop Now</button>
                </div>
            </div>
        </div>

  
        <div class="col-6 col-md-3">
            <div class="wedding-card">
                <img src={image18}class="img-fluid"/>
                <div class="overlay">
                    <h5>Haldi outfit</h5>
                    <button>Shop Now</button>
                </div>
            </div>
        </div>

  
        <div class="col-6 col-md-3">
            <div class="wedding-card">
                <img src={image19} class="img-fluid"/>
                <div class="overlay">
                    <h5>Floral Saree</h5>
                    <button>Shop Now</button>
                </div>
            </div>
        </div>

    
        <div class="col-6 col-md-3">
            <div class="wedding-card">
                <img src={image20} class="img-fluid"/>
                <div class="overlay">
                    <h5>Light weight Lehenga</h5>
                    <button>Shop Now</button>
                </div>
            </div>
        </div>

    </div>
</div>





















   












      

   

<footer class="footerClassic">
  <div class="footerContainer">

    <div class="footerColumn">
      <h2 class="footerLogo">FANCYNEST</h2>
      <p>Designing timeless bridal elegance for your unforgettable day.</p>
    </div>

    <div class="footerColumn">
      <h3>Quick Links</h3>
      <ul>
        <li>Home</li>
        <li>Collections</li>
        <li>About Us</li>
        <li>Contact</li>
      </ul>
    </div>

    <div class="footerColumn">
      <h3>Our Services</h3>
      <ul>
        <li>Custom Stitching</li>
        <li>Bridal Consultation</li>
        <li>Alterations</li>
        <li>Accessories</li>
      </ul>
    </div>

    <div class="footerColumn">
      <h3>Visit Us</h3>
      <p>Salem, Tamil Nadu</p>
      <p>+91 9360814468</p>
      <p>fancy@nest.com</p>
    </div>

  </div>

  <div class="footerBottom">
    © 2026 FANCYNEST | All Rights Reserved
  </div>
</footer>



















</>

  );
}

export default Products;
