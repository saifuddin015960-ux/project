import React from "react";
import { AiOutlineArrowRight } from "react-icons/ai";
import { CiStar } from "react-icons/ci";

const Cards = () => {
  return (
    <>
      <div className="flex justify-between">
        <div className=" text-[22px] mt-5 ">
          <p className="font-bold">Featured Products</p>
        </div>
        <div className="text-[#F97316] flex items-center gap-1 hover:text-[#c45709] text-[17px]  ">
          <span>View All</span>
          <AiOutlineArrowRight />
        </div>
      </div>

      <div className="flex justify-around  sm:grid grid-cols-2  block">
        <div className="  grid grid-cols-4  mt-5 gap-20 ">
          <div className="bg-[#FBF8F4] shadow-[0_8px_18px_rgba(0,0,0,0.18)] overflow-hidden  rounded-tl-[8px] rounded-tr-[8px]  rounded-bl-[8px] rounded-br-[8px] h-[48vh] w-72 ">
            <div className="hover:scale-105">
              <img
                className="w-72 object-cover rounded-tl-[8px] rounded-tr-[8px]"
                src="ter11.webp"
                alt=""
              />
            </div>
            <div className="ml-2">
              <div className="">
                <p className="text-[#F97316]">Retro Route Co.</p>
                <span>Aqua Check Red Test Strips</span>
              </div>

              <div className="flex text-[#b9bbc1]">
                <CiStar />
                <CiStar />
                <CiStar />
                <CiStar />
                <CiStar />
              </div>
              <div className=" flex gap-3">
                <p className="font-bold"> $15.99</p>
                <p className="text-[15px] text-[#9CA3AF]">CAD</p>
              </div>
            </div>
          </div>

          <div className="bg-[#FBF8F4] shadow-[0_8px_18px_rgba(0,0,0,0.18)]  overflow-hidden  rounded-tl-[8px] rounded-tr-[8px]  rounded-bl-[8px] rounded-br-[8px] h-[48vh] w-72 ">
            <div className="hover:scale-105 ">
              <img
                className="w-72 object-cover rounded-tl-[8px] rounded-tr-[8px]"
                src="r11.webp"
                alt=""
              />
            </div>
            <div className="ml-2">
              <div className="">
                <p className="text-[#F97316]">Retro Route Co.</p>
                <span>Aqua Check Red Test Strips</span>
              </div>

              <div className="flex  text-[#b9bbc1]">
                <CiStar />
                <CiStar />
                <CiStar />
                <CiStar />
                <CiStar />
              </div>
              <div className=" flex gap-3">
                <p className="font-bold">$15.99</p>
                <p className="text-[15px] text-[#9CA3AF]">CAD</p>
              </div>
            </div>
          </div>

          <div className=" bg-[#FBF8F4] shadow-[0_8px_18px_rgba(0,0,0,0.18)] overflow-hidden   rounded-tl-[8px] rounded-tr-[8px]  rounded-bl-[8px] rounded-br-[8px] h-[48vh] w-72 ">
            <div className="hover:scale-105 ">
              <img
                className="w-72 object-cover rounded-tl-[8px] rounded-tr-[8px]"
                src="t11.png"
                alt=""
              />
            </div>
            <div className="ml-2">
              <div className="">
                <p className="text-[#F97316]">Retro Route Co.</p>
                <span>Cover Cleaner + UV</span>
              </div>

              <div className="flex  text-[#b9bbc1]">
                <CiStar />
                <CiStar />
                <CiStar />
                <CiStar />
                <CiStar />
              </div>
              <div className="flex gap-3">
                <p className="font-bold">$16.99</p>
                <p className="text-[15px] text-[#9CA3AF]">CAD</p>
              </div>
            </div>
          </div>

          <div className="bg-[#FBF8F4] shadow-[0_8px_18px_rgba(0,0,0,0.18)] overflow-hidden   rounded-tl-[8px] rounded-tr-[8px]  rounded-bl-[8px] rounded-br-[8px] h-[48vh] w-72 ">
            <div className="hover:scale-105 ">
              <img
                className="w-72 object-cover rounded-tl-[8px] rounded-tr-[8px]"
                src="u11.webp"
                alt=""
              />
            </div>

            <div className="ml-2  ">
              <div className="">
                <p className="text-[#F97316]">Retro Route Co.</p>
                <span>Carbon Block Pre-Filters</span>
              </div>

              <div className="flex  text-[#b9bbc1]">
                <CiStar />
                <CiStar />
                <CiStar />
                <CiStar />
                <CiStar />
              </div>
              <div className=" flex gap-">
                <p className="font-bold">$45.00</p>
                <p className="text-[15px] text-[#9CA3AF]">CAD</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-around ">
        <di className="  grid grid-cols-4 mt-5  gap-20">
          <div className="bg-[#FBF8F4] shadow-[0_8px_18px_rgba(0,0,0,0.18)] overflow-hidden   rounded-tl-[8px] rounded-tr-[8px]  rounded-bl-[8px] rounded-br-[8px] h-[48vh] w-72  ">
            <div className="hover:scale-105 ">
              <img
                className="w-72 object-cover rounded-tl-[8px] rounded-tr-[8px] 
               "
                src="s11.webp"
                alt=""
              />
            </div>
            <div className="ml-2">
              <div className="">
                <p className="text-[#F97316]">Retro Route Co.</p>
                <span>Zorbie Oil & Scum Absorber</span>
              </div>

              <div className="flex  text-[#b9bbc1]">
                <CiStar />
                <CiStar />
                <CiStar />
                <CiStar />
                <CiStar />
              </div>
              <div className=" flex gap-3">
                <p className="font-bold"> $22.99</p>
                <p className="text-[15px] text-[#9CA3AF]">CAD</p>
              </div>
            </div>
          </div>

          <div className="bg-[#FBF8F4] shadow-[0_8px_18px_rgba(0,0,0,0.18)] overflow-hidden   rounded-tl-[8px] rounded-tr-[8px]  rounded-bl-[8px] rounded-br-[8px] h-[48vh] w-72 ">
            <div className="hover:scale-105 ">
              <img
                className="w-72 object-cover rounded-tl-[8px] rounded-tr-[8px]"
                src="11.webp"
                alt=""
              />
            </div>
            <div className="ml-2">
              <div className="">
                <p className="text-[#F97316]">Retro Route Co.</p>
                <span>Hot Tub Flush</span>
              </div>

              <div className="flex  text-[#b9bbc1]">
                <CiStar />
                <CiStar />
                <CiStar />
                <CiStar />
                <CiStar />
              </div>
              <div className=" flex gap-3">
                <p className="font-bold">$10.99</p>
                <p className="text-[15px] text-[#9CA3AF]">CAD</p>
              </div>
            </div>
          </div>

          <div className=" bg-[#FBF8F4] shadow-[0_8px_18px_rgba(0,0,0,0.18)]  overflow-hidden  rounded-tl-[8px] rounded-tr-[8px]  rounded-bl-[8px] rounded-br-[8px] h-[48vh] w-72 ">
            <div className="hover:scale-105 ">
              <img
                className="w-72 object-cover rounded-tl-[8px] rounded-tr-[8px]"
                src="n11.webp"
                alt=""
              />
            </div>
            <div className="ml-2">
              <div className="">
                <p className="text-[#F97316]">Retro Route Co.</p>
                <span>Defoamer</span>
              </div>

              <div className="flex  text-[#b9bbc1]">
                <CiStar />
                <CiStar />
                <CiStar />
                <CiStar />
                <CiStar />
              </div>
              <div className=" flex gap-3">
                <p className="font-bold">$13.99</p>
                <p className="text-[15px] text-[#9CA3AF]">CAD</p>
              </div>
            </div>
          </div>

          <div className="bg-[#FBF8F4] shadow-[0_8px_18px_rgba(0,0,0,0.18)] overflow-hidden  rounded-tl-[8px] rounded-tr-[8px]  rounded-bl-[8px] rounded-br-[8px] h-[48vh] w-72 ">
            <div className="hover:scale-105  ">
              <img
                className="w-72 object-cover rounded-tl-[8px] rounded-tr-[8px] "
                src="m11.webp"
                alt=""
              />
            </div>

            <div className="ml-2  ">
              <div className="">
                <p className="text-[#F97316]">Retro Route Co.</p>
                <span>Instant Cartridge Cleaner</span>
              </div>

              <div className="flex  text-[#b9bbc1]">
                <CiStar />
                <CiStar />
                <CiStar />
                <CiStar />
                <CiStar />
              </div>
              <div className="flex gap-3">
                <p className="font-bold">$14.99</p>
                <p className="text-[15px] text-[#9CA3AF]">CAD</p>
              </div>
            </div>
          </div>
        </di>
      </div>
    </>
  );
};

export default Cards;
