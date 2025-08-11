'use client';
import Image from "next/image";

export default function Section1(){

	return(
		<section className='px-3 leading-[52px]'>
	        <h1 className="text-center font-bold lg:text-[38px] text-[30px] pb-5 lg:leading-[46px] leading-[36px]">
	          <span className="!text-[#ff9c00]">Ultra-Plush</span> <span className="!text-red-600">“Yoga Pant” Material</span> <span className="!text-[#ff9c00]">Belt + a Robust Cordura Holster Body That’ll</span> <span className="!text-red-600">Never Dig or Poke </span>
	        </h1>        
	        
	        <p className="text-[22px] mb-4 leading-[30px]">
	          Unlike traditional holsters that require a <b>bulky tactical belt</b> and constantly <b>jab at your body…</b>
	        </p>

	        <p className="text-[22px] mb-4 leading-[30px]">VNSH uses a durable but stretchy built-in belt that: </p>

	        <ul className="text-[22px] ml-3 mb-4">
	          <li className="green-check-bullet"> &nbsp; Effortlessly wicks sweat…</li>
	          <li className="green-check-bullet"> &nbsp; Never retains odor…</li>
	          <li className="green-check-bullet lg:leading-[42px] leading-[32px]"> &nbsp; <span className="bg-[#ffff00] bi">Feels softer than your favorite PJs on Christmas morning…</span></li>
	        </ul>

	        <p className="text-[22px] mb-4 leading-[30px]">… combined with a super tough Cordura blend holster body that gives you <b>top-notch retention</b> – with a non-rigid feel that’ll make you forget you're carrying at all! </p>
	        <p className="text-[22px] mb-4 leading-[30px]">Plus, VNSH makes just about ANY semi auto disappear in <b><u>plain sight.</u></b></p>  
	        <p className="text-[22px] mb-4 leading-[30px] italic">How many other holsters can do all that??</p>
	        <p className="text-[22px] mb-4 leading-[30px] font-bold">The answer is ZERO.</p>
      	</section>    
	);
}