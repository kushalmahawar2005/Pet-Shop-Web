import React, { useState } from 'react';
export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { name: 'Our Product', dropdown: true },
        { name: 'Sale & Offer', dropdown: true },
        { name: 'Our Universe', dropdown: true },
        { name: 'Design', dropdown: true },
    ];
    return (
        <div>
            <nav className=" px-6 py-3">
                <ul className="flex justify-between items-center">

                    <li>
                        <img src="data:image/png;base64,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" alt="logo"
                            className="h-12 w-auto border rounded-full" />
                    </li>

                    <li>
                        <ul className="flex space-x-8 text-sm font-medium">
                            <li className="cursor-pointer hover:text-blue-500">OUR PRODUCT</li>
                            <li className="cursor-pointer hover:text-blue-500">SALE & OFFER</li>
                            <li className="cursor-pointer hover:text-blue-500">OUR SERVICE</li>
                        </ul>
                    </li>

                    <li>
                        <li>
                            <button className="relative z-10 px-4 py-2 bg-[#5d930d] text-sm font-medium text-white rounded-[30px] hover:bg-black">
                                CONTACT US
                            </button>
                        </li>

                    </li>

                </ul>
            </nav>

            <div className="mt-[100px] ml-[80px] ">
                <div className="flex">
                <h1 className="font-bold text-7xl">HAPPY PET </h1>
                <img src="panja.jpg" alt="img" className="h-[90px]" />
                </div>
                <p className="text-gray-600 mt-4">
                    Panpered paws Pet Core tailored services for your furry family <br />
                    cherished members of family
                </p>

                <img
                    src="petLover.jpg"
                    alt="img"
                    className="absolute top-0 right-0 z-0 w-[60vw] max-w-[500px] h-auto md:top-20"
                />

                <button className="mt-4 px-4 py-2 bg-[#5d930d] text-sm font-medium text-white rounded-[30px] hover:bg-black">
                    Shop Now
                </button>

                <img src="img-1.png" alt="img-1" className="mt-12"/>
            </div>
            {/* {isMenuOpen && (
                 <div className="lg:hidden bg-white text-center py-4 shadow-lg">
                    {navLinks.map((link) => (
                        <a key={link.name} href="#" className="block py-2 px-4 text-lg hover:bg-green-50">
                            {link.name}
                        </a>
                    ))}
                    <button className="bg-green-500 text-white font-bold py-3 px-6 rounded-full mt-4 hover:bg-green-600">
                        Book Now
                    </button>
                </div>
            )}  */}
        </div> 
        
    )      
}
