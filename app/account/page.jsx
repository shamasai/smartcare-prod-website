"use client";
import { useEffect } from "react";
import { Suspense } from "react";
import AccountPage from "../../components/account-page";
export default function VerifyPage() {
  useEffect(() => {
    const hasReloaded = sessionStorage.getItem("verifyPageReloaded");
    if (!hasReloaded) {
      sessionStorage.setItem("verifyPageReloaded", "true");
      window.location.reload();
    }
  }, []);
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AccountPage />
    </Suspense>
  );
}
