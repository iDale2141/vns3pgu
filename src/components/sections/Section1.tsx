'use client';
import Image from "next/image";

export default function Section1(){
	return(
	    <>
	      <section className='px-3 leading-[52px]'>
	        <h1 className="text-center font-bold lg:text-[46px] text-[30px] pb-5 lg:leading-[46px] leading-[36px]"><span className="bg-[#ffa514]">Discover Why Over 175,234 Americans Are Carrying With VNSH…</span></h1>        
	        <p className="text-[22px] mb-4 leading-[30px]">Literally <b><i>hundreds of thousands</i></b> of Americans are using VNSH to carry comfortably all day, every day.</p>
	        <p className="text-[22px] mb-4 leading-[30px]">The biggest reason why is…</p>
	        <p className="text-[22px] mb-4 leading-[30px]">It’s GUARANTEED to be <span className="bi">the most comfortable</span> holster you’ve ever worn – <span className="bg-[#ffff00] font-bold">or you get 100% of your money back!</span></p>
	        <div className="py-3">
	          	<Image
	          		className="mx-auto"
				  	src="/guaranteed-banner.webp"
				  	alt="Banner"
				  	width={600}
				  	height={0}
				  	priority={false}
				  	style={{ width: "auto",height: "auto" }}
				/>
	        </div>
	        <p className="text-[21px] mb-4 leading-[30px] bi">What makes it so comfortable??</p>
	        <p className="text-[22px] mb-4 leading-[30px]">The secret is our…</p>
	      
	      </section>    
	    </>
	  )
}