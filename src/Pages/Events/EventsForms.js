import React, { useState } from 'react';
import axios from 'axios';

function EventsForms() {
    const [eventData, setEventData] = useState({
        title: "",
        description: "",
        dateTime: "",
        address: "",
        locationUrl: "",
    });
    const [image, setImage] = useState(null);

    // Handle input change for text fields
    const handleChange = (e) => {
        setEventData({ ...eventData, [e.target.name]: e.target.value });
    };

    // Handle image file selection
    const handleImageChange = (e) => {
        setImage(e.target.files[0]);
    };

    // Handle form submission
    const handleSubmit = async () => {
        try {
            const formData = new FormData();
            Object.keys(eventData).forEach((key) => {
                formData.append(key, eventData[key]);
            });
            if (image) {
                formData.append("image", image);
            }

            const response = await axios.post("http://localhost:3001/events", formData, {
                headers: { "Content-Type": "multipart/form-data" }
            });

            alert(response.data.message);
        } catch (error) {
            console.error("Error adding event:", error);
        }
    };

    return (
        <div>
            {/* Image Upload */}
            <div className="flex items-center justify-center w-[68rem]">
                <label htmlFor="image-upload" className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <p className="mb-2 text-sm text-gray-500"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                        <p className="text-xs text-gray-500">JPG, PNG, GIF (MAX. 5MB)</p>
                    </div>
                    <input id="image-upload" type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                </label>
            </div>

            {/* Form Inputs */}
            <div className="mb-6 mt-8">
                <label htmlFor="title" className="block mb-2 text-[20px] font-medium text-white">Enter the title</label>
                <input type="text" name="title" placeholder="Max 30 letters..." onChange={handleChange} className="block w-full p-4 border border-gray-300 rounded-lg bg-gray-50 text-base" />
            </div>

            <div className="mb-6 mt-8">
                <label htmlFor="description" className="block mb-2 text-[20px] font-medium text-white">Enter description</label>
                <input type="text" name="description" placeholder="Max 81 letters..." onChange={handleChange} className="block w-full p-4 border border-gray-300 rounded-lg bg-gray-50 text-base" />
            </div>

            <div className="mb-6 mt-8">
                <label htmlFor="dateTime" className="block mb-2 text-sm font-medium text-white">Enter date & time</label>
                <input type="text" name="dateTime" placeholder="Nov 2024, 12th, 10:00 AM - 4:00 PM" onChange={handleChange} className="block w-full p-2 border border-gray-300 rounded-lg bg-gray-50 text-xs" />
            </div>

            <div className="mb-6 mt-8">
                <label htmlFor="address" className="block mb-2 text-[15px] font-medium text-white">Enter address</label>
                <input type="text" name="address" placeholder="Max 60 letters..." onChange={handleChange} className="bg-gray-50 border border-gray-300 rounded-lg w-full p-2.5" />
            </div>

            <div className="mb-6 mt-8">
                <label htmlFor="locationUrl" className="block mb-2 text-sm font-medium text-white">Add location URL</label>
                <input type="url" name="locationUrl" placeholder="Google Maps link..." onChange={handleChange} className="bg-gray-50 border border-gray-300 rounded-lg w-full p-2.5" />
            </div>

            <button type="button" onClick={handleSubmit} className="py-2.5 px-5 me-2 mb-2 text-sm font-medium text-gray-900 bg-white rounded-full border border-gray-200 hover:bg-gray-100 hover:text-blue-700">Submit</button>
            <button type="button" onClick={() => { setEventData({ title: "", description: "", dateTime: "", address: "", locationUrl: "" }); setImage(null); }} className="py-2.5 px-5 me-2 mb-2 text-sm font-medium text-gray-900 bg-white rounded-full border border-gray-200 hover:bg-gray-100 hover:text-blue-700">Clear</button>
        </div>
    );
}

export default EventsForms;
