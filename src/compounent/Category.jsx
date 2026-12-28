import React from "react";
import { AiOutlineArrowRight } from "react-icons/ai";

const Category = () => {
  return (
    <>
      <div className="flex  mt-7   justify-between ">
        <div className=" text-[22px] font-bold">
          <h1>Shop by Category</h1>
        </div>
        <div className="text-[#F97316] flex items-center gap-1 hover:text-[#c45709] ">
          <p className="justify-between  flex">View All</p>
          <AiOutlineArrowRight />
        </div>
      </div>
      <div className="flex gap-40 mx-auto  ">
        <div className="   bg-[#f7f6f3] hover:bg-[#F97316] overflow-hidden w-36 h-32 rounded-bl-2xl rounded-br-2xl shadow-lg mt-6  rounded-tr-2xl rounded-tl-2xl">
          <div className=" hover:scale-105  ">
            <img
              className=" object-cover rounded-tr-2xl rounded-tl-2xl overflow-hidden  w-full  h-[11vh] "
              src="retro2.webp"
              alt=""
            />
          </div>
          <div className="text-center ">
            <h1 className="font-bold mt-2">Hot Tubs</h1>
          </div>
        </div>

        <div className="  bg-[#f7f6f3] hover:bg-[#F97316] overflow-hidden  w-36 h-32 rounded-bl-2xl rounded-br-2xl shadow-lg mt-6  rounded-tr-2xl rounded-tl-2xl relative right-32 ">
          <div className="hover:scale-105 ">
            <img
              className=" w-full  h-[11vh] object-cover rounded-tr-2xl rounded-tl-2xl  "
              src="ret2.webp"
              alt=""
            />
          </div>
          <div className="text-center ">
            <h1 className="font-bold mt-2">Pool</h1>
          </div>
        </div>
      </div>
    </>
  );
};

export default Category;
