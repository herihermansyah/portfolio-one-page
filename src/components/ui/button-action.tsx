import Link from "next/link";
import React from "react";

function ButtonAction() {
  return (
    <button className="p-3 bg-orange-500 whitespace-nowrap font-extrabold rounded-md">
      <Link href="/cv.pdf" download="CV_Herman.pdf">
        <span>Download CV</span>
      </Link>
    </button>
  );
}

export default ButtonAction;
