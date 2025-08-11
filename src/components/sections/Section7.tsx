import Image from "next/image"

export default function Section7(){
  return(
    <>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-5">
      <div className="text-center">
        <Image 
        	priority={false} 
        	className="h-auto w-[140px] mb-5 mx-auto" 
        	src="/money_back_guarantee_footer.avif" 
        	alt="Money Guarantee" 
        	width="350" 
        	height="350"
        	style={{width:"140px", height:"auto"}}
        />
        <p className="text-[18px] font-bold">60 Day Money Back Guarantee</p>
        <p className="text-[18px] leading-[32px]">No question asked 60 day refund or replacement guaranteed. If you are unhappy for any reason, get your money back. Rock solid guarantee...</p>
      </div>
      <div className="text-center">
        <img className="h-auto w-[180px] mx-auto" src="/small-business.webp" alt="" />
        <p className="text-[18px] font-bold">Thank You!</p>
        <p className="text-[18px] leading-[32px]">Your purchase supports the second amendment community and increases our ability to defend ourselves and remain free.</p>
      </div>
      <div className="text-center">
        <img className="h-auto w-[90px] mb-8 mx-auto mt-5" src="/secure_payment_footer.webp" alt="" />
        <p className="text-[18px] font-bold">100% Secure Payment</p>
        <p className="text-[18px] leading-[32px]">All orders are AES-256 Bit encrypted through a HTTPS secure network. We respect your privacy...</p>
      </div>
    </div>
    </>
  )
}