'use client';

import React from "react";
import { usePathname } from "next/navigation";
import { Poppins } from "next/font/google";


const navLinks = [
  { href: "/home", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/team", label: "Our Team" },
  { href: "/components/how_it_works", label: "How it works" },
  { href: "/faqs", label: "FAQs" },
];
const poppins = Poppins({
    subsets: ["latin"],
    weight: ["400", "600", "700"],
    variable: "--font-poppins",
});

const NavBar: React.FC = () => {
  const pathname = usePathname();

  return (
    <>
      <style>
        {`
        .navbar-header {
          border: none;
          background: #fff;
          padding: 24px 12px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-sizing: border-box;
          width: 100%;
        }
        .navbar-logo {
          display: flex;
          align-items: center;
        }
        .navbar-logo img {
          width: 180px;
          height: 60px;
          object-fit: contain;
        }
        .navbar-nav ul {
          display: flex;
          align-items: center;
          gap: 32px;
          list-style: none;
          margin: 0;
          margin-right: 40px;
          padding: 0;
        }
        .navbar-nav a {
          font-size: 20px;
          color: #111;
          font-weight: 400;
          text-decoration: none;
          font-family: poppins;
          transition: background 0.2s, color 0.2s;
          border-radius: 24px;
          padding: 8px 18px;
          display: inline-block;
        }
        .navbar-nav a.active {
          color: #fff;
          background: #7B0016;
        }
        @media (max-width: 900px) {
          .navbar-header {
            flex-direction: column;
            align-items: flex-start;
            padding: 18px 4vw;
          }
          .navbar-logo img {
            width: 140px;
            height: 46px;
          }
          .navbar-nav ul {
            gap: 18px;
            margin-right: 0;
            margin-top: 8px;
          }
          .navbar-nav a {
            font-size: 16px;
            padding: 7px 14px;
          }
        }
        @media (max-width: 600px) {
          .navbar-header {
            flex-direction: column;
            align-items: stretch;
            padding: 10px 2vw;
          }
          .navbar-logo img {
            width: 250px;
            height: 36px;
          }
          .navbar-nav ul {
            gap: 8px;
            margin-right: 0;
            flex-wrap: wrap;
          }
          .navbar-nav a {
            font-size: 13px;
            padding: 6px 8px;
          }
        }
        `}
      </style>
      <header className="navbar-header">
        <div className="navbar-logo">
          <img
            src="/images/logo.png"
            alt="MyHaki Logo"
          />
        </div>
        <nav className="navbar-nav">
          <ul>
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={isActive ? "active" : ""}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>
    </>
  );
};

export default NavBar;