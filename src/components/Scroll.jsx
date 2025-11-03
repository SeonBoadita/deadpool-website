import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import React, { useRef } from 'react'

const Scroll = ({ color, scrollMove, val }) => {

    gsap.registerPlugin(ScrollTrigger)
    const containerRef = useRef(null)

    useGSAP(() => {
        if (scrollMove) {
            window.addEventListener("scroll", () => {
                gsap.to(containerRef.current, {
                    x: -window.scrollY,
                })
            })
        }

        window.addEventListener("mousemove", (e) => {
            gsap.to(containerRef.current, {
                x: - ( e.clientY * val )
            })
        })
    })
    return (
        <>
            <div className="container absolute w-[500vw] h-[4vh] left-0 top-0 -rotate-3">
                <div ref={containerRef} style={{ padding: "3px 0" }} className={`moving-container transform -translate-x-[500px] bg-[${color}] left-0 top-0 w-[500vw] h-full flex gap-2`}>
                    {Array.from({ length: 500 }).map((_, i) => (
                        <img
                            key={i}
                            src="src/assets/images/logo.png"
                            alt=""
                            className="logo h-full w-auto"
                        />
                    ))}
                </div>
            </div>
        </>
    )
}

export default Scroll
