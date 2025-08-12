import { Link } from "react-router-dom";

const Services3 = () => {
    return (
        <div className="service3 sp">
          <div className="container">

            <div className="row">
              <div className="col-lg-6 m-auto text-center">
                <div className="heading3">
                  <span className="span" data-aos="zoom-in-left" data-aos-duration="700">Our Solutions</span>
                  <h2 className="title tg-element-title">AI-Powered Financial Intelligence Platform</h2>
                </div>
              </div>
            </div>

            <div className="space30"></div>
            <div className="row align-items-center">
              <div className="col-lg-4">
                <div className="" data-aos="fade-right" data-aos-duration="700">
                  <div className="service3-box">
                    <div className="">
                      <div className="icon">
                        <img src="/assets/img/icons/service3-iocn1.png" alt="" />
                      </div>
                    </div>
                    <div className="heading3">
                      <h4><Link to="/service/service-details">AI Financial Dashboard</Link></h4>
                      <div className="space16"></div>
                      <p>Real-time visualization of revenue, profit, expenses and cash flow with intelligent anomaly detection and predictive trends.</p>
                    </div>
                  </div>
                </div>

                <div className="" data-aos="fade-right" data-aos-duration="1100">
                  <div className="service3-box">
                    <div className="">
                      <div className="icon">
                        <img src="/assets/img/icons/service3-iocn2.png" alt="" />
                      </div>
                    </div>
                    <div className="heading3">
                      <h4><Link to="/service/service-details">Predictive Forecasting</Link></h4>
                      <div className="space16"></div>
                      <p>AI-driven revenue and cash flow projections with scenario modeling to anticipate future financial performance.</p>
                    </div>
                  </div>
                </div>

                <div className="" data-aos="fade-right" data-aos-duration="900">
                  <div className="service3-box">
                    <div className="">
                      <div className="icon">
                        <img src="/assets/img/icons/service3-iocn3.png" alt="" />
                      </div>
                    </div>
                    <div className="heading3">
                      <h4><Link to="/service/service-details">Automated Reporting</Link></h4>
                      <div className="space16"></div>
                      <p>Eliminate manual report generation with AI-curated financial statements and executive summaries.</p>
                    </div>
                  </div>
                </div>

              </div>

              <div className="col-lg-4 ">
                <div className="main-image image-anime">
                  <img src="/assets/img/service/service3-img.png" height="390vh" alt="" />
                </div>
              </div>

              <div className="col-lg-4">
                <div className="" data-aos="fade-left" data-aos-duration="700">
                  <div className="service3-box">
                    <div className="">
                      <div className="icon">
                        <img src="/assets/img/icons/service3-iocn4.png" alt="" />
                      </div>
                    </div>
                    <div className="heading3">
                      <h4><Link to="/service/service-details">Virtual CFO</Link></h4>
                      <div className="space16"></div>
                      <p>AI-powered financial guidance with natural language Q&A for instant strategic insights.</p>
                    </div>
                  </div>
                </div>

                <div className="" data-aos="fade-left" data-aos-duration="1100">
                  <div className="service3-box">
                    <div className="">
                      <div className="icon">
                        <img src="/assets/img/icons/service3-iocn5.png" alt="" />
                      </div>
                    </div>
                    <div className="heading3">
                      <h4><Link to="/service/service-details">Expense Optimization</Link></h4>
                      <div className="space16"></div>
                      <p>Smart categorization and cost-saving recommendations based on spending patterns.</p>
                    </div>
                  </div>
                </div>

                <div className="" data-aos="fade-left" data-aos-duration="900">
                  <div className="service3-box">
                    <div className="">
                      <div className="icon">
                        <img src="/assets/img/icons/service3-iocn6.png" alt="" />
                      </div>
                    </div>
                    <div className="heading3">
                      <h4><Link to="/service/service-details">Multi-Org Management</Link></h4>
                      <div className="space16"></div>
                      <p>Consolidated financial oversight across subsidiaries, departments or business units.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    );
};

export default Services3;