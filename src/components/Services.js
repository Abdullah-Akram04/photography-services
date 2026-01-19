import React from "react";
import VideoCamera from "./assets/VideoCamera.svg";
import Home from "./assets/Home.svg";
import HdrCamera from "./assets/Hdr.svg";
import Eye from "./assets/Eye.svg";
function Services() {
    return (
        <div className="services">
            <p className="service-heading">LIST OF SERVICES</p>
            <p className="services-para">
                We offer different levels and prices of video, photography, and
                3D packages catered to the type and size of your property.
            </p>
            <p>Our services include:</p>
            <div className="service-items">
                <div className="service-item">
                    <img className="img" src={VideoCamera} alt="Video Icon" />
                    <div className="content">
                        <h5>High-Def videos</h5>
                        <p className="para-list">
                            Experience crystal-clear visuals with our
                            high-definition video services
                        </p>
                    </div>
                </div>
                <div className="service-item">
                    <img className="img" src={Home} alt="Home Icon" />
                    <div className="content">
                        <h5>3D Virtual Tours</h5>
                        <p className="para-list">
                            Explore immersive 3D virtual tours to your property
                            like never before
                        </p>
                    </div>
                </div>
                <div className="service-item">
                    <img
                        className="img"
                        src={HdrCamera}
                        alt="HDR Camera Icon"
                    />
                    <div className="content">
                        <h5>HDR Photography</h5>
                        <p className="para-list">
                            Capture detailed, vibrant images with our HDR photo
                            services
                        </p>
                    </div>
                </div>
                <div className="service-item">
                    <img className="img" src={Eye} alt="Eye Icon" />
                    <div className="content">
                        <h5>Augmented Reality</h5>
                        <p className="para-list">
                            Enjoy interactive experiences with our Augmented
                            Reality services
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Services;
