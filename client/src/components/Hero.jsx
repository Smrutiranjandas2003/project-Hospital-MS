const Hero = () => {
  return (
    <div className="w-full mx-auto pt-24 flex flex-col items-center px-4 md:px-8">
      <div className="w-full h-[400px] md:h-[600px] mx-auto py-4">
        <div className="relative w-full h-full group">
          <div
            className="absolute w-full h-full bg-yellow-300/80 rounded-xl
   text-black flex flex-col justify-center items-center opacity-0 
   group-hover:opacity-100 transition-opacity duration-500 ease-in-out"
          >
            <p className="font-bold text-2xl md:text-4xl px-4 text-center">
              Hospital Management System
            </p>
            <p className="px-4 text-center py-4 text-sm md:text-xl">
            Hospital management involves overseeing the operations and administration of a hospital or healthcare facility, ensuring efficient delivery of healthcare services while maintaining financial stability. It encompasses various functions, including strategic planning, human resources management, budgeting, resource allocation, and compliance with regulations. 
            </p>
            <div className="text-center">
              <button
                className="mt-4 border-white bg-white text-black px-4 py-2
              rounded-md hover:border-2 hover:border-pink-500"
              >
                Appoiment Your Doctor
              </button>
            </div>
          </div>
          <img
            className="w-full h-full object-cover rounded-xl bg-red-600/50 group-hover:bg-transparent transition-all duration-500 ease-in-out"
            src="https://post.healthline.com/wp-content/uploads/2020/06/orthopedic-doctor-ankle-1296x728-header.jpg"
            alt=""
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
