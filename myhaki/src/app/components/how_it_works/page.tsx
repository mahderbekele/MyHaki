'use client';
import NavBar from "@/app/shared_components/navbar";
import React from "react";
import { Poppins } from "next/font/google";
import Footer from "@/app/shared_components/footer";

const poppins = Poppins({
    subsets: ["latin"],
    weight: ["400", "600", "700"],
    variable: "--font-poppins",
});

const steps = [
  {
    number: 1,
    title: "Submit Case:",
    text: "Detainees’ families fill out a form in the MyHaki app with case details (e.g., reason for arrest, location) in English or Kiswahili.",
    img: "/images/first_pages.png",
    imgAlt: "Step 1 icon",
  },
  {
    number: 2,
    title: "Translation:",
    text: "The platform translates the case details to ensure clarity across languages.",
    img: "/images/home.png",
    imgAlt: "Step 2 icon",
    reverse: true,
  },
  {
    number: 3,
    title: "Case Categorization:",
    text: "A machine learning model analyzes the case to determine its type (e.g., criminal or civil) and urgency.",
    img: "/images/diagram.png",
    imgAlt: "Step 3 icon",
  },
  {
    number: 4,
    title: "Lawyer Matching:",
    text: "The system matches the case to a volunteer lawyer based on locality (e.g., Lang’ata) and expertise.",
    img: "/images/hammer.png",
    imgAlt: "Step 4 icon",
    reverse: true,
  },
  {
    number: 5,
    title: "Lawyer Assignment:",
    text: "A lawyer is assigned within 24 hours, and both the family of detainees and lawyer are notified via app.",
    img: "/images/front-view-man-woman-working-as-lawyers 1.png",
    imgAlt: "Step 5 icon",
  },
  {
    number: 6,
    title: "Track Progress:",
    text: "Families of detainees monitor case updates (e.g., lawyer assigned, case completed) in the app.",
    img: "/images/Screenshot from 2025-08-29 11-49-40 1.png",
    imgAlt: "Step 6 icon",
    reverse: true,
  },
];

export default function CaseSteps() {
  return (

    <div
      className="relative min-h-screen bg-black overflow-hidden flex flex-col justify-between"
      style={{
        backgroundImage: "url('/images/background.png')",
        backgroundRepeat: "repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
       <NavBar />
      <div className="w-full relative mb-6 md:mb-12" style={{ overflow: "hidden" }}>
     
        <img
          src="/images/how_it_works.png"
          alt="Section banner"
          className="w-full h-[220px] md:h-[350px] lg:h-[420px] object-cover block"
          style={{ width: "100%" }}
        />

        <div
          className="absolute top-0 left-0 w-full h-full"
          style={{
            background: "rgba(0, 0, 0, 0.45)",
            zIndex: 1,
            pointerEvents: "none",
          }}
        />
     
        <div
          className="absolute top-0 left-0 w-full h-full flex items-center justify-center"
          style={{ zIndex: 2, pointerEvents: "none" }}
        >
          <h1
            className="text-white text-3xl md:text-5xl lg:text-6xl font-bold tracking-wide"
            style={{
              fontFamily: poppins.style.fontFamily,
              letterSpacing: "0.05em",
              textShadow: "0 2px 24px rgba(0,0,0,0.7)",
            }}
          >
            How it works
          </h1>
        </div>
      </div>
      <div className="w-full max-w-7xl mx-auto py-8 md:py-16 flex flex-col gap-12 md:gap-20">
        {steps.map(
          ({ number, title, text, img, imgAlt, reverse }, idx) => (
            <div
              key={number}
              className={`
                flex flex-col-reverse md:flex-row
                ${reverse ? "md:flex-row-reverse" : ""}
                items-center md:items-start
                gap-8 md:gap-14
                px-2 md:px-4 lg:px-8
              `}
            >
              <div className={`
                flex flex-1 flex-row items-start
                ${reverse ? "justify-end md:text-right" : "justify-start"}
                w-full
              `}>
                <span className="text-white font-serif text-5xl md:text-7xl lg:text-8xl font-normal leading-none select-none mt-2 md:mt-0 mr-4 md:mr-8">
                  {number}
                </span>
                <p className={`
                  text-white font-sans text-base sm:text-lg md:text-2xl lg:text-3xl leading-relaxed max-w-lg
                  ${reverse ? "text-right" : "text-left"}
                  mt-1 md:mt-3 font-medium
                `}>
                  <b>{title}</b> {text}
                </p>
              </div>
              <div className="flex-shrink-0 mb-4 md:mb-0">
                <img
                  src={img}
                  alt={imgAlt}
                  className="
                    w-44 h-32
                    sm:w-64 sm:h-44
                    md:w-96 md:h-72
                    lg:w-[30rem] lg:h-[20rem]
                    object-contain
                  "
                />
              </div>
            </div>
          )
        )}
      </div>
<Footer />
    </div>
  );
}