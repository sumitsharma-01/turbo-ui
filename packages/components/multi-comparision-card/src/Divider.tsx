/// <reference types="vite/client" />
import React from "react";
import { ArrowRightLeftSort1SwitchHorizontal } from "./icons";
/* istanbul ignore next */
import line1305 from "./images/Line.png";

export const Divider: React.FC = () => {
  return (
    <div className="relative self-stretch w-full h-8 overflow-hidden">
      <img
        className="absolute top-4 left-[calc(50.00%_-_128px)] w-64 h-px"
        alt="Line"
        src={line1305}
      />

      <div
        className="absolute top-[calc(50.00%_-_16px)] left-[calc(50.00%_-_16px)] 
                   w-8 h-8 flex items-center justify-center bg-black rounded-[20px] border-[none] 
                   rotate-[-90.00deg] aspect-[1] relative
                   before:content-[''] before:absolute before:inset-0 
                   before:p-[1.05px] before:rounded-[20px]
                   before:[background:radial-gradient(50%_50%_at_50%_51%,rgba(255,255,255,1)_0%,rgba(0,0,0,1)_100%)]
                   before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)]
                   before:[-webkit-mask-composite:xor] 
                   before:[mask-composite:exclude] 
                   before:z-[1] before:pointer-events-none"
      >
        <div
          className="absolute inset-[1.05px] flex items-center justify-center z-[10] rounded-[20px]"
          style={{
            background:
              "conic-gradient(from 0deg, rgba(255,255,255,0.3) 0deg, rgba(255,255,255,1) 45deg, rgba(255,255,255,1) 135deg, rgba(255,255,255,0.3) 180deg, rgba(255,255,255,1) 225deg, rgba(255,255,255,1) 315deg, rgba(255,255,255,0.3) 360deg)",
            padding: "1px",
          }}
        >
          <div className="w-full h-full flex items-center justify-center bg-black rounded-[20px]">
            <ArrowRightLeftSort1SwitchHorizontal className="!w-[16.23px] !h-[16.23px] !rotate-[90.00deg]" />
          </div>
        </div>
      </div>
    </div>
  );
};
