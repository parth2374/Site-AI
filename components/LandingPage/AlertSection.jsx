"use client";

import { cn } from "./utils";
import { PlusIcon } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";

function AlertSection() {
  const [showAlert, setShowAlert] = useState(true);
  return showAlert ? (
    <div
      className={cn(
        "bg-primary mx-4  flex justify-between p-[12px] rounded-[12px]",
        showAlert ? "mt-4" : ""
      )}
    >
      <div />
      <div className="inline-flex gap-3 text-black font-semibold text-[12px] md:text-[16px]">
        <div>
          Build by Parth Bansal!{" "}
          <Link href="https://3d-pb.vercel.app" className="underline underline-offset-4 pl-3">
            Portfolio
          </Link>
        </div>
      </div>
      <div>
        <PlusIcon
          className="rotate-45 hover:cursor-pointer"
          color="#000"
          onClick={() => setShowAlert(false)}
        />
      </div>
    </div>
  ) : (
    <div />
  );
}

export default AlertSection;