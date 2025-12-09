import Headers from "@/sections/Header"
import Hero from "@/sections/Hero"
import ProductViewer from "@/sections/ProductViewer"
import Features from "@/sections/Features"
import Performance from "@/sections/Performance"
import Highlight from "@/sections/Highlight"
import Footer from "@/sections/Footer"
import { gsap } from "gsap"
import useMacBookPro from "@/store";

import { ScrollTrigger, SplitText } from "gsap/all"


gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  return (
    <main>
      <>
        <Headers />
        <Hero />
        <ProductViewer />
        <Features />
        <Performance />
        <Highlight />
        <Footer />

      </>
    </main>
  )
}
