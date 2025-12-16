import React from 'react';
import { CheckCircle } from 'lucide-react';

const DashboardLayout = () => {
  return (
    <div className="bg-gray-900 min-h-screen p-4 sm:p-6 lg:p-8 -mb-[200px]">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
        {/* Local Name Card */}
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-4 sm:p-6 flex flex-col items-start justify-between shadow-lg">
          <div className="text-white text-sm">Local name</div>
          <div className="text-white text-2xl font-semibold">WINPQR-24</div>
           <div></div>
        </div>

        {/* Registered On Card */}
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-4 sm:p-6 flex flex-col items-start justify-between shadow-lg">
          <div className="text-white text-sm">Registered On</div>
          <div className="text-white text-xl font-semibold">2023-01-02 2:00 PM</div>
          <div></div>
        </div>

        {/* Scheduled Assets Card */}
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-4 sm:p-6 flex flex-col items-start justify-between shadow-lg">
          <div className="text-white text-sm">Scheduled Assets</div>
          <div className="text-white text-2xl font-semibold">131 (Subdomain - 5)</div>
          <div></div>
        </div>

        {/* Agent Card */}
        <div className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl p-4 sm:p-6 flex flex-col items-start justify-between shadow-lg">
          <div className="text-white text-sm">Agent</div>
          <div className="text-white text-2xl font-semibold">v1.0.0.8</div>
           <div></div>
        </div>

        {/* IP Conflicts Report */}
        <div className="bg-white/5 backdrop-blur-md rounded-xl p-4 sm:p-6 shadow-lg col-span-1 md:col-span-1 lg:col-span-1">
          <h2 className="text-white text-lg font-semibold mb-4">IP Conflicts Report</h2>
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-300 text-sm">Private IP</span>
            <CheckCircle className="text-green-500 w-5 h-5" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-300 text-sm">Public IP</span>
            <CheckCircle className="text-green-500 w-5 h-5" />
          </div>
        </div>

        {/* Bonus of the Month */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-4 sm:p-6 flex flex-col items-start justify-between shadow-lg col-span-1 md:col-span-1 lg:col-span-1">
          <div className="text-white text-sm mb-2">Bonus of the month</div>
          <div className="text-white text-2xl font-semibold mb-4">You have Bonus $100</div>
          <div className="text-white text-lg mb-4">10 Free Spins</div>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-semibold py-2 px-6 rounded-full transition-colors duration-200">
            Claim Bonus
          </button>
           
        </div>

        {/* Protection Status */}
        <div className="bg-white/5 backdrop-blur-md rounded-xl p-4 sm:p-6 flex flex-col items-center justify-center shadow-lg col-span-1 md:col-span-1 lg:col-span-1">
          <div className="text-white text-sm mb-4">Protection Status</div>
          <div className="text-white text-3xl font-semibold">80%</div>
          {/* You would typically use a circular progress bar here.  Since we don't have a direct inline Tailwind equivalent, I'll represent it with a colored div. */}
          <div className="w-24 h-6 bg-purple-700 rounded-full mt-4" style={{backgroundImage: 'conic-gradient(from 0deg, #8b5cf6 0%, #8b5cf6 80%, #d1d5db 80%, #d1d5db 100%)'}}>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
