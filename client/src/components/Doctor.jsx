import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { toast } from "react-toastify";
import axios from "axios";

const Doctor = () => {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:3030/api/v1/user/get-all-doctor",
          { withCredentials: true }
        );
        console.log("Fetched doctors:", data.doctor); // Log API response for debugging
        setDoctors(data.doctor);
      } catch (error) {
        console.error("Error fetching doctors:", error); // Log errors for debugging
        toast.error(
          error.response?.data?.message || "Failed to fetch doctors."
        );
      }
    };
    fetchDoctors();
  }, []);

  const settings = {
    dots: true, // Show navigation dots
    infinite: true, // Enable infinite scrolling
    speed: 500, // Transition speed
    slidesToShow: 3, // Show 3 images per slide
    slidesToScroll: 3, // Scroll 3 images at a time
    autoplay: true, // Enable autoplay
    autoplaySpeed: 3000, // Autoplay speed in milliseconds
    arrows: true, // Enable navigation arrows
  };

  return (
    <div className="w-full mx-auto py-10">
      <h1 className="text-center py-2 text-4xl font-bold cursor-pointer">
        All Doctors
      </h1>
      <Slider {...settings} className="w-full bg-yellow-100 mt-10">
        {doctors.map((item) => (
          <div
            key={item?._id}
            className="flex justify-center items-center gap-5 px-4"
          >
            <img
              src={item?.docImage?.url}
              alt={`Doctor ${item?._id}`}
              className="w-[300px] h-[400px] rounded-xl object-cover cursor-pointer"
            />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Doctor;