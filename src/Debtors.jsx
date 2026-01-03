import { CheckBadgeIcon, EyeSlashIcon, IdentificationIcon, MagnifyingGlassMinusIcon, TrashIcon, XMarkIcon } from "@heroicons/react/16/solid";
import { MagnifyingGlassIcon, PlusIcon, StitchesLogoIcon } from "@radix-ui/react-icons";
import { AlertTriangle, AlertTriangleIcon, BellIcon, Check, ChevronDown, DnaIcon, EyeIcon, FileQuestionMark, HandCoins, 
         LogOut, 
         LucideScanFace, 
         LucideTrash2, Plus, Search, User2, UserCheck2Icon, UserCircle2, UserRoundPenIcon,
       } from "lucide-react";  
import React, {  useEffect, useRef, useState } from "react";
import { data, useOutletContext } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify"
import { Toaster } from "react-hot-toast";
import { showSuccess,showError,show,showInfo,showWarning, } from './utils/toast';

const Debtors = () => {
  // so this is a data that came from app.js so we need as props to work with
  const { paidDeadline, setPaidDeadline, debt, setDebt, filterType, setFilterType, searchQuery, setSearchQuery, 
          filteringData, setSortType, setPaidContainer, AddingPayment, setPaidedInput, paidedInput, cashMethodPaided,
          setCashMethodPaided, formated, formatedTime, paidContainer
        } = useOutletContext();
        const [user, setUser] = useState(() => {
            const stored = sessionStorage.getItem("user");
            return stored ? JSON.parse(stored) : null;
          })
          useEffect(() => {
            const storedUser = sessionStorage.getItem("user");
            if (storedUser) {
              setUser(JSON.parse(storedUser));
            }
          }, []);
          
  const [visibleCount, setvisibleCount] = useState(5);

  const handleLoadMore = () => {
    setvisibleCount((prev) => prev + 1);
  };
  // const [paidContainer, setPaidContainer] = useState(null);

  const [craeteDiv, setCraeteDiv] = useState(false);
  const [nameInput, setNameInput] = useState("");
  const [amountInput, setAmountInput] = useState("");
  const [cityInput, setCityInput] = useState("");
  const [noteInput, setNoteInput] = useState("");
  const [dueDateInput, setDueDateInput] = useState("");
  const [districtInput, setDistrictInput] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [editId, seteditId] = useState(null);
  const [expandeDebtId, setExpandeDebtId] = useState(null);
  const nameRef = useRef();
  const [debtPlusInput, setDebtPlusInput] = useState();
  const [showDebtsPlus, setShowDebtsPlus] = useState(null);
  const [whyTakenInput, setWhyTakenInput] = useState();
  const [NewDueDate, setNewDueDate] = useState("");
  const [sortDiv, setSortDiv] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(null);
  const [delConfirm, setDelConfirm] = useState(null);
  const [clearAllConfirm, setClearAllConfirm] = useState(null);
  const [signUpContainer, setSignUpContainer] = useState(null);
  const [signInContainer, setSignInContainer] = useState(() => {
  const token = sessionStorage.getItem("token");
    return !token; // show login container if no token, hide if token exists
  });
  const [signOutContainer, setSignOutContainer] = useState(null);
  const [fullName, setFullName] = useState("");
  const [reEmail, setReEmail] = useState("");
  const [rePassword, setRePassword] = useState("");
  const [loEmail, setLoEmail] = useState("");
  const [loPassword, setLoPassword] = useState("");
  // here we are fetching backend data to frontend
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


    // --------------------------------------------------------------------------------------------------------------------------
    // our main record debts handler for  and frontend
  const recordDebts = async () => {
    if(!nameInput || !amountInput || isNaN(amountInput) || !cityInput || !noteInput || !dueDateInput || !districtInput || !phoneInput || isNaN(phoneInput)) return showError("all fields are required")
    const insertedDebts = {
      name: nameInput, amount: Number(amountInput), dueDate: dueDateInput, dateLent: formated, timeLent: formatedTime,
      notes: noteInput, status: "Pending", remaining: Number(amountInput), city: String(cityInput), district: districtInput,
      phone: Number(phoneInput), payment: [], debtsHistory: [],
    };
    try {
      // our axios backend data post requst we gave body of insertedDebts
      await axios.post("http://localhost:5000/debt", insertedDebts);
      // this upper code  is frontend refreshing ui instantily
      // --------------------------------------------------
      /* setDebt((prev) => [...prev, resbond.data]); /*/
      // -------------------------------------------
      // and this fetching our data everytime render happen
      showSuccess("Debt recorded successfully");
      fetchDebts();
      // in this usestates handle when we record debts automaticaly make empty 
      setNameInput("");
      setAmountInput("");
      setCityInput("");
      setNoteInput("");
      setDueDateInput("");
      setDistrictInput("");
      setPhoneInput("");
      // this is diffrent is the conteiner of the form of record so making false it closes the form container
      setCraeteDiv(false);
      // this is important we we have edit id so if edit id have id means we edit debts and 
      // button changes to update debts else is save debts and edit id is null
      seteditId(null);
    } catch (err) {
      if (err.response) {
        showError(err.response.data?.message || "Request failed");
      } else {
        showError("error happening on frontend while recording debt");
      }
    }
  };
  // -------------------------------------------------------------------------------------------
  // this handles the delete by id debts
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
//  ----------------------------------------------------------------------------------
// here is the the start edit it does it fills the inputs 
  const startEdit = (debt) => {
    seteditId(debt._id),
    setNameInput(debt.name),
    setAmountInput(debt.amount),
    setCityInput(debt.city),
    setNoteInput(debt.notes),
    setDueDateInput(debt.dueDate),
    setDistrictInput(debt.district),
    setPhoneInput(debt.phone),
    setCraeteDiv(true);
    nameRef.current.focus();
  };
  useEffect(() => {
    if (craeteDiv && nameRef.current) {
      nameRef.current.focus();
    }
  }, [craeteDiv]);
  // --------------------------------------------------------------------------------
  // here is the fuvntion who handles both record and edit great yeah
  const editDebt = async (e) => {
    e.preventDefault();
    try {
      if (editId !== null) {
        const updateddebt = {
          name: nameInput,
          amount: amountInput,
          city: cityInput,
          notes: noteInput,
          dueDate: dueDateInput,
          district: districtInput,
          phone: phoneInput,
          edited: false,
        };
        await axios.put(`http://localhost:5000/debt/${editId}`, updateddebt);
        // the previos ui changing now we use fetchdebts
        // setDebt(prev =>
        //   prev.map((debt) => debt._id === editId ? resbond.data : debt)
        // )
        showSuccess("Debt updated successfully");
        setCraeteDiv(false);
        seteditId(null);
        await fetchDebts();
      } else if (editId === null) {
        recordDebts();
      }
    } catch (err) {
      if (err.response) {
        showError(err.response.message);
      } else {
        showError("error happening on frontend while editing debts");
      }
    }
  };
  //  -----------------------------------------------------------------------
  // in here we implement the add additional debt
  const addingDebt = async (id) => {
    // for basic and important validate if these in valid throw error
    if (!debtPlusInput || isNaN(debtPlusInput) || debtPlusInput <= 0) {
      const message = "Please enter a valid Information";
      return show(message);
    }
    // here is the schema we make for the new array then in backend we use push
    const additionDebt = {
      dateTake: formated,
      timeTaken: formatedTime,
      amountTaken: Number(debtPlusInput),
      whyTaken: whyTakenInput,
      newDeadline: NewDueDate,
    };
    try {
      await axios.put(`http://localhost:5000/debt/${id}/add-history`, additionDebt);
      // old ui changin now we use fetchdata
      // setDebt((prev) =>
      //   prev.map((debt) => (debt._id === id ? respond.data : debt))
      // );
      showSuccess("Additional debt added successfully");
      fetchDebts();
    } catch (err) {
      if (err.response) {
        showError(err.response.data.message);
      } else {
        showError("error happening while  adding additional debts");
      }
    }
    // in here is simple basic empting the inputs
    setDebtPlusInput("");
    setWhyTakenInput("");
    setNewDueDate("");
    setShowDebtsPlus(false);
  };
//  -----------------------------------------------------------------------------
// so here is the time diffrenciate like it says 2years 1weak like the 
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
//  here this function is handle debt expanded like information  of all debts additionaldebts
const toggleExpandeDebtList = (id) => {
  setExpandeDebtId((prev) => (prev === id ? null : id));
};
// thiis handles 1 click paid measn it enters the paidinput to remainig debt amount
const handlePaidAll = (id) => {
  setPaidedInput(id);
};
// ------------------------------------------------------------------------------------------------
// this fucntion is easy is delting or clearing all debts
const ClaerDebts = async () => {
  try {
    await axios.delete("http://localhost:5000/debt");
    fetchDebts();
  } catch (err) {
    if (err.response) {
      showError(err.response.message)
      showError(data)
    } else {
      showError("error happening on frontend while clearing debts")
    }
  }
  setClearAllConfirm(false);
};
// lets create the sign up function api 
const signUpHandle = async () => {
  const signupBody = {
    fullName: fullName,
    email: reEmail,
    password: rePassword,
  };
    try {
      const { data } = await axios.post("http://localhost:5000/auth/sign-up", signupBody);
      sessionStorage.setItem("token", data.token);
      sessionStorage.setItem("user", JSON.stringify(data.user));
      // set axios default header for subsequent requests
      axios.defaults.headers.common["Authorization"] = `Bearer ${data.token}`;
      setUser(data.user);
      showInfo(data.message);
      fetchDebts();
      setSignUpContainer(false);
      setFullName("");
      setReEmail("");
      setRePassword("");
      showSuccess("User Registring Successfully")
    } catch (err) {
      if (err.response) {
        showError(err.response.data.message);
      } else {
        showError("Error during sign up on frontend");
      }
    }
  };
  
  // so lets go a handle a sign-in logic frontend
  const handleSignIn = async () => {
    const loginBody = {
      email: loEmail,
      password: loPassword,
    };
    try {
      const { data } = await axios.post("http://localhost:5000/auth/sign-in", loginBody);
      sessionStorage.setItem("token", data.token);
      sessionStorage.setItem("user", JSON.stringify(data.user));
      // set axios default header for subsequent requests
      axios.defaults.headers.common["Authorization"] = `Bearer ${data.token}`;
      setUser(data.user);
      showSuccess(data.message);
      fetchDebts();
      setSignInContainer(false);
      setLoEmail("");
      setLoPassword("");
    } catch (err) {
      if (err.response) {
        showError(err.response.data.message);
      } else {
        showError("error happening on frontend while sign-in");
      }
    }
  };
  const logout = () => {
  showSuccess("Use Trying to  Logged out successfully");
  setSignInContainer(true);
  localStorage.removeItem("token");

};
const clearFields = () => {
      setNameInput(""),
      setAmountInput(""),
      setCityInput(""),
      setNoteInput(""),
      setDueDateInput(""),
      setDistrictInput(""),
      setPhoneInput("")
  }

// -_-_-_-_-_ this jsx we work with
  return (
    <>
    <div className={`w-full h-fit flex items-center gap-2  mb-3`}>
      <h1 className=" text-text text-[21px]  font-semibold  flex items-center  gap-3 mb-1.5 mt-3 ml-5">
          Debtors
          <button className=" flex items-center size-5.5  justify-center bg-ui-color text-ui-color-text font-semibold rounded-[25px] text-[15px]">
            {debt.length}
          </button>
        </h1>
        <div className=" flex items-center gap-3 mt-2">
          <span className=" text-text-third font-semibold cursor-pointer transition-all ease-in-out hover:scale-102">/Dashboard</span>
          <span className=" text-text-third font-semibold cursor-pointer transition-all ease-in-out hover:scale-102">/Payments</span>
          <span className=" text-text-third font-semibold cursor-pointer transition-all ease-in-out hover:scale-102">/Due Soon</span>
        </div>
        <div className="flex-1"></div>
        <div className=" flex items-center gap-2">
          {!sessionStorage.getItem("token") &&(
            <button onClick={() => setSignUpContainer(true)} className="py-1.5  px-2.5 rounded-[25px] hover:scale-102 active:scale-98 cursor-pointer transition-all ease-in-out bg-invert text-invert-text font-semibold text-sm mt-1.5">Sign Up</button>
          )}
          {sessionStorage.getItem("token") &&(
            <button onClick={logout} className="py-1.5  px-2.5 rounded-[25px] hover:scale-102 active:scale-98 cursor-pointer transition-all ease-in-out bg-invert text-invert-text font-semibold text-sm mt-1.5 flex items-center gap-2">Log Out <LogOut className="size-4"/> </button>
          )}
          {signUpContainer && (
            <div className="w-full z-60  h-full bg-primary    drop-shadow-xl drop-shadow-primary absolute inset-0 m-auto rounded-4xl  px-30">
              <div className=" w-full h-full  rounded-4xl   flex items-center justify-between  p-   gap-3  ">
                <div className="  flex items-start justify-center gap-2 flex-col w-110 ">
                  <h1 className=" font-semibold text-text text-2xl">Create Acount</h1>
                  <p className=" font-normal text-text-third  text-md w-90">Join us today! It only takes a minute so you tons of data we have and fun</p>
                  {/* <h3 className=" font-semibold text-text  border-b-2 border-b-secondary pb-1">Personal Information</h3> */}
                  <div className=" flex gap-2 flex-col my-1 mt-2 w-full">
                    <label className="  font-semibold text-text ml-1" htmlFor="">Full Name:</label>
                    <input value={fullName} onChange={(e) => setFullName(e.target.value)} className="py-3 px-3 bg-secondary/50 rounded-[21px] text-text-secondary" type="text" placeholder="Your full name"/>
                  </div>
                  <div className=" flex gap-2 flex-col my-1 w-full">
                    <label className="  font-semibold text-text ml-1" htmlFor="">Email:</label>
                    <input value={reEmail} onChange={(e) => setReEmail(e.target.value)} className="py-3 px-3 bg-secondary/50 rounded-[21px] text-text-secondary" type="email" placeholder="Enter Your Email"/>
                  </div>
                  <div className="flex gap-2 flex-col my-1 w-full relative">
                    <label className="font-semibold text-text ml-1">Password:</label>
                    <div className="relative w-full">
                      <input 
                      value={rePassword} onChange={(e) => setRePassword(e.target.value)}
                        className="py-3 px-3 bg-secondary/50 rounded-[21px] text-text-secondary w-full" 
                        type="password" 
                        placeholder="Enter Your password"
                      />
                      <button className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-ui-color uppercase tracking-wider opacity-70 hover:opacity-100">
                        <EyeIcon className=" size-5"/>
                      </button>
                    </div>
                  </div>
                  <div className=" flex items-center gap-2 w-full mt-3">
                    <button onClick={ signUpHandle}  className=" py-2.5 px-4 bg-invert text-invert-text rounded-[21px] transition-all ease-in-out cursor-pointer hover:scale-101 active:scale-98 font-semibold flex-2">Create Account</button>
                    <button onClick={() => setSignUpContainer(false)} className=" py-2.5 px-4 border-secondary/50 border-2 bg-secondary/10 text-red-400 rounded-[21px] transition-all ease-in-out cursor-pointer hover:scale-101 active:scale-98 font-semibold flex-1">Cancel</button>
                  </div>
                  <button className="w-full py-2.5 px-4 bg-transparent border border-secondary/70 text-text rounded-[21px] font-semibold flex items-start  my-2 gap-2 hover:bg-secondary/20 transition-all">
                  <StitchesLogoIcon className=" size-6"/>
                    Continue with Stitcher
                  </button>
                  {!user && (
                    <span className=" font-semibold text-text ">Already have an account? <span onClick={() => setSignInContainer(true)}  className={`font-bold text-ui-color underline hover:scale-105 active:scale-96 cursor-pointer transition-all ease-in-out `}>Log In</span></span>
                  )}
                </div>
                <div className="size-130 bg-secondary/ mb-19 opacity-60   rounded-4xl   flex items-center justify-center  p-0 ml-9   gap-3   overflow-hidden">
                    <img className="" src="/src/assets/illu.png" alt="" />
                </div>
              </div>
            </div>
          )}
          {!sessionStorage.getItem("token") &&  (
            <button onClick={() => setSignInContainer(true)} className="py-1.5  px-2.5 rounded-3xl hover:scale-102 active:scale-98 cursor-pointer transition-all ease-in-out bg-secondary text-text font-semibold text-sm mt-1.5">Log in</button>
          )}
          {signInContainer && (
            <div className="w-full z-50  h-full bg-primary/95 backdrop-blur-md    drop-shadow-xl drop-shadow-primary absolute inset-0 m-auto rounded-4xl  px-30">
              <div className=" w-full h-full  rounded-4xl justify-center   flex items-center      gap-3  ">
                <div className="  flex items-start justify-center gap-2 flex-col w-110 ">
                  <h1 className=" font-semibold text-text text-2xl"> {(!sessionStorage.getItem("token") ? `Welcome   let's dive again ` : ` User Signing-out ....` )}</h1>
                  <p className=" font-normal text-text-third  text-md w-90">{(!sessionStorage.getItem("token") ? "welcome and please fill this fields to login we proud to welcome you" : `User is Signing-out and please to use again log-in or register` )}</p>
                  {/* <h3 className=" font-semibold text-text  border-b-2 border-b-secondary pb-1">Fill This Fields</h3> */}
                  <div className=" flex gap-2 flex-col my-1 w-full">
                    <label className="  font-semibold text-text ml-1" htmlFor="">Email:</label>
                    <input value={loEmail} onChange={(e) => setLoEmail(e.target.value)} className="py-3 px-3 bg-secondary/50 rounded-[21px] text-text-secondary" type="email" placeholder="Enter Your Email"/>
                  </div>
                  <div className="flex gap-2 flex-col my-1 w-full relative">
                    <label className="font-semibold text-text ml-1">Password:</label>
                    <div className="relative w-full">
                      <input 
                      value={loPassword} onChange={(e) => setLoPassword(e.target.value)}
                        className="py-3 px-3 bg-secondary/50 rounded-[21px] text-text-secondary w-full" 
                        type="password" 
                        placeholder="Enter Your password"
                      />
                      <button className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-ui-color uppercase tracking-wider opacity-70 hover:opacity-100">
                        <EyeIcon className=" size-5"/>
                      </button>
                    </div>
                  </div>
                  <div className=" flex items-center gap-2 w-full mt-3">
                    <button onClick={handleSignIn}  className=" py-2.5 px-4 bg-invert text-invert-text rounded-[21px] transition-all ease-in-out cursor-pointer hover:scale-101 active:scale-98 font-semibold flex-2">Log in</button>
                    {sessionStorage.getItem("token") && (
                      <button onClick={() => setSignInContainer(false)} className=" py-2.5 px-4 border-secondary/50 border-2 bg-secondary/10 text-red-400 rounded-[21px] transition-all ease-in-out cursor-pointer hover:scale-101 active:scale-98 font-semibold flex-1">Cancel</button>
                    )}
                  </div>
                  {/* <button className="w-full py-2.5 px-4 bg-transparent border border-secondary/70 text-text rounded-[21px] font-semibold flex items-start  my-2 gap-2 hover:bg-secondary/20 transition-all">
                  <StitchesLogoIcon className=" size-6"/>
                    Continue with Stitcher
                  </button> */}
                  <span className=" font-semibold text-text ">don't have an account? <span onClick={() => setSignUpContainer(true) }  className=" font-bold text-ui-color underline hover:scale-105 active:scale-96 cursor-pointer transition-all ease-in-out">Sign Up</span></span>
                </div>
                {/* <div className="w-160 h-190 bg-secondary/ mb-19 opacity-40 grayscale  rounded-4xl   flex items-center justify-center  p-0 ml-9   gap-3   overflow-hidden">
                    <img className="" src="/src/assets/illu.png" alt="" />
                </div> */}
              </div>
            </div>
          )}
          
          {sessionStorage.getItem("token") &&(
            <div className=" flex items-center gap-2 justify-center  mt-1.5 cursor-pointer hover:scale-102 active:scale-98 transition-all ease-in-out">
              <button className="py-1.5  px-1.5 rounded-3xl hover:scale-102 active:scale-98 cursor-pointer transition-all ease-in-out bg-secondary text-text font-semibold text-sm "> <User2 className=" size-4.5"/> </button>
              {/* <span className="text-text font-semibold flex items-center gap-1 text-sm mt-1.">Users <ChevronDown className="size-4"/> </span> */}
            </div>
          )}
        </div>
    </div>
    <div className=" flex-1 flex flex-col items-start h-170 p-5 gap-3 bg-gradient-to-br to-next-prim/10 from-indigo-300/5  rounded-3xl  ">
      <div className="w-full h-fit  mt-0 flex items-center gap-3   mb-4  ">
        <div className=" relative ">
          <Search className=" size-5 text-text absolute top-2.5 left-2.5" />
          <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
           className=" py-2 w-55 px-1 bg-secondary/60 rounded-2xl pl-10 pr-10 text-text" type="text" name="" id="" placeholder="Search"
          />
          <XMarkIcon onClick={() => setSearchQuery("")} className=" size-5.5 text-text absolute top-2.5 right-2.5 transition-all ease-in-out cursor-pointer hover:bg-red-200 hover:text-red-400 active:scale-95 hover:rounded-3xl" />
        </div>
        <button onClick={() => setCraeteDiv(!craeteDiv)} className=" py-[4.5px] text-[14.5px] cursor-pointer hover:scale-105 transition-all ease-in-out active:scale-95 px-2.5 pr-1.5 bg-ui-color  text-ui-color-text rounded-3xl font-semibold flex items-center gap-3 drop-shadow-xl drop-shadow-ui-color/10  hover:bg-ui-color/70">
          Create
          {/* <div className=" h-3 bg-[#3832713f] rounded-3xl w-1"></div> */}
          <Plus className=" text-ui-color-text size-6.5 bg-secondary/11 p-1 rounded-3xl" />
        </button>
        {craeteDiv && (
          
            <div className="w-full z-60  h-full bg-primary    drop-shadow-xl drop-shadow-primary absolute inset-0 m-auto   px-0">
              <div className=" w-full h-full bg-secondary/ overflow-y-hidden mt-3  flex items-start     gap-3  scale-92 ">
                <div className=" flex flex-col gap-1.5 items-start  w-140 flex-1">
                  <h1 className=" font-semibold text-text text-2xl ml-2">Create Acount</h1>
                <h3 className=" font-semibold text-text  border-b-2 border-b-secondary pb-1 ml-2">Fill This Form:</h3>
                <p className=" font-normal text-text-third  text-md ml-2">enjoy your works fun and also do whatever you want</p>
                <div className=" flex flex-col gap-3 w-full border-2 border-secondary/50 rounded-3xl p-5 mr-30">
                  <div className=" flex flex-col gap-1 w-full">
                    <label className=" font-semibold text-text ml-1" htmlFor="name" >  Debtor Name  </label>
                    <input required ref={nameRef} value={nameInput} onChange={(e) => setNameInput(e.target.value)} 
                    className=" py-3 px-3 bg-secondary/50 rounded-[21px] text-text-secondary" type="text" placeholder="Name"
                    />
                    <label className=" font-semibold text-text ml-1" htmlFor="name"> Amount Lented  </label>
                    <input required value={amountInput} onChange={(e) => setAmountInput(e.target.value)} 
                    className=" py-3 px-3 bg-secondary/50 rounded-[21px] text-text-secondary" type="text" placeholder="Amount Lented"
                    />
                  </div>
                  <div className=" flex flex-col gap-1 w-full">
                    <label className=" font-semibold text-text ml-1" htmlFor="name" > City </label>
                    <input required value={cityInput} onChange={(e) => setCityInput(e.target.value)} 
                    className=" py-3 px-3 bg-secondary/50 rounded-[21px] text-text-secondary" type="text" placeholder="City"
                    />
                  </div>
                    <div className=" flex flex-col gap-1 w-full">
                      <label className=" font-semibold text-text ml-1" htmlFor="name" > Note and Due Date </label>
                      <div className=" flex items-center gap-3"> 
                        <input required  value={noteInput} onChange={(e) => setNoteInput(e.target.value)} 
                              className=" py-3 px-3 bg-secondary/50 rounded-[21px] text-text-secondary" type="text" placeholder="Note" 
                        />
                        <input required value={dueDateInput} onChange={(e) => setDueDateInput(e.target.value)} 
                         className=" py-3 px-3 w-full bg-secondary/50 rounded-[21px] text-text-secondary" type="date" placeholder="Deadline"
                         />
                      </div>
                    </div>
                      <div className=" flex flex-col gap-1 w-full">
                        <label className=" font-semibold text-text ml-1" htmlFor="name" > Region / District </label>
                        <input required value={districtInput} onChange={(e) => setDistrictInput(e.target.value)} 
                          className=" py-3 px-3 bg-secondary/50 rounded-[21px] text-text-secondary" type="text" placeholder="Region"
                        />
                      </div>
                      <div className=" flex flex-col gap-1 w-full">
                        <label className="  font-semibold text-text ml-1" htmlFor="name" > Phone Number </label>
                        <input required value={phoneInput} onChange={(e) => setPhoneInput(e.target.value)} 
                          className=" py-3 px-3 bg-secondary/50 rounded-[21px] text-text-secondary" type="tel" placeholder="Phone"
                        />
                      </div>
                  </div>
                  <div className="    w-full mt-3 pt-2 flex items-center gap-5">
                    <button onClick={editDebt} className=" py-3 px-4 bg-invert text-invert-text rounded-[21px] transition-all ease-in-out cursor-pointer hover:scale-101 active:scale-98 font-semibold flex-2" type="button" >
                      {editId !== null ? "Update Debts" : "Save Debt"}
                    </button>
                    <button onClick={clearFields} className="py-3 px-4  bg-secondary  text-text rounded-[21px] transition-all ease-in-out cursor-pointer hover:scale-101 active:scale-98 font-semibold flex-1">
                      Clear Fields
                    </button>
                    <button 
                      onClick={() => setCraeteDiv(false)}
                      className="py-3 px-4 bg-secondary   text-pending rounded-[21px] transition-all ease-in-out cursor-pointer hover:scale-101 active:scale-98 font-semibold flex-1">
                      Cancel
                    </button>
                  </div>
                </div>
                <div className="flex flex-col bg-third/ flex-1 rounded-3xl p-3 h-full overflow-hidden mt-17.5">
                <div className="flex items-center gap-2">
                  <h1 className=" font-semibold text-text text-2xl ml-2">Track Records Live</h1>
                  <span className="text-text-third font-medium bg-secondary px-4 py-1.5 text-sm rounded-full"> Debtor #{debt.length + 1} </span>
                </div>
                <div className="flex flex-col gap-2 mt-2 bg-fourth/ rounded-3xl w-full p-6  border border-fourth/20">
                  <div className=" gap-1 flex flex-col">
                    <div className="flex items-start gap-3">
                      <div>
                        <p className="text-text-third font-medium">Name</p>
                        <p className="text-text font-semibold text-lg">
                          {nameInput || "No name provided"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div>
                        <p className="text-text-third font-medium">Amount</p>
                        <p className={`text-lg font-semibold ${ Number(amountInput) !== Number(amountInput) ? "text-red-400" : "text-text" }`} > {amountInput || "Yet"}$ </p>
                      </div>
                    </div>
                  </div>
                  <div className=" flex gap-1 flex-col">
                    <div className="flex items-start gap-3">
                      <div>
                        <p className="text-text-third font-medium">City</p>
                        <p className="text-text font-semibold text-lg"> {cityInput || "Not specified"} </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div>
                        <p className="text-text-third font-medium">Note</p> 
                        <p className="text-text font-semibold text-lg"> {noteInput || "No notes"}  </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-1 flex-col">
                    <div className="flex items-start gap-3">
                      <div>
                        <p className="text-text-third font-medium">Deadline</p>
                        <p className="text-text font-semibold text-lg">
                          {dueDateInput
                          ? new Date(dueDateInput).toDateString()
                          : "No deadline set"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div>
                        <p className="text-text-third font-medium">District</p>
                        <p className="text-text font-semibold text-lg"> {districtInput || "Yet district"} </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div>
                      <p className="text-text-third font-medium">Phone</p>
                      <p className={`text-lg font-semibold ${ Number(phoneInput) !== Number(phoneInput) ? "text-red-400" : "text-ui-color" }`} > {phoneInput || "No phone number"} </p>
                    </div>
                  </div>
                </div>
              <div className="mt-3 p-5 bg-fourth/0 rounded-3xl  flex flex-col gap-1">
                <h1 className="font-semibold text-text text-xl flex items-center gap-3">
                  Smart Warnings
                  <span className="size-2.5 mt-1 bg-red-400 rounded-full animate-pulse"></span>
                </h1>
                {(() => {
                const warnings = [
                  !nameInput && "Missing Name",
                  !amountInput
                    ? "Missing Amount"
                    : isNaN(amountInput)
                    ? "Invalid Amount"
                    : false,
                  !phoneInput
                    ? "Missing Phone"
                    : isNaN(phoneInput)
                    ? "Invalid Phone"
                    : false,
                  !cityInput && "Missing City",
                  !districtInput && "Missing District",
                  !noteInput && "Missing Note",
                  !dueDateInput && "Missing Deadline",
                ].filter(Boolean); // only invalid/missing fields

                if (warnings.length === 0) {
                  return <p className="text-green-400 font-medium">All fields are valid!</p>;
                }

                // If 1 issue → show that issue
                if (warnings.length === 1) {
                  return (
                    <div className="text-red-400 font-medium flex items-center gap-2">
                      {warnings[0]}
                    </div>
                  );
                }

                // If multiple issues → show concise message
                return (
                  <div className="text-red-400 font-medium flex items-center gap-2">
                    <AlertTriangle className=" size-4 text-red-400"/> 
                    Some fields are missing or invalid 
                    <button className="py-0.5 text-sm px-2 bg-red-400 text-red-50 rounded-3xl font-semibold">{warnings.length}</button>
                  </div>
                );
              })()}
 
              <div className="mt-3">
                {(() => {
                  const totalFields = 6;
                  const warningsCount = [
                    !nameInput,
                    !amountInput || isNaN(amountInput),
                    !phoneInput || isNaN(phoneInput),
                    !cityInput,
                    !noteInput,
                    !dueDateInput,
                  ].filter(Boolean).length;
                  const score = Math.round(((totalFields - warningsCount) / totalFields) * 100);
                  const scoreColor = score < 50 ? "bg-red-400" : score < 80 ? "bg-yellow-400" : "bg-green-400";
                  return (
                    <>
                      <p className="text-text-third font-medium mb-1">Data Completeness: {score}%</p>
                      <div className="w-full h-6 bg-fourth/20 rounded-full overflow-hidden">
                        <div className={`h-6 ${scoreColor}`} style={{ width: `${score}%` }} />
                      </div>
                    </>
                  );
                })()}
              </div>
            </div>
            </div>
              </div>
            </div>
           
          
        )}

        <div className=" flex items-center divide-x-2 divide-third relative gap-1">
          <button onClick={() => setFilterType("all")} className={`py-[5.7px] flex items-center gap-1.5 text-[14.5px] cursor-pointer hover:scale-105 transition-all ease-in-out active:scale-95 px-3 rounded-3xl font-semibold ${ filterType === "all" ? "bg-invert text-invert-text" : "bg-secondary text-text" }`} >
             All  
             <div className=" h-3 bg-[#3832713f]/30 rounded-3xl w-1"></div> 
             {debt.length}
          </button>
          <button onClick={() => setClearAllConfirm(true)}
            className="py-[5.7px] text-[14.5px] bg-pending text-pending-text cursor-pointer hover:scale-103 transition-all ease-in-out active:scale-99 px-3 rounded-3xl font-semibold  flex items-center gap-3">
               Clear 
               {/* <div className=" h-3 bg-[#3832713f] rounded-3xl w-1.5"></div>  */}
               <LucideTrash2 className=" size-4"/> 
               </button>
          {clearAllConfirm && (
            <div className="w-full h-full  fixed inset-0 z-50 flex items-center justify-center bg-primary/60">
              <div className="w-fit max-w-3xl h-fit bg-secondary rounded-[35px] shadow-xl p-8 flex flex-col gap-3 scale-95">
                <h1 className=" text-xl flex items-center gap-3 text-text font-semibold"> <AlertTriangleIcon className=" size-7 text-red-300" />  Clear Confirmation</h1>
                <p className=" text-text-third/60 text-[16px] w-77 text-sm">Please confirm  clear all debts are you sure to clear <span className=" text-pending-text py-0.5 px-2 text-sm bg-third/10 rounded-3xl font-semibold">{debt.length}</span> Debts </p>
                <div className="flex border-t-2 border-t-third pt-4 my-1 items-center gap-3">
                  <button onClick={() => ClaerDebts()} className=" bg-pending text-pending-text rounded-3xl py-2 px-3 flex-2 cursor-pointer font-semibold">Clear Debts</button>
                  <button onClick={() => setClearAllConfirm(false)} className=" text-pending bg-pending-text rounded-3xl py-2 px-3 flex-1 font-semibold">Cancel</button>
                </div>
              </div>
          </div>
          )}
           {/* <button
            onClick={() => setFilterType("partial")}
            className={`py-2 text-[14.5px] cursor-pointer hover:scale-105 transition-all ease-in-out active:scale-95 px-3 rounded-3xl font-semibold ${
              filterType === "partial"
                ? "bg-ui-color text-ui-color-text"
                : "bg-secondary text-text"
            }`}
          >
            Partial 
          </button>
           <button
            onClick={() => setFilterType("paid")}
            className={`py-2 text-[14.5px] cursor-pointer hover:scale-105 transition-all ease-in-out active:scale-95 px-3 rounded-3xl font-semibold ${
              filterType === "paid"
                ? "bg-ui-color text-ui-color-text"
                : "bg-secondary text-text"
            }`}
          >
            Paid 
          </button> */}
        </div>
        <div className=" flex items-center gap-2">
          {/* <span className=" text-text-third/50 font-semibold">Date Range</span> */}
          <span className=" text-text font-semibold">To</span>
          <input className=" bg-third/30 py-2 px-3 w-44 rounded-3xl text-text-third" type="date" placeholder="To"/>
          <span className=" text-text font-semibold">From</span>
          <input className=" bg-third/30 py-2 px-3 w-44 rounded-3xl text-text-third" type="date" placeholder="To"/>
        </div>
        <div className=" flex-1"></div>
        <div className=" flex items-center ">
          <button onClick={() => setSortDiv(!sortDiv)} className=" font-semibold text-text mr-4 ml-3 flex items-center justify-center gap-2 bg-secondary p-1.5 rounded-[21px] px-1.5 pl-3 text-[14.5px]  transition-all ease-in-out hover:scale-102 active:scale-98 cursor-pointer">Sort <ChevronDown className="size-5 mt-0.5" /> </button>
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

      {filteringData.length > 0 ? (
        <div className="max-h-150  w-full overflow-y-auto border-spacing-1 rounded-lg p-2">
          <table className="table-auto w-full ">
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
            <tbody className="">
              {filteringData.map((group) => (
                <React.Fragment>
                  
                  <tr  className="">
                    <td colSpan="7" className=" text-text-secondary/85 flex items-center gap-2 text-[16px]   font-semibold  ">  {group.date}</td>
                  </tr>
                  {group.debt.map((debts, i) => (
                    <>
                    <tr disabled={() => debts} className={`border-b-2 relative cursor-pointer border-b-third/40 transition-all ease-in-out   `} key={i}>
                    
                      {/* {debts.status === "Paid" && (
                        <button className=" size-6 absolute top-0 left-4 text-sm scale-70 px-3 bg-green-400 text-invert-text rounded-3xl flex items-center justify-center"><button className=" size-4 bg-green-700"></button></button>
                      )} */}
                      <td className=" text-text py-3   flex items-center gap-2 relative">
                       
                         <div className={`size-10  rounded-3xl flex items-center text-text justify-center  ${debts.amount < 0 ? " " : ""} ${new Date(debts.dueDate) < new Date() ? "bg-pending" : "bg-secondary/70"} animate-pulse`}>
                          {/* <div className="size-4 bg-text rounded-full"></div> */}
                          <LucideScanFace className=" size-5"/>
                        </div>
                        <span className={`  font-semibold text-[15px] relative ${debts.amount < 0 ? " " : ""} ${new Date(debts.dueDate) < new Date() ? "border-pending/7 border-2 text-red-300 animate-pulse p-1.5 rounded-lg px-2" : "text-text"}`}> {debts.name} </span>
                        {debts.debtsHistory.length > 0 && (
                          <button className={`  ${debts.debtsHistory.length === 1 ? "px-2" : "px-1.5"  } bg-pending-text font-semibold opacity-80 text-pending rounded-3xl absolute text-sm top-0 left-7`}>{debts.debtsHistory.length }</button>
                        )}
                      </td>
                      <td className="text-text py-3">
                        <div className="flex items-center gap-2">
                          <span className={`font-semibold text-[15px] relative ${debts.amount < 0 ? " " : ""} ${new Date(debts.dueDate) < new Date() ? "border-pending/7 border-2 text-red-300 animate-pulse p-1.5 rounded-lg px-2" : "text-text"}`}>{
                            debts.amount.toLocaleString("en-US",{minimumFractionDigits:1})
                          }$</span>
                          {/* <div className={`size-2.5  rounded-3xl flex items-center text-text justify-center ${debts.amount > 100 ? "bg-red-400/60" : "bg-green-400/60"}`}>
                            {debts.amount < 200 ? <ArrowDown className="size-4 text-green-500/40" /> : <ArrowUp className="size-4 text-red-400/40" />}
                          </div> */}
                        </div>
                      </td>

                      
                      <td className=" text-text py-3  font-semibold text-[15px]">
                        <div>
                          <span className={`font-semibold text-[15px] relative ${debts.amount < 0 ? "" : ""} ${new Date(debts.dueDate) < new Date() ? "border-pending/7 border-2 text-red-300 animate-pulse p-1.5 rounded-lg px-2" : "text-text"}`}>
                            {debts.remaining.toLocaleString("en-US",{minimumFractionDigits:1  })}
                            $
                          </span>
                        </div>
                      </td>
                      <td className=" text-text py-3  font-semibold  text-[15px]">
                        <div>
                          <span className={` font-semibold text-[15px] relative ${debts.amount < 0 ? " " : ""} ${new Date(debts.dueDate) < new Date() ? "border-pending/7 border-2 text-red-300 animate-pulse p-1.5 rounded-lg px-2" : "text-text"}`}>{debts.dateLent}</span>
                        </div>
                      </td>
                      <td className=" text-text py-3  font-semibold  text-[15px] "> 
                        <div>
                          <span className={`  font-semibold text-[15px] relative ${debts.amount < 0 ? " " : ""} ${new Date(debts.dueDate) < new Date() ? "border-pending/7 border-2 text-red-300 animate-pulse p-1.5 rounded-lg px-2" : "text-text"}`} >{timeDiff(debts.dateLent,debts.dueDate)}</span>
                        </div>     
                      </td>
                      {/* <td>
                         <div className="mt-1 w-28 h-2.5 bg-secondary rounded-full">
                          <div
                            className="h-2.5 rounded-full bg-ui-color"
                            style={{ width: `${Math.min(debts.remaining / 10, 100)}%` }}
                          ></div>
                        </div>
                      </td> */}
                      <td className=" text-text py-3  font-semibold  relative">
                        <button className={` relative  text-[12px] font-semibold flex items-center gap-1 py-1 px-2.5 rounded-[15px] 
                          ${debts.status === "Pending" 
                           ? "bg-pending text-pending-text"
                           : debts.status === "Partial"
                           ? "bg-partial text-partial-text"
                           : debts.status === "Paid"
                           ? "bg-paid text-paid-text"
                           : debts.status === "Over Paid"
                           ? "bg-blue-200 text-blue-800"
                           : ""}
                          ${debts.amount < 0 ? " " : ""} ${new Date(debts.dueDate) < new Date() ? "border-2 bg-yellow-200/9 border-pending/7" : ""}`}>

                         
                          {debts.status} 
                        </button>
                        {/* <span>
                           {debts.status === "Paid" ? <Check  className=" size-4.5 absolute top-2 left-10 text-green-300 rounded-3xl "/> 
                           : debts.status === "Partial" ? <CloudIcon  className="size-4.5 absolute top-2 right-8 text-yellow-800  rounded-3xl "/>
                           : debts.status === "Pending" ? <BanIcon  className="size-4.5 absolute top-2 right-6 text-red-700  rounded-3xl "/>
                           : ""
                          }
                        </span> */}
                      </td>
                      <td className=" text-text py-3  font-semibold  text-[15px]"> {debts.city} </td>
                      <td className=" text-text py-3  font-semibold flex items-center gap-4">
                         {/* <div className=" flex-2  border-b-third/ order-2"></div> */}
                          <button 
                              onClick={() => setDelConfirm(prev => (prev === debts._id ? null : debts._id))}
                              className=" p-[7px] justify-center text-[12px]  bg-red-400 rounded-[15px] text-red-100 flex items-center gap-2 font-semibold  transition-all ease-in-out cursor-pointer hover:scale-102 active:scale-99 order-5">
                              <TrashIcon className=" size-4" />
                          </button>
                          {delConfirm === debts._id && (
                            <div className="w-full h-full  fixed inset-0 z-50 flex items-center justify-center bg-primary">
                               <div className="w-fit max-w-3xl h-fit bg-secondary/ rounded-[35px] shadow-xl p-8 flex flex-col gap-3 scale-95">
                                 <h1 className=" font-semibold text-text text-2xl">Confirm Delete</h1>
                                  <p className=" font-normal text-text-third  text-md w-90">{user?.fullName} are you sure to delete this debtor {debts.name} this deletes this so make sure</p>
                                  <div className=" flex items-center gap-2 w-full mt-3">
                                    <button onClick={() => DeleteDebt(debts._id)}  className=" py-2.5 px-4 bg-invert text-invert-text rounded-[21px] transition-all ease-in-out cursor-pointer hover:scale-101 active:scale-98 font-semibold flex-2">Remove</button>
                                    <button onClick={() => setDelConfirm(false)} className=" py-2.5 px-4 border-secondary/50 border-2 bg-secondary/10 text-red-400 rounded-[21px] transition-all ease-in-out cursor-pointer hover:scale-101 active:scale-98 font-semibold flex-1">Cancel</button>
                                  </div>
                               </div>
                            </div>
                          )}
                          <button
                            onClick={() => startEdit(debts)}  className=" p-[7px] text-sm   justify-center text-  bg-blue-200 text-blue-900 rounded-[16px] hover:bg-indigo-500 hover:text-blue-50  transition-all ease-in-out cursor-pointer hover:scale-102 active:scale-99 flex items-center gap-2 font-semibold  order-4">
                            <UserRoundPenIcon className=" size-4" /> 
                          </button>
                          {/* <button
                            onClick={() => toggleExpandeDebtList(debts._id)}
                            className=" p-[7px] text-sm   justify-center text-  bg-secondary text-text rounded-3xl  transition-all ease-in-out cursor-pointer hover:scale-102 active:scale-99 flex items-center gap-2 font-semibold  hover:bg-ui-color/70 flex-0 order-3">
                            {expandeDebtId === debts._id ? (
                              <EyeClosed className="size-4.5" />
                            ) : (
                              <Eye className="size-4.5" />
                            )}
                            
                          </button> */}
                          <button
                            onClick={() => setShowDebtsPlus(prev => (prev === debts._id ? null : debts._id))}
                            className=" p-[7px] text-sm   justify-center text-  bg-secondary text-text rounded-3xl  transition-all ease-in-out cursor-pointer hover:scale-102 active:scale-99 flex items-center gap-2 font-semibold  hover:bg-ui-color/70 flex-0 order-2">
                            <Plus className="size-4" />
                            
                          </button>
                         
                          {showDebtsPlus === debts._id && (
                            <div className="fixed inset-0 z-50 px-30 flex items-center justify-center gap-3 bg-primary">
                               <div className="  order-1 flex-3 border-l-2 border-l-secondary  h-fit flex flex-col pl-3 gap-2">
                                 <h3 className=" font-semibold text-text text-xl flex items-center gap-2">Looking User <div className="size-3.5 mt-0.5 bg-invert rounded-3xl animate-pulse"></div> </h3>
                                 <p className=" font-normal text-text-third  text-sm ">to see users information debt to make desciosion easy </p>
                                  {/* <h3 className=" font-semibold text-text text-sm  border-b-2 border-b-secondary pb-1">Payment Information</h3> */}
                                  <div className="flex flex-col gap-2 p-1 border-t-2 border-t-secondary pt-1 mt-3">
                                    <label className="font-normal text-[15.8px] text-text-third" htmlFor="">Name:</label>
                                    <span className="font-semibold text-text text-[15.7px]">{debts.name}</span>
                                    <label className="font-normal text-[15.8px] text-text-third" htmlFor="">Amount:</label>
                                    <span className="font-semibold text-text text-[15.7px]">{debts.amount.toFixed(2)}</span>
                                    <label className="font-normal text-[15.8px] text-text-third" htmlFor="">Remaining:</label>
                                    <span className="font-semibold text-text text-[15.7px]">{debts.remaining.toFixed(2)}</span>
                                    <label className="font-normal text-[15.8px] text-text-third" htmlFor="">city:</label>
                                    <span className="font-semibold text-text text-[15.7px]">{debts.city}</span>
                                    <label className="font-normal text-[15.8px] text-text-third" htmlFor="">Date Created:</label>
                                    <span className="font-semibold text-text text-[15.7px]">{new Date(debts.dateLent).toDateString()}</span>
                                    <label className="font-normal text-[15.8px] text-text-third" htmlFor="">Deadline:</label>
                                    <span className="font-semibold text-text text-[15.7px]">{new Date(debts.dueDate).toDateString()}</span>
                                    
                                  </div>
                              </div>
                               <div className="w-[490px] max-w-3xl bg-secondary/   flex flex-col gap-6  scale-95 flex-2 order-0 ">
                                
                                {/* Header */}
                                <div className="flex flex-col gap-2 pb-3">
                                  <h1 className=" font-semibold text-text text-2xl">Add Debt</h1>
                                  <p className=" font-normal text-text-third  text-md ">add addition debt to the debtor that can make good from the debt</p>
                                  {/* <h3 className=" font-semibold text-text  border-b-2 border-b-secondary pb-1">Payment Information</h3> */}
                                </div>
               
                                {/* Payment Inputs */}
                                <div className="flex gap-2 flex-col my-1 mt- w-full">
                                  <label className="font-semibold text-text ml-1" htmlFor="paidAmount"> Enter  Amount</label>
                                  <div className="flex gap-3 relative ">
                                    {/* <button
                                      onClick={() => handlePaidAll(debts.remaining)}
                                      className="absolute top-2 right-2 flex items-center gap-2 border-2 border-secondary py-1.5 px-3 text-text rounded-3xl text-sm transition-all ease-in-out hover:scale-102 active:scale-97"
                                    >
                                      <Check className="size-4 mt-1" />
                                      <div className="border-2 border-third rounded-3xl w-[1px] h-3"></div>
                                      Pay All
                                    </button> */}

                                    <input
                                      value={debtPlusInput}
                                      onChange={(e) => setDebtPlusInput(e.target.value)}
                                      id="paidAmount"
                                      className="py-3 px-3 bg-secondary/50 rounded-[21px] text-text-secondary w-full"
                                      type="text"
                                      placeholder="Paid Amount"
                                    />
                                  </div>
                                  <div className="flex gap-2 flex-col my-1 mt-2 w-full">
                                    <label className="  font-semibold text-text ml-1" htmlFor="">Why Taken:</label>
                                      <input
                                        value={whyTakenInput}
                                        onChange={(e) => setWhyTakenInput(e.target.value)}
                                        className="py-3 px-3 bg-secondary/50 rounded-[21px] text-text-secondary w-full"
                                        type="text"
                                        placeholder="Cash Method"
                                      />
                                  </div>
                                </div>

                                {/* Deadline */}
                                <div className="flex flex-col gap-2">
                                  <label className="font-semibold text-text ml-1">
                                    Previous Deadline: {timeDiff(debts.dateLent, debts.dueDate)}
                                  </label>
                                  <input
                                    value={NewDueDate}
                                    onChange={(e) => setNewDueDate(e.target.value)}
                                    className={`py-3 px-3 bg-secondary/50 rounded-[21px] text-text-secondary w-full  ${debtPlusInput === debts.remaining.toString().trim() ? "hidden" : "flex"}`}
                                    type="date"
                                  />
                                </div>

                                {/* Actions */}
                                <div className="flex flex-col sm:flex-row gap-3">
                                  <button
                                    onClick={() => addingDebt(debts._id)}
                                    className=" py-2.5 px-4 bg-invert text-invert-text rounded-[21px] transition-all ease-in-out cursor-pointer hover:scale-101 active:scale-98 font-semibold flex-2"
                                  >
                                    Add
                                  </button>
                                  <button
                                    onClick={() => {
                                      setShowDebtsPlus(false);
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
                            onClick={() => setPaidContainer(prev => (prev === debts._id ? null : debts._id))}
                            className=" p-[4px] text-sm px-2.5  text-  bg-ui-color text-ui-color-text rounded-3xl  transition-all ease-in-out cursor-pointer hover:scale-102 active:scale-99 flex items-center gap-2 font-semibold  hover:bg-ui-color/70 f text-left ">
                            <HandCoins className=" size-3.5" />
                            Pay
                          </button>
                          <button
                            onClick={() => toggleExpandeDebtList(debts._id)}
                            className=" size-7.5   bg-third text-text rounded-3xl  transition-all ease-in-out cursor-pointer  hover:scale-102 active:scale-99 flex items-center justify-center gap-2 font-semibold  hover:bg-fourth"
                          >
                            
                            {expandeDebtId === debts._id ? <EyeSlashIcon className=" size-4.5"/> : <EyeIcon className=" size-4.5"/>}
                          </button>
                          {paidContainer === debts._id && (
                            <div className="fixed inset-0 z-50 px-30 flex items-center justify-center gap-3 bg-primary">
                              <div className="  order-1 flex-3 border-l-2 border-l-secondary  h-fit flex flex-col pl-3 gap-2">
                                 <h3 className=" font-semibold text-text text-xl flex items-center gap-2">Looking User <div className="size-3.5 mt-0.5 bg-invert rounded-3xl animate-pulse"></div> </h3>
                                 <p className=" font-normal text-text-third  text-sm ">to see users information debt to make desciosion easy </p>
                                  {/* <h3 className=" font-semibold text-text text-sm  border-b-2 border-b-secondary pb-1">Payment Information</h3> */}
                                  <div className="flex flex-col gap-2 p-1 border-t-2 border-t-secondary pt-1 mt-3">
                                    <label className="font-normal text-[15.8px] text-text-third" htmlFor="">Name:</label>
                                    <span className="font-semibold text-text text-[15.7px]">{debts.name}</span>
                                    <label className="font-normal text-[15.8px] text-text-third" htmlFor="">Amount:</label>
                                    <span className="font-semibold text-text text-[15.7px]">{debts.amount.toFixed(2)}</span>
                                    <label className="font-normal text-[15.8px] text-text-third" htmlFor="">Remaining:</label>
                                    <span className="font-semibold text-text text-[15.7px]">{debts.remaining.toFixed(2)}</span>
                                    <label className="font-normal text-[15.8px] text-text-third" htmlFor="">city:</label>
                                    <span className="font-semibold text-text text-[15.7px]">{debts.city}</span>
                                    <label className="font-normal text-[15.8px] text-text-third" htmlFor="">Date Created:</label>
                                    <span className="font-semibold text-text text-[15.7px]">{new Date(debts.dateLent).toDateString()}</span>
                                    <label className="font-normal text-[15.8px] text-text-third" htmlFor="">Deadline:</label>
                                    <span className="font-semibold text-text text-[15.7px]">{new Date(debts.dueDate).toDateString()}</span>
                                    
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
                                      onClick={() => handlePaidAll(debts.remaining)}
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
                                    Previous Deadline: {timeDiff(debts.dateLent, debts.dueDate)}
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
                                    onClick={() => AddingPayment(debts._id)}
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
                      {expandeDebtId === debts._id && (
                          <tr className="">
                            <td
                              colSpan="9"
                              className={`  pt-4 pb-5 rounded-b-3xl p-2  ${debts.debtsHistory.length === 0 ? "bg-transparent" : "" }`}
                            >
                              {debts.debtsHistory.length > 0 ? (
                                <div className="flex flex-col gap-2">
                                <h3 className="text-text font-semibold mb-2 ml-1.5 text-[17px] flex gap-3 items-center  pb- w-fit">
                                  Debts History <button className=" flex items-center justify-center size-5 text-sm  bg-invert text-invert-text rounded-3xl font-semibold"> {debts.debtsHistory.length} </button>
                                </h3>
  
                                {/* Mini table */}
                                <table className="w-full  table-auto  ">
                                  <thead className=" w-full text-text-third bg-secondary/ font-light    ">
                                    <th className=" py-2 px-2.5   text-left ">Date Taken</th>
                                    <th className=" py-2 px-2.5   text-left ">Time Taken</th>
                                    <th className=" py-2 px-2.5   text-left">Amount Taken</th>
                                    <th className=" py-2 px-2.5   text-left ">Why</th>
                                    <th className=" py-2 px-2.5   text-left ">DeadLine</th>
                                  </thead>
  
                                  <tbody>
                                    {(debts.debtsHistory || []).map((history, i) => (
                                      <>
                                      <tr key={i} className="text-text ">
                                      <td className="font-semibold py-1.5">
                                        <div className="p-3 rounded-l-2xl bg-indigo-400/4">{history.dateTake}</div>
                                      </td>
                                      <td className="font-semibold py-1.5">
                                        <div className="p-3  bg-indigo-400/4">{history.timeTaken}</div>
                                      </td>
                                      <td className="font-semibold py-1.5">
                                        <div className="p-3  bg-indigo-400/4">{history.amountTaken}$</div>
                                      </td>
                                      <td className="font-semibold py-1.5">
                                        <div className="p-3  bg-indigo-400/4">{history.whyTaken}</div>
                                      </td>
                                      <td className="font-semibold py-1.5">
                                        <div className="p-3 rounded-r-2xl bg-indigo-400/4">{history.newDeadline}</div>
                                      </td>
                                    </tr>
                                      
                                      </>
                                    ))}
                                  </tbody>
                                </table>
                                <tr>
                                  <td className=" text-text flex gap-3  pb-4 pl-3">
                                    <span className=" font-bold text-text">Total:</span> <button className=" flex items-center justify-center wp-1 px-1.5 rounded-3xl font-semibold bg-invert text-invert-text text-sm">{(debts.debtsHistory || []).reduce((acc,curr) => acc + Number(curr.amountTaken),0)}$</button>
                                  </td>
                                </tr>
                              </div>
                              ) : (
                                <div className="flex flex-col gap-2">
                                  <div className="flex items-center gap-2">
                                    <AlertTriangle className=" size-5 text-indigo-200"/>
                                    <h1 className=" font-semibold text-text/90 text-[17px]">Ther's no history !</h1>
                                  </div>
                                  <p className="text-text-third text-sm w-80  text-[14.8px]">Sir the's no additional debts so the debtor have no additional debts</p>
                                </div>
                              )}
                            </td>
                            
                          </tr>
                        )}
                        </>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className=" w-full h-130 flex flex-col items-center justify-center gap-3 ">
          <FileQuestionMark className=" size-12  rounded-2xl text-text-third/50  " />
          <span className=" text-text-third/70 font-semibold text-lg ">No debts found.</span>
          <button
          onClick={() => setCraeteDiv(!craeteDiv)}
          className=" py-[4.5px] text-[14.5px] cursor-pointer hover:scale-105 transition-all ease-in-out active:scale-95 px-3 bg-ui-color  text-ui-color-text rounded-3xl font-semibold flex items-center gap-2 drop-shadow-xl drop-shadow-ui-color/10 "
        >
          Create
          <div className=" h-3 bg-[#3832713f] rounded-3xl w-1.5"></div>
          <Plus className=" text-ui-color-text size-6.5 bg-secondary/11 p-1 rounded-3xl" />
        </button>
        </div>
      )}
      {visibleCount < filteringData.length && (
        <div className="flex justify-center mt-6 ">
          <button
            onClick={handleLoadMore}
            className={`px-5 py-2 bg-secondary text-text rounded-3xl cursor-pointer font-semibold hover:scale-105 transition-all duration-200 `}
          >
            Load More
          </button>
        </div>
      )}
    </div>
    </>
  );
};

export default Debtors;
