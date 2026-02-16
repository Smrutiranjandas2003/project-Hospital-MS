import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div>
      <div className="max-w-[1540px] mx-auto px-2 py-12 justify-center items-center">
        <div className="flex justify-center items-center min-h-screen rounded-md">
          {/* <div className="fstdiv w-full flex flex-col md:flex-row shadow-xl py-4 gap-4"> */}
            <div className="flex-1 py-12">
              <h1 className="text-yellow-500 text-[35px] text-center cursor-pointer font-bold py-2">
                About Us
              </h1>
              <p className="text-black text-[25px] text-center cursor-pointer font-bold py-2">
                This is Our Hospitals
              </p>
              <p className="text-center text-light py-8 px-2 cursor-pointer font-light">
              Our state-of-the-art facility is dedicated to providing world-class medical care to our patients. We offer a wide range of services, including emergency care, specialized surgeries, and comprehensive outpatient services. Our team of experienced doctors, nurses, and healthcare professionals work tirelessly to ensure the best outcomes for our patients. <br /><br />

At [Your Hospital Name], we prioritize patient-centered care, emphasizing personalized treatment plans tailored to each individual's needs. Our cutting-edge technology and advanced medical practices allow us to stay at the forefront of healthcare innovation. We believe in fostering a healing environment, where patients and their families feel supported and cared for throughout their healthcare journey. <br /><br />

Join us at [Your Hospital Name], where our commitment to excellence, compassion, and innovation drives everything we do. Together, we can achieve better health and brighter futures.
              </p>
              <div className="text-center">
                <button className="font-light bg-[yellow] px-12 cursor-pointer py-2 rounded-xl text-black hover:text-red-500 hover:bg-[#646664]">
                  Read More
                </button>
              </div>
            </div>
            <div className="flex-1 w-full h-[300px] mt-14 md:mt-0">
              <img
                className="w-full h-full object-cover rounded-lg cursor-pointer"
                src="https://st.depositphotos.com/2325841/2529/i/450/depositphotos_25293855-stock-photo-multi-ethnic-group-thumbs-up.jpg"
                alt=""
              />
            </div>
          {/* </div> */}
        </div>
        <div className="secdiv w-full flex flex-col md:flex-row justify-around items-center py-4 gap-4">
          <div className="shadow-2xl bg-yellow-400 rounded-xl w-[340px] h-[120px] items-center justify-center flex flex-col animate-bounce">
            <h1 className="text-center cursor-pointer text-[black] font-bold text-[20px] mt-[40px]">
              300000
            </h1>
            <p className="text-center cursor-pointer text-[black] font-light">
              Patients
            </p>
          </div>
          <div className="shadow-2xl bg-yellow-400 rounded-xl w-[340px] h-[120px] items-center justify-center flex flex-col animate-bounce">
            <h1 className="text-center cursor-pointer text-[black] font-bold text-[20px] mt-[40px]">
              20000+
            </h1>
            <p className="text-center cursor-pointer text-[black] font-light">
              Doctors
            </p>
          </div>
          <div className="shadow-2xl bg-yellow-400 rounded-xl w-[340px] h-[120px] items-center justify-center flex flex-col animate-bounce">
            <h1 className="text-center cursor-pointer text-[black] font-bold text-[20px] mt-[40px]">
              100+
            </h1>
            <p className="text-center cursor-pointer text-[black] font-light">
              Room
            </p>
          </div>
          <div className="shadow-2xl bg-yellow-400 rounded-xl w-[340px] h-[120px] items-center justify-center flex flex-col animate-bounce">
            <h1 className="text-center cursor-pointer text-[black] font-bold text-[20px] mt-[40px]">
              24/7
            </h1>
            <p className="text-center cursor-pointer text-[black] font-light">
              Fast Services
            </p>
          </div>
        </div>
      </div>
      <div className="text-center text-md">
        <button className="text-center py-4 text-blue-600 underline underline-offset-8">
          <Link to="/">Home Page</Link>
        </button>
      </div>
    </div>
  );
};

export default About;
