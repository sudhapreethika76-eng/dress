import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.avif';



function Login() {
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
      

      
      
          
    


    
           
    <div className="loginPage">
      <div className="container">
        <div className="row justify-content-center align-items-center vh-100">

          <div className="col-md-5">
            <div className="card loginCard shadow-sm">

              <div className="card-body">
                <h3 className="text-center mb-4">FANCYNEST</h3>

                <form>
                  <div className="mb-3">
                    <label className="form-label">Email address</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter email"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input
                      type="password"
                      className="form-control"
                      placeholder="Enter password"
                    />
                  </div>

                  <div className="d-grid">
                    <button className="btn btn-primary">Login</button>
                  </div>

                  <p className="text-center mt-3 small">
                    Don’t have an account? <a href="#">Register</a>
                  </p>
                </form>
              </div>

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

export default Login;
