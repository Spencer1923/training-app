import React from "react";
import Button from "./Button";
export default function Hero() {
  return (
    <div className="min-h-screen flex flex-col gap-10 items-center justify-center text-center max-w-[800px] w-full mx-auto p-4">
      <div className="flex flex-col gap-4">
        <p>IT'S TIME TO BECOME</p>
        <h1 className="uppercase font-semibold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-red-400">
          JACKED
        </h1>
      </div>
      <p className="text-sm md:text-base font-light">
        I'm ready to <span className="text-red-400 font-medium">suffer</span>,{" "}
        <span className="text-red-400 font-medium">sweat</span>, and{" "}
        <span className="text-red-400 font-medium">sacrifice</span> every
        single day to earn my success. No excuses. No shortcuts. Just relentless{" "}
        <span className="text-red-400 font-medium">work</span>.
      </p>
      <Button
        func={() => {
          window.location.href = "#generate";
        }}
        text={"Click to Continue"}
      ></Button>
    </div>
  );
}
