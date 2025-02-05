import React from "react";
import CustomHeader from "./CustomHeader";
import ReviewCard from "./ReviewCard";

function MultiPlayerDesignSection() {
  const cardData = {
    avatarUrl: "/images/alon.png",
    review:
      "“Site.ai has been a game-changer for our business. It allows us to quickly generate and customize websites, making the entire process seamless and efficient.”",
    name: "Alon Bartur",
    position: "Co-foundr & CRO, Dopt",
  };
  return (
    <section>
      <div>
        <CustomHeader
          title="Built for Collaboration"
          description="Site.ai enables seamless teamwork by allowing multiple users to create, edit, and refine websites together in real time—because great websites are built, not in isolation, but through collaboration."
        />
      </div>

      <div className="w-full flex flex-col gap-[28px] items-center justify-center my-[64px] bg-black">
        <img
          src="/edited3.jpg"
          alt="design image"
          className="w-[calc(100vw-1.5rem)] md:w-[calc(100vw-8rem)]"
        />
        <img
          src="/edited1.jpg"
          alt="design image"
          className="w-[calc(100vw-1.5rem)] md:w-[calc(100vw-8rem)]"
        />
      </div>

      <div>
        <ReviewCard {...cardData} />
      </div>
    </section>
  );
}

export default MultiPlayerDesignSection;
