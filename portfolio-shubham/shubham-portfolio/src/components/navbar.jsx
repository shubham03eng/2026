import React, { useState } from 'react';
import { MdOutlineMenuOpen } from "react-icons/md";
import { AiOutlineCloseCircle } from "react-icons/ai";
import Pic1 from '../../public/pic 1.jpg'; 

const Navbar = () => {
  const [menu, setMenu] = useState(false);

  return (
    <>
      <div className="max-w-screen-2xl container mx-auto px-4 md:px-20 shadow-md h-16">
        <div className='flex justify-between items-center h-16'>
          {/* Left side */}
          <div className="flex items-center space-x-2">
            <img src={Pic1} alt="Profile" className="h-12 w-12 rounded-full" />
            <div>
              <h1 className="font-semibold text-xl cursor-pointer">
                Shubha<span className="text-green-500 text-2xl">m</span>
              </h1>
              <p className="text-sm -mt-1">Web Developer</p>
            </div>
          </div>

          {/* Desktop Navbar */}
          <div className="hidden md:flex space-x-8">
            <li className="list-none cursor-pointer">Home</li>
            <li className="list-none cursor-pointer">About</li>
            <li className="list-none cursor-pointer">Project</li>
            <li className="list-none cursor-pointer">Experience</li>
            <li className="list-none cursor-pointer">Contact</li>
          </div>

          {/* Mobile toggle icon */}
          <div className="md:hidden text-2xl cursor-pointer" onClick={() => setMenu(!menu)}>
            {menu ? <AiOutlineCloseCircle /> : <MdOutlineMenuOpen />}
          </div>
        </div>

        {/* Mobile Menu */}
        {menu && (
          <ul className="md:hidden flex flex-col space-y-4 mt-4">
            <li className="cursor-pointer">Home</li>
            <li className="cursor-pointer">About</li>
            <li className="cursor-pointer">Project</li>
            <li className="cursor-pointer">Experience</li>
            <li className="cursor-pointer">Contact</li>
          </ul>
        )}
      </div>
    </>
  );
};

export default Navbar;
