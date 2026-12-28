import React, { useState } from "react";
import { BiSearch } from "react-icons/bi";
import { CiMenuBurger } from "react-icons/ci";
import { IoMdHeartEmpty } from "react-icons/io";
import { LuShoppingCart, LuUser } from "react-icons/lu";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { RxCross2 } from "react-icons/rx";

const Navbar = () => { 
  const[data, setdata] = useState(true)
  const[dark, darkdata]=useState(true)
  return (
    <>
      <div className="bg-[#2C7A7B] text-center text-white text-sm font-bold h-7 pnpmy-1">
        <p>
          🚚 Free Water Test on First Orders | ⭐ Trusted by 10,000+ Customers
        </p>
      </div>

      <div  className={` w-full px-5 md:w-[82%] mx-auto z-10  ${dark ? " bg-[#F7F3E9]" : "bg-gray-600" } `}>
        <div className="flex cursor-pointer justify-between items-center ">
          <div className="">
            <img className="w-16 md:w-24" src="/Retro.png" alt="" />
          </div>

          <div className=" gap-10 hidden md:block">
            <div className="flex  lg:w-[600px] bg-[#EAE3DA]  items-center p-2 rounded-full">
              <input
                className=" bg-[#EAE3DA] w-full rounded-full "
                type="text"
                placeholder="Search products, categories..."
              />
              <div className="  bg-[#f97b20] py-[6px] px-[6px] rounded-full hover:bg-[#235E5F] text-white">
                <BiSearch size={20} className="" />
              </div>
            </div>
          </div>

          <div className="flex items-center">
            <div className="flex gap-5 items-center text-[#4B5563] ">
              <div className=" hover:bg-white hidden sm:block  py-[6px] px-[6px] rounded-full">
                <IoMdHeartEmpty size={23} />
              </div>
              <div className=" hover:bg-white  py-[6px] px-[6px] rounded-full">
                <LuShoppingCart size={23} />
              </div>
            </div>
            <div className="className= items-center flex  bg-[#f97b20] px-3 py-[5px] justify-center text-white font-bold rounded-full hover:bg-[#EA580C]">
              <LuUser />
              <p className="hidden sm:block">login</p>
            </div>
            <button className="mr-3" onClick={() => setdata(!data)}>
               {data ? <CiMenuBurger size={30} className="md:hidden" /> : <RxCross2 size={30} />}
            </button>
             <div onClick={() => darkdata(!dark)} className="className= items-center flex gap-3 m-8 bg-[#f97b20] px-3 py-[5px] justify-center text-white font-bold rounded-full hover:bg-[#EA580C]">
              <LuUser />
              <p className="hidden sm:block">locgin</p>
            </div>
          </div>
          
          
        </div>

        <div className=" bg-[#2C7A7B] h-10 hidden md:block rounded-[9px]  ">
          <div className="flex  gap-8 ml-6 py-2 text-white font-bold cursor-pointer">
            <p className="bg-white rounded-[7px] text-[#f97b20] px-4">Home </p>
            <p className="hover:bg-[#4B8E8F] w-20 text-center rounded-[5px]">
              Products
            </p>
            <div className="flex items-center hover:bg-[#4B8E8F] text-center rounded-[5px]">
              <p>Hot Tubs</p>
              <MdOutlineKeyboardArrowDown />
            </div>
            <div className="flex items-center hover:bg-[#4B8E8F] text-center rounded-[5px]">
              <p>Pool</p>
              <MdOutlineKeyboardArrowDown />
            </div>

            <p className="hover:bg-[#4B8E8F] w-20 text-center rounded-[5px]">
              About
            </p>
            <p className="hover:bg-[#4B8E8F] w-20 text-center rounded-[5px]">
              Contact
            </p>
          </div>
        </div>
      </div>





<div className= {` bg-white ${data ? " hidden" : "block" }`}>


<div className=" gap-10 hidden md:block">
            <div className="flex  w-full bg-[#EAE3DA]  items-center p-2 rounded-full">
              <input
                className=" bg-[#EAE3DA] w-full rounded-full "
                type="text"
                placeholder="Search products, categories..."
              />
              <div className="  bg-[#f97b20] py-[6px] px-[6px] rounded-full hover:bg-[#235E5F] text-white">
                <BiSearch size={20} className="   " />
              </div>
            </div>
          </div>
      <div className=" gap-8 ml-6 py-2 text-black  cursor-pointer ">
            <p className="text-[#4B8E8F] rounded-[7px]  px-4">Home </p>
            <p className=" w-20 text-center rounded-[5px]">
              Products
            </p>
            <div className="flex items-center  text-center rounded-[5px] gap-4">
            <dOutlineKeyboardArrowRight />
              <p>Hot Tubs</p>
              
            </div>
            <div className="flex items-center  text-center rounded-[5px] gap-4">
             <dOutlineKeyboardArrowRight />
              <p>Pool</p>
             
            </div>

            <p className=" w-20 text-center rounded-[5px]">
              About
            </p>
            <p className="w-20 text-center rounded-[5px]">
              Contact
            </p>
          </div>
        
<div className="flex items-center text-[#4B5563] justify-between ml-14 mr-14">
              <div className=" hover:bg-white  py-[6px] px-[6px] rounded-full flex gap-2">
                <IoMdHeartEmpty size={23} className="text-[#4B8E8F]" />
                <p>favorites</p>
              </div>
              <div className=" hover:bg-white  py-[6px] px-[6px] rounded-full flex gap-2">
                <LuShoppingCart size={23} className="text-[#4B8E8F]" />
                <p>cart</p>
              </div>
            </div>
        




</div>
    </>
  );
};

export default Navbar;
