'use client';

export default function Header(){
	return (
		<nav className="bg-black">
	        <div className="grid lg:grid-cols-2 sm:grid-cols-1 lg:pt-4 lg:pb-4 pt-4 mx-[10%]">
	          <div className="mx-auto">
	            <img 
	              className="w-[216px]" 
	              src="https://assets.checkoutchamp.com/3cebfd80-6037-11ed-8325-ef120e3c757e/1668160898019_VNSH_Wht_220w.png" 
	              alt=""
	            />
	          </div>
	          <div className="mx-auto py-4 text-white lg:text-[22px]">
	            Questions? | 888-526-1885
	          </div>
	        </div>
	      </nav>
	);
}