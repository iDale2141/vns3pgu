'use client';
/* eslint-disable */
import { useEffect } from 'react';

import CallToAction from '@/components/CallToAction';


export default function Hero(){
	useEffect(() => {
    (function (
    v: any,
    i: any,
    d: string,
    a: any,
    l: any,
    y: any,
    t: any,
    c: any,
    s: any
  ) {
    y = '_' + d.toLowerCase();
    c = d + 'L';
    if (!v[d]) {
      v[d] = {};
    }
    try {
      if (!v[c]) {
        v[c] = {};
      }
    } catch (e) {}
    if (!v[y]) {
      v[y] = {};
    }
    var vl = 'Loader',
      vli = v[y][vl],
      vsl = v[c][vl + 'Script'],
      vlf = v[c][vl + 'Loaded'],
      ve = 'Embed';
    if (!vsl) {
      vsl = function (u: string, cb: Function) {
        if (t) {
          cb();
          return;
        }
        s = i.createElement('script');
        s.type = 'text/javascript';
        s.async = true;
        s.src = u;
        if (s.readyState) {
          s.onreadystatechange = function () {
            if (s.readyState === 'loaded' || s.readyState === 'complete') {
              s.onreadystatechange = null;
              vlf = 1;
              cb();
            }
          };
        } else {
          s.onload = function () {
            vlf = 1;
            cb();
          };
        }
        i.getElementsByTagName('head')[0].appendChild(s);
      };
    }
    vsl(l + 'loader.min.js', function () {
      if (!vli) {
        var vlc = v[c][vl];
        vli = new vlc();
      }
      vli.loadScript(l + 'player.min.js', function () {
        var vec = v[d][ve];
        t = new vec();
        t.run(a);
      });
    });
  })(
    window,
    document,
    'Vidalytics',
    'vidalytics_embed_ftyvsSZ_3zHHYXRU',
    'https://quick.vidalytics.com/embeds/IgKBDqAD/ftyvsSZ_3zHHYXRU/',
    undefined,
    undefined,
    undefined,
    undefined
  );
  }, []);
  return(
    <>
      <section>
        <h1 className="lg:text-[42px] text-[26px] text-center lg:leading-[42px] leading-[32px]">
          <i className="font-bold">Insanely Comfy Holster </i>Makes Any Semi-Auto (Plus 2 Extra Mags) <b>Disappear In Plain Sight</b> <u>Nothing But Gym Shorts, Sweatpants and T-Shirts!</u>  
        </h1>
        <p className="text-center font-bold text-[24px] text-red-500 mt-4 italic leading-[26px]">
          <span className="!text-red-600 bg-[#ffff00]">Guaranteed Comfort Or 100% Of Your Money Back!</span>
        </p>
        <div id="vidalytics-container" className="w-full relative mt-5 mx-auto">
          <div
            id="vidalytics_embed_ftyvsSZ_3zHHYXRU"
            className="absolute top-0 left-0 w-full h-full"
          ></div>
        </div>
        <CallToAction withSub={false} /> 
      </section>
    </>
  )
}