import React from "react";
import FeatureCard from "./FeatureCard";
import CustomStyledHeader from "./CustomStyledHeader";

function MoreFeaturesSection() {
  const features = [
    {
      iconUrl: "/images/f_1.png",
      title: "Instant Website Generation",
      description: "Create full-stack websites in minutes with AI-powered automation.",
    },
    {
      iconUrl: "/images/f_2.png",
      title: "Real-Time Editing",
      description: "Make live changes and see instant previews as you build.",
    },
    {
      iconUrl: "/images/f_3.png",
      title: "Customizable Templates",
      description: "Choose from a variety of AI-generated templates tailored to your needs.",
    },
    {
      iconUrl: "/images/f_4.png",
      title: "SEO Optimization",
      description: "Ensure your site is optimized for search engines right from the start.",
    },
    {
      iconUrl: "/images/f_5.png",
      title: "One-Click Deployment",
      description: "Deploy your website instantly with seamless hosting integration.",
    },
    {
      iconUrl: "/images/f_6.png",
      title: "AI-Powered Content Suggestions",
      description: "Let AI assist in generating content, layouts, and design recommendations.",
    },
  ];

  return (
    <section className="bg-[#232529] px-4 md:px-[94px] py-[116px]">
      <div>
        <CustomStyledHeader
          titleColored="And so"
          titleUnColored="much more..."
          description="Your customers are always connected. Why should your AI be any different?"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-[64px]">
        {features.map((item, index) => (
          <FeatureCard {...item} key={index} />
        ))}
      </div>
    </section>
  );
}

export default MoreFeaturesSection;
