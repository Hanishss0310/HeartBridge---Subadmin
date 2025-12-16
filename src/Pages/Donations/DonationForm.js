import React from 'react';
import { FiUpload, FiFileText, FiClipboard } from 'react-icons/fi';

const DonationForm = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6 md:px-12">
      <div className="max-w-6xl mx-auto bg-white p-10 rounded-3xl shadow-2xl">
        
        <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-12">
          Donations Request Form
        </h2>

        <form className="space-y-12">
          
          {/* Section 1: Trust Information */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-700 flex items-center gap-3">
              <FiClipboard /> Trust Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Trust Name */}
              <div className="relative">
                <input type="text" id="trustName" className="peer border-2 border-gray-300 w-full p-4 rounded-lg bg-white focus:outline-none focus:border-blue-500 placeholder-transparent" placeholder="Trust Name" />
                <label htmlFor="trustName" className="absolute left-4 top-4 text-gray-500 text-md peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-focus:top-[-18px] peer-focus:text-xs peer-focus:text-blue-500 transition-all">
                  Trust Name
                </label>
              </div>

              {/* Owner Name */}
              <div className="relative">
                <input type="text" id="ownerName" className="peer border-2 border-gray-300 w-full p-4 rounded-lg bg-white focus:outline-none focus:border-blue-500 placeholder-transparent" placeholder="Owner Name" />
                <label htmlFor="ownerName" className="absolute left-4 top-4 text-gray-500 text-md peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-focus:top-[-18px] peer-focus:text-xs peer-focus:text-blue-500 transition-all">
                  Owner Name
                </label>
              </div>

              {/* Email */}
              <div className="relative">
                <input type="email" id="email" className="peer border-2 border-gray-300 w-full p-4 rounded-lg bg-white focus:outline-none focus:border-blue-500 placeholder-transparent" placeholder="Email Address" />
                <label htmlFor="email" className="absolute left-4 top-4 text-gray-500 text-md peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-focus:top-[-18px] peer-focus:text-xs peer-focus:text-blue-500 transition-all">
                  Email Address
                </label>
              </div>

              {/* Account Details */}
              <div className="relative">
                <input type="text" id="account" className="peer border-2 border-gray-300 w-full p-4 rounded-lg bg-white focus:outline-none focus:border-blue-500 placeholder-transparent" placeholder="Account Details" />
                <label htmlFor="account" className="absolute left-4 top-4 text-gray-500 text-md peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-focus:top-[-18px] peer-focus:text-xs peer-focus:text-blue-500 transition-all">
                  Account Details
                </label>
              </div>

              {/* Address */}
              <div className="relative md:col-span-2">
                <textarea id="address" rows="3" className="peer border-2 border-gray-300 w-full p-4 rounded-lg bg-white focus:outline-none focus:border-blue-500 placeholder-transparent" placeholder="Address"></textarea>
                <label htmlFor="address" className="absolute left-4 top-4 text-gray-500 text-md peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-focus:top-[-18px] peer-focus:text-xs peer-focus:text-blue-500 transition-all">
                  Trust Address
                </label>
              </div>

            </div>
          </div>

          {/* Section 2: Documents Upload */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-700 flex items-center gap-3">
              <FiUpload /> Upload Documents
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Banner Upload */}
              <div className="flex flex-col">
                <label className="text-gray-600 font-semibold mb-2">Upload Banner</label>
                <input type="file" className="p-3 border-2 border-dashed border-gray-400 rounded-lg bg-white hover:border-blue-400 cursor-pointer transition" />
              </div>

              {/* Legal Document */}
              <div className="flex flex-col">
                <label className="text-gray-600 font-semibold mb-2">Legal Document</label>
                <input type="file" className="p-3 border-2 border-dashed border-gray-400 rounded-lg bg-white hover:border-blue-400 cursor-pointer transition" />
              </div>

              {/* Finance Document */}
              <div className="flex flex-col">
                <label className="text-gray-600 font-semibold mb-2">Finance Document</label>
                <input type="file" className="p-3 border-2 border-dashed border-gray-400 rounded-lg bg-white hover:border-blue-400 cursor-pointer transition" />
              </div>

              {/* Witness Document */}
              <div className="flex flex-col">
                <label className="text-gray-600 font-semibold mb-2">Witness Document</label>
                <input type="file" className="p-3 border-2 border-dashed border-gray-400 rounded-lg bg-white hover:border-blue-400 cursor-pointer transition" />
              </div>

            </div>
          </div>

          {/* Section 3: Description */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-700 flex items-center gap-3">
              <FiFileText /> Trust Description
            </h3>
            <div className="relative">
              <textarea id="description" rows="5" className="peer border-2 border-gray-300 w-full p-4 rounded-lg bg-white focus:outline-none focus:border-blue-500 placeholder-transparent" placeholder="Description of Trust Activities"></textarea>
              <label htmlFor="description" className="absolute left-4 top-4 text-gray-500 text-md peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-focus:top-[-18px] peer-focus:text-xs peer-focus:text-blue-500 transition-all">
                Description of Trust Activities
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-10 flex justify-center">
            <button type="submit" className="px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg font-bold rounded-full shadow-lg transition-all duration-300">
              Submit Registration
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

export default DonationForm;
