import { EyeIcon, EyeSlashIcon, TrashIcon, XMarkIcon } from "@heroicons/react/16/solid";
import {
  AlertCircle,
  BanIcon,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronDownCircle,
  Cloud,
  DownloadCloudIcon,
  Eye,
  EyeClosed,
  GlobeLock,
  HandCoins,
  HandshakeIcon,
  PenSquare,
  Plus,
  Search,
  User2,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom"
import axios from "axios";
import { showError, showInfo } from "./utils/toast";

const Payments = () => {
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
     user
   } = useOutletContext();
   const [delConfirm, setDelConfirm] = useState(null);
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
  const [expandeId, setExpandeId] = useState(null);
  const handlePaidAll = (id) => {
        setPaidedInput(id)
      }
     
      
  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/debt");
        setDebt(data);
      } catch (err) {
        console.log("Error fetching debts:", err);
      }
    };
    fetchData();
  }, []);
  const paid = filteringData.map((group) => {
    return {
      ...group,
    debt: group.debt.filter((debt) => debt.payment.length > 0),
    }
  }).filter((group) => group.debt.length > 0)

  const togglePiadedList = (id) => {
    setExpandeId(prev => (prev === id ? null : id));
  };
  const [sortDiv, setSortDiv] = useState(false);
  const timeDiff = (dateLent, dueDate) => {
  const now = new Date()
  const end = new Date(dueDate)
  const diff = end - now // positive if due date is in future, negative if past

  const seconds = Math.floor(Math.abs(diff) / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)
  const weeks = Math.floor(days / 7)
  const months = Math.floor(days / 30)
  const years = Math.floor(months / 12)

  let timeString = ''

  if (years > 0) timeString = `${years} y${years > 1 ? '' : ''}`
  else if (months > 0) timeString = `${months} mo${months > 1 ? '' : ''}`
  else if (weeks > 0) timeString = `${weeks} w${weeks > 1 ? '' : ''}`
  else if (days > 0) timeString = `${days} d${days > 1 ? '' : ''}`
  else if (hours > 0) timeString = `${hours} h${hours > 1 ? '' : ''}`
  else if (minutes > 0) timeString = `${minutes} min${minutes > 1 ? 's' : ''}`
  else timeString = `${seconds} sec${seconds > 1 ? 's' : ''}`

  return diff >= 0 ? `${timeString} Left` : `${timeString}  Over Due`
}
const DeleteDebt = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/debt/${id}`);
      // this is frontend ui change  but we have fetchDebts 
      // setDebt((prev) => prev.filter((remove) => remove._id !== id));
      showInfo("Debt deleted successfully");
      await fetchDebts();
    } catch (err) {
      if (err.response) {
        showError(err.response.data.message);
      } else {
        showError("error happening on frontend when deleting debt");
      }
    }
  };

  return (
    <>
    <div className={`w-full h-fit flex items-center gap-2  mb-3`}>
      <h1 className=" text-text text-[21px]  font-semibold  flex items-center gap-3 mb-1.5 mt-3 ml-5">
          Payments
          <button className=" flex items-center size-5.5  justify-center bg-ui-color text-ui-color-text font-semibold rounded-[25px] text-[15px]">
            {paid.length}
          </button>
        </h1>
        <button></button>
    </div>
    <div className="flex-1 flex flex-col items-start h-170 p-5 gap-3 bg-gradient-to-br to-next-prim/10 from-paid/5  rounded-[25px]  ">
      <div className="w-full h-fit  mt-0 flex items-center gap-3   mb-4 ">
        <div className=" relative ">
          <Search className=" size-5 text-text absolute top-2.5 left-2.5" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className=" py-2 px-1 bg-secondary/50 rounded-[21px] pl-10 pr-10 text-text"
            type="text"
            name=""
            id=""
            placeholder="Search"
          />
          <XMarkIcon className=" size-5.5 text-text absolute top-2.5 right-2.5 transition-all ease-in-out cursor-pointer hover:bg-red-200 hover:text-red-400 active:scale-95 hover:rounded-[25px]" />
        </div>
        <div className=" flex items-center gap-2">
           <button
            onClick={() => setFilterType("all")}
            className={`py-2 text-[14.5px] cursor-pointer hover:scale-105 transition-all ease-in-out active:scale-95 px-3 rounded-3xl font-semibold ${
              filterType === "all"
                ? "bg-invert text-invert-text"
                : "bg-secondary text-text"
            }`}
          >
            All
          </button>
           <button
            onClick={() => setFilterType("partial")}
            className={`py-2 text-[14.5px] cursor-pointer hover:scale-105 transition-all ease-in-out active:scale-95 px-3 rounded-3xl font-semibold ${
              filterType === "partial"
                ? "bg-invert text-invert-text"
                : "bg-secondary text-text"
            }`}
          >
            Partial
          </button>
           <button
            onClick={() => setFilterType("paid")}
            className={`py-2 text-[14.5px] cursor-pointer hover:scale-105 transition-all ease-in-out active:scale-95 px-3 rounded-3xl font-semibold ${
              filterType === "paid"
                ? "bg-invert text-invert-text"
                : "bg-secondary text-text"
            }`}
          >
            Paid
          </button>
        </div>
        <div className=" flex-1"></div>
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
      <div class="max-h-150  w-full overflow-y-auto border-spacing-1 rounded-lg p-2">
      {paid.length !== 0 ? (
    <table class="table-auto w-full">
    <thead className={` text-text-third border-b-2 border-b-secondary  `}>
      <tr>
      <th className=" pb-4 font-semibold ml-0.5   flex items-center">Debtor</th>
      <th className=" pb-4 font-semibold  text-left ">Amount</th>
      <th className=" pb-4 font-semibold  text-left">Remaining</th>
      <th className=" pb-4 font-semibold  text-left ">Date Lent</th>
      <th className=" pb-4 font-semibold  text-left ">Deadline</th>
      {/* <th className=" pb-4 font-semibold  text-left ">Deadline Bar</th> */}
      <th className=" pb-4 font-semibold  text-left">Status
          {/* <span onClick={() => setFilterType("all")} className=" text-indigo-400 border-r-2  border-r-third pl-2 pr-2 underline cursor-pointer">{debt.filter((debt) => debt).length}All</span>  */}
          <span onClick={() => setFilterType("pending")} className=" text-pending border-r-2  border-r-third pl-2 pr-2 underline cursor-pointer text-sm">{debt.filter((debt) => debt.status === "Pending").length}Pe</span> 
          <span onClick={() => setFilterType("partial")} className=" text-partial border-x-2 border-x-third px-2 underline cursor-pointer text-sm">{debt.filter((debt) => debt.status === "Partial").length}Pr</span> 
          <span onClick={() => setFilterType("paid")} className=" text-paid  px-2 underline cursor-pointer text-sm">{debt.filter((debt) => debt.status === "Paid").length}Pd</span> 
      </th>
      <th className=" pb-4 font-semibold  text-left">
        City
      </th>
      <th className=" pb-4 font-semibold  text-left pl-2">Actions</th>
      </tr>
    </thead>

    {paid.map((group) => (
      <tbody>
      {/* <!-- Group Date --> */}
      <tr>
        <td colspan="7" class="text-text-secondary/85 flex items-center gap-2 text-[16px]   font-semibold  "> {group.date} </td>
      </tr>

      {/* <!-- Single Debt Row --> */}
      {group.debt.map((debt) => (
        <React.Fragment key={debt.id}>
          {/* Normal Debt Row */}
          <tr className={` relative cursor-pointer border-b-2 border-b-third/40  transition-all ease-in-out  ${debt.status ===  "Partial" ? "  bg-partial/" : ""} ${debt.status === "Paid" ? " bg-paid/" : ""} ${new Date(debt.dueDate) < new Date() ? "bg-pending/7" : ""}`}>
            <td className="text-text py-3 flex items-center gap-2">
              <div className="size-10 bg-secondary rounded-3xl flex items-center text-text justify-center">
                <div className="size-4 bg-text rounded-full"></div>
              </div>
              <span className="text-text text-[15px] font-semibold">{debt.name}</span>
               {debt.payment.length > 0 && (
                  <button className={`  ${debt.payment.length === 1 ? "px-2" : "px-1.5"  } bg-ui-color-text font-semibold opacity-80 text-ui-color rounded-3xl absolute text-sm top-0 left-7`}>{debt.payment.length }</button>
                )}
            </td>
            <td className="text-text py-3 font-semibold text-[15px">{debt.amount}$</td>
            <td className="text-text py-3 font-semibold text-[15px">{debt.remaining}$</td>
            <td className="text-text py-3 font-semibold text-[15px">{debt.dateLent}</td>
            <td className="text-text py-3 font-semibold text-[15px">{timeDiff(debt.dateLent,debt.dueDate)}</td>
            <td className=" text-text py-3  font-semibold  relative text-[15px">
              <button className={` relative  text-[12px] font-semibold flex items-center gap-1 py-1 px-2.5 rounded-[15px] 
                ${debt.status === "Pending" 
                  ? "bg-pending text-pending-text"
                  : debt.status === "Partial"
                  ? "bg-partial text-partial-text"
                  : debt.status === "Paid"
                  ? "bg-paid text-paid-text"
                  : debt.status === "Over Paid"
                  ? "bg-blue-200 text-blue-800"
                  : ""}
                `}>

                
                {debt.status}
              </button>
              {/* <span>
                  {debts.status === "Paid" ? <Check  className=" size-4.5 absolute top-2 left-10 text-green-300 rounded-3xl "/> 
                  : debts.status === "Partial" ? <CloudIcon  className="size-4.5 absolute top-2 right-8 text-yellow-800  rounded-3xl "/>
                  : debts.status === "Pending" ? <BanIcon  className="size-4.5 absolute top-2 right-6 text-red-700  rounded-3xl "/>
                  : ""
                }
              </span> */}
            </td>
            <td className="text-text py-3 font-semibold">{debt.city}</td>
            <td className="text-text py-3 font-semibold flex items-center gap-4">
                <button
                 onClick={() => setPaidContainer(prev => (prev === debt._id ? null : debt._id))}
                 className=" p-[4px] text-sm px-2.5  text-  bg-ui-color text-ui-color-text rounded-3xl  transition-all ease-in-out cursor-pointer hover:scale-102 active:scale-99 flex items-center gap-2 font-semibold  hover:bg-ui-color/70 f text-left">
                 <HandCoins className=" size-4" />
                 Pay
               </button>
              <button
                onClick={() => togglePiadedList(debt._id)}
                className=" size-7.5   bg-third text-text rounded-3xl  transition-all ease-in-out cursor-pointer  hover:scale-102 active:scale-99 flex items-center justify-center gap-2 font-semibold  hover:bg-fourth"
              >
                
                {expandeId === debt._id ? <EyeSlashIcon className=" size-4.5"/> : <EyeIcon className=" size-4.5"/>}
              </button>

                {/* <div className=" flex-2  border-b-third/ order-2"></div> */}
                <button className=" size-7 justify-center text-[12px]  bg-blue-400 rounded-[15px] text-blue-50 flex items-center gap-2 font-semibold  transition-all ease-in-out cursor-pointer hover:scale-102 active:scale-99 order-2">
                    <DownloadCloudIcon className=" size-4" />
                </button>
                <button onClick={() => setDelConfirm(prev => (prev === debt._id ? null : debt._id))} className=" size-7 justify-center text-[12px]  bg-red-400 rounded-[15px] text-red-100 flex items-center gap-2 font-semibold  transition-all ease-in-out cursor-pointer hover:scale-102 active:scale-99 order-2">
                    <TrashIcon className=" size-4" />
                </button>
                {delConfirm === debt._id && (
                  <div className="w-full h-full  fixed inset-0 z-50 flex items-center justify-center bg-primary">
                      <div className="w-fit max-w-3xl h-fit bg-secondary/ rounded-[35px] shadow-xl p-8 flex flex-col gap-3 scale-95">
                        <h1 className=" font-semibold text-text text-2xl">Confirm Delete</h1>
                        <p className=" font-normal text-text-third  text-md w-90"> {user?.fullName} are you sure to delete this debtor {debt.name} this deletes this so make sure</p>
                        <div className=" flex items-center gap-2 w-full mt-3">
                          <button onClick={() => DeleteDebt(debt._id)}  className=" py-2.5 px-4 bg-invert text-invert-text rounded-[21px] transition-all ease-in-out cursor-pointer hover:scale-101 active:scale-98 font-semibold flex-2">Remove</button>
                          <button onClick={() => setDelConfirm(false)} className=" py-2.5 px-4 border-secondary/50 border-2 bg-secondary/10 text-red-400 rounded-[21px] transition-all ease-in-out cursor-pointer hover:scale-101 active:scale-98 font-semibold flex-1">Cancel</button>
                        </div>
                      </div>
                  </div>
                )}
                {/* <button
                  className=" size-7 text-sm   justify-center text-  bg-blue-200 text-blue-900 rounded-[16px] hover:bg-indigo-500 hover:text-blue-50  transition-all ease-in-out cursor-pointer hover:scale-102 active:scale-99 flex items-center gap-2 font-semibold  order-1">
                  <PenSquare className=" size-4" /> 
                </button> */}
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
                
            </td>
          </tr>

          {/* Expanded Mini Table */}
          {expandeId === debt._id && (
            <tr>
              <td colSpan="9" className="bg-gradient-to-b from-paid/4 to-primary/  pt-4 rounded-b-3xl p-6">
                <div className="flex flex-col gap-4">
                  <h3 className="text-text font-semibold mb-2 text-lg flex gap-3 items-center pb-3 w-fit">
                    Payment History
                    <button className="flex items-center justify-center px-1.5 rounded-3xl font-semibold bg-invert text-invert-text text-sm">
                      {debt.payment.length}
                    </button>
                  </h3>

                  <table className="w-full table-auto">
                    <thead className="text-text-third font-bold border-b-2 border-b-paid/15">
                      <tr>
                        <th className="pb-4 text-left">Date Paid</th>
                        <th className="pb-4 text-left">Time</th>
                        <th className="pb-4 text-left">Amount</th>
                        <th className="pb-4 text-left">Method</th>
                      </tr>
                    </thead>
                    <tbody>
                      {debt.payment.map((payment, index) => (
                        <tr key={index} className="text-text ">
                          <td className="font-semibold py-1.5">
                            <div className="p-2 rounded-l-lg bg-paid/10">{payment.paidedDate}</div>
                          </td>
                          <td className="font-semibold py-1.5">
                            <div className="p-2  bg-paid/10">{payment.timePaid}</div>
                          </td>
                          <td className="font-semibold py-1.5">
                            <div className="p-2  bg-paid/10">{payment.paidedAmount}$</div>
                          </td>
                          <td className="font-semibold py-1.5">
                            <div className="p-2 rounded-r-lg bg-paid/10">{payment.cashMethod}</div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <div className="text-text flex gap-3 pb-4">
                    <span className="font-bold">Total:</span>
                    <button className="flex items-center gap-2 justify-center px-1.5 rounded-3xl font-semibold bg-invert text-invert-text text-sm">
                      {debt.payment.reduce((acc, curr) => acc + Number(curr.paidedAmount), 0)}$
                      {debt.payment.reduce((acc, curr) => acc + Number(curr.paidedAmount), 0) === debt.amount ? <Check className=" text-text bg-primary rounded-3xl p-1 size-5"/> : ""}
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
        <div className=" w-full h-130 flex flex-col items-center justify-center gap-3 ">
          <AlertCircle className=" size-12 text-text-third/50 " />
          <span className=" text-text-third/70 font-semibold text-lg ">No payments found.</span>
        </div>
          )}
      </div>

    </div>
    </>
  );
};

export default Payments;
