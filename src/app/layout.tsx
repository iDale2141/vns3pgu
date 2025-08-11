import type { Metadata } from "next";
import "./globals.css";
import Script from 'next/script';

// Components
import Header from '@/components/Header';
import Eyebrow from '@/components/Eyebrow';
import GTM from '@/components/GoogleTagManager';

export const metadata: Metadata = {
  title: "VNSH Holster Prices Going Up",
  description: "VNSH Holster Prices Going Up",  
  icons: {
    icon: "/VNSH_Logo.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <GTM />

        {/* VIDALITICS */}
        <script type="text/javascript" src="https://quick.vidalytics.com/embeds/IgKBDqAD/ftyvsSZ_3zHHYXRU/loader.min.js"></script>
        <script type="text/javascript" src="https://quick.vidalytics.com/embeds/IgKBDqAD/SvCThUZ_l0peXdh_/loader.min.js"></script>
        <script src="https://fast.vidalytics.com/js/global.min.js" id="vid_glb_IgKBDqAD"></script>
        {/* /VIDALYTICS */}

        {/* YOTPO */}
        <Script
          src="https://cdn-widgetsrepository.yotpo.com/widget-assets/yotpo-pixel/2024-04-18_14-53-12/bundle.js"
          strategy="afterInteractive"
          charSet="utf-8"
        />
        <Script
          src="https://cdn-widgetsrepository.yotpo.com/widget-assets/widgets-initializer/app.v0.9.5-7207.js"
          strategy="afterInteractive"
          charSet="utf-8"
        />
        <Script
          src="https://cdn-widgetsrepository.yotpo.com/widget-assets/widget-reviews-tab/app.v0.5.0-7239.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://cdn-widgetsrepository.yotpo.com/widget-assets/widget-reviews-carousel/app.v0.0.4-5742.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://cdn-widgetsrepository.yotpo.com/v1/loader/55tSynaStxGWu7L2pyjFXek3WqEEKvm1wBiNTTJ6?languageCode=en"
          strategy="afterInteractive"
        />
        
        <link rel="stylesheet" href="https://cdn-widget-assets.yotpo.com/ReviewsCarousel/55tSynaStxGWu7L2pyjFXek3WqEEKvm1wBiNTTJ6/css-overrides/css-overrides.2024_01_25_20_55_40_607.css" data-yotpo-widget-css="true" data-css-instance-id="461899"/>
        {/* /YOTPO */}

      </head>
      <body>
        <Header/>
        <Eyebrow/>
        {children}
      </body>
    </html>
  );
}
