"use client";

import { useRef } from "react";
import { performanceImages, performanceImgPositions } from "@/constents/index";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const Performance = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Text Animation
      gsap.fromTo(
        ".content p",
        { opacity: 1, y: 0 },
        {
          opacity: 1,
          y: 0,
          ease: "power1.out",
          scrollTrigger: {
            trigger: ".content p",
            start: "top bottom",
            end: "top center",
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );

      // Image Animation (Desktop only)
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        performanceImgPositions.forEach((pos) => {
          if (pos.id === "p5") return; // Skip p5 as requested

          const img = document.querySelector(`.performance-${pos.id}`);
          if (img) {
            const vars: any = { ease: "none" };

            if (pos.left !== undefined) vars.left = pos.left + "%";
            if (pos.right !== undefined) vars.right = pos.right + "%";
            if (pos.bottom !== undefined) vars.bottom = pos.bottom + "%";
            if ((pos as any).transform) vars.transform = (pos as any).transform;

            tl.to(img, vars, 0);
          }
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="w-dvw h-full overflow-hidden pt-20 lg:pt-20 flex flex-col items-center relative"
    >
      <h2 className="font-semibold text-3xl lg:text-6xl text-white max-w-2xl text-center">
        Next-level graphic Performance. Game on.
      </h2>

      <div className="wrapper w-full max-w-7xl 2xl:w-[100rem] h-[50vh] lg:h-screen relative mx-auto mt-10">
        {performanceImages.map(({ id, src }) => (
          <img
            key={id}
            src={src}
            alt={`Performance Image ${id}`}
            className={`performance-${id} absolute max-w-40 lg:max-w-[27rem] 2xl:max-w-[35rem] object-cover object-center ${id === "p1"
              ? "bottom-1/2 left-[23%] z-[1] max-sm:left-[33%]"
              : id === "p2"
                ? "bottom-[40%] right-[17%] z-[3] max-sm:right-[37%]"
                : id === "p3"
                  ? "bottom-1/4 right-[15%] z-[2] max-sm:right-[35%]"
                  : id === "p4"
                    ? "bottom-[15%] right-[10%] z-[1] max-sm:right-[30%]"
                    : id === "p5"
                      ? "bottom-[20%] left-1/2 -translate-x-1/2 scale-150"
                      : id === "p6"
                        ? "bottom-1/4 left-1/4 z-[2] max-sm:left-[35%]"
                        : id === "p7"
                          ? "bottom-[5%] left-[15%] z-[3] max-sm:left-[35%]"
                          : ""
              }`}
          />
        ))}
      </div>

      <div className="content mx-auto max-w-xl mt-24">
        <p className="lg:h3-semibold base-semibold text-center translate-y-10 opacity-0 px-5 text-white/70">
          Run graphics-intensive workflows with a responsiveness that keeps up
          with your imagination. The M4 family of chips features a GPU with a
          second-generation hardware-accelerated ray tracing engine that renders
          images faster, so{" "}
          <span className="text-white">
            gaming feels more immersive and realistic than ever.
          </span>{" "}
          And Dynamic Caching optimizes fast on-chip memory to dramatically
          increase average GPU utilization — driving a huge performance boost
          for the most demanding pro apps and games.
        </p>
      </div>
    </section>
  );
};

export default Performance;
