"use client";
import { navLinks } from "../constents";

const Header = () => {
    return (
        <header className="w-screen fixed top-0 left-0 z-50 flex items-center justify-center bg-black min-h-[7vh]">
            <nav className="container mx-auto flex items-center justify-between px-5 2xl:px-0">

                <img
                    src="/logo.svg"
                    alt="Apple logo"
                    className="cursor-pointer hover:-translate-y-0.5 transition-all duration-300 ease-in-out"
                />

                <ul className="flex items-center gap-8">
                    {navLinks.map(({ label }) => (
                        <li key={label}>
                            <a
                                href={label}
                                className="hidden md:block text-white opacity-80 font-regular text-sm cursor-pointer hover:opacity-100 transition-all duration-300 ease-in-out"
                            >
                                {label}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="flex items-center justify-center gap-3">
                    <button className="bg-transparent border-none outline-none cursor-pointer">
                        <img src="/search.svg" alt="Search" />
                    </button>
                    <button className="bg-transparent border-none outline-none cursor-pointer">
                        <img src="/cart.svg" alt="Cart" />
                    </button>
                </div>
            </nav>
        </header>
    );
};

export default Header;
