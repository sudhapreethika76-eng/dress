import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.avif';
import image1 from '../assets/images/a1.jpg';
import image2 from '../assets/images/cimg3.jpg';


function About() {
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
      

      
      
          
    


<section className="aboutSection">
  <div className="container">

    {/* TOP INTRO */}
    <div className="aboutIntro text-center">
      <h2 className="aboutMainTitle">Celebrating Every Bride’s Journey</h2>
      <p className="aboutLead">
        Your wedding is not just a day — it is a memory woven with emotion,
        culture, and timeless elegance. We design outfits that become part of that story.
      </p>
    </div>
<br></br>
    {/* STORY */}
    <div className="row align-items-center aboutBlock">
      <div className="col-lg-6">
        <img src={image1} className="aboutImage" alt="Our Story"/>
      </div>

      <div className="col-lg-6">
        <h3>Our Story</h3>
        <p>
          Founded with a passion for tradition and craftsmanship, our boutique
          brings together heritage weaves, intricate embroidery, and modern silhouettes.
          Every collection is curated to honour both culture and individuality.
        </p>

        <p>
          We believe that every bride deserves something unique — not mass-produced,
          but thoughtfully designed with elegance and care.
        </p>
      </div>
    </div>

    {/* VALUES */}
    <div className="aboutValues text-center">
      <h3 className="mb-4">What Makes Us Special</h3>

      <div className="row">
        <div className="col-md-4">
          <div className="valueCard">
            <h5>Timeless Designs</h5>
            <p>Styles that remain beautiful for generations, not just trends.</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="valueCard">
            <h5>Personal Attention</h5>
            <p>We help each bride find a look that reflects her personality.</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="valueCard">
            <h5>Crafted by Artisans</h5>
            <p>Hand-finished details created with precision and love.</p>
          </div>
        </div>
      </div>
    </div>

    {/* EXPERIENCE */}
    <div className="aboutExperience text-center">
      <h3>The Bridal Experience</h3>
      <p>
        From your first visit to the final fitting, we create a calm and joyful
        experience. Our goal is simple — to make you feel confident, beautiful,
        and completely yourself on your special day.
      </p>
    </div>

  </div>
</section>


  




<section className="aboutJourney">
  <div className="container">

    {/* HEADING */}
    <div className="text-center mb-5">
      
      <h5>
        Every stitch carries emotion, every fabric carries tradition.
      </h5>
    </div>

    {/* TIMELINE */}
    <div className="journeyTimeline">

      <div className="timelineItem">
        <h4>Where It Began</h4>
        <p>
          Our journey started with a simple idea — bridal wear should feel personal.
          Not chosen in a rush, but discovered with joy and care.
        </p>
      </div>

      <div className="timelineItem">
        <h4>The Craft We Honour</h4>
        <p>
          We collaborate with skilled artisans who bring decades of heritage
          techniques into every piece, preserving tradition while refining elegance.
        </p>
      </div>

      <div className="timelineItem">
        <h4>Designed Around You</h4>
        <p>
          Instead of designing for trends, we design for moments —
          the walk down the aisle, the first smile, the memories captured forever.
        </p>
      </div>

    </div>
<br></br>
    {/* IMAGE FEATURE */}
    <div className="row align-items-center featureBlock">
      <div className="col-lg-7">
        <img src={image2} className="featureImage" alt="Craft"/>
      </div>

      <div className="col-lg-5 mt-3">
        <h3>More Than A Dress</h3>
        <p>
          A bridal outfit should not just look beautiful — it should feel right.
          That is why we focus on comfort, movement, and individuality as much as design.
        </p>
        <p>
          Our collections are intentionally limited to maintain exclusivity
          and ensure every bride feels truly special.
        </p>
      </div>
    </div>

    {/* PHILOSOPHY */}
    <div className="philosophy text-center">
      <h3>Our Philosophy</h3>
      <p>
        We believe elegance is quiet, confidence is natural,
        and the perfect bridal look should enhance who you are —
        never overpower it.
      </p>
    </div>

  </div>
</section>

   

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

export default About;
