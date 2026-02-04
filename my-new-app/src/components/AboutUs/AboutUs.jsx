import React from "react";

function AboutUs() {
  return (
    <div className="py-16 bg-white">
      <div className="container m-auto px-6 text-gray-600 md:px-12 xl:px-6">
        <div className="space-y-6 md:space-y-0 md:flex md:gap-6 lg:items-center lg:gap-12">
          <div className="md:w-5/12 lg:w-5/12">
            <img
              src="https://images.unsplash.com/photo-1706696950760-4ee1d997bb51?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="image"
            />
          </div>

          <div className="md:w-7/12 lg:w-6/12">
            <h2 className="text-2xl text-gray-900 font-bold md:text-4xl">
              React development is carried out by passionate developers
            </h2>

            <p className="mt-6 text-gray-600">
             Our team focuses on creating fast, scalable, and user-friendly web applications using React and modern frontend tools. We believe great software is built when performance, design, and maintainability come together seamlessly.
            </p>

            <p className="mt-4 text-gray-600">
              From component-driven development to efficient state management and optimized routing, we follow industry best practices to deliver solutions that are reliable, secure, and easy to scale for future growth.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
