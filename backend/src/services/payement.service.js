import Razorpay from 'razorpay';
import { ConfigDB } from "../config/config.js";

const razorpay = new Razorpay({
    key_id:ConfigDB.RAZORPAY_KEY_ID,
    key_secret:ConfigDB.RAZORPAY_KEY_SECRET
})


export const createOrders = async({amount,currency="INR"}) => {
    const option ={
         amount: Math.round(amount * 100), //razorpay sabse smallest currency mai amount maangta ha tou hume paise mai dene padte hai issiliye 100 se multiply kr rahe hai
        currency
    }
    const order = await razorpay.orders.create(option)
    return order
}