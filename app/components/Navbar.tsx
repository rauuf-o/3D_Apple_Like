import React from "react";
import Image from "next/image";

const Navbar = () => {
  const links = [
    { label: "Store", href: "/" },
    { label: "Mac", href: "/" },
    { label: "iPhone", href: "/" },
    { label: "Watch", href: "/" },
    { label: "Vision", href: "/" },
    { label: "AirPods", href: "/" },
  ];

  return (
    <header className="w-screen fixed top-0 left-0 z-50 bg-black shadow-md">
      <nav className="container mx-auto flex items-center justify-between px-5 py-3">
        {/* Logo */}
        <div className="flex items-center">
          <Image src="/logo.svg" alt="logo" width={50} height={50} />
        </div>

        {/* Links */}
        <ul className="flex items-center gap-8">
          {links.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="text-white text-2xl font-medium relative transition-all duration-300"
              >
                {/* Shiny underline effect */}
                <span className="hover:text-gray-300 hover:animate-pulse">
                  {item.label}
                </span>
              </a>
            </li>
          ))}
        </ul>

        {/* Action buttons */}
        <div className="flex items-center gap-3">
          <button className="p-2 hover:scale-110 transition-transform duration-300">
            <Image src="/search.svg" alt="search" width={40} height={40} />
          </button>
          <button className="p-2 hover:scale-110 transition-transform duration-300">
            <Image src="/cart.svg" alt="cart" width={40} height={40} />
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
