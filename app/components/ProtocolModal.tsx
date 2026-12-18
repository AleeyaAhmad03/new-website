"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

type Protocol = {
  value: string;
  description: string;
  title: string;
  duration: string;
  entryCriteria: string[];
  clinicalTeam: string[];
  careJourney: string[];
  escalationPathways: string[];
  clinicalTarget: string[];
  successMetrics: string[];
  liveEvidence: string[];
};

type ProtocolModalProps = {
  protocol: Protocol | null;
  onClose: () => void;
};


export default function ProtocolModal({
  protocol,
  onClose,
}: ProtocolModalProps) {

  return (
    <AnimatePresence>
      {protocol && (
        <motion.div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 backdrop-blur-sm p-6"
          initial={{opacity: 0,}}
          animate={{opacity: 1,}}
          exit={{opacity: 0,}}
          onClick={onClose}>

        <motion.div
            initial={{opacity: 0, scale: 0.95, y: 30,}}
            animate={{opacity: 1, scale: 1, y: 0,}}
            exit={{opacity: 0, scale: 0.95, y: 30,}}
            transition={{ duration: 0.35,}}
            onClick={(e)=>e.stopPropagation()}

            className="relative h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl bg-white shadow-2xl">

{/* Close Button */}

    <button onClick={onClose}
        className="absolute right-6 top-6 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-xl hover:bg-gray-200">
              ✕
    </button>

{/* Header */}

    <div className="px-10 pt-12">
        <h2 className="text-center text-3xl font-extrabold tracking-tight text-[#58A6FF]">
                {protocol.title}
        </h2>
    </div>

{/* Accordion Content */}

    <div className="space-y-5 p-10">

{/* Duration */}

    <Accordion title="Programme Duration"
        defaultOpen>

    <span className="inline-flex rounded-full border border-gray-200 bg-gray-50 px-5 py-2 text-sm font-medium text-gray-700">
        {protocol.duration}
    </span>
    </Accordion>

{/* Clinical Target */}

    <Accordion title="Clinical Target">
    <div className="flex flex-wrap gap-3">
        {protocol.clinicalTarget.map((item)=>(
    <span key={item}
        className="rounded-full border border-gray-200 bg-gray-50 px-5 py-2 text-sm font-medium text-gray-700">
            {item}
    </span>
        ))}
    </div>
    </Accordion>

{/* Entry Criteria */}

    <Accordion title="Entry Criteria">
        <TagList
            items={protocol.entryCriteria}
        />
    </Accordion>

{/* Care Journey */}

    <Accordion title="Care Journey">

    <div className="space-y-3">
        {protocol.careJourney.map((step,index)=>(
    
    <div key={step} 

        className="rounded-xl border border-gray-200 bg-gray-50 px-5 py-3 text-sm text-gray-700">

        <span className="text-gray-700">
            {index + 1}.
        </span>
            {" "}

            {step}

    </div>
        ))}

    </div>
    </Accordion>

{/* Clinical Team */}

    <Accordion title="Clinical Team">
        <TagList items={protocol.clinicalTeam} />
    </Accordion>

{/* Escalation Pathway */}

    <Accordion title="Escalation Pathway">
        <TagList items={protocol.escalationPathways} />
    </Accordion>

{/* Outcome Targets */}

    <Accordion title="Outcome Targets">
        <TagList items={protocol.successMetrics} />
    </Accordion>

{/* Live Evidence */}

    <Accordion title="Live Evidence">
        <TagList items={protocol.liveEvidence} />
    </Accordion>

        </div>

    </motion.div>

    </motion.div>

      )}

    </AnimatePresence>
  );
}

{/*Accordion Component*/}

function Accordion({
  title,
  children,
  defaultOpen = false,
}:{

  title:string;
  children:React.ReactNode;
  defaultOpen?:boolean;
}){

const [open,setOpen] = useState(defaultOpen);

  return (

    <div className="overflow-hidden rounded-2xl border border-blue-200 bg-linear-to-b from-blue-50/60 to-white shadow-[0_1px_2px_rgba(0,0,0,0.03),0_18px_36px_-24px_rgba(37,99,235,0.25)]">
    <button

        onClick={()=>setOpen(!open)}

        className="flex w-full items-center justify-between px-8 py-6 text-left">

    <h3
        className="text-sm font-sm uppercase tracking-wider text-primary"
    >
        {title}
    </h3>

    <span
        className="text-lg text-primary"
    >
        {open ? "▼" : "▶"}
    </span>

    </button>

    <AnimatePresence>

    {open && (

        <motion.div
            initial={{height:0, opacity:0,}}
            animate={{height:"auto", opacity:1,}}
            exit={{height:0, opacity:0,}}
            transition={{duration:0.25,}}

            className="overflow-hidden">

        <div className="border-t border-blue-100 px-8 py-6 leading-7 text-gray-600">
            {children}
        </div>

    </motion.div>

    )}

    </AnimatePresence>
    </div>

  );

}

{/* Tag List Component */}

function TagList({
  items,
}:{
  items:string[];
}){

  return (
    <div className="flex flex-wrap gap-3">

      {items.map((item)=>(

        <span key={item}

          className="rounded-full border border-gray-200 bg-gray-50 px-5 py-2 text-sm font-medium text-gray-700"
        >
          {item}

        </span>

      ))}
    </div>

  );

}