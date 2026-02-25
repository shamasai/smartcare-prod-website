n"use client";
import { Suspense } from "react";
import Verify from "../../../components/VerifyPage";
export default function VerifyPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Verify />
    </Suspense>
  );
}
