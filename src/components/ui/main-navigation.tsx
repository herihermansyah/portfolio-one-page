import Link from "next/link";
import React from "react";

const mainMenu = [
  {id: 1, title: "Home", path: "/"},
  {id: 2, title: "About Me", path: "/about"},
  {id: 3, title: "Portfolio", path: "/portfolio"},
  {id: 4, title: "Skills", path: "/skills"},
];

type MainNavigationProps = {
  onItemClick?: () => void;
};

function MainNavigation({onItemClick} : MainNavigationProps) {
  return (
    <nav>
      <ul className="flex flex-col md:flex-row items-center gap-3.75 lg:gap-7.5 xl:gap-12.5">
        {mainMenu.map((item) => (
          <li
            onClick={onItemClick}
            className="text-xl lg:text-2xl font-bold text-white hover:text-orange-500 active:scale-75 transition-all ease-in-out duration-500 md:text-gray-500 whitespace-nowrap"
            key={item.id}
          >
            <Link href={item.path}>{item.title}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default MainNavigation;
