import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Home() {
  return (
    <div>
      <main className="flex flex-col relative">
        <div className="relative flex">
          {/* logo */}
          <div className="relative items-center justify-center">
          <Image src='/images/Ellipse.jpg' alt="Ellipse" width={30} height={30} />
          <Image src='/images/logo.png' alt="Logo" width={20} height={20} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          <p className="absolute left-[33px] bottom-0">Kadalivery</p>
          </div>
          {/* Navigation Buttons */}
          <div className="absolute top-[50%] left-[700px] transform -translate-x-1/2 -translate-y-1/2 flex gap-[61px]">
            <Link href="/" className="hover:text-[#D68B30]">Home</Link>
            <Link href="/" className="hover:text-[#D68B30]">Menu</Link>
            <Link href="/" className="hover:text-[#D68B30]">Service</Link>
            <Link href="/" className="hover:text-[#D68B30]">Contact</Link>
          </div>
          {/* Buttons */}
          <div className="absolute top-[50%] right-30 transform -translate-y-1/2 flex gap-10">
            <Link href="/">
              <button type="submit" className="w-[91px] h-[32px] border rounded-[32px] bg-black text-[#ffff] hover:bg-[#D68B30] hover:text-black">login</button>
            </Link>
            <Link href="/">
              <button type="submit" className="w-[91px] h-[32px] border rounded-[32px] hover:bg-[#D68B30]">Register</button>
            </Link>
          </div>
          <h1 className="absolute top-20 left-0  font-[400] text-[96px] whitespace-nowrap">Order Your <span className="text-[#D68B30]">Favorite </span>Foods</h1>
        </div>
        <div className="flex absolute top-60">
          <p className="font-[24px]">Your favorite restaurants and <br />
          homemade delights in one place. <br />
           Quality meals, delivered when you need <br />
           them most.</p>
        </div>
        <div className="absolute top-90  transform -translate-y-1/2 flex gap-10">
            <Link href="/">
              <button type="submit" className="w-[91px] h-[32px] border rounded-[32px] bg-black text-[#ffff] hover:bg-[#D68B30] hover:text-black">View menu</button>
            </Link>
            <Link href="/">
              <button type="submit" className="w-[91px] h-[32px] border rounded-[32px] hover:bg-[#D68B30]">Order now</button>
            </Link>
          </div>
      </main>
      {/* images */}
      <div>
        <Image src="/images/invertedslash.png" alt="Food" width={62} height={16} className="absolute top-[33%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 "
        />
        <Image src="/images/streak.png" alt="Food" width={529} height={202} className="absolute top-[70%] left-[45%] transform -translate-x-1/2 -translate-y-1/2 "
        />
        <Image src="/images/star1.png" alt="Food" width={22} height={30} className="absolute top-[40%] left-[45%] transform -translate-x-1/2 -translate-y-1/2 "
        />
        <Image src="/images/arrow.png" alt="Food" width={100} height={80} className="absolute top-[65%] left-[15%] transform -translate-x-1/2 -translate-y-1/2 "
        />
        <Image src="/images/Vegies.png" alt="Food" width={127.45} height={166.17} className="absolute top-[70%] left-[75%] transform -translate-x-1/2 -translate-y-1/2 "
        />
        <Image src="/images/Pizza.png" alt="Food" width={103} height={113} className="absolute top-[70%] left-[85%] transform -translate-x-1/2 -translate-y-1/2 "
        />
        <Image src="/images/star2.png" alt="Food" width={26} height={35} className="absolute top-[80%] left-[80%] transform -translate-x-1/2 -translate-y-1/2 "
        />
        <Image src="/images/slash.png" alt="Food" width={144} height={21} className="absolute top-[97%] left-[80%] transform -translate-x-1/2 -translate-y-1/2 "
        />
        <Image src="/images/star3.png" alt="Food" width={31} height={29} className="absolute top-[95%] left-[83%] transform -translate-x-1/2 -translate-y-1/2 "
        />
      </div>
      <footer className="absolute flex flex-col bottom-0 mb-8 right-0 mr-55">
        <p>Enjoy our fast delivery<br />
         service to your favorite <br />
         meal</p>
         <Link href="/" className="hover:text-[#D68B30] font-[1000]">Learn more</Link>
      </footer>
    </div>
  );
}
