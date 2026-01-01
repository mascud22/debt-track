import React, { useEffect, useState } from "react";
useState
import {
  AlarmCheck,
  AlarmCheckIcon,
  BellDot,
  BookLock,
  CatIcon,
  ChartPie,
  ChevronDown,
  ChevronLeft,
  ChevronLeftCircle,
  ChevronLeftCircleIcon,
  ChevronRightCircle,
  Clock8,
  ClockAlert,
  CreditCard,
  Dot,
  Globe2,
  LayoutDashboard,
  LayoutIcon,
  LucidePanelLeftDashed,
  MapIcon,
  Moon,
  NewspaperIcon,
  PanelLeft,
  PanelRight,
  ReceiptText,
  Settings,
  SquareDashedKanbanIcon,
  SunDim,
  User2,
  Wallet,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { BarChartIcon, CodeSandboxLogoIcon, PersonIcon, SketchLogoIcon, StitchesLogoIcon } from "@radix-ui/react-icons";
import axios from "axios";
import { ChartBarIcon, ChartBarSquareIcon, ChevronLeftIcon, ClockIcon, CreditCardIcon, ReceiptPercentIcon, ReceiptRefundIcon, UserCircleIcon, UserGroupIcon, UsersIcon } from "@heroicons/react/16/solid";
import { ChartPieIcon } from "@heroicons/react/16/solid";

const Side_bar = () => {
const [user, setUser] = useState(() => {
    const stored = sessionStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });
useEffect(() => {
  const storedUser = sessionStorage.getItem("user");
  if (storedUser) {
    setUser(JSON.parse(storedUser));
  }
}, []);

  const [isShow, setIsShow] = useState(false);
  const activeClass =
    `flex items-center justify-start  relative  font-semibold text-[13px]  gap-2  ml-0.5     transition-all ease-in-out scale-103 ${isShow ? "p-2 w-fit rounded-[19px] bg-invert text-invert-text  " : "p-2.5 rounded-[22px] bg-invert text-invert-text  "}`;
  const inactiveClass =
    `flex items-center  font-semibold relative text-[13px] text-text  gap-2 py-2 px-1.5 ml-0.5  rounded-[25px] hover:scale-103 transition-all ease-in-out ${isShow ? "px-2" : "" }`;


     const [darkMode, setDarkMode] = useState(() => {
    // Get the saved mode or check system preference
    if (localStorage.getItem("theme")) {
      return localStorage.getItem("theme") === "dark";
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);
    
  return (
    <div className={` h-184 p-1  flex flex-col   ${isShow ? "items-center" : " items-start"} gap-2    border-r-secondary/   ${isShow ? "w-fit" : "w-39.5 "}`}>
      {/* Logo & Header */}
      <div className={`flex items-center gap-2  justify-center   relative     border-2 border-secondary ${isShow ? "p-2 px-2 rounded-[25px]" : "p-1 px-3 pl-2 rounded-[19px]"}`}>
        <div className=" p-1"> <CodeSandboxLogoIcon className={`  text-text   font-black ${isShow ? "size-6" : " size-6 mt-0.5"}`}/></div>
        {!isShow && (
          <div className=" flex flex-col ">
            <span className=" font-semibold text-text">Debt Track</span>
            {/* <span className=" font-normal text-text-third">Web</span> */}
          </div>
        )}
        {!isShow ? 
          <ChevronLeftCircle onClick={() => setIsShow(!isShow)} className={` size-5 top-0  mt-2 text-text  transition-all ease-in-out cursor-pointer hover:scale-105 active:scale-95 absolute ${!isShow ? "right-[-29px] top-1 " : "right-[-32px]  top-1 mr-1"} `}/>
          : <ChevronRightCircle onClick={() => setIsShow(!isShow)} className={` size-5 top-0  mt-2 text-text  transition-all ease-in-out cursor-pointer hover:scale-105 active:scale-95 absolute ${!isShow ? "right-[-29px] top-1 " : "right-[-32px]  top-1 mr-1"} `}/>
        }
      </div>

      {/* Sidebar Navigation */}
      <div className="flex flex-col items-stretch mt-2 gap-2 w-full p-2  border-t-2 border-t-secondary/0  bg-gradient-to-b from-next-prim/ to-indigo-400/ rounded-[25px] ">
        {isShow ? <Dot className=" text-text ml-[5px]"/> : <label className=" font-semibold text-[15px] text-text-third/40 ml-1" htmlFor="">Navigations</label>}
        <NavLink
          to="/dashboard"
          className={({isActive}) => (isActive ? activeClass : inactiveClass)}
        >
          <ChartPieIcon className={`${isShow ? " size-5" : " size-5"}`} />
           {/* {isShow ? "" : <div className=" w-1 h-3 bg-invert-second rounded-3xl"></div>} */}
          {!isShow && (
            <span>Dashboard</span>
          )}
        </NavLink>

        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
        >
          <UsersIcon className="size-5" />
          {!isShow && (
            <span> Debtors  </span>
          )}
        </NavLink>


        <NavLink
          to="/payments"
          className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
        >
          <CreditCardIcon className="size-5" /> 
          {!isShow && (
            <span> Payments</span>
          )}
        </NavLink>
        <NavLink
          to="/notification"
          className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
        >
          <ClockIcon className="size-5" /> 
          {!isShow && (
            <span> Due Dates</span>
          )}
          <button className=" absolute scale-90 top-[-7px] right-[-3px] text-invert-text bg-invert shadow-md size-4.5 flex items-center justify-center rounded-[25px] tex"> 5 </button>
        </NavLink>
        {/* <NavLink
          to="/lent-records"
          className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
        >
          <AlarmCheck className="size-5" />
          {!isShow && (
            <span>Reminders</span>
          )}
        </NavLink> */}

          <div className=""></div>
        <div className="flex flex-col gap-3 border-t-2 border-t-secondary pt-3">
          {isShow ? <Dot className=" text-text ml-[5px]"/> : <label className=" font-bold text-[15px] text-text-third/40 ml-1" htmlFor="">Tools</label>}
          <NavLink
            to="/reports"
            className={({ isActive }) =>
              isActive ? activeClass : inactiveClass
            }
          >
            <BookLock className="size-5" /> 
            {!isShow && (
            <span> Reports</span>
          )}
          </NavLink>

          <NavLink
            to="/settings"
            className={({ isActive }) =>
              isActive ? activeClass : inactiveClass
            }
          >
            <Settings className="size-5" /> 
            {!isShow && (
            <span> Settings</span>
          )}
          </NavLink>
        </div>
        
      </div>
      <div className="h-full w-full bg-secondary/ rounded-[25px]"></div>
      <div className=" flex items-center gap-3">
        <button onClick={() => setDarkMode(!darkMode)} className={`  w-fit p-2.5 cursor-pointer rounded-[25px] transition-all ease-in-out hover:scale-103 active:scale-98 ${darkMode ? "bg-invert text-invert-text" : "bg-invert text-invert-text"} flex-0`}>
          {darkMode ? <Moon className="size-5"/> : <SunDim className=" size-5"/>}
        </button>
         <div className=" bg-secondary flex-1 rounded-[25px] "></div>
      </div>

      {/* User Profile */}
      <div className="flex items-center gap-2 border-t-2 border-t-secondary mr-3.5 pt-4 justify-center">
        <div className="p-2 bg-third rounded-[25px] flex items-center justify-center">
          <User2 className="text-text-third" />
        </div>
        {!isShow && (
          <div className="flex flex-col items-start ">
           <span className="font-semibold text-text text-[14px] truncate  w-26">
            {user?.fullName || "Guest"}
          </span>
          <span className="font-semibold text-text-third text-[14px] truncate  w-26">
            {user?.email || "Yet to login"}
          </span>
        </div>
        )}
      </div>
    </div>
  );
};

export default Side_bar;
