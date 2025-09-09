export default function Schedule() {
  return (
    <div className="border border-2 ml-[220px] border-gray-400 border-solid rounded-[30px] w-[70%]  px-6 py-6 flex justify-center">
      <div className="flex  items-center justify-between borderrounded-2xl  px-6 py-6 w-[90%] max-w-5xl shadow-sm">
        
        {/* Left: Button */}
        <button className="flex items-center px-6 py-3 border w-[350px] border-gray-400 rounded-full hover:bg-gray-100">
          <span className="font-medium pr-2">Book a Schedule</span>
            <div className="h-12 w-px bg-gray-300"></div>

          <img 
            src="pet-1.jpg" 
            alt="dog" 
            className="ml-2 h-8 w-8 rounded-full object-cover" 
          />
        </button> 
          <div className="h-12 w-px ml-4 bg-gray-600"></div>


        <p className="text-center text-gray-800 text-lg font-medium px-6">
          Our mission at <span className="font-bold">Pet Care Oasis</span> is simple: 
          to provide a sanctuary of love, care, and expertise for every furry, feathered.
        </p>
          <div className="h-12 w-px mr-4 bg-gray-600"></div>


        <div className="flex -space-x-1">
          <img 
            src="pet-1.jpg" 
            alt="dog1" 
            className="h-12 w-12 rounded-full border-2 border-grey-800 object-cover" 
          />
          <img 
            src="pet-2.jpg" 
            alt="cat" 
            className="h-12 w-12 rounded-full border-2   border-grey-800 object-cover" 
          />
          <img 
            src="pet-2.jpg" 
            alt="dog2" 
            className="h-12 w-12 rounded-full border-2  border-grey-800 object-cover" 
          />
        </div>
      </div>
    </div>
  );
}
