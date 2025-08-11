'use client'

import Image from "next/image";
import CallToAction from "@/components/CallToAction";

export default function Section3(){
	return(
		<>
		  <section className='px-3 leading-[52px]'>
		    <h1 className="lg:px-[52px] px-[5px] text-center font-bold lg:text-[38px] text-[30px] pb-5 lg:leading-[46px] leading-[36px] !text-[#ff9c00]">
		      Seriously, This Holster Works With 99.9% of Semi-Automatic Pistols On the Planet
		    </h1>
		    <div className="py-3">
		      <Image 
		      	className="h-auto w-full mx-auto" 
		      	src="/VNSH_Black_Holster_LS .webp" 
		      	alt="Holster"
		      	width={1200}
		      	height={1200}
		      />
		    </div>
		    <p className="text-[22px] mb-4 leading-[30px] pt-3">Our holster design means that <b>regardless of what pistol you own…</b> it will help you safely and comfortably carry it.</p>
		    <p className="text-[22px] mb-4 leading-[30px]">No more needing to buy multiple holsters for all your pistols.</p>
		    <p className="text-[22px] mb-4 leading-[30px]">Plus, since it has 2-built in mag pouches, now <b>you don’t need to spend extra money on mag pouches</b> to guarantee you’re never out of the fight.</p>
		    <p className="text-[22px] mb-4 leading-[30px]">Take a look at the list of brands our holster works with and then grab yours before the price goes up!</p>
		    <div className="py-3">
		      <Image 
		      	className="h-auto w-full mx-auto lg:px-10"  
		      	alt="brand-logos"
		      	src="/logos.webp"
		      	width={1200}
		      	height={1200}
		      />
		    </div>
		  </section>
          <CallToAction withSub={true} /> 
		</>
	)
}