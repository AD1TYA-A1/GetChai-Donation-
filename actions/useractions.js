"use server";
import Razorpay from "razorpay";
import Payment from "@/models/Payment";
import connectDb from "@/db/connectDb";
import User from "@/models/User";

export const initiate = async (amount, to_username, paymentfrom) => {
  await connectDb();
      // fetch the secret of the user who is getting the payment 
      let userz = await User.findOne({username:to_username})
      const secret = userz.razorpaysecret
  // console.log(userz.razorpayid +"This is razorpayid");
  // console.log(userz.razorpaysecret+"This is razorpaySECRET");
  
  
  var instance = new Razorpay({
    key_id: userz.razorpayid,
    key_secret: userz.razorpaysecret,
  });

  let options = {
    amount: Number.parseInt(amount) * 100,
    currency: "INR",
  };

  let x = await instance.orders.create(options);
  const user = await User.findOne({ username: to_username }).lean();

  await Payment.create({
    oid: x.id,
    email: user.email,
    amount: amount,
    to_user: to_username,
    name: paymentfrom.name,
    message: paymentfrom.message,
  });
  return x;
};

export const fethUser = async (username) => {
  await connectDb();
  let u = await User.findOne({ username: username }).lean();
  return JSON.parse(JSON.stringify(u));
};

export const fetchPayments = async (username) => {
  await connectDb();
  // console.log("fetchPayments is running");

  // First find the user by username to get their email
  const user = await User.findOne({ username: username }).lean();
    // console.log(" usernmae i s" + username);

  if (!user) {
    return []; // Return empty array if user not found
  }

  // Then find payments using the email
  let p = await Payment.find({ email: user.email , done:true }).sort({ amount: -1 }).lean();
  // console.log("user email" + user.email);

  // console.log(p);

  return JSON.parse(JSON.stringify(p));
};

export const updateProfile = async (data, oldusername) => {
  await connectDb();
  let ndata = Object.fromEntries(data);

  // If the username is being updated, check if username is available
  if (oldusername !== ndata.username) {
    let u = await User.findOne({ username: ndata.username });
    if (u) {
      return { error: "Username already exists" };
    }
    await User.updateOne({ email: ndata.email }, ndata);
    // Now update all the usernames in the Payments table
    await Payment.updateMany(
      { to_user: oldusername },
      { to_user: ndata.username }
    );
  } else {
    await User.updateOne({ email: ndata.email }, ndata);
  }
};
