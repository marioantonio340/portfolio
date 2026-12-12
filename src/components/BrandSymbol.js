import React from "react";

export default function BrandSymbol({ size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M 32 11 A 21 21 0 1 0 53 32"
        stroke="#F2F5F5"
        strokeWidth="4.8"
        strokeLinecap="round"
      />
      <path
        d="M 35 29 C 35 18 42 11 53 11 C 53 22 46 29 35 29 Z"
        fill="#38A39D"
      />
    </svg>
  );
}
