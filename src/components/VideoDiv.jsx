import gsap from 'gsap';
import React, { useRef } from 'react'

const VideoDiv = ({ currentVideo, rotation }) => {
    const videoRef = useRef(null);
    const containerRef = useRef(null);

    const videoPlay = () => {
        if (videoRef.current) {
            videoRef.current.play();
        }
        if (containerRef.current) {
            gsap.to(containerRef.current, {
                scale: 1.2,
                duration: 0.3,
                ease: "power2.inOut"
            });
        }
    }

    const videoPause = () => {
        if (videoRef.current) {
            videoRef.current.pause();
        }
        if (containerRef.current) {
            gsap.to(containerRef.current, {
                scale: 1,
                duration: 0.3,
                ease: "power2.inOut"
            });
        }
    }

    return (
        <>
            <div
                ref={containerRef}
                onMouseEnter={videoPlay}
                onMouseLeave={videoPause}
                className="video-div rounded-[100%] w-[3vw] h-[3vw] overflow-hidden cursor-pointer"
            >
                <video
                    ref={videoRef}
                    src={currentVideo}
                    muted
                    loop
                    className="deadpool-video w-full h-full object-cover"
                    style={{ transform: `rotate(${rotation || 0}deg)` }}
                ></video>
            </div>
        </>
    )
}

export default VideoDiv
