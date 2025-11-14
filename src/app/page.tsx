import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Home() {
  return (
    <div className="scale-wrapper">
      <div>
      <main className="flex flex-col relative pt-5 px-20 h-[1080px] w-[1920px] bg-center bg-no-repeat">
        <div className="relative flex">
          {/* logo */}
          <div className="relative items-center justify-center">
          <Image src='/images/Ellipse.jpg' alt="Ellipse" width={30} height={30} />
          <Image src='/images/logo.png' alt="Logo" width={20} height={20} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          <p className="absolute left-[33px] bottom-0">Kadalivery</p>
          </div>
          
          {/* Navigation Buttons */}
          <div className="absolute top-[50%] left-[950px] transform -translate-x-1/2 -translate-y-1/2 flex gap-[61px]">
            <Link href="/" className="hover:text-[#D68B30] text-[15px]">Home</Link>
            <Link href="/" className="hover:text-[#D68B30] text-[15px]">Menu</Link>
            <Link href="/" className="hover:text-[#D68B30] text-[15px]">Service</Link>
            <Link href="/" className="hover:text-[#D68B30] text-[15px]">Contact</Link>
              <Link href="/">
              <button type="submit" className="w-[91px] h-[32px] border rounded-[32px] bg-black text-[#ffff] hover:bg-[#D68B30] hover:text-black">login</button>
            </Link>
            <Link href="/Register">
              <button type="submit" className="w-[91px] h-[32px] border rounded-[32px] hover:bg-[#D68B30]">Register</button>
            </Link>
          </div>
          
          <h1 className="absolute top-12 left-0 font-[400] text-[105px] whitespace-nowrap">Order Your <span className="text-[#D68B30]">Favorite </span>Foods</h1>
        </div>
        
        <div className="flex absolute top-60">
          <p className="text-[24px]">Your favorite restaurants and <br />
          homemade delights in one place. <br />
           Quality meals, delivered when you need <br />
           them most.</p>
        </div>
        
        <div className="absolute top-105 transform -translate-y-1/2 flex gap-10">
            <Link href="/">
              <button type="submit" className="w-[91px] h-[32px] border rounded-[32px] bg-black text-[#ffff] text-[12px] hover:bg-[#D68B30] hover:text-black">View menu</button>
            </Link>
            <Link href="/">
              <button type="submit" className="w-[91px] h-[32px] border rounded-[32px] hover:bg-[#D68B30] text-[12px]">Order now</button>
            </Link>
        </div>
      </main>
      {/* images */}
      <div>
        <Image src="/images/invertedslash.png" alt="Food" width={62} height={16} className="absolute top-[21%] left-[43.5%] transform -translate-x-1/2 -translate-y-1/2 "
        />
        <Image src="/images/streak.png" alt="Food" width={529} height={202} className="absolute top-[54%] left-[35%] transform -translate-x-1/2 -translate-y-1/2 "
        />
        <Image src="/images/star1.png" alt="Food" width={22} height={30} className="absolute top-[35%] left-[35%] transform -translate-x-1/2 -translate-y-1/2 "
        />
        <Image src="/images/arrow.png" alt="Food" width={100} height={80} className="absolute top-[48%] left-[12%] transform -translate-x-1/2 -translate-y-1/2 "
        />
        <Image src="/images/Vegies.png" alt="Food" width={137.45} height={176.17} className="absolute top-[55%] left-[53%] transform -translate-x-1/2 -translate-y-1/2 "
        />
        <Image src="/images/Pizza.png" alt="Food" width={113} height={123} className="absolute top-[55%] left-[63%] transform -translate-x-1/2 -translate-y-1/2 "
        />
        <Image src="/images/star2.png" alt="Food" width={26} height={35} className="absolute top-[68%] left-[55%] transform -translate-x-1/2 -translate-y-1/2 "
        />
        <Image src="/images/slash.png" alt="Food" width={174} height={11} className="absolute top-[87%] left-[56%] transform -translate-x-1/2 -translate-y-1/2 "
        />
        <Image src="/images/star3.png" alt="Food" width={31} height={29} className="absolute top-[80%] left-[63%] transform -translate-x-1/2 -translate-y-1/2 "
        />
      </div>
      
      <footer className="absolute top-[78%] left-[60%] transform -translate-x-1/2 -translate-y-1/2 text-[30px] ">
        <p>
          Enjoy our fast delivery<br />
          service to your favorite <br />
          meal
        </p>
         <Link href="/" className="hover:text-[#D68B30] font-[1000]">Learn more</Link>
      </footer>
      </div>
    </div>
  );
}
