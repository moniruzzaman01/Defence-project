import { useEffect, useState } from "react";

export default function PaymentTable({ reload }) {
  const [payments, setPayments] = useState({});

  useEffect(() => {
    fetch("https://iotserver-zeta.vercel.app/all-payments")
      .then((res) => res.json())
      .then((data) => setPayments(data));
  }, [reload]);

  return (
    <div className="overflow-x-auto text-slate-500 max-h-[78vh]">
      <table className="table table-zebra">
        {/* head */}
        <thead>
          <tr>
            {/* <th>SL</th> */}
            <th>Card Number</th>
            <th>Date</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {payments.status &&
            payments.data.map((payment, idx) => (
              <tr key={idx}>
                {/* <th>{idx + 1}</th> */}
                <td>{payment.cardNumber} </td>
                <td>{payment.date}</td>
                <td>{payment.price}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
