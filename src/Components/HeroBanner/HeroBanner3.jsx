import { Link } from "react-router-dom";
import parse from 'html-react-parser';
import { useEffect } from "react";
import loadBackgroudImages from "../Common/loadBackgroudImages";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import icon1 from '../../../public/assets/img/icons/service-icon5.png';
import icon2 from '../../../public/assets/img/icons/service-icon3.png';
import icon3 from '../../../public/assets/img/icons/service-icon2.png';

const HeroBanner3 = ({bgImg, title, conetnt, mainImage, shape1, shape2, footerTitle, footerContent}) => {
    const [ref, inView] = useInView({
        triggerOnce: false,
        threshold: 0.1
    });
    const controls = useAnimation();

    useEffect(() => {
        loadBackgroudImages();
        if (inView) {
            controls.start("visible");
        }
    }, [controls, inView]);

    // Enhanced floating icons with different icons and better paths
    const floatingIcons = [
        { 
            // icon: icon1, 
            size: 40, 
            initial: { x: -100, y: -50, opacity: 0, scale: 0.8 },
            animate: { 
                x: [-100, -150, -100, -50, -100],
                y: [-50, -80, -50, -20, -50],
                opacity: 1,
                scale: [0.8, 1.1, 1],
                rotate: [0, 45, 90, 135, 180]
            },
            transition: { 
                duration: 12,
                repeat: Infinity,
                ease: "easeInOut"
            }
        },
        { 
            // icon: icon2, 
            size: 50, 
            initial: { x: 100, y: -80, opacity: 0, scale: 0.7 },
            animate: { 
                x: [100, 150, 100, 50, 100],
                y: [-80, -120, -80, -40, -80],
                opacity: 1,
                scale: [0.7, 1.2, 1],
                rotate: [0, -45, -90, -135, -180]
            },
            transition: { 
                duration: 15,
                repeat: Infinity,
                ease: "easeInOut"
            }
        },
        { 
            icon: icon3, 
            size: 45, 
            initial: { x: -150, y: 80, opacity: 0, scale: 0.6 },
            animate: { 
                x: [-150, -200, -150, -100, -150],
                y: [80, 120, 80, 40, 80],
                opacity: 1,
                scale: [0.6, 1.3, 1],
                rotate: [0, 90, 180, 270, 360]
            },
            transition: { 
                duration: 18,
                repeat: Infinity,
                ease: "easeInOut"
            }
        },
        { 
            // icon: icon1, 
            size: 35, 
            initial: { x: 150, y: 60, opacity: 0, scale: 0.9 },
            animate: { 
                x: [150, 200, 150, 100, 150],
                y: [60, 100, 60, 20, 60],
                opacity: 1,
                scale: [0.9, 1.1, 1],
                rotate: [0, -90, -180, -270, -360]
            },
            transition: { 
                duration: 14,
                repeat: Infinity,
                ease: "easeInOut"
            }
        },
        { 
            icon: icon2, 
            size: 30, 
            initial: { x: 0, y: -120, opacity: 0, scale: 0.5 },
            animate: { 
                x: [0, -50, 0, 50, 0],
                y: [-120, -150, -120, -90, -120],
                opacity: 1,
                scale: [0.5, 1.5, 1],
                rotate: [0, 180, 360, 180, 0]
            },
            transition: { 
                duration: 16,
                repeat: Infinity,
                ease: "easeInOut"
            }
        },
    ];

    // Main image animation variants
    const mainImageVariants = {
        hidden: { scale: 0.8, opacity: 0 },
        visible: {
            scale: 1,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 60,
                damping: 10,
                mass: 0.5
            }
        }
    };

    // Title animation variants
    const titleVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: [0.2, 0.8, 0.2, 1]
            }
        }
    };

    // Content animation variants
    const contentVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                duration: 0.8,
                delay: 0.3,
                ease: "easeOut"
            }
        }
    };

    // Circle shape animation variants
    const circleVariants = {
        hidden: { rotate: 0 },
        visible: {
            rotate: 360,
            transition: {
                duration: 25,
                repeat: Infinity,
                ease: "linear"
            }
        }
    };

    // Shape animation variants
    const shapeVariants = {
        hidden: { y: 0 },
        visible: {
            y: [0, -30, 0],
            transition: {
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
            }
        }
    };

    return (
        <div className="hero3" data-background={bgImg} ref={ref}>
            <div className="container">
                <div className="row">
                    <div className="col-lg-9 m-auto text-center">
                        <div className="main-heading _relative">
                            <motion.h1 
                                className="title tg-element-title"
                                variants={titleVariants}
                                initial="hidden"
                                animate={controls}
                            >
                                {parse(title)}
                                <motion.span
                                    animate={{
                                        scale: [1, 1.1, 1],
                                        rotate: [0, 5, -5, 0]
                                    }}
                                    transition={{
                                        duration: 4,
                                        repeat: Infinity,
                                        repeatType: "reverse"
                                    }}
                                >
                                    <img className="shape-animaiton3" src="/assets/img/icons/main-heading-span3.png" alt="" />
                                </motion.span>
                            </motion.h1>
                            <div className="space16"></div>
                            <motion.p
                                variants={contentVariants}
                                initial="hidden"
                                animate={controls}
                            >
                                {parse(conetnt)}
                            </motion.p>

                            <motion.img 
                                className="arrow-shape shape-animaiton4" 
                                src="/assets/img/shapes/hero3-arrow-shape.png" 
                                alt=""
                                initial={{ x: -50, opacity: 1 }}
                                animate={controls}
                                transition={{
                                    x: { duration: 0.8, delay: 0.5, ease: "easeOut" },
                                    opacity: { duration: 0.8, delay: 0.5 }
                                }}
                            />
                            <div className="space50"></div>
                            <div className="hero3-main-images _relative">
                                {/* Main image with enhanced animation */}
                              <motion.div 
    className="main-image shape-animaiton3 border rounded"
    variants={mainImageVariants}
    initial="hidden"
    animate={controls}
>
    <motion.img 
        src={mainImage} 
        alt=""
        className="border rounded"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300 }}
    />
</motion.div>

                                
                                {/* Enhanced floating icons */}
                                {floatingIcons.map((icon, index) => (
                                    <motion.img
                                        key={index}
                                        src={icon.icon}
                                        alt=""
                                        style={{
                                            position: 'absolute',
                                            width: `${icon.size}px`,
                                            zIndex: 2,
                                            filter: 'drop-shadow(0 5px 10px rgba(0,0,0,0.2))'
                                        }}
                                        initial={icon.initial}
                                        animate={controls}
                                        variants={{
                                            visible: icon.animate
                                        }}
                                        transition={icon.transition}
                                        whileHover={{ scale: 1.2 }}
                                    />
                                ))}
                                
                                <div className="circle-shape">
                                    <motion.img 
                                        className="shape1 shape-animaiton4" 
                                        src={shape1} 
                                        alt="" 
                                        width="300px"
                                        variants={circleVariants}
                                        initial="hidden"
                                        animate={controls}
                                    />
                                    {/* <a href="#">
                                        <motion.img 
                                            className="shape2" 
                                            src="/assets/img/shapes/hero2-shape2.png" 
                                            alt=""
                                            whileHover={{ 
                                                scale: 1.2,
                                                rotate: [0, 10, -10, 0]
                                            }}
                                            whileTap={{ scale: 0.9 }}
                                            transition={{ 
                                                type: "spring",
                                                stiffness: 300
                                            }}
                                        />
                                    </a> */}
                                </div>
                                
                                <motion.div 
    className="image-shape shape-animaiton3 border rounded"
    variants={shapeVariants}
    initial="hidden"
    animate={controls}
>
    <motion.img 
        src={shape2} 
        alt="" 
        width="250px"
        className="border rounded" 
        whileHover={{ scale: 1.1 }}
    />
</motion.div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeroBanner3;