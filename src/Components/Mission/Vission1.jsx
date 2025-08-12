import { Link } from "react-router-dom";

const Vission1 = () => {
    return (
        <div className="solution about-solution sp">
            <div className="container">
                <div className="row align-items-center">
                    {/* Vision Images */}
                    <div className="col-lg-6">
                        <div className="images">
                            <div className="row">
                                <div className="col-lg-12">
                                    <div className="image">
                                        <img src="/assets/img/about/visiton-img1.png" alt="" />
                                    </div>
                                </div>

                                <div className="col-lg-6">
                                    <div className="space30"></div>
                                    <div className="image">
                                        <img src="/assets/img/about/visiton-img2.png" alt="" />
                                    </div>
                                </div>

                                <div className="col-lg-6">
                                    <div className="space30"></div>
                                    <div className="image">
                                        <img src="/assets/img/about/visiton-img3.png" alt="" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Vision Text */}
                    <div className="col-lg-6">
                        <div className="heading1">
                            <span className="span">
                                <img src="/assets/img/icons/span1.png" alt="" /> Our Vision
                            </span>
                            <h2>Revolutionizing Financial Strategy with AI</h2>
                            <div className="space16"></div>
                            <p>
                                We envision a future where every business—large or small—has access to the same level of strategic financial insight as Fortune 500 companies. By combining advanced AI technology with executive-level expertise, we aim to make data-driven decision-making a reality for all.
                            </p>

                            <div className="item-box">
                                <div className="icon">
                                    <img src="/assets/img/icons/about-solution-iocn1.png" alt="" />
                                </div>
                                <div>
                                    <h3><a href="#">FPnAInsights Platform</a></h3>
                                    <div className="space10"></div>
                                    <p>
                                        Real-time analytics, predictive insights, and ERP integration in one unified platform to drive smarter business decisions.
                                    </p>
                                </div>
                            </div>

                            <div className="item-box">
                                <div className="icon">
                                    <img src="/assets/img/icons/about-solution-iocn2.png" alt="" />
                                </div>
                                <div>
                                    <h3><a href="#">On-Demand CFO Consulting</a></h3>
                                    <div className="space10"></div>
                                    <p>
                                        Strategic financial guidance tailored to your business goals, from budgeting to forecasting and growth planning.
                                    </p>
                                </div>
                            </div>

                            <div className="space30"></div>
                            <Link className="theme-btn1" to="/contact">
                                Get A Quote <span><i className="bi bi-arrow-right"></i></span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Vission1;
