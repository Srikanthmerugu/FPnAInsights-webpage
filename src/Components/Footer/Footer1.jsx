import { Link } from "react-router-dom";
import { FiPhone } from 'react-icons/fi';


const Footer1 = () => {
    return (
        <div className="footer1 _relative" style={{ backgroundColor: '#f8f9fa', paddingTop: '50px' }}>
            <div className="container">
                <div className="row align-items-start">
                    {/* Column 1: Logo and Description */}
                    <div className="col-lg-3 col-md-6 col-12 mb-4">
                        <div className="single-footer-items footer-logo-area">
                            <div className="footer-logo mb-3">
                                <a href=""><img src="/assets/img/logo/header-logo1.png" alt="Company Logo" style={{ maxWidth: '200px' }} /></a>
                            </div>
                            <div className="heading1">
                                <p style={{ fontSize: '15px', lineHeight: '1.6' }}>
                                   FPnAInsights is an AI-powered SaaS platform transforming financial planning with smarter insights, faster forecasting, and data-driven decisions.
                                </p>
                            </div>
                            {/* <div className="social-icons mt-4">
                                <a href="#" className="me-3" style={{ fontSize: '20px' }}><i className="bi bi-linkedin"></i></a>
                                <a href="#" className="me-3" style={{ fontSize: '20px' }}><i className="bi bi-twitter"></i></a>
                                <a href="#" className="me-3" style={{ fontSize: '20px' }}><i className="bi bi-facebook"></i></a>
                                <a href="#" className="me-3" style={{ fontSize: '20px' }}><i className="bi bi-instagram"></i></a>
                            </div> */}
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="col-lg-2 col-md-6 col-12 mb-4">
                        <div className="single-footer-items">
                            <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px' }}>Quick Links</h3>
                            <ul className="menu-list" style={{ listStyle: 'none', paddingLeft: '0' }}>
                                <li className="mb-2"><Link to="/about" style={{ color: '#333', textDecoration: 'none' }}>About Us</Link></li>
                                <li className="mb-2"><Link to="/service" style={{ color: '#333', textDecoration: 'none' }}>Our Services</Link></li>
                                <li className="mb-2"><Link to="/blog" style={{ color: '#333', textDecoration: 'none' }}>Blog & News</Link></li>
                                {/* <li className="mb-2"><Link to="/project" style={{ color: '#333', textDecoration: 'none' }}>Project</Link></li> */}
                                <li className="mb-2"><Link to="/contact" style={{ color: '#333', textDecoration: 'none' }}>Contact Us</Link></li>
                            </ul>
                        </div>
                    </div>

                    {/* Column 3: Contact Info */}
                    <div className="col-lg-3 col-md-6 col-12 mb-4">
                        <div className="single-footer-items contact-section">
                            <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px' }}>Get Started Today</h3>
                            <div className="contact-box highlighted mb-3" style={{ display: 'flex', alignItems: 'center' }}>
                                <div className="icon me-3">
    <FiPhone style={{ width: '24px', height: '24px', color: '#333' }} />
  </div>
                                <div className="pera">
                                    <a href="tel:6467324328" style={{ fontSize: '16px', fontWeight: '500', color: '#333', textDecoration: 'none' }}>646 732 4328</a>
                                </div>
                            </div>
                            <button className="btn btn-primary quote-btn mb-4" style={{ 
                                backgroundColor: '#0d6efd', 
                                border: 'none', 
                                padding: '10px 20px', 
                                borderRadius: '5px',
                                fontWeight: '500',
                                width: '100%'
                            }}>
                                Get A Quote
                            </button>
                            
                            <div className="social-links">
                                <span className="d-block mb-2" style={{ fontWeight: '500' }}>Follow Us:</span>
                                <div>
                                    <a href="#" className="me-3" style={{ fontSize: '25px', color: '#0d6efd' }}><i className="bi bi-linkedin"></i></a>
                                    <a href="#" className="me-3" style={{ fontSize: '25px', color: '#1DA1F2' }}><i className="bi bi-twitter"></i></a>
                                    <a href="#" className="me-3" style={{ fontSize: '25px', color: '#4267B2' }}><i className="bi bi-facebook"></i></a>
                                    <a href="#" className="me-3" style={{ fontSize: '25px', color: '#E1306C' }}><i className="bi bi-instagram"></i></a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Column 4: AI Image */}
                    <div className="col-lg-4 col-md-6 col-12 mb-4">
                        <div className="ai-image-container shape shape-animaiton3" style={{ height: '100%', display: 'flex', alignItems: 'center' }}>
                            <img 
                                src="/assets/img/aiImg/ai-financial.png" 
                                alt="AI Financial Analysis" 
                                className="img-fluid rounded" 
                                style={{ 
                                    maxHeight: '280px', 
                                    width: '100%', 
                                    objectFit: 'cover',
                                    boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
                                }}
                            />
                        </div>
                    </div>
                </div>

                <div className="space40"></div>
            </div>
  
            {/* Copyright Section */}
            <div className="copyright-area" style={{ backgroundColor: '#e9ecef', padding: '0px 0' }}>
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-6 mb-3 mb-md-0">
                            <div className="coppyright">
                                <p style={{ margin: '0', fontSize: '14px' }}>Copyright © 2025 FPnAInsights. All Rights Reserved</p>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="coppyright right-area" style={{ textAlign: 'right' }}>
                                <a href="/termsConditions" style={{ color: '#333', textDecoration: 'none', marginRight: '15px', fontSize: '14px' }}>Terms & Conditions</a>
                                {/* <a href="#" style={{ color: '#333', textDecoration: 'none', fontSize: '14px' }}>Privacy Policy</a> */}
                            </div>
                        </div>
                    </div>
                </div>

                
            </div>
        </div>
    );
};

export default Footer1;