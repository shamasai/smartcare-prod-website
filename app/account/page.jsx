"use client";
import { Suspense } from "react";
import AccountPage from "../../components/account-page";
export default function VerifyPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AccountPage />
    </Suspense>
  );
}
