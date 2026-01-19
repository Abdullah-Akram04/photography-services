import React from "react";
import VideoCamera from "./assets/VideoCamera.svg";
import Home from "./assets/Home.svg";
import HdrCamera from "./assets/Hdr.svg";
import Eye from "./assets/Eye.svg";

function Bundleslist() {
    return (
        <div className="heading-1">
            <p className="heading-text">LIST OF BUNDLED SERVICES</p> {/* Specific class for heading */}
            <div className="bundles-list">
                <div className="list-item">
                    <ul>
                        <li>⭐⭐ FEATURE FILM </li>
                        <li>⭐⭐⭐ MOVIE BUNDLE</li>
                        <li>⭐⭐ 3D TOUR</li>
                        <li>⭐⭐ AERIAL TOUR</li>
                        <li>⭐⭐ SIZZLE REEL</li>
                        <li>⭐ GALLERY</li>
                    </ul>
                </div>
                <div className="icons">
                    <img className="img" src={VideoCamera} alt="Video Icon" />
                    <img className="img" src={Home} alt="Home-Icon" />
                    <img
                        className="img"
                        src={HdrCamera}
                        alt="HDR Camera Icon"
                    />
                    <img className="img" src={Eye} alt="Eye" />
                    <p>
                        We provide professional real estate photography services
                        that showcase properties in their best light. Whether
                        it's for listings, rentals, or architectural portfolios,
                        our goal is to highlight the unique features of each
                        home, making it stand out in the market
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Bundleslist;
