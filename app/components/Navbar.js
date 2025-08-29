"use client";
import { useSession, signIn, signOut } from "next-auth/react";
import React from "react";
import Link from "next/link";
import { useState } from "react";

const Navbar = () => {
  const { data: session } = useSession();
  const [showDropdown, setshowDropdown] = useState(true);
  if (session) {
    return (
      <>
        <nav className=" bg-zinc-900 sticky top-0 md:flex  justify-between items-center w-[99vw] mx-auto z-50">
          <div className="logo flex mx-auto md:mx-0  justify-center    w-[50%] md:w-[25%] h-[100px]">
            <img
              src="tea.gif"
              alt="Tea"
              className="  pb-5 w-[50px] md:w-[50px]  "
            />
            <div className="title  h-[70px]     text-white flex items-end    font-bold text-3xl w-[400px] md:text-2xl  md:pr-16 md:pt-0 pt-10 ">
              Get Chai
            </div>
          </div>
          <div className="flex items-center justify-center  gap-3 md:gap-1 h-[80px] md:pr-15  ">
            <div className="font-extrabold ">
              <Link href={"http://localhost:3000/"}>
                <button className=" text-[10px] md:text-[16px] font-bold w-[40px]  md:w-[120px] cursor-pointer relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm  text-gray-900 rounded-lg group bg-gradient-to-br from-red-200 via-red-300 to-yellow-200 group-hover:from-red-200 group-hover:via-red-300 group-hover:to-yellow-200 dark:text-white dark:hover:text-gray-900 focus:ring-4 focus:outline-none focus:ring-red-100 dark:focus:ring-red-400">
                  <span className="  relative px-5 md:px-5 py-2.5 md:w-[120px] transition-all ease-in duration-75 bg-white dark:bg-zinc-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
                    Home
                  </span>
                </button>
              </Link>
            </div>
            <div className="font-extrabold ">
              <button className=" text-[10px] md:text-[16px] md:w-[120px] w-[40px] font-bold cursor-pointer relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm  text-gray-900 rounded-lg group bg-gradient-to-br from-red-200 via-red-300 to-yellow-200 group-hover:from-red-200 group-hover:via-red-300 group-hover:to-yellow-200 dark:text-white dark:hover:text-gray-900 focus:ring-4 focus:outline-none focus:ring-red-100 dark:focus:ring-red-400">
                <span className="  md:w-[120px] relative px-2.5 md:px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-zinc-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
                  About
                </span>
              </button>
            </div>
            <div className="font-extrabold">
              <button className=" text-[10px] md:text-[16px]  w-[40px]  md:w-[120px] font-bold cursor-pointer relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm  text-gray-900 rounded-lg group bg-gradient-to-br from-red-200 via-red-300 to-yellow-200 group-hover:from-red-200 group-hover:via-red-300 group-hover:to-yellow-200 dark:text-white dark:hover:text-gray-900 focus:ring-4 focus:outline-none focus:ring-red-100 dark:focus:ring-red-400">
                <span className="  md:w-[120px] w-[90px] relative px-2.5 md:px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-zinc-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
                  Contact
                </span>
              </button>
            </div>
            <div className=" relative bottom-2  w-[100px] ">
              <button
                id="dropdownAvatarNameButton"
                onClick={() => {
                  if (showDropdown) {
                    setshowDropdown(false);
                    // console.log(showDropdown);
                  } else {
                    setshowDropdown(true);
                    // console.log(showDropdown);
                  }
                }}
                data-dropdown-toggle="dropdownAvatarName"
                className="flex items-center text-sm pe-1 font-medium text-gray-900 rounded-full hover:text-blue-600 dark:hover:text-blue-500 md:me-0 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:text-white"
                type="button"
              >
                <span className="sr-only">Open user menu</span>
                <img
                  className="w-8 h-8 me-2 rounded-full"
                  src={session.user.image}
                  alt="user photo"
                />
                <span className="font-bold text-[16px]">
                  {session.user.name}
                </span>
                <svg
                  className="w-2.5 h-2.5 ms-3"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 10 6"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m1 1 4 4 4-4"
                  />
                </svg>
              </button>

              <div
                id="dropdownAvatarName"
                className={`z-10 ${
                  showDropdown ? "hidden" : ""
                } bg-white divide-y divide-gray-100 rounded-lg shadow-sm lg:w-44 w-32  dark:bg-zinc-800 dark:divide-slate-600  absolute`}
              >
                <div className="px-4 py-3 text-[10px] text-gray-900 dark:text-white">
                  <div className="font-medium ">{session.user.name}</div>
                  <div className="truncate">{session.user.email}</div>
                </div>
                <ul
                  className="py-2 text-[12px] text-gray-700 dark:text-gray-200"
                  aria-labelledby="dropdownInformdropdownAvatarNameButtonationButton"
                >
                  <li>
                    <Link
                      href={"/dashboard"}
                      className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                    >
                      Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={`${session.user.name}`}
                      className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                    >
                      Profile
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#"
                      className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                    >
                      Settings
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#"
                      className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                    >
                      Earnings
                    </Link>
                  </li>
                </ul>
                <div className="py-2">
                  <div
                    onClick={() => signOut()}
                    className="block cursor-pointer px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white"
                  >
                    Sign out
                  </div>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </>
    );
  }

  return (
    <nav className=" bg-zinc-900 sticky top-0 md:flex  justify-between items-center w-[99vw] mx-auto">
      <div className="logo flex mx-auto md:mx-0  justify-center    w-[50%] md:w-[25%] h-[100px]">
        <img
          src="tea.gif"
          alt="Tea"
          className="  pb-5 w-[50px] md:w-[50px]  "
        />
        <div className="title  h-[70px]     text-white flex items-end    font-bold text-3xl w-[400px] md:text-2xl  md:pr-16 md:pt-0 pt-10 ">
          Get Chai
        </div>
      </div>
      <div className="flex items-center justify-center  gap-3 md:gap-1 h-[80px] md:pr-5  ">
        <div className="font-extrabold ">
          <Link href={"http://localhost:3000/"}>
            <button className=" text-[10px] md:text-[16px] font-bold w-[70px]  md:w-[120px] cursor-pointer relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm  text-gray-900 rounded-lg group bg-gradient-to-br from-red-200 via-red-300 to-yellow-200 group-hover:from-red-200 group-hover:via-red-300 group-hover:to-yellow-200 dark:text-white dark:hover:text-gray-900 focus:ring-4 focus:outline-none focus:ring-red-100 dark:focus:ring-red-400">
              <span className="  relative px-5 md:px-5 py-2.5 md:w-[120px] transition-all ease-in duration-75 bg-white dark:bg-zinc-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
                Home
              </span>
            </button>
          </Link>
        </div>
        <div className="font-extrabold ">
          <button className=" text-[10px] md:text-[16px] md:w-[120px] font-bold cursor-pointer relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm  text-gray-900 rounded-lg group bg-gradient-to-br from-red-200 via-red-300 to-yellow-200 group-hover:from-red-200 group-hover:via-red-300 group-hover:to-yellow-200 dark:text-white dark:hover:text-gray-900 focus:ring-4 focus:outline-none focus:ring-red-100 dark:focus:ring-red-400">
            <span className="  md:w-[120px] relative px-2.5 md:px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-zinc-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
              About
            </span>
          </button>
        </div>
        <div className="font-extrabold ">
          <button className=" text-[10px] md:text-[16px]  md:w-[120px]font-bold cursor-pointer relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm  text-gray-900 rounded-lg group bg-gradient-to-br from-red-200 via-red-300 to-yellow-200 group-hover:from-red-200 group-hover:via-red-300 group-hover:to-yellow-200 dark:text-white dark:hover:text-gray-900 focus:ring-4 focus:outline-none focus:ring-red-100 dark:focus:ring-red-400">
            <span className="  md:w-[120px] relative px-2.5 md:px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-zinc-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
              Contact
            </span>
          </button>
        </div>
        <div className="font-extrabold ">
          <Link href={"/logIn"}>
            <button className=" text-[10px] md:text-[16px] md:w-[120px] font-bold cursor-pointer relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm  text-gray-900 rounded-lg group bg-gradient-to-br from-red-200 via-red-300 to-yellow-200 group-hover:from-red-200 group-hover:via-red-300 group-hover:to-yellow-200 dark:text-white dark:hover:text-gray-900 focus:ring-4 focus:outline-none focus:ring-red-100 dark:focus:ring-red-400">
              <span className="  md:w-[120px] relative px-2.5 md:px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-zinc-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
                Log In
              </span>
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
