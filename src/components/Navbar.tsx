import Link from "next/link";
import React from "react";
//  hasBorderBottom ? "border-b text-black" : "text-white"
export const Navbar = ({ hasBorderBottom }: { hasBorderBottom?: boolean }) => {
  // TODO: Add a border bottom to the navbar if hasBorderBottom is true
  return (
    <nav
      className={`z-20 absolute top-0 left-0 w-full flex items-center justify-between py-6 px-8 text-md font-bold ${
        hasBorderBottom ? "border-b border-b-black text-black" : "text-white"
      }`}
    >
      <div className="left space-x-12">
        <Link href="/portfolio">Portfolio</Link>
        <Link href="/services">Services</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </div>
      <Link href="/" className="center -ml-72">
        Archura Studio
      </Link>
      <div className="right">Menu</div>
    </nav>
  );
};
