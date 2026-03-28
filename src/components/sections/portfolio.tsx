"use client";
import Image from "next/image";
import React from "react";
import {FaLink} from "react-icons/fa6";
import {FaCode} from "react-icons/fa";
import {motion} from "motion/react";

const portfolio = [
  {
    id: 1,
    name: "Landing Page",
    demo: "https://minimize-landing-page.vercel.app/",
    code: "https://github.com/herihermansyah/Minimize-Landing-Page",
    thumbnail: "/p2.png",
  },
  {
    id: 2,
    name: "Fullstack",
    demo: "https://fullstack-e-commerce-six.vercel.app",
    code: "https://github.com/herihermansyah/fullstack-e-commerce",
    thumbnail: "/p4.png",
  },
  {
    id: 3,
    name: "Shining Wing",
    demo: "https://shining-wing.vercel.app/",
    code: "https://github.com/herihermansyah/shining-wing",
    thumbnail: "/p3.png",
  },
  {
    id: 4,
    name: "Movie Finder",
    demo: "https://movie-finder-omdb-five.vercel.app/",
    code: "https://github.com/herihermansyah/movie-finder-omdb",
    thumbnail: "/p1.png",
  },
  {
    id: 5,
    name: "Firebase",
    demo: "https://crud-firebase-six.vercel.app/",
    code: "https://github.com/herihermansyah/crud-firebase?tab=readme-ov-file",
    thumbnail: "/p5.png",
  },
  {
    id: 6,
    name: "FakeStore",
    demo: "https://fakestore-ecommerce-bice.vercel.app/",
    code: "https://github.com/herihermansyah/next.js-fakeStore-e-commerce",
    thumbnail: "/p6.png",
  },
  {
    id: 7,
    name: "Auth",
    demo: "https://enterprise-auth-prisma-boilerplate.vercel.app/",
    code: "https://github.com/herihermansyah/enterprise-auth-prisma-boilerplate?tab=readme-ov-file",
    thumbnail: "/p7.png",
  },
  {
    id: 8,
    name: "Dashboard",
    demo: "https://next-analytics-dashboard-rosy.vercel.app/",
    code: "https://github.com/herihermansyah/next-analytics-dashboard?tab=readme-ov-file",
    thumbnail: "/p8.png",
  },
];

function Portfolio() {
  return (
    <div className="container relative mx-auto px-5 xl:px-0 mt-30 md:mt-35 lg:mt-50 xl:mt-40 2xl:mt-30">
      {/* Grid Layout agar rapi seperti di gambar */}
      <div className="grid grid-cols-2 relative z-40 sm:grid-cols-3 lg:grid-cols-4 justify-items-center gap-5 xl:gap-1">
        {portfolio.map((item) => (
          <motion.div
            initial={{opacity: 0, y: 200}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: item.id * 0.1}}
            key={item.id}
            className="group relative flex flex-col"
          >
            {/* Card Image Container */}
            <div className="relative w-42.5 h-31.25 sm:w-50 sm:h-50 lg:w-57.5 lg:h-57.5 xl:w-75 xl:h-75 2xl:w-87.5 2xl:h-87.5 overflow-hidden rounded-md bg-black">
              <Image
                src={item.thumbnail}
                alt={item.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                loading="eager"
              />

              {/* Overlay on Hover - Menambahkan aksen Orange-500 */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-1 sm:gap-4">
                <a
                  href={item.demo}
                  target="_blank"
                  className="p-3 bg-orange-500 rounded-full hover:bg-orange-600 transition-colors"
                  title="Live Demo"
                >
                  <FaLink className="text-white w-3 h-3 sm:w-5 sm:h-5" />
                </a>
                <a
                  href={item.code}
                  target="_blank"
                  className="p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full hover:bg-white/20 transition-colors"
                  title="Source Code"
                >
                  <FaCode className="text-white w-3 h-3 sm:w-5 sm:h-5" />
                </a>
              </div>
            </div>

            {/* Content Below Card - Sesuai Gambar */}
            <div>
              <h3 className="text-gray-200 whitespace-nowrap font-medium text-sm sm:text-lg group-hover:text-orange-500 transition-colors">
                {item.name}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="animate-[pulse_15s_linear_infinite]">
        <motion.div
          initial={{scale: 0, opacity: 0}}
          animate={{scale: 1, opacity: 1}}
          transition={{delay: 0.5}}
          className="w-75 h-75 md:w-125 md:h-125 -z-40 absolute -left-30 -top-20 rounded-full bg-linear-10 via-orange-400/70 blur-[200px] md:blur-[350px]"
        ></motion.div>
        <motion.div
          initial={{scale: 0, opacity: 0}}
          animate={{scale: 1, opacity: 1}}
          transition={{delay: 0.6}}
          className="w-75 h-75 md:w-125 md:h-125 -z-40 absolute -right-30 -bottom-20 rounded-full bg-linear-10 via-orange-400/70 blur-[200px] md:blur-[350px]"
        ></motion.div>
      </div>
    </div>
  );
}

export default Portfolio;
