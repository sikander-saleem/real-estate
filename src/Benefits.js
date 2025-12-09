import React from "react";
import breifcase from './media/64a4567bc6e7d2c9ca2202c7_Vector.svg';
import papers from './media/64a4567b136fae7e72462acd_Vector-1.svg';
import tick from './media/64a4567bc6e7d2c9ca22028f_Vector-2.svg';

const Benefits = () => {
  return (
    <div className="bg-neutral-900 ">
      <div className="text-center flex flex-col items-center justify-center mobile-screen:items-start mobile-screen:justify-start mobile-screen:text-left">
		<span className="simple-button-3 mt-10 border-2 bg-neutral-800 border-neutral-700 rounded-full px-4 py-2 text-white font-[500] flex items-center justify-center mb-4 mobile-screen:ml-6">
          WHAT YOU CAN EXPECT?
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 ml-3">
            <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
          </svg>
        </span>
        <h1 className="heading-main text-[#fff] font-bold text-left mobile-screen:ml-6">
          DISCOVER&nbsp;
          <span className="heading-main font-bold text-left text-transparent bg-clip-text bg-gradient-text bg-[length:200%_200%] animate-gradient-text">
            EXCLUSIVE BENEFITS
          </span>
          &nbsp;WITH US
        </h1>
        <div className="flex items-center justify-center w-screen">
          <div className="relative flex items-center p-4 rounded-lg w-max">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 mb-10">
              {/* Card 1 */}
              <div className="benefits text-left flex flex-col items-start p-5 border-r-[3px] border-[#fff] md:border-0">
                <img className="h-10 w-10 mb-3" src={breifcase} alt="Briefcase Icon" />
                <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-text bg-[length:200%_200%] animate-gradient-text">
                  Custom Designs Tailored To Your Brand
                </span>
                <p className="text-[17px] text-[#fff] mt-2">
                  Our bespoke, proven website designs help your company stand out, attract leads, and elevate your brand presence.
                </p>
              </div>
              {/* Card 2 */}
              <div className="benefits text-left flex flex-col items-start p-5 border-r-[3px] border-[#fff] md:border-0">
                <img className="h-10 w-10 mb-3" src={papers} alt="Paper Icon" />
                <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-text bg-[length:200%_200%] animate-gradient-text">
                  Targeted Strategy for Lead Generation
                </span>
                <p className="text-[17px] text-[#fff] mt-2">
                  Our websites feature strategically crafted landing pages designed to capture your ideal audience.
                </p>
              </div>
              {/* Card 3 */}
              <div className="text-left flex flex-col items-start p-5 md:border-0">
                <img className="h-10 w-10 mb-3" src={tick} alt="Tick Icon" />
                <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-text bg-[length:200%_200%] animate-gradient-text">
                  Speed and Performance Optimization
                </span>
                <p className="text-[17px] text-[#fff] mt-2">
                  Our fast-loading websites are optimized to enhance user experience and boost conversion rates.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Benefits;
