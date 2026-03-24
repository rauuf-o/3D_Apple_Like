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
    <header>
      <nav>
        <Image src="/logo.svg" alt="logo" width={50} height={50} />
        <ul>
          {links.map((item) => (
            <li key={item.label}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
        <div className="flex-center gap-3">
          <button>
            <Image src="/search.svg" alt="search" width={40} height={40} />
          </button>
          <button>
            <Image src="/cart.svg" alt="cart" width={40} height={40} />
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
