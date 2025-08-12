import { Link } from "react-router-dom";

const Cta1 = () => {
  return (
    <div className="cta">
      <div className="container">
        <div className="row align-items-center">
          {/* Left Content */}
          <div className="col-lg-7">
            <div className="heading1-w">
              <h2 className="title tg-element-title">
                Unlock Smarter Financial Decisions with FPnAInsights
              </h2>
              <div className="space16"></div>
              <p
                data-aos="fade-right"
                data-aos-duration="700"
              >
                Take control of your financial future with AI-powered insights, 
                predictive analytics, and automated reporting. Connect with us 
                today to explore how FPnAInsights can streamline your planning, 
                forecasting, and decision-making.
              </p>
            </div>
          </div>

          {/* Right Buttons */}
          <div className="col-lg-5">
            <div className="buttons">
              <Link className="cta-btn1" to="/contact">
                Get a Free Demo
                <span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor"
                    className="bi bi-arrow-right-short" viewBox="0 0 16 16">
                    <path fillRule="evenodd"
                      d="M4 8a.5.5 0 0 1 .5-.5h5.793L8.146 5.354a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 
                      .708l-3 3a.5.5 0 0 1-.708-.708L10.293 8.5H4.5A.5.5 0 0 1 4 8" />
                  </svg>
                </span>
              </Link>

              <Link className="cta-btn2" to="/">
                Explore Solutions
                <span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor"
                    className="bi bi-arrow-right-short" viewBox="0 0 16 16">
                    <path fillRule="evenodd"
                      d="M4 8a.5.5 0 0 1 .5-.5h5.793L8.146 5.354a.5.5 0 1 1 .708-.708l3 
                      3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L10.293 8.5H4.5A.5.5 0 0 1 4 8" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cta1;
