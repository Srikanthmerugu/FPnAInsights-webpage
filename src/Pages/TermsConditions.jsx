import React from "react";
import BreadCumb from "../Components/Common/BreadCumb";

const TermsConditions = () => {
  return (
    <div>

         <div>
            <BreadCumb Title="Terms-Conditions"></BreadCumb>
            {/* <MarqueeText></MarqueeText> */}
            {/* <ContactInfo1></ContactInfo1> */}
            {/* <Cta1></Cta1> */}
        </div>
      {/* Spacer */}
      <div className="space100"></div>

      {/* Terms Page */}
      <div className="terms-page">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="heading1 text-center mb-5">
                <h1>Terms and Conditions</h1>
                <p>Last Updated: January 1, 2025</p>
              </div>

              <div className="terms-content">
                <div className="terms-section">
                  <h4>1. Acceptance of Terms</h4>
                  <p>
                    By accessing or using the fpnAInsights platform ("Service"), 
                    you agree to be bound by these Terms and Conditions. If you do 
                    not agree to all terms, please do not use our Service.
                  </p>
                </div>

                <div className="terms-section">
                  <h4>2. Service Description</h4>
                  <p>
                    fpnAInsights provides AI-driven financial planning and analysis 
                    tools along with On-Demand CFO Consulting Services. Our platform 
                    integrates with your financial systems to deliver actionable insights.
                  </p>
                </div>

                <div className="terms-section">
                  <h4>3. User Responsibilities</h4>
                  <p>
                    You agree to:
                  </p>
                  <ul>
                    <li>Provide accurate and complete information when registering</li>
                    <li>Maintain the confidentiality of your account credentials</li>
                    <li>Use the Service only for lawful purposes</li>
                    <li>Not attempt to reverse engineer or disrupt the Service</li>
                  </ul>
                </div>

                <div className="terms-section">
                  <h4>4. Data Ownership and Usage</h4>
                  <p>
                    You retain all rights to your financial data. By using our Service, 
                    you grant fpnAInsights a limited license to process your data solely 
                    for the purpose of providing the Service.
                  </p>
                </div>

                <div className="terms-section">
                  <h4>5. Subscription and Payments</h4>
                  <p>
                    Our Service is offered on a subscription basis. You agree to pay all 
                    fees in accordance with your selected plan. We use third-party payment 
                    processors and do not store your payment card information.
                  </p>
                </div>

                <div className="terms-section">
                  <h4>6. Intellectual Property</h4>
                  <p>
                    All intellectual property rights in the Service, including software, 
                    algorithms, and user interfaces, remain the exclusive property of 
                    fpnAInsights. You may not copy, modify, or create derivative works.
                  </p>
                </div>

                <div className="terms-section">
                  <h4>7. Disclaimer of Warranties</h4>
                  <p>
                    The Service is provided "as is" without warranties of any kind. 
                    fpnAInsights does not guarantee the accuracy of financial insights 
                    or that the Service will be uninterrupted or error-free.
                  </p>
                </div>

                <div className="terms-section">
                  <h4>8. Limitation of Liability</h4>
                  <p>
                    fpnAInsights shall not be liable for any indirect, incidental, or 
                    consequential damages arising from your use of the Service. Our total 
                    liability shall not exceed the amount you paid for the Service in the 
                    last 12 months.
                  </p>
                </div>

                <div className="terms-section">
                  <h4>9. Termination</h4>
                  <p>
                    We may terminate or suspend your access to the Service at any time 
                    for violation of these Terms. You may terminate your subscription 
                    at any time through your account settings.
                  </p>
                </div>

                <div className="terms-section">
                  <h4>10. Governing Law</h4>
                  <p>
                    These Terms shall be governed by the laws of the State of New York, 
                    without regard to its conflict of law provisions.
                  </p>
                </div>

                <div className="terms-section">
                  <h4>11. Changes to Terms</h4>
                  <p>
                    We may modify these Terms at any time. We will notify you of 
                    significant changes through the Service or via email. Continued use 
                    after changes constitutes acceptance of the new Terms.
                  </p>
                </div>

                <div className="terms-section">
                  <h4>12. Contact Information</h4>
                  <p>
                    For questions about these Terms, please contact us at:
                  </p>
                  <ul className="contact-info-list">
                    <li>
                      <i className="bi bi-envelope"></i> 
                      <a href="mailto:info@fpnainsights.com">info@fpnainsights.com</a>
                    </li>
                    <li>
                      <i className="bi bi-telephone"></i> 
                      <a href="tel:(124)555-6565">(124) 555-6565</a>
                    </li>
                    <li>
                      <i className="bi bi-geo-alt"></i> 
                      73 Bridge St, Brooklyn, Arkansas 85032, United States
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Spacer */}
      <div className="space100"></div>
    </div>
  );
};

export default TermsConditions;