import { useSearchParams } from "react-router";

export default function Failure() {
  const [searchParams] = useSearchParams();
  const name = searchParams.get("name");
  const reason = searchParams.get("reason");

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-500 via-orange-500 to-yellow-400 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md text-center">
        <div className="mb-6">
          <svg
            className="mx-auto h-16 w-16 text-red-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
          <h2 className="text-2xl font-bold text-gray-800 mt-4">
            Payment Failed
          </h2>
        </div>

        <p className="text-gray-600 text-lg mb-2">
          Sorry, <span className="font-semibold">{name}</span>.
        </p>
        <p className="text-gray-700 mb-4">
          Your payment could not be processed.
        </p>

        <div className="bg-red-50 p-4 rounded-lg border border-red-200">
          <p className="text-sm text-red-500">Reason:</p>
          <p className="text-md font-mono font-semibold text-red-700">
            {reason}
          </p>
        </div>

        <div className="mt-6">
          <a
            href="/payment"
            className="inline-block bg-red-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-700 transition"
          >
            Try Again
          </a>
        </div>
      </div>
    </div>
  );
}
