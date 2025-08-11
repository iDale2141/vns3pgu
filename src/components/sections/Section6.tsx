'use client'

import CallToAction from "@/components/CallToAction"
import Image from "next/image"

export default function Section6(){
  return(
    <>
      <section className='px-3 leading-[52px]'>
        <div className="">
          <h1 className="px-[5px] text-center italic underline font-bold lg:text-[38px] text-[30px] lg:leading-[46px] leading-[40px] !text-red-600">
          Prices Are Going Up
          </h1>
          <h1 className="px-[5px] text-center font-bold lg:text-[38px] text-[30px] lg:leading-[46px] leading-[40px] !text-[#ff9c00]">
          Claim Your VNSH Holster for the <i className="!text-red-600">Lowest Price It Will EVER Be Sold!</i>
          </h1>
        </div>
        <p className="text-[22px] mb-4 leading-[30px]">Unless you live under a rock, you know <span className="bi">just how expensive</span> everything has gotten in the past couple years.</p>
        <p className="text-[22px] mb-4 leading-[30px]">And that includes the cost of our materials and labor. </p>
        <p className="text-[22px] mb-4 leading-[30px]">Unfortunately… </p>
        <p className="text-[22px] mb-4 leading-[30px]">That means we are being forced to <u>raise prices</u> very soon. </p>
        <p className="text-[22px] mb-4 leading-[30px]">After this price increase is implemented… <i className="font-bold bg-[#ffff00]">today’s price will NOT be coming back!</i></p>
        <p className="text-[22px] mb-4 leading-[30px]">So if you want the absolute best price possible… </p>
        <p className="text-[22px] mb-4 leading-[30px]">And if you don’t want to get stuck paying more later… </p>
        <p className="text-[22px] mb-4 leading-[30px]">Then the best time to get your VNSH Holster is <span className="bi">right NOW!</span></p>
      </section>
      <CallToAction withSub={true}/>
      <div className="py-1">
        <Image priority={true} className="h-auto w-full mx-auto lg:px-10 lg:block hidden" src="/comments.webp" alt="Comments" width="1200" height="1200"/>
        <Image priority={true} className="h-auto w-full mx-auto lg:px-10 lg:hidden block" src="/comments_port.webp" alt="Comments" width="1200" height="1200" style={{width:"auto", height:"auto"}}/>
      </div>
    </>
  )
}