import React from "react";
import VideoVillas from "./assets/Villas video.mp4";

function Video() {
    return (
        <div className="video-item">
            <video src={VideoVillas} autoPlay muted loop />
            <div className="overlay"></div>
        </div>
    );
}

export default Video;
