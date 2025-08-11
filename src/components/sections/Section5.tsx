import CallToAction from "@/components/CallToAction"
import Image from "next/image"

export default function Section5(){
  return(
    <>
      <section className='px-3 leading-[52px]'>
        <h1 className="px-[5px] text-center font-bold lg:text-[38px] text-[30px] lg:leading-[46px] leading-[40px] !text-[#ff9c00]">
        You’re Getting An <span className="!text-red-600">Iron-Clad, Money-Back </span>Guarantee
        </h1>
        <div className="py-5">
          <Image className="h-auto mx-auto lg:px-10" src="/money-guarantee.webp" alt="Money Guarantee" width="370" height="1200" style={{height:"auto"}}/>
        </div>
        <p className="text-[22px] mb-4 leading-[30px]">Love everything about your order, or <span className="bi">we’ll refund you every penny.</span></p>
        <p className="text-[22px] mb-4 leading-[30px]">It’s that simple.</p>
        <p className="text-[22px] mb-4 leading-[30px]">If you aren’t totally thrilled, all you have to do is contact our <span className="bi">US-Based Support Team</span> within 60 days to get a full refund. </p>
        <p className="text-[22px] mb-4 leading-[30px]"><span className="bg-[#ffff00]">Plus, we also give you a <b>2-year workmanship guarantee</b> as well!</span> </p>
        <p className="text-[22px] mb-4 leading-[30px]">We know you’ll love your VNSH gear, which is why we’re happy to extend you these iron-clad guarantees.</p>
        <p className="text-[22px] mb-4 leading-[30px]">Sound fair?</p>
        <p className="text-[22px] mb-4 leading-[30px]">Then don’t wait, because….</p>
      </section>
      <CallToAction withSub={true}/>
    </>
  )
}