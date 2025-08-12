import SectionTitle from "../Common/SectionTitle";
import PricingCard1 from "./PricingCard1";

const Pricing1 = () => {
    return (
        <div className="pricing sp">
          <div className="container">
            <div className="row">
              <div className="col-lg-8 m-auto text-center">
                <div className="heading1">
                    <SectionTitle
                        SubTitle="Our Pricing Plans"
                        Title="Flexible Financial Intelligence Solutions"
                    ></SectionTitle>
                    <p className="mt-3">All plans include implementation services (priced separately)</p>
                </div>
              </div>
            </div>

            <div className="space30"></div>
            <div className="row">

            <PricingCard1
                addClass="single-pricing-box"
                popularTitle=""
                title="Basic"
                price="$20,000"
                monthly="per year"
                content="Essential financial reporting for small teams getting started with AI-powered insights."
                featuretitle="Key Features:"
                featurelist={[ 
                    '2 Admin + 5 Business Users',
                    'Financial Reporting',
                    'Basic AI Suggestions',
                    'Annual Budgeting',
                    'Department-Level Forecasting',
                    'Role-Based Access',
                    'Email Support (48-hr response)'
                ]} 
                btnname="Get Started"
                btnUrl="#"
            ></PricingCard1>

            <PricingCard1
                addClass="single-pricing-box active"
                popularTitle="Most Popular"
                title="Professional"
                price="$30,000"
                monthly="per year"
                content="Advanced forecasting and planning for growing finance teams."
                featuretitle="Everything in Basic, plus:"
                featurelist={[ 
                    '3 Admin + 10 Business Users',
                    'Drill-Down to Transactions',
                    'Advanced AI Forecasting',
                    'Rolling Forecasts',
                    'Conversational AI (Ask Finance)',
                    'AI-Powered Recommendations',
                    'Client/Product-Level Forecasting',
                    'MFA Security',
                    'Email + Chat Support (24-hr)'
                ]} 
                btnname="Get Started"
                btnUrl="#"
            ></PricingCard1>            

            <PricingCard1
                addClass="single-pricing-box"
                popularTitle=""
                title="Enterprise"
                price="$40,000"
                monthly="per year"
                content="Comprehensive financial intelligence for large organizations with complex needs."
                featuretitle="Everything in Professional, plus:"
                featurelist={[ 
                    '3 Admin + 20 Business Users',
                    'ML Driver-Based Forecasting',
                    'Multi-Year Modeling (3-5 years)',
                    'Client-Specific Encryption',
                    'Priority Support with Dedicated CSM',
                    'Custom Implementation Options'
                ]} 
                btnname="Contact Sales"
                btnUrl="#"
            ></PricingCard1> 

            </div>
            <div className="row mt-4">
              <div className="col-lg-12 text-center">
                <p className="text-muted">
                  <small>
                    * Additional users: $5,000/year (3 business users)<br />
                    * Implementation: $7,500 (standard) or custom pricing for multiple entities
                  </small>
                </p>
              </div>
            </div>
          </div>
        </div>
    );
};

export default Pricing1;