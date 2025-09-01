"use client";

import { useState, use } from "react";
import { useRouter, useParams } from "next/navigation";
const VerifyOtp = () => {
  const params = useParams(); // Get dynamic route parameters
  const Useremail = decodeURIComponent(params.email);
  console.log(Useremail);
  const router = useRouter();
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resendMessage, setResendMessage] = useState("");

  const handleOtpChange = (element, index) => {
    if (isNaN(element.value)) return; // Allow only numbers
    const newOtp = [...otp];
    newOtp[index] = element.value;
    setOtp(newOtp);

    // Auto-focus next input
    if (element.value && index < 5) {
      document.getElementById(`otp-input-${index + 1}`).focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-input-${index - 1}`).focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    const otpCode = otp.join("");
    if (otpCode.length !== 6) {
      setError("Please enter a valid 6-digit OTP.");
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch(
        "https://backend-9x8p.smartcareclinic.ae/v1/customer/verify-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: Useremail,
            otp: otpCode,
          }),
        }
      );

      const data = await response.json();
      console.log(data?.data)
      localStorage.setItem("User", JSON.stringify(data.data))
      if (response.ok && data.success) {
        console.log("OTP Verified:", data.message);
        router.push("/");
      } else {
        setError(data.message || "Invalid OTP. Please try again.");
      }
    } catch (err) {
      console.error("OTP Verification Error:", err);
      setError("Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResend = async () => {
    setOtp(new Array(6).fill(""));
    setError("");
    setResendMessage("");
    setIsSubmitting(true);

    try {
      const response = await fetch(
        "https://backend-9x8p.smartcareclinic.ae/v1/customer/send-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email: Useremail }),
        }
      );

      const data = await response.json();
      if (response.ok && data.success) {
        setResendMessage("A new OTP has been sent to your email or phone.");
      } else {
        setError(data.message || "Failed to resend OTP. Please try again.");
      }
    } catch (err) {
      console.error("Resend OTP Error:", err);
      setError("Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Verify OTP
        </h2>
        <p className="text-center text-gray-600 mb-4">
          Enter the 6-digit code sent to your email
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex justify-between space-x-2">
            {otp.map((data, index) => (
              <input
                key={index}
                id={`otp-input-${index}`}
                type="text"
                maxLength="1"
                value={otp[index]}
                onChange={(e) => handleOtpChange(e.target, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className="w-12 h-12 text-center text-lg border-2 border-gray-300 rounded-md focus:border-brand-blue focus:outline-none"
              />
            ))}
          </div>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          {resendMessage && (
            <p className="text-green-500 text-sm text-center">
              {resendMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-2 px-4 rounded-md text-white bg-gray-400 font-medium ${
              isSubmitting
                ? "bg-gray-400 cursor-not-allowed"
                : " Roshan:bg-brand-blue hover:bg-brand-blue/90"
            }`}
          >
            {isSubmitting ? "Verifying..." : "Verify OTP"}
          </button>
        </form>

        <div className="mt-4 text-center">
          <p className="text-gray-600">
            Didn't receive the code?{" "}
            <button
              onClick={handleResend}
              disabled={isSubmitting}
              className={`text-brand披blue hover:underline ${
                isSubmitting ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              Resend OTP
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default VerifyOtp;
