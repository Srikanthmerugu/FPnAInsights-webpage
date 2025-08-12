import React from "react";

const ContactInfo1 = () => {
  return (
    <div>
      {/* Spacer */}
      <div className="space100"></div>

      {/* Contact Page */}
      <div className="contact-page">
        <div className="container">
          <div className="row">
            {/* Contact Information */}
            <div className="col-lg-6">
              <div className="contact-boxs">
                <div className="heading1">
                  <h2>Contact Information</h2>
                  <div className="space16"></div>
                  <p>
                    We have grown up with the internet revolution, and we know
                    how to deliver on its potential.
                  </p>
                </div>

                <div className="contact-box">
                  <div className="icon">
                    <img
                      src="/assets/img/icons/contact-page-icon1.png"
                      alt="Phone Icon"
                    />
                  </div>
                  <div className="heading">
                    <h5>Contact Us</h5>
                    <a href="tel:(124)555-6565" className="text">
                      (124) 555-6565
                    </a>
                  </div>
                </div>

                <div className="contact-box">
                  <div className="icon">
                    <img
                      src="/assets/img/icons/contact-page-icon2.png"
                      alt="Email Icon"
                    />
                  </div>
                  <div className="heading">
                    <h5>Send Us a Mail</h5>
                    <a
                      href="mailto:admin@insientconsulting.org"
                      className="text"
                    >
                      admin@insientconsulting.org
                    </a>
                  </div>
                </div>

                <div className="contact-box">
                  <div className="icon">
                    <img
                      src="/assets/img/icons/contact-page-icon3.png"
                      alt="Location Icon"
                    />
                  </div>
                  <div className="heading">
                    <h5>Office Location</h5>
                    <p className="text">
                      73 Bridge St, Brooklyn, Arkansas
                      <br />
                      85032, United States, NY 10018
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="col-lg-6">
              <div className="contact-form-details">
                <div className="heading1">
                  <h2>Book Your Demo Today</h2>
                  <p>
                    Contact us for an AI-driven financial insights tool tailored
                    to your needs.
                  </p>
                </div>
                <form action="#">
                  <div className="row">
                    <div className="col-lg-6">
                      <div className="single-input">
                        <input type="text" placeholder="First Name" required />
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="single-input">
                        <input type="text" placeholder="Last Name" required />
                      </div>
                    </div>

                    <div className="col-lg-6">
                      <div className="single-input">
                        <input
                          type="email"
                          placeholder="Email"
                          required
                        />
                      </div>
                    </div>

                    <div className="col-lg-6">
                      <div className="single-input">
                        <input
                          type="tel"
                          placeholder="Phone"
                        />
                      </div>
                    </div>

                    <div className="col-lg-12">
                      <div className="single-input">
                        <textarea
                          cols="30"
                          rows="5"
                          placeholder="Message"
                          required
                        ></textarea>
                      </div>
                    </div>

                    {/* reCAPTCHA Placeholder */}
                    {/* <div className="col-lg-12 mb-3">
                      <div
                        style={{
                          background: "#f1f1f1",
                          padding: "15px",
                          borderRadius: "6px",
                          textAlign: "center",
                          color: "#666",
                        }}
                      >
                        [ Google reCAPTCHA Placeholder ]
                      </div>
                    </div> */}

                    <div className="col-lg-12">
                      <button className="theme-btn1">
                        Submit{" "}
                        <span>
                          <i className="bi bi-arrow-right"></i>
                        </span>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* AI Insights Section */}
          <div className="row mt-5">
            <div className="col-12 text-center">
              <h2>Revolutionize Your Financial Insights</h2>
              <p>
                Harness cutting-edge AI technology to gain deeper insights into
                your financial portfolio and make smarter, data-driven decisions
                that drive growth and success.
              </p>
              <a href="#explore" className="theme-btn1">
                Explore Now
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Spacer */}
      <div className="space100"></div>

      {/* Google Map */}
      <div className="contact-map-page">
        <iframe
          title="Office Location Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d196064.65881483705!2d88.93201515862421!3d24.061083775097945!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39febca82f6a21ed%3A0x4040980d7c6874f8!2sKushtia%20District!5e0!3m2!1sen!2sbd!4v1673751720794!5m2!1sen!2sbd"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
};

export default ContactInfo1;
