import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Nav from './Nav';
export default function Header1({ variant }) {
  const [mobileToggle, setMobileToggle] = useState(false);
  const [isSticky, setIsSticky] = useState();
  const [prevScrollPos, setPrevScrollPos] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;
      if (currentScrollPos > prevScrollPos) {
        setIsSticky('cs-gescout_sticky'); // Scrolling down
      } else if (currentScrollPos !== 0) {
        setIsSticky('cs-gescout_show cs-gescout_sticky'); // Scrolling up
      } else {
        setIsSticky();
      }
      setPrevScrollPos(currentScrollPos); // Update previous scroll position
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll); // Cleanup the event listener
    };
  }, [prevScrollPos]);

  return (
    <div className='header-area2 header_nav_03'>
    <header
      className={`cs_site_header cs_style_1 ${
        variant ? variant : ''
      } cs_sticky_header cs_site_header_full_width ${
        mobileToggle ? 'cs_mobile_toggle_active' : ''
      } ${isSticky ? isSticky : ''}`}
    >
      <div className="cs_top_header">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="pera">
                <p><img 
  className='rounded bg-white inline-block' 
  src="/assets/img/icons/header-top-span.png" 
  width="15px" 
  alt="" 
/>
 Transform your financial management with intelligent insights and predictive analytics</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="cs_main_header cs_accent_bg">
        <div className="container">
          <div className="cs_main_header_in">

            <div className="cs_main_header_left">
              <Link className="cs_site_branding" to="/">
                <img src="/assets/img/logo/header-logo1.png" alt="Logo" width="200px" className='img-fluid' />
                {/* <img src="https://cdn.durable.co/blocks/38HXEyVZ48xqj3KV36kY1Z5l6fL9g2BbH41lp4wOaaiwt549Pt9SbYsgRbfpEdlB.png" alt="Logo" width="250px" /> */}
              </Link>
              </div>

              <div className="cs_main_header_right">
                <div className="cs_nav cs_primary_font fw-medium">
                  <span
                    className={
                      mobileToggle
                        ? 'cs-munu_toggle cs_teggle_active'
                        : 'cs-munu_toggle'
                    }
                    onClick={() => setMobileToggle(!mobileToggle)}
                  >
                    <span></span>
                  </span>
                  <Nav setMobileToggle={setMobileToggle} />
                </div>
            </div>
            <div className="cs_main_header_right header_right_one">

            <div className="header1-buttons">
                    <div className="contact-btn">
                      <div className="icon">
                        <img src="/assets/img/icons/header1-icon.png" alt="" />
                      </div>
                      <div className="headding">
                        <p>Make a Call</p>
                        <a href="tel:646 732 4328">646 732 4328</a>
                      </div>
                    </div>
                    <div className="button">
                    <Link to="/contact" className="theme-btn1" >Get A Quote <span><i className="bi bi-arrow-right"></i>
                    </span></Link>
                    </div>
               </div>

            </div>
          </div>
        </div>
      </div>
    </header>
    </div>
    
  );
}
