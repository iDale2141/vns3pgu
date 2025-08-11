'use client'
 import CallToAction from "@/components/CallToAction"

export default function Section4(){
	return(
    <>
      <section className='px-3 leading-[52px]'>
        <div className="lg:block hidden">
          <h1 className="px-[5px] text-center font-bold lg:text-[38px] text-[30px] lg:leading-[46px] !text-red-600">
            When the Unthinkable Happens…
          </h1>
          <h1 className="px-[5px] text-center font-bold lg:text-[38px] text-[30px] lg:leading-[46px] !text-[#ff9c00]">
            Don’t Let An Uncomfortable Holster Be the Reason
          </h1>
          <h1 className="px-[5px] text-center font-bold lg:text-[38px] text-[30px] lg:leading-[46px]">
            <u className="!text-red-600">You Get Caught Unarmed…</u>
          </h1>
        </div>
        <div className="lg:hidden block">
          <h1 className="px-[5px] text-center font-bold lg:text-[38px] text-[30px] lg:leading-[46px] leading-[40px] !text-red-600">
            When the Unthinkable Happens… <span className="!text-[#ff9c00]">Don’t Let An Uncomfortable Holster Be the Reason </span><u className="!text-red-600">You Get Caught Unarmed…</u>
          </h1>
        </div>

        <p className="text-[22px] mb-4 leading-[30px] pt-3">Look, every time you decide NOT to carry… <span className="bi">you’re leaving yourself exposed.</span></p>
        <p className="text-[22px] mb-4 leading-[30px]">Plain and simple.</p>
        <p className="text-[22px] mb-4 leading-[30px]">So if you find yourself rarely carrying <span className="bi">because your holster is just too dang uncomfortable…</span></p>
        <p className="text-[22px] mb-4 leading-[30px]"><u>Right now is the best time to fix that problem</u> – so you can maximize the odds you always make it back home safe. </p>
        <p className="text-[22px] mb-4 leading-[30px]">Plus...</p>
        <p className="text-[22px] mb-4 leading-[30px]">The price you’re getting today is also the <span className="bi">lowest it will EVER be.</span></p>
        <p className="text-[22px] mb-4 leading-[30px]">So if you care about carrying more to <span className="bi">keep you and your family safe</span> everywhere you go… </p>
        <p className="text-[22px] mb-4 leading-[30px]">And if you appreciate getting the best deal possible…</p>
        <p className="text-[22px] mb-4 leading-[30px]">Move fast and get your VNSH Holster NOW!</p>
        <p className="text-[22px] mb-4 leading-[30px]">Plus, when you grab this deal, you’ll be doing so <span className="bi">100% Risk-Free</span>, because…</p>
      </section>
      <CallToAction withSub={true}/>
    </>
  )
}