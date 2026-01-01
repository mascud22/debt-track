import { ChatBubbleBottomCenterIcon, ChatBubbleLeftEllipsisIcon, EyeSlashIcon, TrashIcon, XMarkIcon } from "@heroicons/react/16/solid";
import {
  AlertCircle,
  AlertTriangle,
  BanIcon,
  Check,
  CheckCircle2,
  ChevronDown,
  Eye,
  EyeClosed,
  HandCoins,
  HandshakeIcon,
  Mail,
  MessageCircleMore,
  MessageCircleQuestionIcon,
  MoveUpIcon,
  PenSquare,
  Search,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import axios from "axios";
import { ChatBubbleBottomCenterTextIcon } from "@heroicons/react/20/solid";
import { ChatBubbleIcon, DiscordLogoIcon, EyeClosedIcon, InstagramLogoIcon, LinkedInLogoIcon, TwitterLogoIcon } from "@radix-ui/react-icons";

const Due_Dates = () => {
 const {
      debt,
      setDebt,
      paidDeadline,
      setPaidDeadline,
      groupedArray,
      filterType,
      setFilterType,
      groupedByDate,
      searchQuery,
      setSearchQuery,
      filteringData,
      setSortType,
      sortType,
      setPaidContainer,
      AddingPayment,
      setPaidedInput,
      paidedInput,
      cashMethodPaided,
      setCashMethodPaided,
      formated,
      formatedTime,
      paidContainer,
      user,
    } = useOutletContext();

  const [expandedId, setExpandedId] = useState(null);
  const [sortDiv, setSortDiv] = useState(false);
  const handlePaidAll = (id) => {
        setPaidedInput(id)
      }

  // Fetch Debts
  const fetchDebts = async () => {
         try {
           const { data } = await axios.get("http://localhost:5000/debt");
           setDebt(data); // store in React state
         } catch (err) {
           // ignore if no token / unauthorized
         }
       };
   
       // fetch debts when component mounts or when `user` changes
       useEffect(() => {
         fetchDebts();
       }, [user]);

  // Today Date
  const today = new Date();
  const tenDaysLater = new Date();
  tenDaysLater.setDate(today.getDate() + 10);

  // FILTER OVERDUE
  const overdue = filteringData
    .map((group) => ({
      ...group,
      debt: group.debt.filter(
        (debt) => {
          const due = new Date(debt.dueDate)
          return due <= tenDaysLater && Number(debt.remaining) > 0 && debt.status !== "Paid"
        } 
      ),
    }))
    .filter((group) => group.debt.length > 0);

  const toggleExpanded = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };
  const timeDiff = (dateLent, dueDate) => {
  const now = new Date();
  const end = new Date(dueDate);
  const diff = end - now; // positive if due date is in future, negative if past
  
  const seconds = Math.floor(Math.abs(diff) / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const weeks = Math.floor(days / 7);
  const months = Math.floor(days / 30);
  const years = Math.floor(months / 12);

  let timeString = "";

  if (years > 0) timeString = `${years} y${years > 1 ? "s" : ""}`;
  else if (months > 0) timeString = `${months} mo${months > 1 ? "" : ""}`;
  else if (weeks > 0) timeString = `${weeks} w${weeks > 1 ? "s" : ""}`;
  else if (days > 0) timeString = `${days} d${days > 1 ? "s" : ""}`;
  else if (hours > 0) timeString = `${hours} h${hours > 1 ? "s" : ""}`;
  else if (minutes > 0) timeString = `${minutes} min${minutes > 1 ? "s" : ""}`;
  else timeString = `${seconds} sec${seconds > 1 ? "s" : ""}`;

  return diff >= 0 ? `${timeString} Left` : `${timeString}  Over Due`;
};

const [hoverExtend, setHoverExtend] = useState(null);
const handleHoverExtend = (id) => {
     setHoverExtend((prev) => (prev === id ? null : id))
  }

  const [reminderContainer, setReminderContainer] = useState(null);

  return (
    <>
    <div className={`w-full h-fit flex items-center gap-2  mb-3`}>
      <h1 className=" text-text text-[21px]  font-semibold  flex items-center gap-3 mb-1.5 mt-3 ml-5">
          Over Due
          <button className=" flex items-center size-5.5  justify-center bg-ui-color text-ui-color-text font-semibold rounded-[25px] text-[15px]">
            {overdue.length}
          </button>
        </h1>
        <button></button>
    </div>
      <div className="flex-1 flex flex-col items-start h-170 p-5 gap-3 bg-gradient-to-br to-next-prim/10 from-pending/5  rounded-[25px]  ">
        {/* SEARCH + FILTER */}
        <div className="w-full h-fit mt-0 flex items-center gap-3 mb-4">
          <div className="relative">
            <Search className="size-5 text-text absolute top-2.5 left-2.5" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="py-2 px-1 bg-secondary rounded-[21px] pl-10 pr-10 text-text"
              type="text"
              placeholder="Search"
            />
            <XMarkIcon className="size-5.5 text-text absolute top-2.5 right-2.5 cursor-pointer" />
          </div>

          <button
            onClick={() => setFilterType("overdue")}
            className={`py-2 px-3 rounded-[25px] text-[14.5px] font-semibold ${
              filterType === "overdue"
                ? "bg-invert text-invert-text"
                : "bg-secondary text-text"
            }`}
          >
            Overdue
          </button>
          <button
            onClick={() => setFilterType("comingsoon")}
            className={`py-2 px-3 rounded-[25px] text-[14.5px] font-semibold ${
              filterType === "comingsoon"
                ? "bg-invert text-invert-text"
                : "bg-secondary text-text"
            }`}
          >
            Coming Soon
          </button>

          <div className="flex-1"></div>

         <div className=" flex items-center ">
            <button onClick={() => setSortDiv(!sortDiv)} className=" font-semibold text-text mr-4 ml-3 flex items-center justify-center gap-2 bg-secondary p-1.5 rounded-[19px] px-1.5 pl-3 text-[14.5px]  transition-all ease-in-out hover:scale-102 active:scale-98 cursor-pointer">Sort <ChevronDown className="size-5 mt-0.5" /> </button>
            {/* <button onClick={() => setSortDiv(!sortDiv)} className=" py-2 text-[14.5px] cursor-pointer hover:scale-105 transition-all ease-in-out active:scale-95 px-3 bg-secondary  text-text rounded-3xl flex items-center gap-2 font-semibold relative">
              Newest <ChevronDown />
            </button> */}
            {sortDiv && (
              <div className="relative z-50">
                <div className="bg-secondary/60 backdrop-blur-md border border-third/50 h-fit w-100 absolute top-8 right-0 rounded-3xl p-3">
                  <div className="flex flex-col">
                    <span className="text-text-third font-semibold text-lg border-b-2 border-b-third pb-2">
                      Sorted By
                    </span>

                    <div className="flex items-start gap-2 mt-2 flex-col">

                      <span
                        onClick={() => setSortType("newest")}
                        className="text-text font-semibold hover:border-l-4 hover:border-l-invert hover:pl-1 transition-all ease-in-out w-full active:scale-98 cursor-pointer"
                      >
                        Newest
                      </span>

                      <span
                        onClick={() => setSortType("oldest")}
                        className="text-text font-semibold hover:border-l-4 hover:border-l-invert hover:pl-1 transition-all ease-in-out w-full active:scale-98 cursor-pointer"
                      >
                        Oldest
                      </span>

                      <span
                        onClick={() => setSortType("highest")}
                        className="text-text font-semibold hover:border-l-4 hover:border-l-invert hover:pl-1 transition-all ease-in-out w-full active:scale-98 cursor-pointer"
                      >
                        Highest Debt
                      </span>

                      <span
                        onClick={() => setSortType("lowest")}
                        className="text-text font-semibold hover:border-l-4 hover:border-l-invert hover:pl-1 transition-all ease-in-out w-full active:scale-98 cursor-pointer"
                      >
                        Lowest Debt
                      </span>
                      <span
                        onClick={() => setSortType("lowest")}
                        className="text-text font-semibold hover:border-l-4 hover:border-l-invert hover:pl-1 transition-all ease-in-out w-full active:scale-98 cursor-pointer"
                      >
                        Lowest Debt
                      </span>
                      <span
                        onClick={() => setSortType("lowest")}
                        className="text-text font-semibold hover:border-l-4 hover:border-l-invert hover:pl-1 transition-all ease-in-out w-full active:scale-98 cursor-pointer"
                      >
                        Lowest Debt
                      </span>
                      <span
                        onClick={() => setSortType("lowest")}
                        className="text-text font-semibold hover:border-l-4 hover:border-l-invert hover:pl-1 transition-all ease-in-out w-full active:scale-98 cursor-pointer"
                      >
                        Lowest Debt
                      </span>
                      <span
                        onClick={() => setSortType("lowest")}
                        className="text-text font-semibold hover:border-l-4 hover:border-l-invert hover:pl-1 transition-all ease-in-out w-full active:scale-98 cursor-pointer"
                      >
                        Lowest Debt
                      </span>

                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>

        {/* TABLE */}
        <div className="max-h-150 w-full overflow-y-auto border-spacing-1 rounded-lg p-2">
          {overdue.length !== 0 ? (
            <table className="table-auto w-full">
               <thead className={` text-text-third border-b-2 border-b-secondary  `}>
                <tr>
                <th className=" pb-4 font-semibold ml-0.5   flex items-center">Debtor</th>
                <th className=" pb-4 font-semibold  text-left ">Amount</th>
                <th className=" pb-4 font-semibold  text-left">Remaining</th>
                {/* <th className=" pb-4 font-semibold  text-left ">Date Lent</th> */}
                <th className=" pb-4 font-semibold  text-left ">Deadline</th>
                {/* <th className=" pb-4 font-semibold  text-left ">Deadline Bar</th> */}
                <th className=" pb-4 font-semibold  text-left">Status
                    {/* <span onClick={() => setFilterType("all")} className=" text-indigo-400 border-r-2  border-r-third pl-2 pr-2 underline cursor-pointer">{debt.filter((debt) => debt).length}All</span>  */}
                    <span onClick={() => setFilterType("partial")} className=" text-partial border-x-2 border-x-third px-2 underline cursor-pointer text-sm">{debt.filter((debt) => debt.status === "coingsoon").length}cs</span> 
                    <span onClick={() => setFilterType("paid")} className=" text-paid  px-2 underline cursor-pointer text-sm">{debt.filter((debt) => debt.status === "overdue").length}od</span> 
                </th>
                <th className=" pb-4 font-semibold  text-left">
                  Phone
                </th>
                <th className=" pb-4 font-semibold  text-left">
                  City
                </th>
                <th className=" pb-4 font-semibold  text-left pl-2">Actions</th>
                </tr>
              </thead>

              {overdue.map((group) => (
                <tbody>
                  <tr>
                    <td colSpan="7" className="text-text-secondary/70 text-[16px] font-semibold">
                      {group.date}
                    </td>
                  </tr>

                  {group.debt.map((debt) => (
                    <React.Fragment key={debt._id}>
                      <tr className={` relative cursor-pointer border-b-2 border-b-third/40  transition-all ease-in-out  ${debt.status ===  "Partial" ? "  bg-partial/" : ""} ${debt.status === "Paid" ? " bg-paid/" : ""} ${new Date(debt.dueDate) < new Date() ? "bg-pending/" : ""}`}>
                        <td className="text-text py-3 flex items-center gap-2 ">
                          <div className="size-10 bg-secondary rounded-3xl flex items-center justify-center">
                            <div className="size-4 bg-text rounded-full"></div>
                          </div>
                          <span className="text-text font-semibold text-[14.7]">{debt.name}</span>
                          {debt.debtsHistory.length > 0 && (
                          <button className={`  ${debt.debtsHistory.length === 1 ? "px-2" : "px-1.5"  } bg-pending-text font-semibold opacity-80 text-pending rounded-3xl absolute text-sm top-0 left-7`}>{debt.debtsHistory.length }</button>
                          )}
                        </td>

                        <td className="text-text font-semibold text-[14.7">{debt.amount}$</td>
                        <td className="text-text font-semibold text-[14.7">{debt.remaining}$</td>
                        {/* <td className="text-text font-semibold text-[14.7">{debt.dateLent}</td> */}
                        <td className="text-pending  font-semibold text-[14.7">{timeDiff(debt.dateLent,debt.dueDate)}</td>

                        <td>
                          <button className={`py-1 px-1.5  text-[12px] rounded-[15px] font-semibold ${new Date(debt.dueDate) >= today ? "bg-orange-400 text-orange-50" : "bg-red-300 text-red-900"}  `}>
                           {new Date(debt.dueDate) <= today ? "Over Due" : "Upcoming"}
                          </button>
                        </td>
                        <td className="text-text font-semibold text-[14.7">{debt.phone}</td>
                        <td className="text-text font-semibold text-[14.7">{debt.city}</td>


                        <td className="text-text font-semibold flex items-center gap-4 relative">
                          <button
                            onClick={() => toggleExpanded(debt._id)}
                            className="size-7 bg-third text-text rounded-3xl flex items-center justify-center cursor-pointer hover:bg-fourth"
                          >
                            {expandedId === debt._id ? (
                              <EyeSlashIcon className="size-4.5" />
                            ) : (
                              <Eye className="size-4.5" />
                            )}
                          </button>


                          <button
                            onClick={() => setPaidContainer(prev => (prev === debt._id ? null : debt._id))}
                            className=" p-[4px] text-sm px-2.5  text-  bg-ui-color/70 text-ui-color-text rounded-3xl  transition-all ease-in-out cursor-pointer hover:scale-102 active:scale-99 flex items-center gap-2 font-semibold  hover:bg-ui-color/30 f text-left">
                            <HandCoins className=" size-4" />
                            Pay
                          </button>
                          {paidContainer === debt._id && (
                            <div className="fixed inset-0 z-50 px-30 flex items-center justify-center gap-3 bg-primary">
                              <div className="  order-1 flex-3 border-l-2 border-l-secondary  h-fit flex flex-col p-4 gap-2">
                                  <h3 className=" font-semibold text-text text-xl flex items-center gap-2">Looking User <div className="size-3.5 mt-0.5 bg-invert rounded-3xl animate-pulse"></div> </h3>
                                  <p className=" font-normal text-text-third  text-sm ">to see users information debt to make desciosion easy </p>
                                  {/* <h3 className=" font-semibold text-text text-sm  border-b-2 border-b-secondary pb-1">Payment Information</h3> */}
                                  <div className="flex flex-col gap-2 p-1 border-t-2 border-t-secondary pt-1 mt-3">
                                    <label className="font-normal text-[15.8px] text-text-third" htmlFor="">Name:</label>
                                    <span className="font-semibold text-text text-[15.7px]">{debt.name}</span>
                                    <label className="font-normal text-[15.8px] text-text-third" htmlFor="">Amount:</label>
                                    <span className="font-semibold text-text text-[15.7px]">{debt.amount.toFixed(2)}</span>
                                    <label className="font-normal text-[15.8px] text-text-third" htmlFor="">Remaining:</label>
                                    <span className="font-semibold text-text text-[15.7px]">{debt.remaining.toFixed(2)}</span>
                                    <label className="font-normal text-[15.8px] text-text-third" htmlFor="">city:</label>
                                    <span className="font-semibold text-text text-[15.7px]">{debt.city}</span>
                                    <label className="font-normal text-[15.8px] text-text-third" htmlFor="">Date Created:</label>
                                    <span className="font-semibold text-text text-[15.7px]">{new Date(debt.dateLent).toDateString()}</span>
                                    <label className="font-normal text-[15.8px] text-text-third" htmlFor="">Deadline:</label>
                                    <span className="font-semibold text-text text-[15.7px]">{new Date(debt.dueDate).toDateString()}</span>
                                    
                                  </div>
                              </div>
                              <div className="w-[490px] max-w-3xl bg-secondary/   flex flex-col gap-6  scale-95 flex-2 order-0 ">
                                
                                {/* Header */}
                                <div className="flex flex-col gap-2 pb-3">
                                  <h1 className=" font-semibold text-text text-2xl">Create Payment</h1>
                                  <p className=" font-normal text-text-third  text-md ">Join us today! It only takes a minute so you tons of data we have and fun</p>
                                  {/* <h3 className=" font-semibold text-text  border-b-2 border-b-secondary pb-1">Payment Information</h3> */}
                                </div>
                
                                {/* Payment Inputs */}
                                <div className="flex gap-2 flex-col my-1 mt- w-full">
                                  <label className="font-semibold text-text ml-1" htmlFor="paidAmount"> Enter Paid Amount</label>
                                  <div className="flex gap-3 relative ">
                                    <button
                                      onClick={() => handlePaidAll(debt.remaining)}
                                      className="absolute top-2 right-2 flex items-center gap-2 border-2 border-secondary py-1.5 px-3 text-text rounded-3xl text-sm transition-all ease-in-out hover:scale-102 active:scale-97"
                                    >
                                      <Check className="size-4 mt-1" />
                                      <div className="border-2 border-third rounded-3xl w-[1px] h-3"></div>
                                      Pay All
                                    </button>
            
                                    <input
                                      value={paidedInput}
                                      onChange={(e) => setPaidedInput(e.target.value)}
                                      id="paidAmount"
                                      className="py-3 px-3 bg-secondary/50 rounded-[21px] text-text-secondary w-full"
                                      type="text"
                                      placeholder="Paid Amount"
                                    />
                                  </div>
                                  <div className="flex gap-2 flex-col my-1 mt-2 w-full">
                                    <label className="  font-semibold text-text ml-1" htmlFor="">Enter Cash Method:</label>
                                      <input
                                        value={cashMethodPaided}
                                        onChange={(e) => setCashMethodPaided(e.target.value)}
                                        className="py-3 px-3 bg-secondary/50 rounded-[21px] text-text-secondary w-full"
                                        type="text"
                                        placeholder="Cash Method"
                                      />
                                  </div>
                                </div>
            
                                {/* Deadline */}
                                <div className="flex flex-col gap-2">
                                  <label className="font-semibold text-text ml-1">
                                    Previous Deadline: {timeDiff(debt.dateLent, debt.dueDate)}
                                  </label>
                                  <input
                                    value={paidDeadline}
                                    onChange={(e) => setPaidDeadline(e.target.value)}
                                    className="py-3 px-3 bg-secondary/50 rounded-[21px] text-text-secondary w-full"
                                    type="date"
                                  />
                                </div>
            
                                {/* Actions */}
                                <div className="flex flex-col sm:flex-row gap-3">
                                  <button
                                    onClick={() => AddingPayment(debt._id)}
                                    className=" py-2.5 px-4 bg-invert text-invert-text rounded-[21px] transition-all ease-in-out cursor-pointer hover:scale-101 active:scale-98 font-semibold flex-2"
                                  >
                                    Submit Payment
                                  </button>
                                  <button
                                    onClick={() => {
                                      setPaidContainer(false);
                                      setPaidedInput("");
                                      setCashMethodPaided("");
                                    }}
                                    className=" py-2.5 px-4 border-2 border-secondary text-pending rounded-[21px] transition-all ease-in-out cursor-pointer hover:scale-101 active:scale-98 font-semibold flex-2"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </div>
                            </div>
                          )}
                          <button
                            onClick={() => setReminderContainer((prev) => (prev === debt._id ? null : debt._id))}
                            className=" py-[7px] text-sm px-2  text-  bg-green-200 text-green-900 rounded-3xl  transition-all ease-in-out cursor-pointer hover:scale-102 active:scale-99 flex items-center gap-2 font-semibold  hover:bg-green-300 f text-left">
                            <ChatBubbleLeftEllipsisIcon className=" size-4" />
                            
                          </button>
                          {reminderContainer ===  debt._id && (
                            <div className="fixed inset-0 z-50 px-30 flex    items-center justify-center gap-3 bg-primary">
                               <div className="border- opacity-55   flex-2 flex size-137 rounded-3xl overflow-hidden  order-1  items-center justify-center">
                                <img src="/src/assets/reminder.png" alt="reminder" className=" size-144 object-cover  "/>
                               </div>
                              <div className=" flex flex-col  gap-2">
                                <div className="flex justify-center   flex-col gap-2 pb-3 ml-3">
                                    <h1 className=" font-semibold text-text text-2xl">Payment Reminder</h1>
                                    <p className=" f w-103 font-normal ">This account has a payment that is due soon or already overdue. </p>
                                  </div>
                                  <div className="flex flex-col gap-3 order-0">
                                    
                                    <h3 className=" font-semibold text-text  ml-3">Tradition Contacts</h3>
                                    <div className=" flex items-center   gap-3 w-115   ">
                                      <div className=" flex items-center gap-2 w-100 h-16 border-2 border-secondary rounded-[25px] p-1.5 cursor-pointer hover:bg-secondary/50 transition-all ease-in-out hover:scale-102 active:scale-98 flex-1">
                                        <div className="size-13 flex items-center bg-secondary/60 rounded-3xl justify-center"> <MessageCircleMore className="size-6"/> </div>
                                        <div className=" items-start flex flex-col">
                                          <h1 className="font-semibold text-text text-sm">What's App</h1>
                                          <span className=" text-sm truncate w-25">{debt.phone }</span>
                                        </div>
                                      </div>
                                      <div className=" flex items-center gap-1.5 w-fit h-fit border-2 border-secondary rounded-[25px] p-1.5 px-1.5 pr-4 cursor-pointer hover:bg-secondary/50 transition-all ease-in-out hover:scale-102 active:scale-98 flex-2">
                                        <div className="size-13 flex items-center bg-secondary/60 rounded-3xl justify-center"> <Mail className="size-6"/> </div>
                                        <div className=" items-start flex flex-col">
                                          <h1 className="font-semibold text-text text-sm">Email</h1>
                                          <span className=" text-sm truncate w-25">Sanji123@gmail.com</span>
                                        </div>
                                      </div>
                                    </div>
                                    <h3 className=" font-semibold text-text  ml-3">Online Platforms </h3>
                                    
                                    <div className=" flex items-center gap-1.5 w-full h-16 border-2 border-secondary rounded-[25px] p-1.5 cursor-pointer hover:bg-secondary/50 transition-all ease-in-out hover:scale-102 active:scale-98">
                                        <div className="size-13 flex items-center bg-secondary/60 rounded-3xl justify-center"> <TwitterLogoIcon className="size-6"/> </div>
                                        <h1>X</h1>
                                    </div>
                                    <div className=" flex items-center gap-1.5 w-full h-16 border-2 border-secondary rounded-[25px] p-1.5 cursor-pointer hover:bg-secondary/50 transition-all ease-in-out hover:scale-102 active:scale-98">
                                       <div className="size-13 flex items-center bg-secondary/60 rounded-3xl justify-center"> <InstagramLogoIcon className="size-6"/> </div>
                                        <h1>Instgram</h1>
                                    </div>
                                    <div className=" flex items-center gap-2 w-full h-16 border-2 border-secondary rounded-[25px] p-1.5 cursor-pointer hover:bg-secondary/50 transition-all ease-in-out hover:scale-102 active:scale-98">
                                        <div className="size-13 flex items-center bg-secondary/60 rounded-3xl justify-center"> <LinkedInLogoIcon className="size-6"/> </div>
                                        <h1>LinkDin</h1>
                                    </div>
  
                                    <div className="flex flex-col sm:flex-row gap-3">
                                    
                                    <button
                                      onClick={() => {
                                        setReminderContainer(false);
                                      }}
                                      className=" py-2.5 px-4 border-2 border-secondary text-pending rounded-[21px] transition-all ease-in-out cursor-pointer hover:scale-101 active:scale-98 font-semibold flex-2"
                                    >
                                      Cancel
                                    </button>
                                  </div>
  
                                  </div>
                              </div>
                            </div>
                          )}
                          <button
                            // onMouseEnter={() => handleHoverExtend(debt._id)}
                            // onMouseLeave={() => handleHoverExtend(debt._id)}
                            className=" p-[7px] text-sm   text-sky-200  bg-sky-500  rounded-3xl  transition-all ease-in-out cursor-pointer hover:scale-102 active:scale-99 flex items-center gap-2 font-semibold  hover:bg-sky-400 f text-left relative">
                            <MoveUpIcon className=" size-4" />
                            
                          </button>
                          {/* {hoverExtend === debt._id && (
                            <button className=" flex bg-third transition-all ease-in-out animate-pulse rounded-3xl p-1.5 text-sm px-3 font-semibold text-text absolute top-[-40px] left-46">Extend  Deadline</button>
                          )} */}


                          
                          {/* <button className="size-7.5 bg-red-400 text-red-100 rounded-[15px] flex items-center justify-center">
                            <TrashIcon className="size-4" />
                          </button> */}
                        </td>
                      </tr>

                      {/* EXPANDED */}
                      {expandedId === debt._id && (
                        <tr>
                          <td colSpan="9" className="bg-gradient-to-b from-pending/4 to-primary/  pt-4 rounded-b-3xl p-6">
                            <div className="flex flex-col gap-4">
                              <h3 className="text-text font-semibold mb-2 text-lg flex gap-3 items-center pb-3 w-fit">
                                + Debt History
                                <button className="flex items-center justify-center px-1.5 rounded-3xl font-semibold bg-invert text-invert-text text-sm">
                                  {debt.payment.length}
                                </button>
                              </h3>
            
                              <table className="w-full table-auto">
                                <thead className="text-text-third font-bold border-b-2 border-b-pending/15">
                                  <tr>
                                    <th className=" mb-3 pb-5 text-left">Date Taken</th>
                                    <th className="pb-5 text-left">Time Taken</th>
                                    <th className="pb-5 text-left">Amount Taken</th>
                                    <th className="pb-5 text-left">why Taken</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {debt.debtsHistory.map((pDebts, index) => (
                                    <tr key={index} className="text-text ">
                                      <td className="font-semibold py-1.5">
                                        <div className="p-2 rounded-l-lg bg-pending/7">{pDebts.dateTake}</div>
                                      </td>
                                      <td className="font-semibold py-1.5">
                                        <div className="p-2  bg-pending/7">{pDebts.timeTaken}</div>
                                      </td>
                                      <td className="font-semibold py-1.5">
                                        <div className="p-2  bg-pending/7">{pDebts.amountTaken}$</div>
                                      </td>
                                      <td className="font-semibold py-1.5">
                                        <div className="p-2 rounded-r-lg bg-pending/7">{pDebts.whyTaken}</div>
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
            
                              <div className="text-text flex gap-3 pb-4">
                                <span className="font-bold">Total:</span>
                                <button className="flex items-center gap-2 justify-center px-1.5 rounded-3xl font-semibold bg-invert text-invert-text text-sm">
                                  {debt.payment.reduce((acc, curr) => acc + Number(curr.paidedAmount), 0)}$
                                  {debt.payment.reduce((acc, curr) => acc + Number(curr.paidedAmount), 0) === debt.amount ? <CheckCircle2 className=" text-green-400 size-4"/> : ""}
                                </button>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              ))}
            </table>
          ) : (
            <div className="w-full h-130 flex flex-col items-center justify-center gap-3">
              <AlertCircle className="size-12 text-text-third/50" />
              <span className="text-text-third/70 font-semibold text-lg">
                No overdue debts.
              </span>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Due_Dates;
