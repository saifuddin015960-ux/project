import React from 'react'
import { CiStar } from "react-icons/ci";
import { SlSocialFacebook } from "react-icons/sl";
import { SiInstagram } from "react-icons/si";
import { FaTwitter } from "react-icons/fa";
import { LiaYoutube } from "react-icons/lia";
import { CiLocationOn } from "react-icons/ci";<CiLocationOn />
import { BsTelephone } from "react-icons/bs";
import { TiMessageTyping } from "react-icons/ti";

const Footer = () => {
  return (
    <>
      <div className=" bg-[#111827]  flex mt-12 p-14 text-white gap-11">
          <div className=" ">
            <div className="flex ">
              <div className="w-32  ml-28">
                <img src="Retro.png" alt="" />
              </div>

              <div className=" px-3 py-10">
                <span className="font-bold text-[20px]">RetroRoute Co</span>
                <p className="text-[13px] text-[#46adae]">
                  Pool & Hot tub Supplies
                </p>
              </div>
            </div>

            <div className="ml-28 mt-5 text-[#f1f0ec]">
              Canada's trusted source for premium spa and <br /> pool supplies.
              Quality products, expert advice, <br /> and fast delivery across
              Ontario.
            </div>
            <div className="flex gap-6 ml-28 mt-9 ">
              <div className=" bg-slate-500 px-2 py-2 rounded-full hover:bg-green-900">
                <SlSocialFacebook size={21} />
              </div>
              <div className="bg-slate-500 px-2 py-2 rounded-full  hover:bg-green-900">
                <SiInstagram size={21} />
              </div>
              <div className="bg-slate-500 px-2 py-2 rounded-full  hover:bg-green-900">
                <FaTwitter size={21} />
              </div>
              <div className="bg-slate-500 px-2 py-2 rounded-full  hover:bg-green-900">
                {" "}
                <LiaYoutube size={21} />
              </div>
            </div>
          </div>

          <div className="flex gap-40  mt-8">
            <div className=" text-[#e6e5e0] ">
              <h1 className="font-bold text-white relative -top-4 text-[16px] ">Quick Links</h1>
              <p>Products</p>
              <p>Categories</p>
              <p>About Us</p>
              <p>Contact</p>
              <p>My Orders</p>
            </div>

            <div className="text-[#e6e5e0]">
              <h1 className="font-bold text-white relative -top-4 text-[16px]">Customer Service</h1>
              <p>Return Policy</p>
              <p>Privacy Policy</p>
              <p>Terms of Service</p>
              <p>FAQ</p>
            </div>

            <div className="text-[#e6e5e0]">
              <h1 className="font-bold text-white text-[16px] relative -top-3" >Contact Us</h1>
              <p className="flex gap-3">
                <CiLocationOn size={22} />
                123 Spa Avenue, Toronto, ON M5V 2T6, <br /> Canada
              </p>
              <p className="flex gap-3"> <BsTelephone />
                1-800-SPA-CARE</p>
              <p>support@retroroute.ca</p>
              <p>Mon-Fri: 9AM - 6PM EST</p>
            </div>
          
          </div>
        <hr />
        </div> 
    </>
  )
}

export default Footer
