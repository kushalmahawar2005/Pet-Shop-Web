export default function About() {
    return (
        // Ek wrapper banaya hai jismein light yellow background color hai, jaisa image mein hai.
        <div className="bg-[#FEF9EA] w-full py-20 px-4 sm:px-10 lg:px-20">
            {/* 
        Is container ko 'relative' banaya hai taaki iske andar ke 'absolute' elements
        iske hisaab se position hon. 'h-[85vh]' se iski height set ki hai.
      */}
            <div className="relative w-full max-w-7xl mx-auto h-auto md:h-[85vh]">

                {/* --- ABOUT US Title --- */}
                {/* Ise top aur left se position kiya hai. */}
                <div className="absolute top-16 left-0">
                    <h1 className="text-6xl sm:text-7xl md:text-8xl font-bold">ABOUT US</h1>
                </div>

                {/* --- Chhote Dog ki Image (pet-4.png) --- */}
                {/* Ise top aur right se position kiya hai aur thoda chhota rakha hai. */}
                <div className="absolute top-0  right-0 sm:right-5 w-2/4 sm:w-2/5 md:w-1/3">
                    <img
                        src="pet-4.png"
                        alt="Happy Shih Tzu"
                        className="rounded-3xl object-cover w-full shadow-lg"
                    />
                </div>

                {/* --- Bade Dog ki Image (pet-3.png) --- */}
                {/* Ise 'ABOUT US' ke neeche position kiya hai. */}
                <div className="absolute top-48 sm:top-56 left-0 w-full sm:w-3/5 md:w-1/2">
                    <img
                        src="pet-3.png"
                        alt="Happy Golden Retriever"
                        className="rounded-3xl object-cover w-full shadow-lg"
                    />
                </div>

                {/* --- "YOUR PUPP'S BEST FRIEND" Text Block --- */}
                {/* Ise bade dog image ke level par right side mein position kiya hai. */}
                <div className="absolute top-[58rem] sm:top-[44rem] md:top-[30rem] right-0 w-full sm:w-2/5 md:w-2/5 lg:w-1/3 text-left pl-4 sm:pl-0">
                    <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                        YOUR PUPP'S BEST <br /> FRIEND
                    </h2>
                    <p className="mt-4 text-gray-600 text-lg">
                        Our veterinary care goes beyond just treating and providing wellness exams.
                    </p>

                    <button className="mt-8 border p-4 rounded-[30px] bg-[#5d930d] text-md font-semibold hover:bg-black hover:text-white ">See Available Breads</button>
                </div>


            </div>
        </div>
    );
}
