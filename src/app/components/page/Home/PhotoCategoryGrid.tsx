import React from "react";
import Image from "next/image";
import RecommandImage from "@/../../public/推薦01.png";
import RecommandImage2 from "@/../../public/推薦02.png";
import RecommandImage3 from "@/../../public/推薦03.png";
import RecommandImage4 from "@/../../public/推薦04.png";
import RecommandImage5 from "@/../../public/推薦05.png";
import RecommandImage6 from "@/../../public/推薦06.png";
import RecommandImage7 from "@/../../public/推薦07.png";

/** - 縣市運動區塊 */
export default function PhotoCategoryGrid() {
  return (
    <>
      <div className="container relative z-20 mt-8 grid h-full w-4/5 grid-flow-row grid-cols-2 gap-4 md:grid-flow-col md:grid-rows-2 lg:mt-20 lg:gap-6">
        <div className="relative col-span-2 h-full overflow-hidden rounded-3xl md:col-span-3 md:row-span-2">
          <Image src={RecommandImage} fill alt="" className="object-cover" />
          <div className="absolute bottom-2 left-3 text-white">台中市-游泳</div>
        </div>

        <div className="relative overflow-hidden rounded-3xl md:col-span-1">
          <Image
            src={RecommandImage2}
            alt=""
            height={240}
            className="h-full w-full object-cover"
          />
          <div className="absolute bottom-2 left-3 text-white">台中市-游泳</div>
        </div>

        <div className="relative overflow-hidden rounded-3xl md:col-span-1">
          <Image
            src={RecommandImage3}
            alt=""
            height={240}
            className="h-full w-full object-cover"
          />
          <div className="absolute bottom-2 left-3 text-white">台中市-游泳</div>
        </div>

        <div className="relative overflow-hidden rounded-3xl md:col-span-1">
          <Image
            src={RecommandImage4}
            alt=""
            height={240}
            className="h-full w-full object-cover"
          />
          <div className="absolute bottom-2 left-3 text-white">台中市-游泳</div>
        </div>

        <div className="relative overflow-hidden rounded-3xl md:col-span-1">
          <Image
            src={RecommandImage5}
            alt=""
            height={240}
            className="h-full w-full object-cover"
          />
          <div className="absolute bottom-2 left-3 text-white">台中市-游泳</div>
        </div>

        <div className="relative overflow-hidden rounded-3xl md:col-span-1">
          <Image
            src={RecommandImage6}
            alt=""
            height={240}
            className="h-full w-full object-cover"
          />
          <div className="absolute bottom-2 left-3 text-white">台中市-游泳</div>
        </div>

        <div className="relative overflow-hidden rounded-3xl md:col-span-1">
          <Image
            src={RecommandImage7}
            alt=""
            height={240}
            className="h-full w-full object-cover"
          />
          <div className="absolute bottom-2 left-3 text-white">台中市-游泳</div>
        </div>
      </div>
    </>
  );
}
