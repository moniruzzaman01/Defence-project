import { useState } from "react";

export default function Payment() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    amount: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handlePay = async (event) => {
    event.preventDefault();
    const paymentInfo = {
      store_id: "aamarpaytest",
      signature_key: "dbb74894e82415a2f7ff0ec3a97e4183",
      tran_id: Math.floor(Math.random() * 10000),
      amount: formData.amount,
      currency: "BDT",
      desc: "Description",
      cus_name: formData.name,
      cus_email: formData.email,
      cus_phone: "01767766789",
      success_url: "http://10.13.149.230:5001/success",
      fail_url: "http://10.13.149.230:5001/failure",
      cancel_url: "http://10.13.149.230:5001/failure",
      type: "json",

      cus_add1: "Dhaka",
      cus_add2: "Dhaka",
      cus_city: "Dhaka",
      cus_state: "Dhaka",
      cus_postcode: "0",
      cus_country: "Bangladesh",
    };
    try {
      const response = await fetch("http://10.13.149.230:5001/payment", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(paymentInfo),
      });
      const data = await response.json();
      window.location.replace(data.payment_url);
    } catch (error) {
      console.log("error", error);
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-400 to-teal-500 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Payment Portal
        </h2>

        <form onSubmit={handlePay} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              placeholder="john@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Amount (USD)
            </label>
            <input
              type="number"
              name="amount"
              required
              min={1}
              value={formData.amount}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              placeholder="50"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
          >
            Pay Now
          </button>
        </form>
      </div>
    </div>
    // <div className=" h-screen w-screen flex justify-center items-center">
    //   <button
    //     onClick={handlePay}
    //     className=" py-1 px-3 bg-green-500 rounded-lg text-white cursor-pointer"
    //   >
    //     pay
    //   </button>
    // </div>
  );
}
