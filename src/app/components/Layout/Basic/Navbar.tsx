import React from "react";
import Image from "next/image";
import LogoPng from "@/../../public/logo.png";
import Link from "next/link";

/** - 上方導覽 */
export default function Navbar() {
  return (
    <header className="navbar sticky top-0 z-40 w-full bg-white backdrop-blur">
      <div className="navbar-start">
        <Link className="btn btn-ghost text-xl" href={"/"}>
          <Image alt="" src={LogoPng} width={150} height={50} />
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <Link href="/#activity">最新活動</Link>
          </li>
          {/* <li>
            <a>活動心得分享</a>
          </li> */}

          {/* <li>
            <a>運動賽事</a>
          </li> */}

          <li className="z-30">
            <details>
              <summary>我的運動</summary>
              <ul className="w-40 bg-white p-2">
                {/* <li>
                  <a>每月進度提醒</a>
                </li> */}
                {/* <li>
                  <a>設定當月目標</a>
                </li> */}
                <li>
                  <a>分享訓練成果</a>
                </li>
                <li>
                  <a>運動行事曆</a>
                </li>
              </ul>
            </details>
          </li>
        </ul>
      </div>
      <div className="navbar-end relative">
        <div className="hidden gap-2 md:flex">
          <Link href="/auth/register" className="btn btn-primary">
            註冊
          </Link>
          <Link href="/auth/login" className="btn btn-outline">
            登入
          </Link>
        </div>

        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu dropdown-content menu-sm absolute right-2 z-[1] mt-3 w-52 rounded-box bg-white p-2"
          >
            <li>
              <Link href="/#activity">最新活動</Link>
            </li>
            {/* <li>
              <a>活動心得分享</a>
            </li> */}

            {/* <li>
              <a>運動賽事</a>
            </li> */}

            <li>
              <a>我的運動</a>
              <ul className="p-2">
                <li>
                  <a>每月進度提醒</a>
                </li>
                {/* <li>
                  <a>設定當月目標</a>
                </li> */}

                {/* <li>
                  <a>分享訓練成果</a>
                </li> */}

                <li>
                  <a>運動行事曆</a>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
