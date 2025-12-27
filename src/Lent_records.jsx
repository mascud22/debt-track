import { ChatBubbleBottomCenterIcon, ChatBubbleBottomCenterTextIcon, CheckBadgeIcon, CheckCircleIcon, CheckIcon, MegaphoneIcon, PhoneIcon } from '@heroicons/react/16/solid'
import { Megaphone, MessageCircle, Phone, Info, CheckCircle, LucideMailOpen } from 'lucide-react'
import React from 'react'

const Lent_records = () => {
  const reminders = [
    {
      name: 'Farhan Hassan Ali',
      district: 'Dharkenley',
      phone: '0613243456',
      remaining: 200,
      due: '2025-11-20',
      info: 'This debt is approaching its due date. Contact soon to avoid late payment.',
    },
    {
      name: 'Farhan Hassan Ali',
      district: 'Dharkenley',
      phone: '0613243456',
      remaining: 500,
      due: '2025-11-25',
      info: 'Partial payment made. Follow up for remaining balance.',
    },
    {
      name: 'Farhan Hassan Ali',
      district: 'Dharkenley',
      phone: '0613243456',
      remaining: 100,
      due: '2025-11-18',
      info: 'Overdue debt. Immediate contact recommended.',
    },
  ]

  return (
    <div className="flex-1 flex flex-col items-start h-182 p-5 gap-2 bg-gradient-to-bl from-indigo-300/10 to-next-prim/20 rounded-3xl shadow-sm">

      {/* Header */}
      <div className="flex items-center gap-2 mb-2">
        <MegaphoneIcon className="text-text size-10" />
        <h1 className="font-semibold text-text text-2xl">Reminders</h1>
      </div>
      <p className="text-text-third text-sm mb-4 w-110">
        Debts that are about to expire but the debtors were not contacted. Use this to easily manage warnings.
      </p>

      {/* Reminder Items */}
      {reminders.map((reminder, index) => (
        <div
          key={index}
          className="flex flex-col  gap-2 w-full border-b-2 border-b-third pb-2  transition-colors"
        >
          <div className="flex items-center gap-3">
            <div  className=' flex items-start gap-3'>
              <div className="w-12 h-12 bg-third rounded-3xl flex items-center justify-center shadow-sm">
                <MegaphoneIcon className="text-text/60 w-5 h-5" />
              </div>
  
              <div className="flex flex-col">
                <span className="font-semibold text-text text-base">{reminder.name}</span>
                <span className="text-text-third text-sm">{reminder.district} | {reminder.phone}</span>
                <span className="text-xs text-text-third mt-0.5 flex items-center gap-1">
                  <Info className="w-3.5 h-3.5 text-text-third" /> Due: {new Date(reminder.due).toLocaleDateString()}
                </span>
  
                {/* Progress Bar */}
                <div className="mt-1 w-28 h-2.5 bg-secondary rounded-full">
                  <div
                    className="h-2.5 rounded-full bg-ui-color"
                    style={{ width: `${Math.min(reminder.remaining / 10, 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>

            <div className="flex-1"></div>
            {/* <div className=' w-1 h-13 rounded-3xl bg-third'></div> */}

            {/* Buttons Group */}
             <div className=' flex items-center gap-2'>
              <button className=' p-2.5 bg-ui-color text-ui-color-text rounded-[18px] transition-all ease-in-out hover:scale-103 active:scale-97 cursor-pointer font-semibold text-sm'> <PhoneIcon className=' size-4'/> </button>
              <button className=' p-2.5 bg-pending text-pending-text rounded-[18px] transition-all ease-in-out hover:scale-103 active:scale-97 cursor-pointer font-semibold text-sm'> <LucideMailOpen className=' size-4'/> </button>
              <button className=' p-2 px-3 bg-paid text-paid-text rounded-[19px] transition-all ease-in-out hover:scale-103 active:scale-97 cursor-pointer font-semibold text-sm flex items-center gap-1'> <ChatBubbleBottomCenterTextIcon className=' size-4'/> <div className=' w-1 h-4 bg-secondary/10 rounded-3xl'></div> WhatsApp </button>
              <button className=' p-2 px-3 bg-invert text-invert-text rounded-[19px] transition-all ease-in-out hover:scale-103 active:scale-97 cursor-pointer font-semibold text-sm flex items-center gap-1'> <CheckIcon className=' size-4'/> <div className=' w-1 h-4 bg-secondary/10 rounded-3xl'></div> Done </button>
             </div>
          </div>

          {/* Small Info Paragraph */}
          {/* <p className="text-text-third/50 text-sm pl-16 w-100">{reminder.info}</p> */}
        </div>
      ))}
    </div>
  )
}

export default Lent_records
