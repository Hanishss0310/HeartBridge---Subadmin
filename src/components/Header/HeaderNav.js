import React from "react";
import { MdOutlineMenuOpen, MdOutlineMenu } from "react-icons/md";
import logo from "./Images/brand5.png";
import { MdOutlineNotificationsActive } from "react-icons/md";
import { CgDarkMode } from "react-icons/cg";
import profile from './Images/images.png';

function HeaderNav() {
  return (
    <div className="bg-transparent backdrop-blur-md -mb-3 stickey top-0 z-50">
      <header className="flex items-center justify-between bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500 text-white h-[60px] px-6 sm:px-8 md:px-10 shadow-lg rounded-b-2xl">
        
        {/* Logo Wrapper */}
        <div className="flex items-center gap-6">
          <img
            src={logo}
            alt="HeartBridge Logo"
            className="h-[120px] w-auto"
          />

          {/* Search Bar */}
          <form className="w-[250px] sm:w-[300px] md:w-[350px] lg:w-[400px]">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <svg
                  className="w-5 h-5 text-gray-400"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 20 20"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                  />
                </svg>
              </div>
              <input
                type="search"
                className="block w-full p-2 pl-10 text-sm text-gray-900 border border-transparent rounded-full bg-white focus:ring-2 focus:ring-teal-400 focus:border-teal-400"
                placeholder="         Search..."
                required
              />
            </div>
          </form>
        </div>

        {/* Navigation and User Info */}
        <nav className="flex items-center gap-6">
          <button className="text-xl hover:text-teal-300 transition duration-300">
            <CgDarkMode />
          </button>

          <button className="text-xl hover:text-teal-300 transition duration-300">
            <MdOutlineNotificationsActive />
          </button>

          <div className="flex items-center gap-2">
            <img className="w-10 h-10 rounded-full border-2 border-teal-300 shadow-md" src={profile} alt="User Avatar" />
            <div className="text-right">
              <h3 className="text-sm font-medium">Hanish SS</h3>
              <p className="text-xs text-gray-300">HeartBridge</p>
            </div>
          </div>
        </nav>

      </header>
    </div>
  );
}

export default HeaderNav;
