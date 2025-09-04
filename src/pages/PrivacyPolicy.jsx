import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8">
        <h1 className="text-3xl font-bold text-orange-600 mb-6">
          Privacy Policy
        </h1>
        <p className="text-gray-700 mb-4">
          At <span className="font-semibold text-orange-600">Grainsit</span>, we value your privacy and are committed 
          to protecting your personal data. This Privacy Policy explains how we collect, use, 
          and safeguard your information when you use our services.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">
          Information We Collect
        </h2>
        <p className="text-gray-700 mb-4">
          We may collect information such as your name, email address, phone number, 
          delivery address, and payment details when you place an order on our platform.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">
          How We Use Your Information
        </h2>
        <p className="text-gray-700 mb-4">
          Your information is used to process orders, deliver groceries, provide customer support, 
          and send important updates regarding your orders.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">
          Data Security
        </h2>
        <p className="text-gray-700 mb-4">
          We take strict measures to protect your data from unauthorized access, 
          misuse, or disclosure by using encryption and secure servers.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">
          Contact Us
        </h2>
        <p className="text-gray-700">
          If you have any questions about this Privacy Policy, please contact us at:  
          <br />
          📧 <span className="text-orange-600">support@grainsit.com</span>
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
