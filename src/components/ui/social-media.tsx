import Link from "next/link";
import React from "react";
import {FaGithubSquare} from "react-icons/fa";
import {FaLinkedin} from "react-icons/fa";
import {FaSquareUpwork} from "react-icons/fa6";

const socialMedia = [
  {id: 1, media: <FaGithubSquare />, link: "https://github.com/herihermansyah"},
  {id: 2, media: <FaLinkedin />, link: "https://www.linkedin.com/in/heri-hermansyah/"},
  {id: 3, media: <FaSquareUpwork />, link: "https://www.upwork.com/freelancers/~01c49653695389b63a?nav_dir=pop"},
];

function SocialMedia() {
  return (
    <div className="flex items-center gap-5">
      {socialMedia.map((item) => (
        <div className="bg-red-500 hover:bg-red-700 transition-all ease-in-out duration-500 active:scale-50 p-2 rounded-full" key={item.id}>
          <Link target="_blank" href={item.link}>
            <div className="text-white text-2xl">{item.media}</div>
          </Link>
        </div>
      ))}
    </div>
  );
}

export default SocialMedia;
