import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.avif';
import image1 from '../assets/images/cimg1.avif';


function Home() {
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
      

      
      
          
    


    <section
        className="text-center text-white d-flex align-items-center justify-content-center"
        style={{
          backgroundImage: `url(${image1})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '90vh',
        }}
      >
        <div className="bg-dark bg-opacity-50 p-5 rounded">
          <h4 className="display-4 fw-bold mb-2">Make Your Wedding Beautiful</h4>
          <p className="lead mb-2">
            Elegant Dresses for Your Special Day
          </p>
          <Link to="/products" className="btn btn-light btn-lg rounded-pill px-4">
        Explore Collections
          </Link>
        </div>
      </section>


<br></br>
     





{/* ===== BRIDAL EXPERIENCE ===== */}
<section className="bridalExperience">
  <h2 className="sectionHeading">Our Bridal Experience</h2>
  <p className="sectionSubText">
    We make every bride feel special with personalized service and elegant designs.
  </p>

  <div className="experienceGrid">
    <div className="experienceCard">
      <h3>Personal Consultation</h3>
      <p>We help you choose the perfect outfit based on your style and wedding theme.</p>
    </div>

    <div className="experienceCard">
      <h3>Custom Design</h3>
      <p>Your dress is tailored with care to match your dream look.</p>
    </div>

    <div className="experienceCard">
      <h3>Perfect Fitting</h3>
      <p>Multiple trials ensure the dress fits beautifully and comfortably.</p>
    </div>

    <div className="experienceCard">
      <h3>Premium Quality</h3>
      <p>We use high-quality fabrics and detailed craftsmanship.</p>
    </div>
  </div>
</section>



<section class="collections">
    <div class="container">
        <h2 class="section-title">Featured Collections</h2>

        <div class="collection-grid">
            <div class="collection-box">Bridal Sarees</div>
            <div class="collection-box">Designer Lehengas</div>
            <div class="collection-box">Reception Gowns</div>
            <div class="collection-box">Modern Minimal</div>
        </div>
    </div>
</section>

<section class="appointment">
    <h2>Book Your Bridal Consultation</h2>
    <p>Let us help you find the perfect look for your special day.</p>
    <Link
            to="/Visit"
            className="btn btn-dark"
          >
            Schedule Visit
          </Link>
</section>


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

export default Home;
