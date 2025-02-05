import { gilroyBold } from "./utils";
import { cn } from "./utils";
import React from "react";

function CustomHeader({
  title,
  description,
}) {
  return (
    <div className="flex">
      <div className="w-32 md:w-16">
        <img src="/images/fancy_square.svg" alt="desktop icon" />
      </div>
      <div>
        <p
          className={cn(
            gilroyBold.className,
            "text-3xl md:text-[52px] text-primary"
          )}
        >
          {title}
        </p>
        <p className="text-[#a6a8aa] text-[22px] mt-4">{description}</p>
      </div>
    </div>
  );
}

export default CustomHeader;
