'use client';
import { footerLinks } from "@/constents/index";

const Footer = () => {
  return (
    <footer className="container mx-auto py-7 max-lg:px-5">
      <div className="flex justify-between items-center">
        <p className="text-sm font-medium text-[#F5F5F7]">
          More ways to shop:{" "}
          <span className="text-[#2997ff] mx-0.5 cursor-pointer hover:underline">
            Find an Apple Store
          </span>{" "}
          or{" "}
          <span className="text-[#2997ff] mx-0.5 cursor-pointer hover:underline">
            other retailer
          </span>{" "}
          near you. Or call 000800 040 1966.
        </p>
        <img src="/logo.svg" alt="Apple logo" width={16} height={16} />
      </div>

      <hr className="my-7 border-[#424245]" />

      <div className="flex flex-col lg:flex-row lg:items-center justify-between max-lg:mt-5 gap-5 text-sm text-[#F5F5F7]">
        <p>Copyright © 2024 Apple Inc. All rights reserved.</p>

        <ul className="flex flex-col lg:flex-row gap-2.5 lg:divide-x lg:divide-[#424245]">
          {footerLinks.map(({ label, link }) => (
            <li
              key={label}
              className="lg:px-5 cursor-pointer hover:text-[#2997ff] transition-all duration-300 ease-in-out"
            >
              <a href={link}>{label}</a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
