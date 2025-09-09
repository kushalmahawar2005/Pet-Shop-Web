export default function Main() {
    return (
        <section className="bg-[#fefaf5] py-16 px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 ">

                <div className="bg-black  hover:bg-yellow-500  text-white rounded-t-3xl p-6 flex flex-col justify-between">
                    <h2 className="text-2xl font-bold">Pet's 🐶</h2>
                    <p className="mt-2 text-gray-300">
                        Let us know what we can do for your Pet.
                    </p>
                </div>

               
                <div className="bg-black  hover:bg-yellow-500 text-white rounded-t-3xl p-6 flex flex-col items-center justify-center">
                    <img
                        src="pet-2.jpg"
                        alt="superdog"
                        className="h-36 w-auto mb-4"
                    />
                    <h3 className="text-lg font-semibold">Superdog</h3>
                    <p className="text-gray-400">Learn more +</p>
                </div>

               
                <div className="bg-black hover:bg-yellow-500 text-black rounded-t-3xl p-6 flex flex-col items-center justify-center">
                    <img
                        src="pet-1.jpg"
                        alt="dog"
                        className="h-36 w-auto mb-4"
                    />
                    <h3 className="text-xl font-bold">Feed with love</h3>
                    <p className="text-center mt-2 text-gray-800">
                        Feed your pet with love and cheer them up using toys.
                    </p>
                </div>

                <div className="bg-black  hover:bg-yellow-500 text-white rounded-t-3xl p-6 flex flex-col items-center justify-center">
                    <div className="bg-green-500 text-white text-xl font-bold rounded-full w-20 h-20 flex items-center justify-center">
                        55+
                    </div>
                    <h3 className="text-xl font-semibold mt-4">Pet stories</h3>
                    <p className="text-gray-400">Learn more +</p>
                </div>

            </div>
        </section>
    );
}
