import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Register() {
  return (
    <div className='register-bg min-h-screen w-full flex flex-col lg:flex-row font-["Preahvihear",_sans-serif]'>
      <section className="register-left relative flex w-full lg:w-1/2 flex-col items-center justify-center px-6 py-16 text-[#3b2b1f] overflow-hidden">
        <span className="register-dot hidden lg:block w-24 h-24 top-14 left-16" />
        <span className="register-dot hidden lg:block w-16 h-16 top-40 right-24" />
        <span className="register-dot hidden lg:block w-28 h-28 bottom-24 left-24" />

        <div className="flex flex-col items-center gap-6 text-center">
          <div className="relative flex h-52 w-52 items-center justify-center">
            <span className="absolute h-40 w-40 rounded-full bg-[#f8efd9]" />
            <Image src="/images/logo.png" alt="Kadalivery Logo" width={150} height={150} className="relative z-10" />
          </div>
          <div className="space-y-2">
            <p className="text-[36px] ">
              Ka<span className="text-[#e2902b]">da</span>livery
            </p>
          </div>
        </div>
      </section>

      <section className="relative flex-1 flex items-center justify-center px-6 py-16">
        <span className="register-dot w-16 h-16 top-10 left-10" />
        <span className="register-dot w-24 h-24 top-28 right-32" />
        <span className="register-dot w-14 h-14 bottom-16 right-16" />

        <div className="relative z-10 w-full max-w-md">
          <header className="mb-10 space-y-2">
            <p className="text-2xl font-semibold text-[#e2902b]">Welcome Back</p>
            <p className="text-sm text-gray-600">Login to your account</p>
          </header>

          <form className="space-y-6">
            <label className="block text-sm font-medium text-[#c1782a]">
              Username
              <input
                type="text"
                placeholder="Username"
                className="mt-2 w-full rounded-full border border-[#c1782a] px-6 py-3 text-sm text-[#3b2b1f] placeholder:text-[#c1782a] focus:outline-none focus:ring-2 focus:ring-[#e7a049]/60"
              />
            </label>

            <label className="block text-sm font-medium text-[#c1782a]">
              Password
              <input
                type="password"
                placeholder="Password"
                className="mt-2 w-full rounded-full border border-[#c1782a] px-6 py-3 text-sm text-[#3b2b1f] placeholder:text-[#c1782a] focus:outline-none focus:ring-2 focus:ring-[#e7a049]/60"
              />
            </label>

            <div className="flex items-center justify-between text-xs text-gray-600">
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-[#e2902b] focus:ring-[#e7a049]" />
                Remember me
              </label>
              <Link href="#" className="text-[#e7a049] hover:underline">
                Forgot Password
              </Link>
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-[#d88322] py-4 text-base font-semibold text-white shadow-md transition hover:bg-[#c77519]"
            >
              Log In
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Don&apos;t have an account?{" "}
            <Link href="#" className="text-[#e2902b] font-semibold hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}