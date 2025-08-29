"use client";
import { useEffect } from "react";
import Link from "next/link";
import { useState } from "react";
import React from "react";
import { fetchPayments, fethUser, initiate } from "@/actions/useractions";
import Script from "next/script";
import { useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { ToastContainer, toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { notFound } from "next/navigation";


const PaymentPage = ({ username }) => {
   useEffect(() => {
    document.title = username;
  }, []);
  const { data: session, update } = useSession();
  const [currentUser, setCurrentUser] = useState({});
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const searchParams = useSearchParams();
  const router = useRouter();
  useEffect(() => {
    getData();
  }, [session]);
  useEffect(() => {
    if (searchParams.get("paymentdone") == "true") {
      toast("🦄 Donation Made", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
      router.push(`/${username}`);
    }
  }, [session, searchParams]);

  const [paymentform, setPaymentform] = useState({
    name: "",
    message: "",
    amount: "",
  });

  const getData = async () => {
    try {
      setLoading(true);
      let u = await fethUser(username);
      setCurrentUser(u);
      // console.log("User data:", u);

      let dbPayments = await fetchPayments(username);
      // console.log("Payments data:", dbPayments);
      setPayments(dbPayments || []); // Ensure it's always an array
    } catch (error) {
      console.error("Error fetching data:", error);
      setPayments([]);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setPaymentform({ ...paymentform, [e.target.name]: e.target.value });
  };

  const pay = async (amount) => {
    // Get the order Id
    let a = await initiate(amount, username, paymentform);
    let orderId = a.id;
    var options = {
      key: process.env.NEXT_PUBLIC_KEY_ID, // This should work now
      amount: amount,
      currency: "INR",
      name: "Get Me A Chai",
      description: "Test Transaction",
      image: "https://example.com/your_logo",
      order_id: orderId,
      callback_url: `${process.env.NEXT_PUBLIC_URL}/api/razorpay`, // Fix this URL
      prefill: {
        name: "Gaurav Kumar",
        email: "gaurav.kumar@example.com",
        contact: "9000090000",
      },
      notes: {
        address: "Razorpay Corporate Office",
      },
      theme: {
        color: "#3399cc",
      },
    };

    // Use window.Razorpay instead of imported Razorpay
    var rzp1 = new window.Razorpay(options);
    rzp1.open();
  };
  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js"></Script>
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
        theme="light"
      />
      <div className="text-white">
        {/* Hello {params.username} */}
        <div className="main  w-[98vw]  h-auto flex  justify-center mx-auto flex-col">
          <div className="UserCredantials flex justify-center items-center flex-col h-[150px]  lg:h-[350px]">
            <img
              src={currentUser.coverpic}
              alt="yourBanner"
              className="   w-[100%] h-[300px] "
            />
            <div className="yourLogo lg:w-[13vw] w-[24vw] relative bottom-15 lg:bottom-20 z-10  ">
              <Link href={`${username}`} className="cursor-pointer ">
                <img
                  src={currentUser.profilepic}
                  alt="YourProfile"
                  className="border-8 border-zinc-500 rounded-full "
                />
              </Link>
            </div>
          </div>
          <div className=" w-[0.1px] h-25 lg:h-0 lg:w-0 "></div>
          <div className="name flex items-center flex-col text-2xl font-bold p-1">
            @{username}
          </div>
          <div className="captions flex items-center justify-center p-2 w-[60vw] mx-auto text-gray-400 font-[600] text-[15px]">
            {payments.length} Supporters
          </div>
          <div className="payment lg:flex gap-3 justify-center ">
            <div className="supporters  mx-auto lg:w-[45%]  w-[60%] p-7">
              <h2 className=" font-bold text-[18px] text-center pb-3.5">
                Supporters ({payments.length})
              </h2>
              <div className="donations flex-col flex gap-3 text-[13px] ">
                {loading ? (
                  <div className="text-center">Loading payments...</div>
                ) : payments.length === 0 ? (
                  <div className="text-center text-gray-400">
                    No payments yet. Be the first to support!
                  </div>
                ) : (
                  <ul className=" overflow-y-auto   lg:h-90 h-52  p-5 flex flex-col  items-center lg:gap-5 gap-8">
                    {payments.map((p, i) => {
                      return (
                        <li
                          key={i}
                          className="user flex items-center justify-baseline lg:pl-12  lg:w-[90%] w-[99%] gap-3 text-[15px] font-medium"
                        >
                          <img
                            width={40}
                            src="avatar2.gif"
                            alt="yourLogo"
                            className=" border-4 border-zinc-800 bg-zinc-800 rounded-full"
                          />
                          <div className="flex flex-col">
                            <div>
                              <strong>{p.name}</strong> donated{" "}
                              <span className="font-bold text-[18px]">
                                {" "}
                                Rs.{p.amount}{" "}
                              </span>
                            </div>
                            {p.message && (
                              <div className="text-gray-400 text-sm">
                                "{p.message}"
                              </div>
                            )}
                            <div className="text-xs text-gray-500">
                              {new Date(p.createdAt).toLocaleDateString()}
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
            <div className="makePayment  lg:w-[45%] w-[60%] p-7 mx-auto">
              <h2 className=" font-bold text-[18px] pb-3.5">Make a Payment</h2>
              <div className="inputs flex flex-col gap-2">
                <input
                  onChange={handleChange}
                  value={paymentform.name}
                  name="name"
                  type="text"
                  placeholder="Enter Name"
                  className=" h-[50px] bg-zinc-700 placeholder:px-4  px-4 focus:outline-2 focus:outline-purple-500 rounded-2xl placeholder:font-bold font-bold "
                />
                <input
                  onChange={handleChange}
                  value={paymentform.message}
                  name="message"
                  type="text"
                  placeholder="Enter Message"
                  className=" h-[50px] bg-zinc-700 placeholder:px-4  px-4 focus:outline-2 focus:outline-purple-500 rounded-2xl placeholder:font-bold font-bold "
                />
                <input
                  onChange={handleChange}
                  value={paymentform.amount}
                  name="amount"
                  type="text"
                  placeholder="Enter Payment"
                  className=" h-[50px] bg-zinc-700 placeholder:px-4  px-4 focus:outline-2 focus:outline-purple-500 rounded-2xl placeholder:font-bold font-bold "
                />
                <button
                  onClick={() => {
                    pay(Number.parseInt(paymentform.amount));
                  }}
                  disabled={
                    paymentform.name.length == "0" ||
                    paymentform.message.length == "0" ||
                    paymentform.amount < 1
                  }
                  type="button"
                  className="  disabled:bg-slate-700 cursor-pointer disabled:cursor-not-allowed  text-white bg-gradient-to-br from-purple-600 to-purple-800 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-bold rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
                >
                  Donate
                </button>
                <div className="options">
                  <button
                    disabled={
                      paymentform.name.length == "0" ||
                      paymentform.message.length == "0"
                    }
                    onClick={() => {
                      pay(20);
                    }}
                    type="button"
                    className=" disabled:bg-slate-700 cursor-pointer disabled:cursor-not-allowed py-2.5 px-4 me-2 mb-2 text-[14px] font-bold text-gray-900 focus:outline-none bg-white rounded-2xl border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
                  >
                    Donate Rs 20
                  </button>
                  <button
                    disabled={
                      paymentform.name.length == "0" ||
                      paymentform.message.length == "0"
                    }
                    onClick={() => {
                      pay(100);
                    }}
                    type="button"
                    className=" disabled:bg-slate-700 cursor-pointer disabled:cursor-not-allowed py-2.5 px-4 me-2 mb-2 text-[14px] font-bold text-gray-900 focus:outline-none bg-white rounded-2xl border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
                  >
                    Donate Rs100
                  </button>
                  <button
                    disabled={
                      paymentform.name.length == "0" ||
                      paymentform.message.length == "0"
                    }
                    onClick={() => {
                      pay(500);
                    }}
                    type="button"
                    className=" relative left-14 lg:left-0 disabled:bg-slate-700 cursor-pointer disabled:cursor-not-allowed py-2.5 px-4 me-2 mb-2 text-[14px] font-bold text-gray-900 focus:outline-none bg-white rounded-2xl border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
                  >
                    Donate Rs500
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PaymentPage;
