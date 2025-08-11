'use client';
import { useEffect } from 'react';

export default function Yotpo(){

	useEffect(() => {
	    if (typeof window !== 'undefined' && (window as any).yotpo) {
	      (window as any).yotpo.initWidgets();
	    }
  	}, []);

  	return (
	    <div className="yotpo-reviews-container">
	      <div
	        className="yotpo-widget-instance"
	        data-yotpo-instance-id="461899"
	        data-yotpo-product-id="8836877746476"
	      ></div>
	    </div>
  	);

}