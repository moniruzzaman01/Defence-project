import { Link, useSearchParams } from "react-router";

export default function Success() {
  const [data] = useSearchParams();
  const name = data.get("name");
  const tnxId = data.get("tnx_id");
  const amount = data.get("amount");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-400 to-teal-500 px-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 max-w-md w-full text-center">
        <div className="mb-6">
          <svg
            className="mx-auto h-16 w-16 text-green-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
          <h2 className="text-2xl font-bold text-gray-800 mt-4">
            Payment Successful!
          </h2>
        </div>

        <p className="text-gray-600 text-lg mb-2">
          Thank you, <span className="font-semibold">{name}</span>! 🎉
        </p>
        <p className="text-gray-700 mb-4">
          We have received your payment of{" "}
          <span className="font-semibold text-green-600">${amount}</span>.
        </p>

        <div className="bg-gray-100 p-4 rounded-lg">
          <p className="text-sm text-gray-500">Transaction ID</p>
          <p className="text-md font-mono font-semibold text-gray-800">
            {tnxId}
          </p>
        </div>

        <div className="mt-6">
          <Link
            to="/payment"
            className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
    // <div>
    //   Success
    //   <Link className=" bg-green-300 px-4 py-2 rounded " to={"/payment"}>
    //     Home
    //   </Link>
    // </div>
  );
}
