"use client";
import React, {useState} from "react";
import Logo from "../ui/logo";
import MainNavigation from "../ui/main-navigation";
import ButtonAction from "../ui/button-action";
import ToggleButton from "../ui/toggle-button";
import {IoMdClose} from "react-icons/io";
import {IoMenu} from "react-icons/io5";
import {motion} from "motion/react";

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const handleMenu = () => {
    setIsOpen((v) => !v);
  };
  return (
    <motion.div
      initial={{y: -200, opacity: 0}}
      animate={{y: 0, opacity: 1}}
      className="py-5 container z-50 mx-auto px-5 xl:px-0 relative"
    >
      {/* desktop */}
      <div className="hidden md:flex items-center justify-between">
        <Logo />
        <MainNavigation />
        <div className="hidden lg:block">
          <ButtonAction />
        </div>
      </div>
      {/* app  */}
      <div className="flex items-center justify-between md:hidden">
        <Logo />
        <ToggleButton
          onClick={handleMenu}
          click={isOpen}
          iconOf={<IoMdClose />}
          iconOn={<IoMenu />}
        />
        <div
          className={`absolute transition-all  ease-in-out bg-gray-900/80 duration-500 shadow-2xl -z-10 flex flex-col items-center gap-3.75 pt-20 pb-5 w-full -translate-x-1/2 left-1/2
                        ${isOpen ? "top-0" : "-top-100"}
            `}
        >
          <MainNavigation onItemClick={() => setIsOpen(false)}/>
          <ButtonAction />
        </div>
      </div>
    </motion.div>
  );
}

export default Header;
