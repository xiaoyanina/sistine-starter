"use client";
import Link from "next/link";
import React from "react";

export const Logo = () => {
  return (
    <Link
      href="/"
      className="font-normal flex space-x-2 items-center text-sm mr-4 text-foreground px-2 py-1 relative z-20"
    >
      <svg
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
  className="h-6 w-6"
>
  {/* 花圈外形 */}
  <path
    d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"
    fill="currentColor"
    opacity="0.9"
  />

  {/* 中间竖线 */}
  <path
    d="M12 7v10"
    stroke="var(--background)"
    strokeWidth="1.8"
    strokeLinecap="round"
  />

  {/* C 的弧线 */}
  <path
    d="M15.4 10a4 4 0 1 0 0 4"
    stroke="var(--background)"
    strokeWidth="1.8"
    strokeLinecap="round"
  />
</svg>

      <span className="font-medium text-foreground">abb.ai</span>
    </Link>
  );
};
