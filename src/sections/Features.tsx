"use client";
import { useRef } from "react";
import { useMediaQuery } from "react-responsive";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Features = () => {
  const sectionRef = useRef(null);
  const maskRef = useRef(null);

  const isTablet = useMediaQuery({ query: "(max-width: 1024px)" });

  useGSAP(() => {
    if (!isTablet) {
      // Set initial state
      gsap.set(maskRef.current, { scale: 5, opacity: 0 });

      gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
          pin: true,
        },
      }).to(maskRef.current, {
        scale: 1,
        opacity: 1,
        ease: "power1.inOut",
        duration: 1,
      });
    }
  }, [isTablet]);

  return (
    <section ref={sectionRef} className="relative min-h-dvh overflow-hidden">
      <div className="relative h-dvh w-full">
        <video
          src="/videos/game.mp4"
          className="h-full w-full object-cover"
          loop
          muted
          autoPlay
          playsInline
        />

        {/* MASK IMAGE TARGETED BY GSAP */}
        <div ref={maskRef} className="absolute inset-0 z-10 flex-center">
          <img
            src="/mask-logo.svg"
            className="h-auto w-1/2 lg:w-1/4"
            alt="mask"
          />
        </div>
      </div>

      <div className="relative z-10 bg-black font-semibold text-xl text-white pb-20">
        <div className="container mx-auto px-5 lg:-mt-32 2xl:px-0 flex flex-col lg:flex-row justify-center gap-20">

          {/* LEFT CONTENT */}
          <div className="lg:max-w-md">
            <h2 className="font-semibold text-3xl lg:text-7xl text-white">
              Rocket Chip
            </h2>

            <div className="space-y-5 mt-7 pe-10">
              <p>
                Introducing{" "}
                <span className="font-semibold text-3xl lg:text-7xl text-white">
                  M4, the next generation of Apple silicon
                </span>
                . M4 powers
              </p>

              <p>
                It drives Apple Intelligence on iPad Pro, so you can write,
                create, and accomplish more with ease.
              </p>

              <p>
                A brand-new display engine delivers breathtaking precision,
                color accuracy, and brightness.
              </p>

              <p className="text-primary">Learn more about Apple Intelligence</p>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="max-w-3xs space-y-14">
            <div className="space-y-2">
              <p>Up to</p>
              <h3 className="font-semibold text-xl lg:text-5xl text-white">
                4x faster
              </h3>
              <p>pro rendering performance than M2</p>
            </div>

            <div className="space-y-2">
              <p>Up to</p>
              <h3 className="font-semibold text-xl lg:text-5xl text-white">
                1.5x faster
              </h3>
              <p>CPU performance than M2</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Features;
