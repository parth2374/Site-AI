import React from "react";
import CustomStyledHeader from "./CustomStyledHeader";
import MainButton from "./MainButton";
import TweetCard from "./TweetCard";

function LovedByBuildersSection() {
  const tweets = [
    {
      imageUrl: "/images/a_1.png",
      reviewerName: "Sebastiaan Debrouwere",
      reviewerTag: "@iamsebdeb",
      review:
        "We use @siteai to build landing pages in minutes. The AI-powered automation is a game-changer! 🚀",
      timestamp: "10:01 PM - Apr 7, 2022",
    },

    {
      imageUrl: "/images/a_2.png",
      reviewerName: "Alon",
      reviewerTag: "@alon",
      review:
        "As an early-stage startup, I'm really loving @siteai. It saves us hours of work and makes website creation effortless!",
      timestamp: "6:57 PM - Dec 1, 2022",
    },

    {
      imageUrl: "/images/a_3.png",
      reviewerName: "Alexandra Smith",
      reviewerTag: "@smith_alexandra",
      review:
        "We use @siteai to generate and customize our websites instantly. No coding, no hassle—just results!",
      timestamp: "1:32 PM - Jan 4, 2023",
    },

    {
      imageUrl: "/images/a_4.png",
      reviewerName: "Khrisna",
      reviewerTag: "@ntkris",
      review:
        "Holy crap @siteai is amazing! 😍 I used to struggle with website builders, but this AI-powered tool makes everything seamless!",
      timestamp: "10:22 PM - Mar 3, 2023",
    },

    {
      imageUrl: "/images/a_5.png",
      reviewerName: "Villa Gouse",
      reviewerTag: "@villa_gouse",
      review:
        "Let's be honest, most website builders are clunky and complicated. @siteai is sleek, powerful, and incredibly easy to use. Huge fan! 🔥",
      timestamp: "10:22 PM - Mar 3, 2023",
    },

    {
      imageUrl: "/images/a_6.png",
      reviewerName: "Damian",
      reviewerTag: "@damian09",
      review:
        "I've been using @siteai to build project pages, marketing sites, and landing pages. The possibilities are endless, and the AI is mind-blowing!",
      timestamp: "10:22 PM - Mar 3, 2023",
    },
  ];

  return (
    <section className="relative bg-[#232529] px-4 md:px-[94px] py-[116px]">
      <div>
        <CustomStyledHeader
          titleColored="Loved by"
          titleUnColored="Builders"
          description="Site.ai is the ultimate website generation platform for anyone who values speed, efficiency, and seamless collaboration."
        />

        <MainButton
          text="Our customer stories"
          size="small"
          className="border border-[#31373D] text-[#EDEEF0] rounded-[12px] bg-transparent mt-[32px] hover:text-black"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-[64px]">
        {tweets.map((item, index) => (
          <TweetCard {...item} key={index} />
        ))}
      </div>

      <div className=" hidden lg:block absolute bottom-2 left-0 w-full">
        <img
          src="/images/fade_gradient.png"
          alt="gradient"
          className="w-full"
        />
      </div>
    </section>
  );
}

export default LovedByBuildersSection;
