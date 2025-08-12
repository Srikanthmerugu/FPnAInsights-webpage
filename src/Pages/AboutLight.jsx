import About6 from "../Components/About/About6";
import BreadCumb from "../Components/Common/BreadCumb";
import Cta1 from "../Components/Cta/Cta1";
import MarqueeText from "../Components/MarqueeText/MarqueeText";
import Mission1 from "../Components/Mission/Mission1";
import Vission1 from "../Components/Mission/Vission1";
import Team2 from "../Components/Team/Team2";
import Testimonial1 from "../Components/Testimonial/Testimonial1";

const AboutLight = () => {
    return (
        <div>
            <BreadCumb Title="About Us" />
            {/* <MarqueeText /> */}

            <About6
                image3="/assets/img/about/about2-img1.png"
                image2="/assets/img/about/about2-img2.jpg"
                image1="/assets/img/about/about2-img3.jpg"

                experienceNum="03"
                experienceTitle="Years Of <br> Experience"
                subTitle="Our Story"
                title="Transforming Financial Management into a Strategic Advantage"
                content="Founded in 2021 by a seasoned CFO with over two decades of experience, Insient Consulting was built with a vision to revolutionize how finance drives business growth—by combining deep financial expertise with the power of AI and modern software. At the core of our innovation is FPnAInsights, our proprietary, AI-driven financial platform that delivers real-time insights, predictive analytics, and seamless ERP integration."
                counName1="AI-Driven Financial Insights"
                CounNum1="100%"
                counName2="On-Demand CFO Consulting"
                CounNum2="98%"
            />

            <Mission1 />
            {/* <Vission1 /> */}
            {/* <Testimonial1 /> */}
            {/* <Team2 /> */}
            <Cta1 />
        </div>
    );
};

export default AboutLight;
