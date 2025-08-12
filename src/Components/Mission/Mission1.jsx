import { Link } from "react-router-dom";

const Mission1 = () => {
    return (
        <div className="solution sp bg1">
            <div className="container">
                <div className="row align-items-center">
                    {/* Mission Text */}
                    <div className="col-lg-6">
                        <div className="heading1">
                            <span className="span">
                                <img src="/assets/img/icons/span1.png" alt="" /> Our Mission
                            </span>
                            <h2>Empowering Businesses with Data-Driven Financial Decisions</h2>
                            <div className="space16"></div>
                            <p>
                                At Insient Consulting, our mission is to empower businesses of all sizes to make informed, data-driven financial decisions that fuel growth and long-term success. We provide innovative FPnAInsights solutions and expert On-Demand CFO Consulting Services to help organizations optimize their financial performance, enhance operational efficiency, and navigate the complexities of today's dynamic business environment.
                            </p>
                            <div className="space16"></div>
                            <p>
                                We believe in harnessing the power of artificial intelligence, predictive analytics, and real-time financial insights to deliver actionable recommendations that drive profitability, improve cash flow, and reduce operational costs. Whether you're a small business seeking foundational insights or a large enterprise pursuing advanced strategies, we deliver the right expertise at the right time.
                            </p>

                            <div className="space30"></div>
                            <Link className="theme-btn1" to="/contact">
                                Get A Quote <span><i className="bi bi-arrow-right"></i></span>
                            </Link>
                        </div>
                    </div>

                    {/* Mission Images */}
                    <div className="col-lg-6">
                        <div className="solution-images">
                            <div className="image1">
                                <img src="/assets/img/others/solution-img1.png" alt="" />
                            </div>
                            <div className="image2">
                                <img src="/assets/img/others/solution-img2.png" alt="" />
                            </div>
                            <div className="image3">
                                <img src="/assets/img/others/solution-img3.png" alt="" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Mission1;
