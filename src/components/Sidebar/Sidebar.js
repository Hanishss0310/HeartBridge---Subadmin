import React from "react";
import Button from "@mui/material/Button";
import { MdSpaceDashboard, MdOutlineEventAvailable } from "react-icons/md";
import { CiCreditCard1 } from "react-icons/ci";
import { IoNewspaperOutline, IoPeopleOutline } from "react-icons/io5";
import { LuPencil } from "react-icons/lu";
import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const location = useLocation();

  const navItems = [
    { label: "Dashboard", path: "/DashboardIndex", icon: <MdSpaceDashboard size={18} /> },
    { label: "Donations", path: "/DonationIndex", icon: <CiCreditCard1 size={18} /> },
    { label: "Analytics", path: "/AnalyticsIndex", icon: <IoNewspaperOutline size={18} /> },
    { label: "Events", path: "/EventsIndex", icon: <MdOutlineEventAvailable size={18} /> },
    { label: "Blogs", path: "/PostBlogsIndex", icon: <LuPencil size={18} /> },
    { label: "Members", path: "/MembersIndex", icon: <IoPeopleOutline size={18} /> },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="sidebar bg-gradient-to-br from-teal-800 to-teal-600 text-gray-300 h-screen w-64 py-8 px-6 shadow-xl rounded-r-2xl flex flex-col transition-all duration-300">
      {/* Center everything */}
      <ul className="flex flex-col items-center space-y-5">
        {navItems.map((item) => (
          <li key={item.path} className="w-full">
            <Link to={item.path} className="w-full block">
              <Button
                className={`w-full flex items-center justify-start gap-4 py-3 px-4 rounded-lg transition-all duration-200 ${
                  isActive(item.path)
                    ? "bg-teal-900 text-white shadow-md"
                    : "hover:bg-teal-700 text-gray-300"
                }`}
              >
                <span className="text-gray-300">{item.icon}</span>
                <span className="text-md font-semibold">{item.label}</span>
              </Button>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;
