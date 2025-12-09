import Headers from "@/sections/Header"
import Hero from "@/sections/Hero"
import ProductViewer from "@/sections/ProductViewer"
import Features from "@/sections/Features"
import { gsap } from "gsap"


import { ScrollTrigger, SplitText } from "gsap/all"

import useMacBookPro from "@/store";
gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  return (
    <main>
      <>
        <Headers />
        <Hero />
        <ProductViewer />
        <Features />

      </>
    </main>
  )
}
