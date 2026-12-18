"use client";
import { Check, Copy, Mail, Phone } from "lucide-react";
import Link from "next/link";
import Typewriter from "./ui/Typewriter";
import { GithubIcon, HashnodeIcon, LinkedinIcon } from "./ui/BrandIcons";
import { contactLists, type ContactIcon } from "../../utils/data/headerContactList";
import Image from "next/image";
import { useState } from "react";

const ICONS: Record<ContactIcon, React.ComponentType<{ size?: number; className?: string }>> = {
  linkedin: LinkedinIcon,
  github: GithubIcon,
  blog: HashnodeIcon,
  phone: Phone,
  mail: Mail,
};

const ROLES = [
  "Senior Software Engineer",
  "React.js & Next.js Developer",
  "TypeScript Developer",
];

const HeaderMain = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="md:h-screen bg-black" id="header">
      <div className="relative overflow-hidden md:h-screen">
        <div className="absolute -inset-2 blur-[5px]" aria-hidden="true">
          <Image
            src="/images/background.webp"
            alt=""
            width={100}
            height={600}
            className="object-cover h-screen w-screen"
          />
        </div>
        <div className="relative flex flex-col justify-center items-center mt-96">
          <div className="flex flex-col items-center text-white animate-fade-in-down [animation-duration:0.8s]">
            <h5 className="text-2xl tracking-widest p-3 font-light uppercase opacity-80">
              Hello
            </h5>
            <h2 className="md:text-5xl tracking-tight p-3 font-bold text-center">
              I am Md. Al-Amin Sahed
            </h2>
            <h3 className="md:text-2xl tracking-wide p-3">
              <Typewriter strings={ROLES} />
            </h3>
          </div>
          <div className="flex flex-row justify-center items-center gap-1 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            {contactLists.map((item, index) => {
              const Icon = ICONS[item.icon];
              const isPhone = item.name === "Phone";
              const phoneNumber = isPhone ? item.link.replace("tel:", "") : "";

              if (isPhone) {
                return (
                  <div key={index} className="relative group">
                    <Link
                      href={item.link}
                      className="text-xl bg-gray-500 text-white border rounded-full transition duration-150 ease-linear m-1 p-1 hover:bg-white hover:text-black flex items-center"
                      aria-label={item.name}
                    >
                      <Icon size={20} className="box-content text-center bg-black text-white hover:text-black hover:bg-white p-1 rounded-full" />
                    </Link>

                    {/* Tooltip */}
                    <div className="pointer-events-none group-hover:pointer-events-auto absolute bottom-full left-1/2 -translate-x-1/2 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-150 z-50">
                      <div className="flex items-center gap-2 bg-gray-900/95 backdrop-blur-xs text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap shadow-xl">
                        <Phone size={10} className="text-rose-400" />
                        <span className="tracking-wide">{phoneNumber}</span>
                        <button
                          onClick={(e) => { e.preventDefault(); handleCopy(phoneNumber); }}
                          className="ml-1 flex items-center justify-center w-5 h-5 rounded-sm hover:bg-white/10 transition-colors"
                          aria-label="Copy phone number"
                        >
                          {copied ? (
                            <Check size={10} className="text-green-400" />
                          ) : (
                            <Copy size={10} className="text-gray-300 hover:text-white" />
                          )}
                        </button>
                      </div>
                      {/* Arrow */}
                      <div className="mx-auto w-fit border-4 border-transparent border-t-gray-900/95" />
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  href={item.link}
                  className="text-xl bg-gray-500 text-white border rounded-full transition duration-150 ease-linear m-1 p-1 hover:bg-white hover:text-black flex items-center"
                  aria-label={item.name}
                  key={index}
                >
                  <Icon size={20} className="box-content text-center bg-black text-white hover:text-black hover:bg-white p-1 rounded-full" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>

    </div>
  );
};

export default HeaderMain;
