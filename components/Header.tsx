"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import logo from "../app/images/King-Logo.png";
import Navigation from "./Navigation";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Iron Products", href: "/products" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Gallery", href: "/gallery" },
    { label: "Videos", href: "/videos" },
    { label: "Get A Quote", href: "/quote" },
    { label: "Contact", href: "/contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      if (scrollTop > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className={isScrolled ? "scrolled_header" : ""}>
      <Image
        src={logo}
        alt="logo"
        className={isScrolled ? "company_logo_scrolled" : "company_logo"}
      />
      <div className={isScrolled ? "scrolled" : "top-row"}>
        <div className="info">
          <a href="tel:818-847-1499">
            Tel: <strong>818.847.1499</strong>
          </a>
          <a href="mailto:kingironworks@gmail.com">
            Email: <strong>kingironworks@gmail.com</strong>
          </a>
          <a>
            Working Hours: <strong>07:00am-5:00pm</strong>
          </a>
          <Link href="/quote" className="header_button">
            Get A Quote
          </Link>
        </div>
      </div>
      <div className={`menu ${isMenuOpen ? "open" : ""}`}>
        <div className="burger" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
        <nav>
          <Navigation navLinks={navItems} />
        </nav>
      </div>
    </header>
  );
};

export default Header;
