import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

function ReviewCard({ avatarUrl, review, name, position }) {
  return (
    <div className="flex flex-col items-center">
      <Avatar className="w-11 h-11">
        <AvatarImage src={avatarUrl} alt="@user avatar" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <div className="flex justify-center">
        <p className="my-[24px] text-[22px] text-[#a9abad] text-center max-w-[600px]">
          {review}
        </p>
      </div>

      <div className="flex flex-col gap-4 items-center">
        <p className="text-[#a9abad]">{name}</p>
        <p className="text-[#a9abad]">{position}</p>
      </div>
    </div>
  );
}

export default ReviewCard;
