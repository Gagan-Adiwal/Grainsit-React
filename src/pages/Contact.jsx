import React from "react";

const Contact = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8">
        <h1 className="text-3xl font-bold text-orange-600 mb-6">
          Contact Us
        </h1>
        <p className="text-gray-700 mb-6">
          Have questions or need help? Our support team is here for you.  
          Please fill out the form below or reach us through the provided contact details.
        </p>

        {/* Contact Form */}
        <form className="space-y-4">
          <div>
            <label className="block text-gray-800 font-medium mb-1">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              required
            />
          </div>

          <div>
            <label className="block text-gray-800 font-medium mb-1">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              required
            />
          </div>

          <div>
            <label className="block text-gray-800 font-medium mb-1">
              Message
            </label>
            <textarea
              rows="5"
              placeholder="Type your message..."
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 transition"
          >
            Send Message
          </button>
        </form>

        {/* Support Info */}
        <div className="mt-10">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">
            Or Reach Us At
          </h2>
          <p className="text-gray-700">
            📍 123 Grainsit Street, New Delhi, India <br />
            📧 <span className="text-orange-600">support@grainsit.com</span> <br />
            📞 +91 98765 43210
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
