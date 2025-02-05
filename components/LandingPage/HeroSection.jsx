'use client'

import React from "react";
import HeroHeaderSection from "./HeroHeaderSection";
import MainButton from "./MainButton";
import { cn } from "./utils";
import { gilroyBold } from "./utils";
import { HeroYoutubeModal } from "./HeroYoutubeModal";
import { useRouter } from "next/navigation";

function HeroSection() {

  const router = useRouter();

  return (
    <section>
      <HeroHeaderSection />
      <div>
        <div
          className={cn(
            gilroyBold.className,
            "text-4xl md:text-[92px] text-center text-primary md:leading-[5.5rem] my-8"
          )}
        >
          Seamless Website Creation, Powered by AI.
        </div>

        <p className="mb-8 text-[22px] text-center text-[#a2a5a8]">
          Powerful, flexible, and AI-driven—Site.ai lets you build the perfect website effortlessly.
        </p>

        <div className="flex gap-[12px] justify-center">
            <MainButton
              text="Start for free"
              action={() => router.push('/dashboard')}
              size="small"
              className="border-none rounded-[12px] bg-transparent hover:text-black"
            />

            <MainButton
              text="Talk to sales"
              size="small"
              action={() => router.push('/contact')}
              className="rounded-[12px] border-[1px] border-[#EDEEF0] bg-white hover:bg-white text-[#31373D]"
            />
        </div>

        <div className="flex w-full justify-center">
          <HeroYoutubeModal />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;