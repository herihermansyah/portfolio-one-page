"use client";
import React from "react";
import {FaHtml5, FaCss3Alt, FaGithub} from "react-icons/fa";
import {SiNextdotjs, SiReact, SiTailwindcss} from "react-icons/si";
import {TbBrandTypescript} from "react-icons/tb";

import {RiGeminiFill, RiOpenaiFill} from "react-icons/ri";
import {motion} from "motion/react";

const skillLanguage = [
  {id: 1, skills: "TypeScript", icon: <TbBrandTypescript />, percent: 65},
  {id: 2, skills: "HTML5", icon: <FaHtml5 />, percent: 95},
  {id: 3, skills: "CSS3", icon: <FaCss3Alt />, percent: 90},
];

const skillTools = [
  {id: 1, skills: "GitHub", icon: <FaGithub />, percent: 88},
  {id: 2, skills: "Gemini AI", icon: <RiGeminiFill />, percent: 75},
  {id: 3, skills: "OpenAI", icon: <RiOpenaiFill />, percent: 80},
];

const skillFramework = [
  {id: 1, skills: "Next.js", icon: <SiNextdotjs />, percent: 82},
  {id: 2, skills: "React.js", icon: <SiReact />, percent: 90},
  {id: 3, skills: "Tailwind CSS", icon: <SiTailwindcss />, percent: 95},
];

const skillSoft = [
  {id: 1, title: "Communication", percent: 60},
  {id: 2, title: "Teamwork", percent: 90},
  {id: 3, title: "Solving", percent: 80},
  {id: 4, title: "Adaptability", percent: 85},
];

interface SkillCardProps {
  title: string;
  icon: React.ReactNode;
  percent: number;
  isDark?: boolean; // Tanda tanya berarti opsional
}

const SkillCard = ({title, icon, percent, isDark = false}: SkillCardProps) => (
  <div
    className={`p-2 sm:p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-3  ${isDark ? "bg-slate-900 text-white" : "bg-white text-slate-800"}`}
  >
    <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-3">
      <span className="text-2xl bg-orange-500 p-1 rounded-full text-white">
        {icon}
      </span>
      <span className="font-bold text-[10px] sm:text-sm whitespace-nowrap uppercase tracking-wider">
        {title}
      </span>
    </div>
    <div className="relative w-full h-6 bg-gray-100 rounded-md overflow-hidden flex items-center px-1">
      {/* Gradient Progress Bar */}
      <div
        className="h-4 rounded bg-linear-to-r from-orange-500  via-yellow-500 to-green-500"
        style={{width: `${percent}%`}}
      ></div>
      <span className="absolute right-2 text-[10px] font-bold text-black">
        {percent}%
      </span>
    </div>
  </div>
);

function Skills() {
  return (
    <div className="relative container mx-auto px-5 xl:px-0 mt-10 md:mt-25 lg:mt-40 xl:mt-50 grid  justify-items-center">
      <div className="flex flex-col-reverse lg:flex-row gap-10 xl:gap-20 items-center lg:items-start">
        <div className="grid grid-cols-3 gap-8">
          {/* Column 1: Languages */}
          <motion.div
            initial={{opacity: 0, x: -200}}
            animate={{opacity: 1, x: 0}}
            transition={{delay: 0.4}}
            className="flex flex-col gap-6"
          >
            <h3 className="text-[11px] whitespace-nowrap font-bold bg-gray-200 text-gray-600 px-3 py-1 rounded text-center uppercase">
              Languages
            </h3>
            {skillLanguage.map((item) => (
              <SkillCard
                key={item.id}
                title={item.skills}
                icon={item.icon}
                percent={item.percent}
              />
            ))}
          </motion.div>

          {/* Column 2: Software (Dark Mode Style) */}
          <motion.div
            initial={{opacity: 0, x: -200}}
            animate={{opacity: 1, x: 0}}
            transition={{delay: 0.2}}
            className="flex flex-col gap-6"
          >
            <h3 className="text-[11px] whitespace-nowrap font-bold bg-gray-200 text-gray-600 px-3 py-1 rounded text-center uppercase">
              Software
            </h3>
            {skillTools.map((item) => (
              <SkillCard
                key={item.id}
                title={item.skills}
                icon={item.icon}
                percent={item.percent}
                isDark={true}
              />
            ))}
          </motion.div>

          {/* Column 3: Frameworks */}
          <motion.div
            initial={{opacity: 0, x: -200}}
            animate={{opacity: 1, x: 0}}
            className="flex flex-col gap-6"
          >
            <h3 className="text-[11px] whitespace-nowrap font-bold bg-gray-200 text-gray-600 px-3 py-1 rounded text-center uppercase">
              Frameworks
            </h3>
            {skillFramework.map((item) => (
              <SkillCard
                key={item.id}
                title={item.skills}
                icon={item.icon}
                percent={item.percent}
              />
            ))}
          </motion.div>
        </div>

        {/* Soft Skills Section (Dark Horizontal Box) */}
        <motion.div
          initial={{opacity: 0, x: 200}}
          animate={{opacity: 1, x: 0}}
          transition={{delay: 0.2}}
          className="bg-black/50 rounded-3xl mt-15 md:mt-0 p-4 flex flex-col  items-center justify-center"
        >
          <motion.h3
            initial={{opacity: 0, y: -200}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: 0.5}}
            className="text-[11px] font-bold bg-slate-700 text-gray-300 px-3 py-1 rounded w-fit uppercase mb-10"
          >
            Soft Skills
          </motion.h3>
          <div className="flex justify-between">
            {skillSoft.map((item) => (
              <motion.div
                initial={{opacity: 0, y: 200}}
                animate={{opacity: 1, y: 0}}
                transition={{delay: item.id * 0.1}}
                key={item.id}
                className="flex flex-col items-center"
              >
                {/* Kontainer Utama */}
                <div className="relative flex items-center justify-center h-[60%] lg:h-40">
                  <svg
                    className="w-full h-full transform -rotate-90"
                    viewBox="0 0 100 100"
                  >
                    {/* Background Circle */}
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      className="text-slate-700"
                    />
                    {/* Progress Circle */}
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      strokeDasharray="251.2"
                      strokeDashoffset={251.2 - (251.2 * item.percent) / 100}
                      strokeLinecap="round"
                      className="text-orange-500 transition-all duration-500"
                    />
                  </svg>

                  {/* Persentase di Tengah */}
                  <span className="absolute text-sm md:text-base xl:text-lg font-bold text-white">
                    {item.percent}%
                  </span>
                </div>

                {/* Label Bawah */}
                <span className="text-slate-400 whitespace-nowrap uppercase text-[8px] sm:text-[12px] mt-3 font-bold  text-center">
                  {item.title}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
      <div>
        <motion.div
          initial={{x: 200, opacity: 0}}
          animate={{x: 0, opacity: 1}}
          transition={{delay: 0.4}}
          className="animate-[pulse_15s_linear_infinite] w-200 h-200 absolute bg-gray-500 -top-[20%] -left-75 blur-[700px] -z-40 "
        ></motion.div>
        <motion.div
          initial={{x: 200, opacity: 0}}
          animate={{x: 0, opacity: 1}}
          transition={{delay: 0.4}}
          className="animate-[pulse_15s_linear_infinite] w-200 h-200 absolute bg-gray-500 -top-[20%] -right-75 blur-[700px] -z-40 "
        ></motion.div>
      </div>
    </div>
  );
}

export default Skills;
