"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useMediaQuery } from "react-responsive";

gsap.registerPlugin(ScrollTrigger);

const Highlight = () => {
    const isMobile = useMediaQuery({ query: "(max-width: 1024px)" });

    useGSAP(() => {
        gsap.to([".left-column", ".right-column"], {
            scrollTrigger: {
                trigger: "#highlights",
                start: isMobile ? "bottom bottom" : "top center",
            },
            y: 0,
            opacity: 1,
            stagger: 0.5,
            duration: 1,
            ease: "power1.inOut",
        });
    });

    return (
        <section
            id="highlights"
            className="container mx-auto lg:py-40 max-lg:px-5 overflow-hidden"
        >
            <h2 className="text-white font-semibold text-3xl lg:text-7xl text-center max-w-3xl mx-auto">
                There’s never been a better time to upgrade.
            </h2>
            <h3 className="text-[#F5F5F7] font-semibold text-xl lg:text-3xl text-center mt-10">
                Here’s what you get with the new MacBook Pro.
            </h3>

            <div className="masonry grid grid-cols-1 lg:grid-cols-2 gap-5 mt-20 text-[#F5F5F7]">
                {/* Left Column */}
                <div className="left-column flex flex-col justify-between gap-5 opacity-0 -translate-y-5">
                    <div className="h-full bg-[url(/highlight-bg.png)] bg-no-repeat bg-cover p-10 2xl:pt-32 lg:pt-20 rounded-3xl">
                        <img src="/laptop.png" alt="Laptop" className="mb-5" />
                        <p className="font-semibold text-4xl max-w-[200px]">
                            Fly through demanding tasks up to 9.8x faster.
                        </p>
                    </div>
                    <div className="bg-[#1D1D1F] p-10 rounded-3xl flex items-center gap-7">
                        <img src="/sun.png" alt="Sun" />
                        <p className="font-semibold lg:text-2xl 2xl:text-3xl">
                            A stunning <br />
                            Liquid Retina XDR <br />
                            display.
                        </p>
                    </div>
                </div>

                {/* Right Column */}
                <div className="right-column flex flex-col justify-between gap-5 opacity-0 -translate-y-5">
                    {/* Apple Gradient Card */}
                    <div className="relative p-[3px] rounded-[24px] bg-[linear-gradient(91deg,#0096ff_0%,#bb64ff_42%,#f2416b_74%,#eb7500_100%)]">
                        <div className="bg-[#1d1d1f] p-10 rounded-[21px] flex items-center gap-7 h-full w-full">
                            <img src="/ai.png" alt="AI" />
                            <p className="font-semibold lg:text-2xl 2xl:text-3xl">
                                Built for <br />
                                <span className="bg-[linear-gradient(91deg,#0096ff_0%,#bb64ff_42%,#f2416b_74%,#eb7500_100%)] bg-clip-text text-transparent">
                                    Apple Intelligence.
                                </span>
                            </p>
                        </div>
                    </div>

                    <div className="h-full bg-[#1D1D1F] p-10 2xl:pt-32 lg:pt-20 rounded-3xl">
                        <img src="/battery.png" alt="Battery" className="mb-5" />
                        <p className="font-semibold text-4xl max-w-sm">
                            Up to
                            <span className="bg-[linear-gradient(90deg,#35a98a_0%,#6dd400_100%)] bg-clip-text text-transparent">
                                {" "}
                                14 more hours{" "}
                            </span>
                            battery life.
                            <span className="text-gray-400 text-2xl block mt-2">
                                {" "}
                                (Up to 24 hours total.)
                            </span>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Highlight;