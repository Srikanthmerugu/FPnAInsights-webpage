import { Link } from "react-router-dom";

const HowWork2 = () => {
    return (
        <div className="work3 sp">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-4">
                <div className="heading3 ">
                  <span className="span" data-aos="zoom-in-left" data-aos-duration="700">How It Works</span>
                  <h2 className="title tg-element-title text-justify">AI-Powered Financial Intelligence in 4 Simple Steps</h2>
                  <div className="space16"></div>
                  <p data-aos="fade-right" data-aos-duration="700">FPnAInsights transforms complex financial data into actionable insights through our intelligent analytics platform.</p>
                  <div className="space30"></div>
                  <div className="" data-aos="fade-right" data-aos-duration="900">
                    <Link className="theme-btn4 btn--ripple ripple" to="/demo">Get Started Now <i className="bi bi-arrow-right"></i></Link>
                  </div>
                </div>
              </div>
               <div className="col-lg-8">
                <div className="big-image image-anime">
                  <img src="/assets/img/work/work3-img.png" height="400px" alt="" />
                </div>
              </div>
            </div>

            <div className="space30"></div>
            <div className="row">
              <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-duration="700">
                <div className="work3-box">
                  <div className="heading3">
                    <span className="stap">STEP 01</span>
                    <h3><Link to="/features/data-integration">Connect Your Data Sources</Link></h3>
                    <p>Seamlessly integrate with accounting software, ERPs, or upload spreadsheets to our secure platform.</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-duration="1100">
                <div className="work3-box">
                  <div className="heading3">
                    <span className="stap">STEP 02</span>
                    <h3><Link to="/features/ai-analysis">AI Processing & Analysis</Link></h3>
                    <p>Our algorithms clean, structure, and analyze your financial data to identify key patterns and trends.</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-duration="900">
                <div className="work3-box">
                  <div className="heading3">
                    <span className="stap">STEP 03</span>
                    <h3><Link to="/features/insights">Real-Time Insights Delivery</Link></h3>
                    <p>Access interactive dashboards, automated reports, and predictive forecasts within minutes.</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-duration="800">
                <div className="work3-box">
                  <div className="heading3">
                    <span className="stap">STEP 04</span>
                    <h3><Link to="/features/decision-support">Strategic Decision Making</Link></h3>
                    <p>Leverage AI recommendations and scenario modeling to drive financial strategy with confidence.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    );
};

export default HowWork2;