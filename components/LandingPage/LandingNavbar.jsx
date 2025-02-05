"use client";

import { useState } from "react";
import { X } from "lucide-react";
import MainButton from "./MainButton";
import { useRouter } from "next/navigation";

function LandingNavBar() {

  const router = useRouter()

  const links = [
    {
      route: "/",
      name: "Home",
      badgeCount: 0,
    },
    {
      route: "/dashboard",
      name: "Dashboard",
      badgeCount: 0,
    },
    {
      route: "/contact",
      name: "Contact",
      badgeCount: 0,
    },
    {
      route: "/about",
      name: "About Us",
      badgeCount: 4,
    },
    {
      route: "/pricing",
      name: "Pricing",
      badgeCount: 0,
    },
  ];
  const [menu, setMenu] = useState(false);
  const toggleMenu = () => {
    setMenu(!menu);
  };

  return (
    <div className="md:sticky md:top-0   md:shadow-none z-20 mt-[5rem] md:mt-0">
      {/* DESKTOP */}
      <div className=" hidden lg:block animate-in fade-in zoom-in bg-black p-2">
        <div className="flex justify-between mx-4 items-center">
          <div>
            <img src="/logo.webp" height={60} width={60} className="rounded-full" alt="logo" />
          </div>
          <div className="flex gap-[20px] xl:gap-[50px] text-[16px] items-center select-none">
            {links.map((item, index) => (
              <div key={index} className="flex gap-2">
                <p
                  onClick={() => router.push(item.route)}
                  className={`hover:text-primary cursor-pointer flex items-center gap-2  font-[500] text-gray`}
                >
                  {item.name}
                </p>
                {item.badgeCount ? (
                  <div className="h-8 w-8 rounded-full bg-primary flex justify-center items-center  font-semibold text-black">
                    {item.badgeCount}
                  </div>
                ) : (
                  <div />
                )}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-[20px] select-none">
              <MainButton
                action={() => router.push("/dashboard")}
                text="Sign in"
                width="contain"
                className="bg-white border text-[#31373D] border-[#EDEEF0] hover:bg-white"
              />

            <MainButton action={() => router.push('/dashboard')} text="Start for free" width="contain" className="bg-transparent hover:text-black" />

          </div>
        </div>
      </div>
      {/* MOBILE */}
      <div
        className={` block lg:hidden shadow-sm  fixed top-0 w-full z-[999] bg-black py-4 animate-in fade-in zoom-in  ${menu ? " bg-black py-2" : ""
          } `}
      >
        <div className="flex justify-between mx-[10px]">
          <div className="flex gap-[50px] text-[16px] items-center select-none">
            <img src="/logo.webp" className="rounded-full" width={50} height={50} alt="logo" />
          </div>
          <div className="flex items-center gap-[40px]">
            {menu ? (
              <X
                className="cursor-pointer animate-in fade-in zoom-in"
                onClick={toggleMenu}
              />
            ) : (
              <img
                src="https://cdn-icons-png.flaticon.com/512/54/54630.png"
                alt="logo"
                className="cursor-pointer animate-in fade-in zoom-in bg-white h-10 w-10 rounded-md"
                onClick={toggleMenu}
              />
            )}
          </div>
        </div>
        {menu ? (
          <div className="my-8 select-none animate-in slide-in-from-right bg-black">
            <div className="flex flex-col gap-8 mt-8 mx-4">
              {links.map((item, index) => (
                <div key={index} className="flex gap-2">
                  <p
                    onClick={() => router.push(item.route)}
                    className={`hover:text-primary cursor-pointer flex items-center gap-2  font-[500] text-gray`}
                  >
                    {item.name}
                  </p>
                  {item.badgeCount ? (
                    <div className="h-8 w-8 rounded-full bg-primary flex justify-center items-center  font-semibold text-black">
                      {item.badgeCount}
                    </div>
                  ) : (
                    <div />
                  )}
                </div>
              ))}

              <div className="flex flex-col gap-[20px] select-none">
                <MainButton
                  text="Sign in"
                  width="contain"
                  action={() => router.push('/dashboard')}
                  className="bg-white text-[#31373D] border-[#EDEEF0] hover:bg-white"
                />

                <MainButton action={() => router.push('/dashboard')} text="Start for free" width="contain" className="bg-transparent hover:text-black" />
              </div>
            </div>
          </div>
        ) : (
          <div></div>
        )}
      </div>
    </div>
  );
}

export default LandingNavBar;