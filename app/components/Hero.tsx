import React from "react";
import Image from "next/image";
const Hero = () => {
  return (
    <section id="hero">
      <div>
        <h1>MacBook Pro</h1>
        <Image src="/title.png" alt="MacBook Title" width={1000} height={400} />
      </div>
      <video src="/videos/hero.mp4" autoPlay muted playsInline></video>
      <button>Buy</button>
      <p>From $1599 or 133$/mo for 12 months</p>
    </section>
  );
};

export default Hero;
