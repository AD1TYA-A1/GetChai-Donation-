import React from "react";
import Link from "next/link";
const Footer = () => {
  const currentYear = new Date().getFullYear()
  return (
   
<footer className="w-[98.6vw] m-auto h-[170px] flex flex-col items-center justify-center" >
     <div>
  <Link href={"/"}  className=" logo flex items-center justify-center">
        <img width={50} src="tea.gif" alt="Tea" className="  pb-5" />
        <div className="title  h-[40px] text-white flex items-center justify-center font-bold text-3xl ">
          Get Chai
        </div>
  </Link>
      </div>
      
      
    <div>
    <div className="w-full mx-auto max-w-screen-xl p-4 md:flex md:items-center md:justify-between">
      <span className="text-sm text-gray-500 sm:text-center dark:text-gray-400">© {currentYear} <a href="https://flowbite.com/" className="hover:underline">Flowbite™</a>. All Rights Reserved.
    </span>
    <ul className="flex flex-wrap items-center mt-3 text-sm font-medium text-gray-500 dark:text-gray-400 sm:mt-0">
        <li>
            <a href="#" className="hover:underline me-4 md:me-6">About</a>
        </li>
        <li>
            <a href="#" className="hover:underline me-4 md:me-6">Privacy Policy</a>
        </li>
        <li>
            <a href="#" className="hover:underline me-4 md:me-6">Licensing</a>
        </li>
        <li>
            <a href="#" className="hover:underline">Contact</a>
        </li>
    </ul>
    </div>
    </div>

        
</footer>


  );
};

export default Footer;
