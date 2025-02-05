import React from "react";
import CustomHeader from "./CustomHeader";
import ReviewCard from "./ReviewCard";

function DataModellingSection() {
  const cardData = {
    avatarUrl: "/images/filip.png",
    review:
      "“Site.ai is an incredibly versatile platform, allowing you to create any type of website with ease. It provides the tools you need to build a site perfectly tailored to your brand, your content, and your specific needs.”",
    name: "Filip Mark",
    position: "Chief of Staff, PassionFoot",
  };
  return (
    <section>
      <div>
        <CustomHeader
          title="Revolutionize Your Website Creation"
          description="Site.ai uses advanced AI to automate the website creation process, allowing you to effortlessly build a custom website that fits your needs and goals in no time."
        />
      </div>

      <div className="w-full flex flex-col gap-[28px] items-center justify-center my-[64px] bg-black">
        <img
          src="/images/m_1.png"
          alt="crm image"
          className="w-[calc(100vw-1.5rem)] md:w-[calc(100vw-8rem)]"
        />
        <img
          src="/images/m_2.png"
          alt="crm image"
          className="w-[calc(100vw-1.5rem)] md:w-[calc(100vw-8rem)]"
        />
      </div>

      <div>
        <ReviewCard {...cardData} />
      </div>
    </section>
  );
}

export default DataModellingSection;
