import React from 'react';
import {
    Heart,
    Users,
    Activity,
    Zap,
    ArrowRight,
    User,
    Mail,
    Phone,
    MapPin
} from 'lucide-react';


const HeartBridgeCards = () => {
    return (
        <div className="p-4 md:p-6 lg:p-8 bg-gray-100 dark:bg-gray-900">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 dark:text-white mb-6">HeartBridge Charity Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Donations Card */}
                <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg">
                    <div className="p-4">
                        <h2 className="flex items-center gap-2  dark:text-gray-200 text-lg font-semibold text-black">
                            <Heart className="w-5 h-5 text-red-500" />
                            Donations
                        </h2>
                    </div>
                    <div className="p-4">
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between items-center mb-1">
                                    <span className="text-sm font-medium  dark:text-gray-400 text-black">Total Donations</span>
                                    <span className="text-sm font-semibold text-gray-900 dark:text-black">$250,000</span>
                                </div>
                                <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between items-center mb-1">
                                    <span className="text-sm font-medium  dark:text-gray-400 text-black">Monthly Donations</span>
                                    <span className="text-sm font-semibold text-gray-900 dark:text-black">$20,000</span>
                                </div>
                                <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '80%' }}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Donors Overview Card */}
                <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg">
                    <div className="p-4">
                        <h2 className="flex items-center gap-2  dark:text-gray-200 text-lg font-semibold text-black">
                            <Users className="w-5 h-5 text-blue-500" />
                            Donors Overview
                        </h2>
                    </div>
                    <div className="p-4 space-y-4">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-blue-500">
                                {/* Replace with actual image if available */}
                                <img
                                    src="https://via.placeholder.com/64"
                                    alt="Donor Name"
                                    className="object-cover w-full h-full"
                                />
                            </div>
                            <div>
                                <div className='flex items-center gap-1'>
                                    <span className="text-lg font-semibold  dark:text-white text-black">Donor Name</span>
                                </div>
                                <div className='flex items-center gap-1'>
                                    <User className='w-4 h-4 text-gray-500' />
                                    <span className="text-sm  dark:text-gray-400 text-black">Donated: $500</span>
                                </div>
                                <div className='flex items-center gap-1'>
                                    <Mail className='w-4 h-4 text-gray-500' />
                                    <span className="text-sm  dark:text-gray-400 text-black">donor@example.com</span>
                                </div>
                                <div className='flex items-center gap-1'>
                                    <Phone className='w-4 h-4 text-gray-500' />
                                    <span className="text-sm  dark:text-gray-400 text-black">+1-541-754-3010</span>
                                </div>
                                <div className='flex items-center gap-1'>
                                    <MapPin className='w-4 h-4 text-gray-500' />
                                    <span className="text-sm  dark:text-gray-400 text-black">Location: New York, NY</span>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-sm font-medium  dark:text-gray-400 text-black">Total Donors</span>
                                <span className="text-lg font-semibold  dark:text-white text-black">1,250</span>
                            </div>
                            <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Fundraising Activity Card */}
                <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg">
                    <div className="p-4">
                        <h2 className="flex items-center gap-2  dark:text-gray-200 text-lg font-semibold text-black">
                            <Activity className="w-5 h-5 text-green-500" />
                            Fundraising Activity
                        </h2>
                    </div>
                    <div className="p-4 space-y-4">
                        <div>
                            <h4 className="text-sm font-semibold  dark:text-white text-black">Funds Raised</h4>
                            <div className="mt-2 space-y-2">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm  dark:text-gray-400 text-black">This Month</span>
                                    <span className="text-xs  dark:text-gray-400 text-black">$12,000</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm  dark:text-gray-400 text-black">Year Goal</span>
                                    <span className="text-xs  dark:text-gray-400 text-black">$100,000</span>
                                </div>
                            </div>
                        </div>
                        <button className="w-full bg-green-500 hover:bg-green-600 text-white rounded-md py-2 px-4 flex items-center justify-center" variant="default">
                            Donate Now
                            <ArrowRight className="ml-2 w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Alerts and Notifications Card */}
                <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg">
                    <div className="p-4">
                        <h2 className="flex items-center gap-2  dark:text-gray-200 text-lg font-semibold text-black">
                            <Zap className="w-5 h-5 text-yellow-500" />
                            Alerts & Notifications
                        </h2>
                    </div>
                    <div className="p-4 space-y-4">
                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-sm font-medium  dark:text-gray-400 text-black">Low Donations</span>
                                <span className="text-lg font-semibold text-red-500 dark:text-red-400">-$5,000</span>
                            </div>
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-sm font-medium  dark:text-gray-400 text-black">New Donor</span>
                                <span className="text-lg font-semibold text-orange-500 dark:text-orange-400">John Doe</span>
                            </div>
                            <div>
                                <div className="flex justify-between items-center mb-1">
                                    <span className="text-sm font-medium  dark:text-gray-400 text-black">Fundraising Event Reminder</span>
                                    <span className="text-lg font-semibold text-purple-500 dark:text-purple-400">2 days</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeartBridgeCards;
