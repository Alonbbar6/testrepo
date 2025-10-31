"use client";

import { useState } from "react";
import { ButtonHTMLAttributes, FC } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  children: React.ReactNode;
}

const Button: FC<ButtonProps> = ({ isLoading = false, children, ...props }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      {...props}
      disabled={isLoading || props.disabled}
      className={`
        px-4 py-2 rounded-md text-white 
        ${
          isLoading || props.disabled
            ? "bg-gray-400 cursor-not-allowed"
            : isHovered
            ? "bg-primary"
            : "bg-primary hover:bg-blue-700"
        }
        transition-colors
        ${props.className || ""}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {isLoading ? "Loading..." : children}
    </button>
  );
};

export default Button;
