import AlertSection from "@/components/LandingPage/AlertSection";
import CRMSection from "@/components/LandingPage/CRMSection";
import DataModellingSection from "@/components/LandingPage/DataModellingSection";
import FooterSection from "@/components/LandingPage/FooterSection";
import HeroSection from "@/components/LandingPage/HeroSection";
import LandingNavBar from "@/components/LandingPage/LandingNavbar";
import LovedByBuildersSection from "@/components/LandingPage/LovedByBuildersSection";
import MarqueeSection from "@/components/LandingPage/MarqueeSection";
import MoreFeaturesSection from "@/components/LandingPage/MoreFeaturesSection";
import MultiPlayerDesignSection from "@/components/LandingPage/MultiPlayerDesignSection";
import ReadyToBuildSection from "@/components/LandingPage/ReadyToBuildSection";
import SecurityScaleSection from "@/components/LandingPage/SecurityScaleSection";

export default function Home() {
  return (
    <div className='w-full'>
      <div className="flex flex-col-reverse md:flex-col">
        <AlertSection />
        <LandingNavBar />
      </div>
      <div className="mt-8 md:mt-[81px] flex flex-col gap-12 md:gap-[150px] px-4 md:px-[100px]">
        <HeroSection />
        <MarqueeSection />
        <CRMSection />
        <DataModellingSection />
        <MultiPlayerDesignSection />
        <SecurityScaleSection />
      </div>
      <div className="mt-8 md:mt-[81px] flex flex-col">
        <MoreFeaturesSection />
        <LovedByBuildersSection />
        <ReadyToBuildSection />
        <FooterSection />
      </div>
    </div>
  );
}

// onClick={() => router.push('/dashboard')}
// const router = useRouter()
// import { useRouter } from "next/navigation";