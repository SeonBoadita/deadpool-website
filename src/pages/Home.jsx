import React, { StrictMode, useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ScrollSmoother } from "gsap/ScrollSmoother"
import { TextPlugin } from "gsap/TextPlugin"
import { useGSAP } from "@gsap/react"
import Scroll from "../components/Scroll"
import cardImages from '../json/CardImages.json'
import VideoDiv from "../components/VideoDiv"
import TextAnimate from "../components/TextAnimate"
import SVG from '../components/SVG'
import bgDeadpool from '../assets/images/bg-deadpool.jpeg'

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, TextPlugin) // to help hover work with TEXT CHANGE for circle123 in gsap we use TextPlugin

const Home = () => {
    const circle1 = useRef(null)
    const circle2 = useRef(null)
    const circle3 = useRef(null)


    const [cardData, setCardDate] = useState([])
    const [page, setPage] = useState(true)

    useEffect(() => {
        setCardDate(cardImages)
        ScrollSmoother.create({
            wrapper: "#smooth-wrapper",
            content: "#smooth-content",
            smooth: 2,
            effects: true
        })
    }, [])

    const threeBubbleOneEnter = () => {
        gsap.to(circle1.current, {
            text: "Seon",
            scale: 1.5,
            ease: "back.inOut"
        })
    }
    const threeBubbleOneLeave = () => {
        gsap.to(circle1.current, {
            text: "S",
            scale: 1,
            ease: "back.inOut"
        })
    }
    const threeBubbleTwoEnter = () => {
        gsap.to(circle2.current, {
            text: "Francisco",
            scale: 1.5,
            zIndex: 33,
            ease: "back.inOut"
        })
    }
    const threeBubbleTwoLeave = () => {
        gsap.to(circle2.current, {
            text: "F",
            scale: 1,
            zIndex: 32,
            ease: "back.inOut"
        })
    }
    const threeBubbleThreeEnter = () => {
        gsap.to(circle3.current, {
            text: "Boadita",
            scale: 1.5,
            zIndex: 33,
            ease: "back.inOut"
        })
    }
    const threeBubbleThreeLeave = () => {
        gsap.to(circle3.current, {
            text: "B",
            scale: 1,
            zIndex: 31,
            ease: "back.inOut"
        })
    }

    useGSAP(() => {
        window.addEventListener("mousemove", (e) => {

            gsap.to(".horizontal-line", {
                y: -e.clientY * 0.04
            })
            gsap.to(".vertical-line", {
                x: -e.clientX * 0.04
            })
            gsap.to(".circle", {
                y: e.clientY * 0.06,
                x: e.clientX * 0.06
            })
            gsap.to(".background-image ", {
                y: -e.clientY * 0.02,
                x: (e.clientX * 0.02) + 200
            })
            gsap.to(".bg-text", {
                y: e.clientY * 0.007,
                x: -e.clientX * 0.007
            })
            gsap.to(".deadpool-img", {
                x: -e.clientX * 0.001
            })
            gsap.to(".three", {
                y: e.clientY * 0.001,
                x: -e.clientX * 0.001
            })
        })
        const tl = gsap.timeline()
        tl.from(".char", {
            rotateY: "70deg",
            opacity: 0,
            duration: 1,
            stagger: {
                amount: 0.5
            }
        })

        tl.from(".deadpool-img", {
            opacity: 0,
            duration: 0.5,
        }, ">")

        tl.from(".three", {
            y: -100,
            opacity: 0,
            duration: 0.5,
        }, ">")
    })
    useEffect(() => {
        if (cardData.length == cardImages.length) {

            gsap.from(".card", {
                opacity: 0,
                scale: 5,
                stagger: {
                    amount: 4
                },
                scrollTrigger: {
                    trigger: ".section2",
                    scrub: true,
                    pin: ".section2",
                    // markers: true,
                    start: "top top",
                    end: "bottom top",
                },
            })
        }
    }, [cardData])
    useGSAP(() => {
        gsap.to([".section2 .bottom-container", ".deadpool-img", ".scroller-cont"], {
            y: -300,
            scrollTrigger: {
                trigger: ".home-page-section",
                // markers: true,
                scrub: 4,
                start: "top top",
                end: "bottom top"
            }
        })
    })

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: ".section2",
                scrub: true,
                // markers: true,
                start: "bottom top",
                end: "bottom+=500vh top"
            }
        });
        tl.to(".cards-container", {
            y: -300,
            ease: "power4.inOut"
        })
        tl.to([".done", ".by", ".seon"], {
            y: -30,
            opacity: 0,
            ease: "power4.inOut"
        }, "<+=1%")
        tl.to([".third-section", ".bottom-container", ".bottom-div-section2"], {
            background: "white",
        }, "<")
        tl.to([".done", ".by", ".seon"], {
            color: "black"
        }, "<")
    })

    useGSAP(() => {

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: ".section2",
                scrub: true,
                start: "top top",
                end: "bottom top",
            }
        })
        tl.to(".card-section-2", {
            backgroundColor: "#ffffff",
            color: "#000000",
        })

        tl.to(".bottom-div-section2", {
            y: "-40vh",
        }, "<")

        tl.from(circle1.current, {
            x: "28.52vh",
            ease: "power2.inOut"
        }, "<")

        tl.from(circle3.current, {
            x: "-28.52vh",
            ease: "power2.inOut"
        }, "<")

        tl.from(".marvel-studio", {
            opacity: 0,
            ease: "power2.inOut"
        }, "<")
    })

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: ".third-section",
                start: "top top",
                end: "bottom top",
                pin: true,
                scrub: true,
                // markers: true
            }
        });
        tl.to(".mask-text", {
            transformOrigin: "center",
            scale: 100,
            opacity: 0,
            ease: "power3.inOut",
            onUpdate: function () {
                console.log(this.progress());
                if (this.progress() >= 0.8) {
                    document.querySelector(".svg").style.display = "none"
                    setPage(true)
                } else {
                    document.querySelector(".svg").style.display = "block"
                    setPage(false)
                }
            }
        })
    })

    useEffect(() => {
        if (page) {
            const tl = gsap.timeline();

            tl.from(".main-title h1", {
                y: -100,
                opacity: 0,
                duration: 0.8,
                ease: "power2.out"
            })
                .from(".main-title p", {
                    y: -50,
                    opacity: 0,
                    duration: 0.6,
                    ease: "power2.out"
                }, "-=0.4")
                .from(".character-info", {
                    x: -100,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power2.out"
                }, "-=0.5")
                .from(".quotes-section", {
                    x: 100,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power2.out"
                }, "-=0.6")
                .from(".movie-details", {
                    y: 80,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power2.out"
                }, "-=0.5")
                .from(".fun-facts", {
                    y: 80,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power2.out"
                }, "-=0.6")
                .from(".footer-text", {
                    y: 40,
                    opacity: 0,
                    duration: 0.6,
                    ease: "power2.out"
                }, "-=0.3")
        }
    }, [page])

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: ".third-section",
                start: "top center",
                end: "bottom center",
                scrub: false,
                toggleActions: "play none none reverse"
            }
        });

        tl.from(".main-title h1", {
            y: -100,
            opacity: 0,
            duration: 1,
            ease: "power2.out"
        })
            .from(".main-title p", {
                y: -50,
                opacity: 0,
                duration: 0.8,
                ease: "power2.out"
            }, "-=0.5")
            .from(".character-info", {
                x: -100,
                opacity: 0,
                duration: 1,
                ease: "power2.out"
            }, "-=0.7")
            .from(".quotes-section", {
                x: 100,
                opacity: 0,
                duration: 1,
                ease: "power2.out"
            }, "-=0.7")
            .from(".movie-details", {
                y: 100,
                opacity: 0,
                duration: 1,
                ease: "power2.out"
            }, "-=0.5")
            .from(".fun-facts", {
                y: 100,
                opacity: 0,
                duration: 1,
                ease: "power2.out"
            }, "-=0.5")
            .from(".footer-text", {
                y: 50,
                opacity: 0,
                duration: 0.8,
                ease: "power2.out"
            }, "-=0.3");
    })

    return (
        <>
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <section className='home-page-section font-["Poppins"] text-white bg-[#000000] h-screen w-screen relative top-0 left-0'>
                        <nav style={{ padding: "10px 20px" }} className="nab-bar fixed bg-transparent backdrop-blur-[0.5px] z-50 flex items-center justify-center flex-col w-full">
                            <div className="upper-nav flex items-center w-full justify-between">
                                <div className="logo">
                                    <img src="src/assets/images/nav-logo.png" alt="nav-logo" className="nav-logo relative w-[5vw] h-[5vh] object-cover" />
                                </div>
                                <ul className="nav-details relative top-0.5 uppercase list-none text-[0.8vw] flex items-center justify-center gap-5">
                                    <li className="list-items">top cast</li>
                                    <li className="list-items-dot relative bottom-2">.</li>
                                    <li className="list-items">production</li>
                                    <li className="list-items-dot relative bottom-2">.</li>
                                    <li className="list-items">box office</li>
                                    <li className="list-items-dot relative bottom-2">.</li>
                                    <li className="list-items">imax 6</li>
                                </ul>
                                <ul className="nav-side-bar flex items-center justify-between gap-5">
                                    <div className="search border rounded-full border-white w-9 h-9 flex items-center justify-center" style={{ padding: "5px" }}>
                                        <i className="fa-solid fa-magnifying-glass"></i>
                                    </div>
                                    <div className="profile border rounded-full border-white w-9 h-9 flex items-center justify-center" style={{ padding: "2px" }}>
                                        <i className="fa-regular fa-user"></i>
                                    </div>
                                    <div className="burger border rounded-full border-white bg-black w-12 h-12 flex items-center justify-center relative" style={{ padding: "2px" }}>
                                        <div className="burger absolute bottom-0 right-0 rounded-full w-2/3 h-2/3 -translate-x-1/4 -translate-y-1/4 flex items-center justify-center flex-col gap-1">
                                            <div className="line w-[1.5vw] h-0.5 bg-black transform translate-x-1"></div>
                                            <div className="line w-[1.5vw] h-0.5 bg-black transform -translate-x-1"></div>
                                        </div>
                                    </div>
                                </ul>
                            </div>
                        </nav>

                        <div className="main-container relative w-full h-full bg-black left-0 top-0">
                            <div style={{ padding: "40px 0 0 10px" }} className="bottom-nav absolute top-[5vw] flex uppercase items-center w-full justify-between">
                                <div className="left-bottom-nav flex items-center justify-center text-[0.77vw] gap-2">
                                    <div className="gen cursor-pointer group font-bold border-[1.6px] w-[4vw] h-fit border-white rounded-[20px] overflow-hidden relative">
                                        <div className="child-gen bg-[#db1421] absolute left-0 top-0 h-full w-0 group-hover:w-full transition-all duration-500 ease-in-out rounded-[20px]"></div>
                                        <div className="relative px-1.5 py-1 text-center text-white z-10 flex items-center justify-center">
                                            Action
                                        </div>
                                    </div>
                                    <div className="gen cursor-pointer group font-bold border-[1.6px] w-[4vw] h-fit border-white rounded-[20px] overflow-hidden relative">
                                        <div className="child-gen bg-[#db1421] absolute left-0 top-0 h-full w-0 group-hover:w-full transition-all duration-500 ease-in-out rounded-[20px]"></div>
                                        <div className="relative px-1.5 py-1 text-center text-white z-10 flex items-center justify-center">
                                            Comedy
                                        </div>
                                    </div>
                                    <div className="gen cursor-pointer group font-bold border-[1.6px] w-[3vw] h-fit border-white rounded-[20px] overflow-hidden relative">
                                        <div className="child-gen bg-[#db1421] absolute left-0 top-0 h-full w-0 group-hover:w-full transition-all duration-500 ease-in-out rounded-[20px]"></div>
                                        <div className="relative px-1.5 py-1 text-center text-white z-10 flex items-center justify-center">
                                            Si Fi
                                        </div>
                                    </div>
                                </div>
                                <div className="right-bottom-nav text-[0.8vw]">release nov 4 2024</div>
                            </div>
                            <img src="src/assets/images/bg.png" alt="bg-img" className="background-image z-5 absolute object-center w-fit h-full transform translate-x-1/3" />


                            <div className="bg-shapes relative w-screen h-screen top-0 left-0">
                                <div className="horizontal-line absolute w-screen h-[0.5px] bg-[#ffffff91] top-[14vh]"></div>
                                <div className="vertical-line absolute w-[0.5px] h-screen bg-bg-[#ffffff91] left-[51.5%]"></div>
                                <div className="circle absolute top-[47%] left-[47%] transform -translate-x-1/2 -translate-y-1/2 border border-[#ffffff91] rounded-[100%] w-[40vw] h-[40vw] bg-transparent"></div>
                                <div className="moving-band relative w-[500vw] h-screen top-[84vh] left-0">
                                    <Scroll color={"#101113"} scrollMove={false} val={0.1} />
                                </div>
                                <div className="three absolute top-[8vw] left-[48vw] z-10 text-white text-[5vw] font-[Anton]">III</div>
                                <div className="bg-text absolute top-[12vw] font-[Anton] font-extrabold left-[4vw] z-6 bg-transparent text-white text-[17vw]">
                                    <TextAnimate bgText={"DEADPOOL"} />
                                </div>

                                <img
                                    src="src/assets/images/deadpool.png"
                                    alt="deadpool"
                                    className="deadpool-img absolute bottom-0 left-[19.5vw] z-20 object-cover"
                                />
                                <div className="scroller-cont z-31 w-[500vw] absolute bottom-[4vh] left-0">
                                    <Scroll color={"#db1421"} scrollMove={true} val={0.5} />
                                </div>
                            </div>

                        </div>
                    </section>


                    <section className="section2 text-white bg-black z-30 relative w-full h-screen">
                        <div className="marvel-studio absolute w-[10vw] h-[50vh] top-0 left-[3vw] items-center justify-center z-31 flex flex-col">
                            <div className="upper-section-marvel-studio">
                                <div className="text-marvel-studio relative top-[3.5vw] text-black font-[Poppins] font-sans text-[12px] tracking-[2px]">A Movie By</div>
                                <img src="src/assets/images/marvel-studios.png" alt="marvel-studios" className="marvel-studio-img" />
                            </div>
                            <div className="lower-video-div flex items-center justify-around gap-1">
                                <VideoDiv currentVideo={"src/assets/videos/V01.mp4"} />
                                <VideoDiv currentVideo={"src/assets/videos/V02.mp4"} rotation={-90} />
                                <VideoDiv currentVideo={"src/assets/videos/V03.mp4"} rotation={-90} />
                            </div>

                        </div>

                        <div className="right-div marvel-studio flex items-center justify-around flex-col w-[20vw] h-[20vw] absolute text-black top-[11vh] right-[3vw] z-31">
                            <div className="deadpool-quotes font-[Anton] font-light text-[1.7vw]" style={{ padding: "5px" }}>
                                <h3>“You’re probably wondering why the red suit. Well, that’s so bad guys can’t see me bleed.”</h3>
                            </div>
                            <div className="links text-[1.5vw] relative flex items-center justify-center gap-2 bottom-[2vw]">
                                <a href="https://www.instagram.com/yourusername" target="_blank" rel="noopener noreferrer">
                                    <i className="fa-brands fa-github hover:text-[#181717]"></i>
                                </a>
                                <a href="https://www.instagram.com/yourusername" target="_blank" rel="noopener noreferrer">
                                    <i className="fa-brands fa-square-linkedin hover:text-[#0A66C2]"></i>
                                </a>
                                <a href="https://www.instagram.com/yourusername" target="_blank" rel="noopener noreferrer">
                                    <i className="fa-brands fa-instagram hover:bg-linear-to-tr hover:from-[#feda75] hover:via-[#d62976] hover:to-[#4f5bd5] hover:bg-clip-text hover:text-transparent transition-all duration-300"></i>
                                </a>
                            </div>
                        </div>





                        <div className="three-bubbles relative top-1/6 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[15vh] z-31 flex items-center justify-around gap-2.5">
                            <div onMouseEnter={threeBubbleOneEnter} onMouseLeave={threeBubbleOneLeave} ref={circle1} className="circles circle1 cursor-pointer z-33 w-[7vw] h-[7vw] bg-gray-100 rounded-[100%] text-black flex items-center justify-center text-5xl font-[Anton]" style={{ padding: "4px" }}>S</div>
                            <div onMouseEnter={threeBubbleTwoEnter} onMouseLeave={threeBubbleTwoLeave} ref={circle2} className="circles circle2 cursor-pointer w-[7vw] z-32 h-[7vw] border border-[#db4112] rounded-[100%] text-[#db4112] flex items-center justify-center text-5xl font-[Anton]">F</div>
                            <div onMouseEnter={threeBubbleThreeEnter} onMouseLeave={threeBubbleThreeLeave} ref={circle3} className="circles circle3 cursor-pointer z-31 text-gray-300 w-[7vw] h-[7vw] bg-gray-950 rounded-[100%] flex items-center justify-center text-5xl font-[Anton]">B</div>
                        </div>
                        <div className="container bg-black relative z-30 w-full h-screen -rotate-3 left-0 top-[-18vh]">
                        </div>
                        <div className="card-section-2 absolute z-30 w-screen h-full top-0 left-0 bg-black">

                            <div style={{ padding: "0 15px" }} className="bottom-div-section2 bg-black absolute border-[#db1421] border-t-8 bottom-0 rounded-t-[35px] left-0 top-[90vh] overflow-hidden w-full h-screen z-35">
                                <div className="bottom-container bg-black relative top-0 left-0 w-screen h-full">
                                    <div className="marvel-studio texts z-999 w-full h-full flex items-center justify-center">
                                        <div className="done absolute text-[14vw] left-[2%] top-[37%] font-[Anton] uppercase text-white tracking-[2.5vw]">
                                            <h1>done</h1>
                                        </div>
                                        <div className="by absolute text-[10vw] left-[44%] top-[53%] font-[Anton] uppercase text-white tracking-[2.5vw]">
                                            <h1>by</h1>
                                        </div>
                                        <div className="seon absolute text-[14vw] right-[1%] top-[53%] font-[Anton] uppercase text-white tracking-[2.5vw]">
                                            <h1>seon</h1>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="cards-container z-40 relative rounded-lg border border-[#ffffff41]  top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 w-[30vh] h-[20vw]">
                                <div className="card-text-container w-full h-full relative top-0 left-0">
                                    <h1 className="card-heading w-full h-[5vw] -rotate-90 top-[20.5vh] left-[2vw] transform -translate-x-1/2 text-[4vw] font-[Anton] absolute">DEADPOOL</h1>
                                    <h1 className="card-heading w-full h-[5vw] -rotate-90 top-[20.3vh] left-[7.5vw] transform -translate-x-1/2 text-[3vw] font-[Anton] absolute">MOMENTS</h1>
                                </div>

                                {
                                    cardData.map((val, key) => (
                                        <div key={key} className="card w-full h-full absolute rounded-lg top-0 left-0 overflow-hidden" style={{ transform: `rotateZ(${val.rotate}deg)` }}>
                                            <img src={val.src} alt={val.alt} className="card-image" />
                                        </div>

                                    ))
                                }
                            </div>
                        </div>
                    </section>

                    <section className="third-section w-full h-screen top-0 left-0 relative bg-black z-40 text-white overflow-hidden" style={{ paddingLeft: "60px", paddingRight: "60px" }}>
                        <div className="svg absolute left-0 top-0 w-full h-full flex items-center justify-center">
                            <svg viewBox='0 0 800 400' preserveAspectRatio='xMidYMid slice'>
                                <rect width="100%" height="100%" fill="transparent" />
                                <defs>
                                    <mask id="mask">
                                        <g className='mask-group' fill="white">
                                            <text
                                                className="mask-text"
                                                x="50%"
                                                y="50%"
                                                fontSize="13vw"
                                                textAnchor="middle"
                                                fill="white"
                                                dominantBaseline='middle'
                                                fontFamily='Anton'
                                            >
                                                DEADPOOL
                                            </text>

                                        </g>
                                    </mask>
                                </defs>

                                <image
                                    className="masked-image object-cover"
                                    href={bgDeadpool}
                                    width="100%"
                                    height="100%"

                                    preserveAspectRatio='xMidYMid slice'
                                    mask={`url(#mask)`}
                                />

                            </svg>
                        </div>

                        {page && (
                            <>
                                <div className="bg-image-deadpool absolute top-0 left-0 w-full h-full">
                                    <img src={bgDeadpool} alt={bgDeadpool} className="deadpool-img-div absolute inset-0 w-full h-full object-cover" />
                                    <div className="deadpool-img-overlay absolute inset-0 bg-black opacity-50"></div>
                                    <div className="deadpool-img-content absolute inset-0 flex items-center justify-center text-white">
                                    </div>
                                </div>

                                <div className="main-title absolute top-[8%] left-1/2 transform -translate-x-1/2 text-center z-50">
                                    <h1 className="text-9xl font-[Anton] text-[#db1421] tracking-widest">DEADPOOL</h1>
                                    <p className="text-2xl font-light text-gray-400 mt-2">The Merc with a Mouth</p>
                                </div>

                                <div className="character-info absolute top-[30%] left-[12%] max-w-md z-50">
                                    <h2 className="text-5xl font-[Anton] text-white mb-6 uppercase tracking-wide">Character</h2>
                                    <p className="text-lg leading-8 text-gray-300 font-light">
                                        Wade Wilson, a former Special Forces operative turned mercenary, undergoes an experimental procedure that leaves him with accelerated healing powers but also horribly disfigured.
                                    </p>
                                </div>

                                <div className="movie-details absolute bottom-[12%] left-[12%] z-50">
                                    <h2 className="text-4xl font-[Anton] text-white mb-6 uppercase tracking-wide">Movie Details</h2>
                                    <div className="space-y-3 text-gray-300 text-lg font-light">
                                        <p><span className="text-[#db1421] font-bold text-xl">Director:</span> <span className="ml-2">Tim Miller</span></p>
                                        <p><span className="text-[#db1421] font-bold text-xl">Writers:</span> <span className="ml-2">Rhett Reese, Paul Wernick</span></p>
                                        <p><span className="text-[#db1421] font-bold text-xl">Release:</span> <span className="ml-2">February 12, 2016</span></p>
                                        <p><span className="text-[#db1421] font-bold text-xl">Runtime:</span> <span className="ml-2">108 minutes</span></p>
                                        <p><span className="text-[#db1421] font-bold text-xl">Budget:</span> <span className="ml-2">$58 million</span></p>
                                    </div>
                                </div>

                                <div className="quotes-section absolute top-[30%] right-[5%] max-w-lg z-50">
                                    <h2 className="text-5xl font-[Anton] text-[#db1421] mb-8 uppercase tracking-wide">Iconic Quotes</h2>
                                    <div className="space-y-6">
                                        <blockquote className="text-xl italic text-white border-l-4 border-[#db1421] pl-6 font-light">
                                            "Maximum effort!"
                                        </blockquote>
                                        <blockquote className="text-lg italic text-gray-300 border-l-4 border-gray-700 pl-6 font-light">
                                            "I'm gonna do to you what Limp Bizkit did to music in the late 90s."
                                        </blockquote>
                                        <blockquote className="text-xl italic text-white border-l-4 border-[#db1421] pl-6 font-light">
                                            "You're probably wondering why the red suit. Well, that's so bad guys can't see me bleed."
                                        </blockquote>
                                    </div>
                                </div>

                                <div className="fun-facts absolute bottom-[12%] right-[5%] max-w-lg z-50">
                                    <h2 className="text-4xl font-[Anton] text-[#db1421] mb-6 uppercase tracking-wide">Fun Facts</h2>
                                    <ul className="space-y-4 text-gray-300 text-lg font-light">
                                        <li className="flex items-start gap-4">
                                            <span className="text-[#db1421] text-2xl">•</span>
                                            <span>Ryan Reynolds was paid $1 for the role</span>
                                        </li>
                                        <li className="flex items-start gap-4">
                                            <span className="text-[#db1421] text-2xl">•</span>
                                            <span>Deadpool breaks the fourth wall 31 times</span>
                                        </li>
                                        <li className="flex items-start gap-4">
                                            <span className="text-[#db1421] text-2xl">•</span>
                                            <span>The film was rated R for strong violence and language</span>
                                        </li>
                                        <li className="flex items-start gap-4">
                                            <span className="text-[#db1421] text-2xl">•</span>
                                            <span>Made over $780 million worldwide</span>
                                        </li>
                                    </ul>
                                </div>

                                <div className="footer-text absolute bottom-[2%] left-1/2 transform -translate-x-1/2 text-center z-50">
                                    <p className="text-2xl font-light text-gray-400 italic">
                                        "With great power comes great irresponsibility"
                                    </p>
                                    <p className="text-sm text-gray-500 mt-1">- Deadpool's Life Motto</p>
                                </div>
                            </>
                        )}

                    </section>
                    <section className="fourth-section w-full h-screen top-0 left-0 relative bg-transparent">
                    </section>
                </div>
            </div>
        </>
    )
}
export default Home
