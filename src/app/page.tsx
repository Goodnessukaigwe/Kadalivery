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
        <Image src="/images/streak.png" alt="Food" width={629} height={402} className="absolute top-[80%] left-[40%] transform -translate-x-1/2 -translate-y-1/2 "
        />
        <Image src="/images/star1.png" alt="Food" width={22} height={30} className="absolute top-[50%] left-[40%] transform -translate-x-1/2 -translate-y-1/2 "
        />
        <Image src="/images/arrow.png" alt="Food" width={130} height={100} className="absolute top-[70%] left-[15%] transform -translate-x-1/2 -translate-y-1/2 "
        />
        <Image src="/images/Vegies.png" alt="Food" width={117.45} height={146.17} className="absolute top-[80%] left-[65%] transform -translate-x-1/2 -translate-y-1/2 "
        />
        <Image src="/images/Pizza.png" alt="Food" width={103} height={113} className="absolute top-[80%] left-[75%] transform -translate-x-1/2 -translate-y-1/2 "
        />
        <Image src="/images/star2.png" alt="Food" width={26} height={35} className="absolute top-[80%] left-[85%] transform -translate-x-1/2 -translate-y-1/2 "
        />
      </div>
      <footer className="absolute flex flex-col bottom-0 mb-8 right-0 mr-15">
        <p>Enjoy our fast delivery<br />
         service to your favorite <br />
         meal</p>
         <Link href="/" className="hover:text-[#D68B30] font-[1000]">Learn more</Link>
      </footer>
    </div>
  );
}
