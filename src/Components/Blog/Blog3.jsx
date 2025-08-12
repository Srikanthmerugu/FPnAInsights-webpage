import { Link } from "react-router-dom";

const Blog3 = () => {
    return (
        <div className="blog3 sp">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 m-auto text-center">
              <div className="heading3">
                <span className="span" data-aos="zoom-in-left" data-aos-duration="700"> Our Blog & News</span>
                <h2 className="title tg-element-title">Unlocking The Power Of Technology: Insights From Insient Consulting</h2>
              </div>
            </div>
          </div>
  
          <div className="space30"></div>
          <div className="row">
            <div className="col-lg-6">
              <div className="blog3-box" data-aos="zoom-in-up" data-aos-duration="800">
                <div className="heading3">
                  <div className="tags">
                    <a href="#" className="date"><img src="/assets/img/icons/date3.png" alt="" /> Feb 24, 24</a>
                    <a href="#" className="date outhor"><img src="/assets/img/icons/blog-icon1.png" alt="" /> M.Rahman</a>
                  </div>
                <h3><Link to="/blog/blog-details">Proven Strategies to Enhance Financial Performance</Link></h3>
                <div className="space16"></div>
                <p>In today’s fast-paced and increasingly competitive business environment, improving financial performance is more crucial than ever. Whether you're.. </p>
                <div className="space16"></div>
                <Link to="/blog/blog-details" className="learn">Read More <span><i className="bi bi-arrow-right"></i></span></Link>
                </div>
                <div className="image image-anime">
                  {/* <img src="/assets/img/blog/blog3-img1.png" alt="" /> */}
                  <img src="https://cdn.durable.co/getty/16tFlqqpGSZ2B7OoV578LGz6jYW19ApOc1ZXR3HuuFrAqGNZZU6Tgdxw9B9eRSl4.jpeg" alt="" />
                </div>
              </div>
            </div>
  
            <div className="col-lg-6">
              <div className="blog3-box" data-aos="zoom-in-up" data-aos-duration="1100">
                <div className="heading3">
  
                  <div className="tags">
                    <a href="#" className="date"><img src="/assets/img/icons/date3.png" alt="" /> Feb 24, 24</a>
                    <a href="#" className="date outhor"><img src="/assets/img/icons/blog-icon1.png" alt="" /> M.Rahman</a>
                  </div>
  
                <h3><Link to="/blog/blog-details">Operational Excellence: Strategies for Long-Term Success</Link></h3>
                <div className="space16"></div>
                <p>Operational excellence is a holistic approach that focuses on continuously improving an organization's performance. It involves aligning people, processe..</p>
                <div className="space16"></div>
                <Link to="/blog/blog-details" className="learn">Read More <span><i className="bi bi-arrow-right"></i></span></Link>
                </div>
                <div className="image image-anime">
                  {/* <img src="/assets/img/blog/blog3-img2.png" alt="" /> */}
                  <img src="https://cdn.durable.co/getty/16tFlqqpGSZ2B7OoV578LGz6jYW19ApOc1ZXR3HuuFrAqGNZZU6Tgdxw9B9eRSl4.jpeg" alt="" />
                </div>
              </div>
            </div>
  
  
          </div>
        </div>
       </div>
    );
};

export default Blog3;