import React from "react";

const Biography = () => {
  return (
    <div className="container py-12 px-4 mx-auto bg-yellow-200 flex flex-col md:flex-col lg:flex-row gap-8">
      <div className="flex-1 w-2/3 flex items-center justify-center">
        <img
          src="https://s3.envato.com/files/354413107/2072.jpg"
          alt="whoweare"
          className="w-full h-auto object-cover rounded-md hover:scale-105 transition-transform duration-300 ease-in-out"
        />
      </div>
      <div className="flex-1 w-1/3 flex flex-col gap-4">
        <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 text-center">
          Biography
        </p>
        <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-gray-800">Who We Are</h3>
        <p className="text-base md:text-lg lg:text-xl text-gray-700">
        We are a dedicated team of professionals, passionate about revolutionizing healthcare with our innovative Hospital Management System. Our mission is to simplify and streamline hospital operations, ensuring that medical staff can focus more on patient care and less on administrative tasks.
        <br /> <br />
Our team is composed of experienced software developers, medical professionals, and healthcare administrators who bring a unique blend of expertise to the table. We understand the challenges faced by hospitals and are committed to providing solutions that enhance efficiency, accuracy, and patient satisfaction.
        </p>
        <p className="text-base md:text-lg lg:text-xl text-gray-700">We are all in 2024!</p>
        <p className="text-base md:text-lg lg:text-xl text-gray-700">
          We are Working on Hospital Management Systems.
        </p>
        <p className="text-base md:text-lg lg:text-xl text-gray-700">
        Our journey began with a simple goal: to make healthcare management easier for everyone involved. Today, we are proud to say that our Hospital Management System is trusted by numerous healthcare facilities, helping them manage patient records, appointments, billing, and more with ease and precision. <br /><br />

We are continuously evolving, driven by feedback from our users and the latest advancements in technology. Our commitment to improving healthcare is unwavering, and we strive to be at the forefront of healthcare innovation. <br /><br />

Join us on this journey as we work towards a future where healthcare is efficient, accessible, and patient-centered. Together, we can make a difference in the lives of patients and healthcare providers alike.
        </p>
        <p className="text-base md:text-lg lg:text-xl text-gray-700">
          This is Hospital Management system part One.
        </p>
        <p className="text-base md:text-lg lg:text-xl text-gray-700">
          This is Hospital Management system part two is coming on this year.
        </p>
      </div>
    </div>
  );
};

export default Biography;
