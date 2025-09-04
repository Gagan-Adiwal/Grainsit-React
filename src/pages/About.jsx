import React from "react";

const About = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8">
        <h1 className="text-3xl font-bold text-orange-600 mb-6">About Us</h1>
        <p className="text-gray-700 mb-4">
          Welcome to <span className="text-orange-600 font-semibold">Grainsit</span> — 
          your trusted online grocery store. We aim to make grocery shopping 
          simple, quick, and convenient by delivering fresh produce and daily 
          essentials right to your doorstep.
        </p>
        <p className="text-gray-700 mb-4">
          From <span className="font-medium">fruits & vegetables</span> to 
          <span className="font-medium"> dairy, snacks, and beverages</span>, we provide 
          everything you need for your home. Our mission is to save your time and 
          bring only the best quality products to your family.
        </p>
        <p className="text-gray-700">
          Thank you for choosing <span className="text-orange-600 font-semibold">Grainsit</span>.  
          We’re excited to serve you better every day!
        </p>
      </div>
    </div>
  );
};

export default About;
