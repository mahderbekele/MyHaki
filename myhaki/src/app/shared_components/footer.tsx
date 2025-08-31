'use client';

import { IconBaseProps } from "react-icons";
import {
  FaWhatsapp as FaWhatsappIcon,
  FaInstagram as FaInstagramIcon,
  FaTwitter as FaTwitterIcon,
} from "react-icons/fa";
import {
  MdEmail as MdEmailIcon,
  MdLocationOn as MdLocationOnIcon,
  MdPhone as MdPhoneIcon,
} from "react-icons/md";

const FaWhatsapp = (props: IconBaseProps & { className?: string }) => (
  <FaWhatsappIcon {...props} />
);
const FaInstagram = (props: IconBaseProps & { className?: string }) => (
  <FaInstagramIcon {...props} />
);
const FaTwitter = (props: IconBaseProps & { className?: string }) => (
  <FaTwitterIcon {...props} />
);
const MdEmail = (props: IconBaseProps & { className?: string }) => (
  <MdEmailIcon {...props} />
);
const MdLocationOn = (props: IconBaseProps & { className?: string }) => (
  <MdLocationOnIcon {...props} />
);
const MdPhone = (props: IconBaseProps & { className?: string }) => (
  <MdPhoneIcon {...props} />
);

export default function Footer() {
  return (
    <div className="border-t border-[#99633C] bg-black text-white flex flex-col">
      <main className="max-w-[1700px] mx-auto w-full flex-1 flex flex-col px-4 md:px-10 py-8 md:py-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-light mb-8">
          Contact Us
        </h1>
        <div className="flex flex-col md:flex-row gap-50">
          <form className="flex-1 w-full max-w-xl flex flex-col gap-4">
            <input
              type="text"
              placeholder="Name"
              className="bg-transparent border border-white rounded px-4 py-3 text-lg placeholder-gray-300 outline-none focus:border-[#99633C] transition w-full"
            />
            <input
              type="email"
              placeholder="Email"
              className="bg-transparent border border-white rounded px-4 py-3 text-lg placeholder-gray-300 outline-none focus:border-[#99633C] transition w-full"
            />
            <textarea
              rows={5}
              placeholder="How can we help you"
              className="bg-transparent border border-white rounded px-4 py-3 text-lg placeholder-gray-300 outline-none focus:border-[#99633C] transition resize-none w-full"
            />
            <p className="text-sm text-gray-300 mt-2">
              For more details, please review the{" "}
              <span className="text-[#99633C] cursor-pointer hover:underline">
                MyHaki Privacy Policy
              </span>
            </p>
            <button
              type="submit"
              className="mt-2 w-32 md:w-36 bg-[#99633C] hover:bg-[#A87E55] text-white font-bold py-2 rounded-full text-lg transition"
            >
              SEND
            </button>
          </form>

          <div className="flex-1 flex flex-col sm:flex-row gap-10 mt-10 md:mt-0">
            <div className="flex-1 mb-8 sm:mb-0">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Social Medias
              </h2>
              <div className="flex items-center gap-3 mb-4">
                <FaWhatsapp className="text-2xl md:text-3xl" />
                <a
                  href="#"
                  className="text-lg md:text-xl hover:text-[#99633C] transition-colors"
                >
                  Whatsapp
                </a>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <FaInstagram className="text-2xl md:text-3xl" />
                <a
                  href="#"
                  className="text-lg md:text-xl hover:text-[#99633C] transition-colors"
                >
                  Instagram
                </a>
              </div>
              <div className="flex items-center gap-3">
                <FaTwitter className="text-2xl md:text-3xl" />
                <a
                  href="#"
                  className="text-lg md:text-xl hover:text-[#99633C] transition-colors"
                >
                  Twitter
                </a>
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Get in touch
              </h2>
              <div className="flex items-center gap-3 mb-4">
                <MdEmail className="text-2xl md:text-3xl" />
                <span className="text-lg md:text-xl">myhaki@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <MdLocationOn className="text-2xl md:text-3xl" />
                <span className="text-lg md:text-xl">
                  Karen, Nairobi, Kenya
                </span>
              </div>
              <div className="flex items-center gap-3">
                <MdPhone className="text-2xl md:text-3xl" />
                <span className="text-lg md:text-xl">+254701234567</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className="border-t border-[#99633C] py-4 text-center">
        <span>MyHaki © 2025 | </span>
        <span className="text-[#99633C]">All rights reserved.</span>
      </footer>
    </div>
  );
}