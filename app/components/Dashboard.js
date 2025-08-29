"use client";
import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useRef } from "react";
import { updateProfile, fethUser } from "@/actions/useractions";
import "@/app/components/loader.css";
import { useSession, signIn, signOut } from "next-auth/react";
import { ToastContainer, toast } from "react-toastify";

const dashboard = () => {
  const router = useRouter();
  const [form, setform] = useState({});//object
  const [isSaving, setIsSaving] = useState(false);
  const { data: session, update } = useSession();
  const goingToProfile = async () => {
    router.push(`/${form.username}`)
  }
     useEffect(() => {
      document.title = "Dashboard - Get me a Chai";
    }, );
  
  useEffect(() => {
    if (!session) {
      router.push("/logIn");
    }
    
    if (session) {
      getData();      
    }
  }, [router, session]);
  
  const rst = useRef();

  const handleSubmit = async (e) => {
    let a = await updateProfile(e, session.user.name);
          toast("🦄 Changes Saved", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
          });
    
  };
  
  const getData = async () => {
    let u = await fethUser(session.user.name);
    setform(u);
  };

  // Auto-save function with debouncing
  const autoSave = async (updatedForm) => {
    if (!session?.user?.name) return;
    
    setIsSaving(true);
    try {
      const formData = new FormData();
      Object.keys(updatedForm).forEach(key => {
        formData.append(key, updatedForm[key]);
      });
      
      await updateProfile(formData, session.user.name);
    } catch (error) {
      console.error("Auto-save failed:", error);
    } finally {
      setIsSaving(false);
    }
  };

  // Debounced auto-save
  const debounceTimer = useRef();
  const debouncedAutoSave = (updatedForm) => {
    clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      autoSave(updatedForm);
    }, 1000); // Save 1 second after user stops typing
  };

  const handleChange = async (e) => {
    const updatedForm = { ...form, [e.target.name]: e.target.value };
    // console.log(updatedForm);
    updatedForm.username =  updatedForm.username.replace(/\s/g, '')
    setform(updatedForm);    
    // Auto-save the changes
    debouncedAutoSave(updatedForm);
  };

  return (
    <>
          <ToastContainer
            position="top-right"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={false}
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="dark"
          />
    
      <h1 className=" text-center text-3xl font-bold p-10 text-slate-700 ">
        Welcome to your Dashboard....
        {isSaving && <span className="text-sm text-blue-500 ml-2">(Saving...)</span>}
      </h1>
      <div className="container pt-5 ">
        <form
          ref={rst}
          action={handleSubmit}
          className=" flex-col flex gap-3 items-center"
        >
          <div className=" flex gap-3 items-center justify-center">
            <div className=" w-[190px] font-bold text-[16px] text-center">
              {" "}
              Name:
            </div>
            <input
              onChange={handleChange}
              className="h-[40px] w-[300px] bg-zinc-700 placeholder:px-4  px-4 focus:outline-2 focus:outline-purple-500 rounded-2xl placeholder:font-bold font-bold "
              placeholder="Name"
              name="name"
              id="name"
              type="text"
              value={form.name ? form.name : ""}
            />
          </div>
          <div className=" flex gap-3 items-center justify-center">
            <div className=" w-[190px] font-bold text-[16px] text-center">
              Username:
            </div>

            <input
              onChange={handleChange}
              className="h-[40px] w-[300px] bg-zinc-700 placeholder:px-4  px-4 focus:outline-2 focus:outline-purple-500 rounded-2xl placeholder:font-bold font-bold "
              placeholder="username"
              name="username"
              id="username"
              type="text"
              value={form.username ? form.username : ""}
            />
          </div>

          <div className=" flex gap-3 items-center justify-center">
            <div className=" w-[190px] font-bold text-[16px] text-center">
              {" "}
              Cover Pic :
            </div>

            <input
              onChange={handleChange}
              className="h-[40px] w-[300px] bg-zinc-700 placeholder:px-4  px-4 focus:outline-2 focus:outline-purple-500 rounded-2xl placeholder:font-bold font-bold "
              placeholder="coverPic"
              type="text"
              name="coverpic"
              id="coverpic"
              value={form.coverpic ? form.coverpic : ""}
            />
          </div>
          <div className=" flex gap-3 items-center justify-center">
            <div className=" w-[190px] font-bold text-[16px] text-center">
              {" "}
              Profile Pic :
            </div>

            <input
              onChange={handleChange}
              className="h-[40px] w-[300px] bg-zinc-700 placeholder:px-4  px-4 focus:outline-2 focus:outline-purple-500 rounded-2xl placeholder:font-bold font-bold "
              placeholder="profilePic"
              type="text"
              name="profilepic"
              id="profilepic"
              value={form.profilepic ? form.profilepic : ""}
            />
          </div>
          <div className=" flex gap-3 items-center justify-center">
            <div className=" w-[190px] font-bold text-[16px] text-center">
              {" "}
              RazorPay ID :
            </div>

            <input
              onChange={handleChange}
              className="h-[40px] w-[300px] bg-zinc-700 placeholder:px-4  px-4 focus:outline-2 focus:outline-purple-500 rounded-2xl placeholder:font-bold font-bold "
              placeholder="razorpayID"
              type="text"
              name="razorpayid"
              id="razorpayid"
              value={form.razorpayid ? form.razorpayid : ""}
            />
          </div>
          <div className=" flex gap-3 items-center justify-center">
            <div className=" w-[190px] font-bold text-[16px] text-center">
              Razorpay Secret :
            </div>

            <input
              onChange={handleChange}
              className="h-[40px] w-[300px] bg-zinc-700 placeholder:px-4  px-4 focus:outline-2 focus:outline-purple-500 rounded-2xl placeholder:font-bold font-bold "
              placeholder="razorpaySecret"
              type="text"
              name="razorpaysecret"
              id="razorpaysecret"
              value={form.razorpaysecret ? form.razorpaysecret : ""}
            />
          </div>
          
          <div className="submit mt-3 relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-teal-300 to-lime-300 group-hover:from-teal-300 group-hover:to-lime-300 dark:text-white dark:hover:text-gray-900 focus:ring-4 focus:outline-none focus:ring-lime-200 dark:focus:ring-lime-800">
            <button
            onClick={()=>{goingToProfile()}}
              className=" w-[160px] cursor-pointer font-bold text-[16px] relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent"
              type="submit"
            >Submit</button>
          </div>
        </form>
      </div>
      <div className=" w-[90vw] bg-zinc-700 rounded-4xl h-[1px] mt-9 flex justify-center items-center m-auto"></div>
    </>
  );
};

export default dashboard;