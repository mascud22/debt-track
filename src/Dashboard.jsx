import { ChatBubbleBottomCenterIcon, ChatBubbleBottomCenterTextIcon, MegaphoneIcon } from '@heroicons/react/16/solid';
import { Half1Icon, Half2Icon } from '@radix-ui/react-icons'
import axios from 'axios';
import { AlertCircle, BadgeMinus, Check, CircleCheckBig, CircleDotDashedIcon, ClockAlert, DollarSign, HandCoins, Info, MessageCircleQuestionIcon, MoveUp, PersonStandingIcon, Rotate3D, UserCheck2, UserRoundX, Wallet } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { data } from 'react-router-dom';

const Dashboard = () => {
  
  // here is we create a usestate we can store our data api
  const [Debt, setDebt] = useState([]);
  // here we are fetching the api debts
  const fetchDebts = async () => {
       try {
         const { data } = await axios.get("http://localhost:5000/debt");
         setDebt(data)
       } catch (err) {
         alert(err)
       }
       
    }
    // here we are calling the usseefect so we dont need to make refressh
    useEffect(() => {
      fetchDebts();
    },[])
    console.log(data)
    // so here we do the total of the debtors how many they are 
    const allDebts = Debt.length;
    // here we need to create the overdue debtors thta reach their deadline
    const today = new Date()
    const tenDaysLater = new Date()
    tenDaysLater.setDate(today.getDate() + 10)
      const overDue = Debt.filter((debt) => {
        const due = new Date(debt.dueDate);
        return due <= today && Number(debt.remaining) > 0 && debt.status !== "Paid"
      }).splice(0,3)
      const dueSoon = Debt.filter((debt) => {
        const due = new Date(debt.dueDate);
        return due <= tenDaysLater && Number(debt.remaining) > 0 && debt.status !== "Paid"
      }).splice(0,3)
    
    // here we implement the total of debtors who paid
    const paidDebtors = Debt.filter((pay) => pay.status === "Paid").length
    // so lets create the pending debtors
    const pendingDebtors = Debt.filter((pen) => pen.status === "Pending").length
    // so lets go to the partial
    const partialDebtors = Debt.filter((part) => part.status === "Partial").length
    // now lets create total amount debtors lent 
    const totalAmount = Debt.reduce((acc,curr) => {
      return acc + curr.amount
    },0)
    // so lets go all payment total happen
    const paymentHappen = Debt.reduce((acc,curr) => {
      return acc + curr.payment.reduce((acc,curr) => acc + curr.paidedAmount,0)
    },0)
    // so lets go to jumb reminder
    const remindedDebts = Debt.reduce((acc,curr) => {
      return  acc + curr.remaining
    },0)
    // so lets jump in to the recoveries
    const recoveries = totalAmount > 0 ? ((paymentHappen / totalAmount) * 100).toFixed(1) : 0
    // let go to the average debts amount
    const averageDebts = allDebts > 0 ? ((totalAmount / allDebts) * 100).toFixed(2) : 0
    
    const paymentFile = Debt.filter((pay) => {
     return  pay.payment.length > 0
    })

  

  return (
    <>
      <div className=" w-full h-fit flex items-center gap-2">
        <h1 className=" text-text text-[21px]  font-semibold  flex items-center gap-3 mb-4 mt-3 ml-5 ">
          Dashboard
        </h1>
        <div className=" flex items-center gap-3 ml-3">
          <label className=" text-text-third font-semibold " htmlFor="">
            All Debts
          </label>
          <button className=" flex items-center py-0.5  rounded-3xl  px-2.5 bg-blue-400 text-blue-100 font-semibold">
            {allDebts}
          </button>
        </div>
        <div className=" flex items-center gap-3 ml-3">
          <label className=" text-text-third font-semibold " htmlFor="">
            Over Due
          </label>
          <button className=" flex items-center py-0.5  rounded-3xl  px-2.5 bg-red-400 text-red-50 font-semibold">
            {overDue.length}
          </button>
        </div>
        <div className=" flex items-center gap-3 ml-3">
          <label className=" text-text-third font-semibold " htmlFor="">
            Paided
          </label>
          <button className=" flex items-center py-0.5  rounded-3xl  px-2.5 bg-paid text-paid-text font-semibold">
            {paidDebtors}
          </button>
        </div>
        <div className=" flex items-center gap-3 ml-3">
          <label className=" text-text-third font-semibold " htmlFor="">
            Pending
          </label>
          <button className=" flex items-center py-0.5  rounded-3xl  px-2.5 bg-pending text-pending-text font-semibold">
            {pendingDebtors}
          </button>
        </div>
        <div className=" flex items-center gap-3 ml-3">
          <label className=" text-text-third font-semibold " htmlFor="">
            Partial
          </label>
          <button className=" flex items-center py-0.5  rounded-3xl  px-2.5 bg-partial text-partial-text font-semibold">
            {partialDebtors}
          </button>
        </div>
        <div className=" flex items-center gap-3 ml-3">
          <label className=" text-text-third font-semibold " htmlFor="">
            Need Reminder Again
          </label>
          <button className=" flex items-center py-0.5  rounded-3xl  px-2.5 bg-ui-color text-ui-color-text font-semibold">
            8
          </button>
        </div>
      </div>
      <div className=" flex-1 bg-secondary/30 p-2 flex flex-col  items-start h-167  gap-3  rounded-3xl ">
        <div className="  w-full h-full flex-2 rounded-3xl ">
          <div className='flex items-center w-full h-fit gap-3 justify-between bg-third/10 rounded-3xl'>

  <div className='w-fit h-fit bg-third/ rounded-3xl p-4'>
    <span className='text-lg font-semibold text-text flex items-center gap-2 ml-2 mb-1'>
      <MegaphoneIcon className='size-7' /> Financial Overview
    </span>
    {/* <p className='text-text-third w-60 truncate ml-2'>Total capital distributed and repayments received.</p>
    <p className='text-text-third w-40 truncate ml-2'>Clear summary of current lending activity.</p> */}
    <div className='mt-3 flex items-start ml-2 w-fit gap-4 pt-3 border-t-2 border-t-secondary/40'>
      <div className='flex flex-col w-fit gap-2 '>
        <span className='text-text-third ml-1 font-semibold text-sm'>Total Amount</span>
        <button className='py-1 px-3 bg-secondary/40 w-full text-left text-blue-400 rounded-3xl font-semibold text-2xl'>{totalAmount}$</button>
      </div>
      <div className='flex flex-col w-fit gap-2'>
        <span className='text-text-third ml-1 font-semibold text-sm'>All Debtors</span>
        <button className='py-1 px-3 bg-secondary/40 w-full text-left text-text rounded-3xl font-semibold text-2xl'>{allDebts}</button>
      </div>
    </div>
  </div>

  <div className='w-fit h-fit bg-third/ rounded-3xl p-4'>
    <span className='text-lg font-semibold text-text flex items-center gap-2 ml-2 mb-1'>
      <CircleDotDashedIcon className='size-7' /> Payment Status
    </span>
    <p className='text-text-third w-60 truncate ml-2'>Overview of payments received and overdue balances.</p>
    <p className='text-text-third w-40 truncate ml-2'>Helps track financial compliance efficiently.</p>
    <div className='mt-3 flex items-start ml-2 w-fit gap-4 pt-3 border-t-2 border-t-secondary/40'>
      <div className='flex flex-col w-fit gap-2 '>
        <span className='text-text-third ml-1 font-semibold text-sm'>Payments Received</span>
        <button className='py-1 px-3 bg-secondary/40 w-full text-left text-paid rounded-3xl font-semibold text-2xl'>{paymentHappen}$</button>
      </div>
      <div className='flex flex-col w-fit gap-2'>
        <span className='text-text-third ml-1 font-semibold text-sm'>Overdue</span>
        <button className='py-1 px-3 bg-secondary/40 w-full text-left text-pending/80 rounded-3xl font-semibold text-2xl'>{overDue.length}</button>
      </div>
    </div>
  </div>

  <div className='w-fit h-fit bg-third/ rounded-3xl p-4'>
    <span className='text-lg font-semibold text-text flex items-center gap-2 ml-2'>
      <CircleCheckBig className='size-7' /> Performance Insights
    </span>
    <p className='text-text-third w-60 truncate ml-2'>Detailed summary of reminders and collection performance.</p>
    <p className='text-text-third w-40 truncate ml-2'>Identifies key successes in repayment tracking.</p>
    <div className='mt-3 flex items-start ml-2 w-fit gap-4 pt-3 border-t-2 border-t-secondary/40'>
      <div className='flex flex-col w-fit gap-2 '>
        <span className='text-text-third ml-1 font-semibold text-sm'>Reminded</span>
        <button className='py-1 px-3 bg-secondary/40 w-full text-left text-indigo-400 rounded-3xl font-semibold text-2xl'>{remindedDebts}$</button>
      </div>
      <div className='flex flex-col w-fit gap-2'>
        <span className='text-text-third ml-1 font-semibold text-sm'>Recoveries</span>
        <button className='py-1 px-3 bg-secondary/40 w-full text-left text-ui-color/60 rounded-3xl font-semibold text-2xl'> {recoveries}% </button>
      </div>
    </div>
  </div>

  <div className='w-fit h-fit bg-third/ rounded-3xl p-4'>
    <span className='text-lg font-semibold text-text flex items-center gap-2 ml-2'>
      <ChatBubbleBottomCenterIcon className='size-7' /> Engagement
    </span>
    <p className='text-text-third w-60 truncate ml-2'>Track upcoming payments and client interactions.</p>
    <p className='text-text-third w-40 truncate ml-2'>Ensures proactive engagement with debtors.</p>
    <div className='mt-3 flex items-start ml-2 w-fit gap-4 pt-3 border-t-2 border-t-secondary/40'>
      <div className='flex flex-col w-fit gap-2 '>
        <span className='text-text-third ml-1 font-semibold text-sm'>Due Soon</span>
        <button className='py-1 px-3 bg-secondary/40 w-full text-left text-text rounded-3xl font-semibold text-2xl'>{dueSoon.length}</button>
      </div>
      <div className='flex flex-col w-fit gap-2'>
        <span className='text-text-third ml-1 font-semibold text-sm'>Average Debt Amount</span>
        <button className='py-1 px-3 bg-secondary/40 w-full text-left text-red-400 rounded-3xl font-semibold text-2xl'>{averageDebts}%</button>
      </div>
    </div>
  </div>

</div>

  </div>
  <div className=' w-full h-110 flex items-center gap-3 rounded-3xl'>
    <div className=' flex-2 flex items-center gap-2 bg-third/20 rounded-3xl h-full p-3'>
      <div className=' flex flex-col gap-1 w-full'>
        <h1 className=' font-semibold text-text text-lg'>Key Matrics</h1>
        <div className=' w-full flex items-center p-2 text-text h-10 bg-third/ rounded-2xl mt-5  gap-3'>
          <Rotate3D className=' size-7'/>
          <h2 className=" font-semibold ">Recovery Rate</h2>
          <div className=' flex-1'></div>
          <button className=' h-full bg-invert text-invert-text px-2 rounded-xl font-semibold'>{recoveries}%</button>
        </div>
        <div className=' w-full flex items-center p-2 text-text h-10 bg-third/ rounded-xl mt-5  gap-3'>
          <ClockAlert className=' size-7'/>
          <h2 className=" font-semibold ">Over Due Rate</h2>
          <div className=' flex-1'></div>
          <button className=' h-full bg-invert text-invert-text px-2 rounded-xl font-semibold'>{recoveries}%</button>
        </div>
        <div className='w-full flex items-center p-2 text-text h-10 bg-third/ rounded-xl mt-5  gap-3'>
          <Half2Icon className=' size-7'/>
          <h2 className=" font-semibold ">Partial Rate</h2>
          <div className=' flex-1'></div>
          <button className=' h-full bg-invert text-invert-text px-2 rounded-xl font-semibold'>10.4%</button>
        </div>
        <div className='w-full flex items-center p-2 text-text h-10 bg-third/ rounded-xl mt-5  gap-3'>
          <HandCoins className=' size-7'/>
          <h2 className=" font-semibold ">Average Payment</h2>
          <div className=' flex-1'></div>
          <button className=' h-full bg-invert text-invert-text px-2 rounded-xl font-semibold'>33.2%</button>
        </div>
        <div className='w-full flex items-center p-2 text-text h-10 bg-third/ rounded-xl mt-5  gap-3'>
          <Check className=' size-7'/>
          <h2 className=" font-semibold ">Completion Rate</h2>
          <div className=' flex-1'></div>
          <button className=' h-full bg-invert text-invert-text px-2 rounded-xl font-semibold'>2.5%</button>
        </div>
        <div className=' w-full flex items-center p-2 text-text h-10 bg-third/ rounded-xl mt-5  gap-3'>
          <DollarSign className=' size-7'/>
          <h2 className=" font-semibold ">Paid Rate</h2>
          <div className=' flex-1'></div>
          <button className=' h-full bg-invert text-invert-text px-2 rounded-xl font-semibold'>22.8%</button>
        </div>
      </div>
      <div className=' w-full h-full'>
        <h1 className=' font-semibold text-text text-lg mb-4.5'>Pie Chart</h1>
        <div className='w-full h-92.5 bg-third/50 rounded-3xl animate-pulse '>

        </div>
      </div>
    </div>
    <div className='flex-1 bg-third/20 rounded-3xl h-full flex flex-col gap-3 p-4 py-6'>
  {dueSoon.length !== 0 ? (
    <>
      <h1 className='text-text font-semibold mb-3'>Top 3 Upcoming Payments</h1>
      <div className='flex item-center gap-3 flex-col'>
        {dueSoon.map((over, index) => (
          <div className="flex item-center gap-3" key={index}>
            <div className="size-10 bg-third rounded-3xl"></div>
            <div className="flex flex-col">
              <span className="text-text font-semibold">{over.name}</span>
              <span className="text-text-third text-sm font-normal">{over.city}</span>
            </div>
            <div className='flex-1'></div>
            <button className='size-10 flex items-center justify-center font-semibold bg-ui-color text-ui-color-text rounded-3xl scale-75 hover:scale-77 transition-all ease-in-out  cursor-pointer'>
              <ChatBubbleBottomCenterTextIcon className=' size-5 '/>
            </button>
          </div>
        ))}
      </div>
    </>
  ) : (
    <div className="w-full h-130 flex flex-col items-center justify-center gap-3">
      <AlertCircle className="size-12 text-text-third/50" />
      <span className="text-text-third/70 font-semibold text-lg">
        No upcoming Payments.
      </span>
    </div>
  )}

  {/* <h1 className='text-text font-semibold mt-3'>Top 3 Highest Paying Clients</h1> */}
 {paymentFile.length !== 0 ? (
    <>
      <h1 className='text-text font-semibold mb-3'>Top 3 Paided Payments</h1>
      <div className='flex item-center gap-3 flex-col'>
        {paymentFile.map((pay, index) => (
          <div className="flex item-center gap-3" key={index}>
            <div className="size-10 bg-third rounded-3xl"></div>
            <div className="flex flex-col">
              <span className="text-text font-semibold">{pay.name}</span>
              <span className="text-text-third text-sm font-normal">{pay.city}</span>
            </div>
            <div className='flex-1'></div>
            <button className='size-10 flex items-center justify-center font-semibold bg-ui-color text-ui-color-text rounded-3xl scale-75 hpay:scale-77 transition-all ease-in-out  cursor-pointer'>
              <ChatBubbleBottomCenterTextIcon className=' size-5 '/>
            </button>
          </div>
        ))}
      </div>
    </>
  ) : (
    <div className="w-full h-130 flex flex-col items-center justify-center gap-3">
      <AlertCircle className="size-12 text-text-third/50" />
      <span className="text-text-third/70 font-semibold text-lg">
        No upcoming Payments.
      </span>
    </div>
  )}
</div>

        </div>
      </div>
    </>
  );
}

export default Dashboard