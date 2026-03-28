"use client";

import Image from "next/image";
import React from "react";
import {motion} from "motion/react";

function About() {
  return (
    <div className="relative min-h-screen">
      <div className="container mx-auto px-5 xl:px-0 mt-30 xl:mt-50 h-full">
        <div className="flex flex-col gap-8 xl:flex-row items-center xl:gap-50">
          <motion.div
            initial={{x: -200, opacity: 0}}
            animate={{x: 0, opacity: 1}}
            className="x:flex-1"
          >
            <Image
              src="/imageauthor.png"
              alt="hero"
              width={400}
              height={400}
              loading="eager"
              className="w-85 xl:w-100 border-b-2 border-b-white"
            />
          </motion.div>
          <div className="xl:flex-2">
            <div className="flex flex-col gap-10">
              <motion.p
                initial={{x: 200, opacity: 0}}
                animate={{x: 0, opacity: 1}}
                transition={{delay: 0.1}}
                className="sm:text-[21px] text-center xl:text-left"
              >
                I am a Frontend Developer specializing in building
                high-performance, SEO-friendly web applications. I help
                businesses transform complex designs into pixel-perfect,
                maintainable code using Next.js 15, TypeScript, and modern
                styling frameworks.
              </motion.p>
              <div className="xl:flex gap-10 hidden">
                <motion.p
                  initial={{y: 200, opacity: 0}}
                  animate={{y: 0, opacity: 1}}
                  transition={{delay: 0.2}}
                  className="flex flex-col gap-1 xl:text-md"
                >
                  <span className="font-extrabold xl:text-2xl">
                    My Tech Stack:
                  </span>
                  <span>✅ Languages: JavaScript (ES6+), TypeScript</span>
                  <span>
                    ✅ Libraries/Frameworks: React.js, Next.js 15 (App Router),
                    Zustand
                  </span>
                  <span>✅ Core Technologies: HTML5, CSS3, SASS/SCSS</span>
                  <span>
                    ✅ UI Frameworks: Tailwind CSS, Shadcn UI, Material UI (MUI)
                  </span>
                  <span>
                    ✅ Tools & Deployment: Git, GitHub, Vercel, Turbopack
                  </span>
                  <span>✅ Backend & DB: Prisma, Supabase, PostgreSQL</span>
                  <span>
                    ✅ Auth & Logic: Auth.js (NextAuth), Zod, TanStack Query
                  </span>
                </motion.p>
                <motion.p
                  initial={{y: 200, opacity: 0}}
                  animate={{y: 0, opacity: 1}}
                  transition={{delay: 0.3}}
                  className="flex flex-col gap-1 xl:text-md"
                >
                  <span className="font-extrabold xl:text-2xl">
                    Skills I Offer:
                  </span>
                  <span>
                    ✔️ Full-Stack Frontend Development (Next.js 15 & React)
                  </span>
                  <span>
                    ✔️ Figma/Adobe XD to React (Pixel-Perfect & Responsive)
                  </span>
                  <span>
                    ✔️ High-Conversion Landing Pages & Corporate Websites
                  </span>
                  <span>
                    ✔️ E-commerce & Dashboard Development (Next.js + Tailwind)
                  </span>
                  <span>
                    ✔️ Performance Optimization (Perfect Lighthouse Scores)
                  </span>
                  <span>
                    ✔️ API Integration & Database Management (Prisma, Supabase)
                  </span>
                  <span>
                    ✔️ SEO-Friendly Architecture (SSR, ISR, & Metadata)
                  </span>
                  <span>
                    ✔️ Clean & Maintainable Code (Component-Based Architecture)
                  </span>
                </motion.p>
              </div>
            </div>
          </div>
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
    </div>
  );
}

export default About;
