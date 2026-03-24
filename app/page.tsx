import React from "react";
import Hero from "./components/Hero";
import Image from "next/image";
import ProductViewer from "./components/ProductViewer";
import { gsap } from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
gsap.registerPlugin(ScrollTrigger);
const page = () => {
  return (
    <main>
      <Hero></Hero>
      <ProductViewer></ProductViewer>
    </main>
  );
};

export default page;
