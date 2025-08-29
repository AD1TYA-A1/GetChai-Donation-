import React from "react";
import Link from "next/link";
import PaymentPage from "../components/PaymentPage";
import { notFound } from "next/navigation";
import connectDb from "@/db/connectDb";
import User from "@/models/User";
const Username = async ({ params }) => {
  //checking USER
  let u = await User.findOne({username:params.username})
  if (!u) {
    return notFound()
  }
  return (
   <PaymentPage username={params.username} ></PaymentPage>
  );
};

export default Username;
