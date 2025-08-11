'use client';

import { useEffect, useState } from 'react';

export default function CallToAction({ withSub }: { withSub?: boolean }) {
  const [checkoutUrl, setCheckoutUrl] = useState("https://secure.vnsh.com/vns3pgu/checkout");

  useEffect(() => {
    setCheckoutUrl(getCheckoutUrl());
  }, []);

  return (
    <div className="text-center mb-[32px] mt-[28px]">
      <a
        href={checkoutUrl}
        className="pulse inline-block mb-2 lg:text-[30px] text-[22px] font-bold text-white bg-[#28a745] lg:px-[10rem] px-[48px] lg:py-[14px] py-[12px] leading-[24px] rounded-[4px]"
      >
        Yes! Lock In My Holster Before Prices Go Up!
      </a>
      {withSub && (
	      <div className="mx-auto">
	        <span className="!text-red-600 font-bold bg-[#ffff00] text-[22px]">
	          60 Days to Try It Yourself… Love It Or You Don’t Pay a Dime!
	        </span>
	      </div>
      )}

    </div>
  );
}

function getCheckoutUrl() {
  const baseUrl = "https://secure.vnsh.com/vns3pgu/checkout";

  if (typeof window === "undefined") {
    return baseUrl; // Prevents SSR errors
  }

  const params = new URLSearchParams(window.location.search);
  const utmParams = Array.from(params.entries())
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join('&');

  return utmParams ? `${baseUrl}?${utmParams}` : baseUrl;
}
