import React from "react";

type ToggleButtonProps = {
  onClick: React.MouseEventHandler<HTMLButtonElement>;
  click: boolean;
  iconOn: React.ReactNode;
  iconOf: React.ReactNode;
};

function ToggleButton({onClick, click, iconOn, iconOf}: ToggleButtonProps) {
  return (
    <button
      className="text-3xl cursor-pointer text-orange-500"
      onClick={onClick}
    >
      <span>{click ? iconOf : iconOn}</span>
    </button>
  );
}

export default ToggleButton;
