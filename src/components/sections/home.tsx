"use client";
import Image from "next/image";
import React from "react";
import {motion} from "motion/react";

import {FaCode} from "react-icons/fa";
import {FaCodeBranch} from "react-icons/fa";

import {FaHtml5} from "react-icons/fa";
import {TbBrandTypescript} from "react-icons/tb";
import {FaCss3Alt} from "react-icons/fa";

import {RiNextjsLine} from "react-icons/ri";
import {FaReact} from "react-icons/fa";
import {RiTailwindCssFill} from "react-icons/ri";
import SocialMedia from "../ui/social-media";

function Home() {
  return (
    <div className="relative min-h-screen">
      <div className="container mx-auto px-5 xl:px-0 h-full">
        <motion.div
          initial={{y: 200, opacity: 0}}
          animate={{y: 0, opacity: 1}}
          className="absolute z-40 right-1/2 translate-x-1/2 bottom-0 w-full flex justify-center"
        >
          <Image
            src="/imageauthor.png"
            alt="image author"
            width={700}
            height={700}
            priority
            className="w-full max-w-125 sm:max-w-137.5 h-auto"
          />
        </motion.div>
        <div>
          <motion.div
            initial={{x: -200, opacity: 0}}
            animate={{x: 0, opacity: 1}}
            transition={{delay: 0.1}}
            className="absolute left-[5%] md:left-[20%] lg:left-[30%] top-[30%] md:top-[40%]"
          >
            <h2 className="animate-[bounce_25s_infinite] text-red-500 flex whitespace-nowrap flex-col leading-9 font-bold text-3xl md:text-4xl">
              <span>Hi, I&apos;m</span>
              <span>Heri Hermansyah</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{x: 200, opacity: 0}}
            animate={{x: 0, opacity: 1}}
            transition={{delay: 0.2}}
            className="absolute right-[10%] md:right-1/5 lg:right-[25%] top-1/6 md:top-1/6"
          >
            <h2 className="animate-[bounce_25s_infinite] text-orange-500 flex whitespace-nowrap flex-col leading-9 md:leading-12 text-3xl md:text-5xl font-bold">
              <span>FrontEnd Web</span>
              <span>Developer</span>
            </h2>
          </motion.div>
        </div>
        <div>
          <motion.div
            initial={{x: -200, opacity: 0}}
            animate={{x: 0, opacity: 1}}
            transition={{delay: 0.3}}
            className="animate-[spin_100s_linear_infinite] flex text-4xl md:text-5xl gap-5 absolute right-1/8 lg:right-1/4 top-[40%] md:top-1/2"
          >
            <span className="text-red-500/50">
              <FaCode />
            </span>
            <span className="mt-10 text-green-500/50">
              <FaCodeBranch />
            </span>
          </motion.div>
          <motion.div
            initial={{x: 200, opacity: 0}}
            animate={{x: 0, opacity: 1}}
            transition={{delay: 0.4}}
            className="animate-[spin_100s_linear_infinite] flex text-4xl md:text-5xl gap-3 absolute left-1/8 md:left-1/4 xl:left-1/4 top-[50%] md:top-[55%] xl:top-[65%]"
          >
            <span className="text-red-500/50">
              <FaHtml5 />
            </span>
            <span className="mt-15 text-green-500/50">
              <TbBrandTypescript />
            </span>
            <span className="text-orange-500/50">
              <FaCss3Alt />
            </span>
          </motion.div>
          <motion.div
            initial={{y: -200, opacity: 0}}
            animate={{y: 0, opacity: 1}}
            transition={{delay: 0.5}}
            className="animate-[spin_100s_linear_infinite] flex text-4xl md:text-5xl gap-3 absolute left-1/8 lg:left-1/4 xl:left-1/6 top-[15%] md:top-[20%]"
          >
            <span className="mt-10 text-red-500/50">
              <RiNextjsLine />
            </span>
            <span className="text-orange-500/50">
              <FaReact />
            </span>
            <span className="mt-10 text-green-500/50">
              <RiTailwindCssFill />
            </span>
          </motion.div>
        </div>
        <div className="animate-[pulse_15s_linear_infinite]">
          <motion.div
            initial={{scale: 0, opacity: 0}}
            animate={{scale: 1, opacity: 1}}
            transition={{delay: 0.5}}
            className="w-75 h-75 md:w-125 md:h-125 absolute -left-30 -top-20 rounded-full bg-linear-10 via-orange-400/70 blur-[200px] md:blur-[350px]"
          ></motion.div>
          <motion.div
            initial={{scale: 0, opacity: 0}}
            animate={{scale: 1, opacity: 1}}
            transition={{delay: 0.6}}
            className="w-75 h-75 md:w-125 md:h-125 absolute -right-30 -bottom-20 rounded-full bg-linear-10 via-orange-400/70 blur-[200px] md:blur-[350px]"
          ></motion.div>
        </div>
        <motion.div
          initial={{y: -200, opacity: 0}}
          animate={{y: 0, opacity: 1}}
          transition={{delay: 0.6}}
          className="animate-[bounce_25s_infinite] absolute bottom-10 z-40 left-1/4"
        >
          <SocialMedia />
        </motion.div>
      </div>
    </div>
  );
}

export default Home;
