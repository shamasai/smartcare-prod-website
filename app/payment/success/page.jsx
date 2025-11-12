import Link from "next/link";
export default function PaymentSuccess() {
  return (
    <div className="py-[100px] inset-0 bg-gray-100 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-sm w-full mx-4">
        <div className="flex flex-col items-center space-y-4">
          <div className="bg-green-500 rounded-full w-16 h-16 flex items-center justify-center">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-green-600">Success!</h2>
          <p className="text-center text-gray-600">
            It is our pleasure to offer you our products.
          </p>
          {/* <div className="flex space-x-3 w-full">
                <Link href={"/"}></Link>
            <button
              className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded hover:bg-gray-300 transition"
            >
              Back to Home
            </button>
            <Link  href="/appointments/book"></Link>
            <button
              className="flex-1 bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600 transition"
            >
              Continue Shopping
            </button>
          </div> */}
          <div className="flex space-x-3 w-full">
            <Link href="/">
              <button className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded hover:bg-gray-300 transition">
                Back to Home
              </button>
            </Link>
            <Link href="/appointments/book">
              <button className="flex-1 bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600 transition">
                Cont. Shopping
              </button>
            </Link>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 to-transparent rounded-b-lg" />
      </div>
    </div>
  );
}
