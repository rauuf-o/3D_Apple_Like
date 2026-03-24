import React from "react";
import Hero from "./components/Hero";
import Image from "next/image";
const page = () => {
  return (
    <section id="hero">
      <div>
        <h1>MacBook Pro</h1>
        <Image src="/title.png" alt="MacBook Title" width={1000} height={400} />
      </div>
      <video src="/videos/hero.mp4 " autoPlay muted playsInline></video>
    </section>
  );
};

export default page;
