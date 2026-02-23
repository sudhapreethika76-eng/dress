import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.avif';
import image1 from '../assets/images/h1.avif';
import image2 from '../assets/images/h2.avif';
import image3 from '../assets/images/h3.jpg';
import image4 from '../assets/images/h4.jpg';


function Contact() {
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
      

      
      
          
    


    
    <section className="contactSection">
      <div className="container">

        {/* Heading */}
        <div className="contactHeader text-center">
          <h2>Visit Our FancyNest</h2>
          <p>We would love to help you find your perfect wedding look.</p>
        </div>

        <div className="row contactWrapper">

          {/* LEFT — CONTACT DETAILS */}
          <div className="col-lg-5 contactInfo">

            <div className="infoCard">
              <h5>Shop Address</h5>
              <p>
                15/765,<br/>
                Near Temple Road, salem<br/>
                Tamil Nadu, India
              </p>
            </div>

            <div className="infoCard">
              <h5>Call Us</h5>
              <p>+91 9360814468</p>
            </div>

            <div className="infoCard">
              <h5>Email</h5>
              <p>fantacy@.com</p>
            </div>

            <div className="infoCard">
              <h5>Working Hours</h5>
              <p>Mon – Sat : 10 AM – 7 PM<br/>Sunday : By Appointment</p>
            </div>

          </div>

          {/* RIGHT — MAP + FORM */}
          <div className="col-lg-7">

            {/* MAP */}
            <div className="mapBox">
              <iframe
                title="location"
                src="https://www.google.com/maps?q=Salem,Tamil%20Nadu&output=embed"
                width="100%"
                height="260"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>

           

           </div> 

        </div>
      </div>
    </section>
  

<br></br>


<div className="bridalSection container">

  <h2 className="bridalHeading text-center">"HAPPY CUSTOMERS"</h2>

  <div className="row bridalRow">

    {/* ITEM */}
    <div className="col-6 col-lg-3">
      <div className="bridalItem">
        <div className="imageFrame">
          <img src={image1} alt="Silk Saree"/>
        </div>
        
      </div>
    </div>

    <div className="col-6 col-lg-3">
      <div className="bridalItem">
        <div className="imageFrame">
          <img src={image2} alt="Lehenga"/>
        </div>
        
      </div>
    </div>

    <div className="col-6 col-lg-3">
      <div className="bridalItem">
        <div className="imageFrame">
          <img src={image3} alt="Reception Gown"/>
        </div>
        
      </div>
    </div>

    <div className="col-6 col-lg-3">
      <div className="bridalItem">
        <div className="imageFrame">
          <img src={image4} alt="Half Saree"/>
        </div>
        
      </div>
    </div>

  </div>
</div>



<br></br>
   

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

export default Contact;
