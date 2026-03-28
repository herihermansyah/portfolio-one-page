import Link from "next/link";
import React from "react";
import {FaGithubSquare} from "react-icons/fa";
import {FaLinkedin} from "react-icons/fa";
import {FaSquareUpwork} from "react-icons/fa6";

const socialMedia = [
  {id: 1, media: <FaGithubSquare />, link: "/"},
  {id: 2, media: <FaLinkedin />, link: "/"},
  {id: 3, media: <FaSquareUpwork />, link: "/"},
];

function SocialMedia() {
  return (
    <div className="flex items-center gap-5">
      {socialMedia.map((item) => (
        <div className="bg-red-500 hover:bg-red-700 transition-all ease-in-out duration-500 active:scale-50 p-2 rounded-full" key={item.id}>
          <Link href={item.link}>
            <div className="text-white text-2xl">{item.media}</div>
          </Link>
        </div>
      ))}
    </div>
  );
}

export default SocialMedia;
