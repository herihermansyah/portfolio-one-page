import React from "react";

function Loading() {
  return (
    <div className="h-full w-full flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}

export default Loading;
