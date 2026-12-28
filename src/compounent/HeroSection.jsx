import React from "react";
import { FaChevronRight } from "react-icons/fa6";
import { FaChevronLeft } from "react-icons/fa6";
import { FiTruck } from "react-icons/fi";
import { MdOutlineShield } from "react-icons/md";
import { CiHeadphones } from "react-icons/ci";
import { LuLeaf } from "react-icons/lu";

const HeroSection = () => {
  return (
    <div className="w-full px-3 md:w-[80%]  mx-auto">
      <div className="">
        <div className="  mt-4">
          <img src="retro1.png" alt="" className="w-full h-[60vh] rounded-3xl " />
        </div>
      </div>
      <div className="flex justify-between items-center mt-9 ">
        <div className="flex md:flex-row flex-col items-center justify-center gap-2">
          <div className=" flex items-center  text-[#F97316]">
            <FiTruck size={30} />
          </div>
          <div className="">
            <h1 className="font-semibold md:font-bold ">Free Water Test</h1>
            <p className="text-sm text-gray-600"> On first orders</p>
          </div>
        </div>

        <div className="flex gap-2  md:flex-row flex-col">
          <div className=" flex items-center  text-[#F97316]">
            <MdOutlineShield size={30} />
          </div>
          <div className="">
            <h1 className="font-bold">Secure Payment</h1>
            <p className="text-sm text-gray-600">SSL encrypted checkout</p>
          </div>
        </div>

        <div className="flex gap-2 md:flex-row flex-col">
          <div className=" flex items-center  text-[#F97316]">
            <CiHeadphones size={30} />
          </div>
          <div className="">
            <h1 className="font-bold">Expert Support</h1>
            <p className="text-sm text-gray-600">24/7 customer service</p>
          </div>
        </div>

        <div className="flex gap-2 md:flex-row flex-col">
          <div className=" flex items-center  text-[#F97316]">
            <LuLeaf size={30} />
          </div>
          <div className="">
            <h1 className="font-bold">Eco Friendly</h1>
            <p className="text-sm text-gray-600">Sustainable products</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
