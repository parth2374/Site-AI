import React from "react";
import CustomHeader from "./CustomHeader";
import ReviewCard from "./ReviewCard";

function CRMSection() {
  const cardData = {
    avatarUrl: "/images/degrasse.png",
    review:
      "“Site.ai has completely transformed our workflow. We can generate and customize websites in minutes, saving time and effort while maintaining high quality.”",
    name: "DeGresse Schrader",
    position: "Chief of Staff, Pallet",
  };
  return (
    <section>
      <div>
        <CustomHeader
          title="Build and Deploy Websites Instantly"
          description="Site.ai is an AI-powered platform that lets you create, edit, and deploy full-stack websites instantly—right from your browser. No complex setups, just seamless development."
        />
      </div>

      <div className="w-full flex justify-center my-[64px]">
        <img
          src="/edited2.jpg"
          alt="crm image"
          className="w-[calc(100vw-1.5rem)] md:w-[calc(100vw-8rem)] rounded-3xl"
        />
      </div>

      <div>
        <ReviewCard {...cardData} />
      </div>
    </section>
  );
}

export default CRMSection;
