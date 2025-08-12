import { Link } from "react-router-dom";
import aboutImg2 from "/assets/img/about/about1-img-2.jpeg"; // Make sure this path is correct
import aboutImg from "/assets/img/about/about1-img-5.jpeg"; // Make sure this path is correct
import aboutImg3 from "/assets/img/about/about1-img-4.jpeg"; // Make sure this path is correct

const About3 = () => {

    return (
        <div className="about3 sp">
          <div className="container">
            <div className="row">
              <div className="col-lg-6">
                <div className="heading3">
                  <span className="span" data-aos="zoom-in-left" data-aos-duration="700">About  Us</span>
                  <h2 className="title tg-element-title">Empowering Financial Transformation Through AI & Expertise</h2>
                  <div className="space16"></div>
                  <p data-aos="fade-right" data-aos-duration="700">Founded in 2021 by a seasoned CFO with over two decades of experience, Insient Consulting was built with a vision to revolutionize how finance drives business growth—by combining deep financial expertise with the power of AI and modern software.</p>
                  <div className="row">
                    <div className="col-lg-6">
                      <div className="about3-box" data-aos="fade-right" data-aos-duration="900">
                        <h5>Our Technology</h5>
                        <div className="space10"></div>
                        <p>FPnAInsights is our AI-driven financial platform delivering real-time insights, predictive analytics, and seamless ERP integration.</p>
                      </div>
                    </div>

                    <div className="col-lg-6">
                      <div className="about3-box" data-aos="fade-right" data-aos-duration="700">
                        <h5>Our Approach</h5>
                        <div className="space10"></div>
                        <p>We complement our platform with strategic advisory services to support implementation and long-term value realization.</p>
                      </div>
                    </div>

                  </div>
                  <div className="space30"></div>
                  <div className="" data-aos="fade-right" data-aos-duration="1100">
                    <Link className="theme-btn4 btn--ripple ripple" to="/about">Get Started Now <i className="bi bi-arrow-right"></i></Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="about3-images">
                  <div className="cs_height_118 cs_height_lg_70"></div>
                  <div className="cs_case_study_1_list">
                    <div className="cs_case_study cs_style_1 cs_hover_active">
                      <img src={aboutImg} alt="About us" className="cs_case_study_thumb " />
                    </div>
                    <div className="cs_case_study cs_style_1 cs_hover_active">
                      <img src={aboutImg2} alt="About us" className="cs_case_study_thumb cs_case_study_thumb2" />
                    </div>
                    <div className="cs_case_study cs_style_1 cs_hover_active">
                      <img src={aboutImg3} alt="About us" className="cs_case_study_thumb cs_case_study_thumb3" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    );
};

export default About3;