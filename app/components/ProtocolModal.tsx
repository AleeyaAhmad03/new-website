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
        <motion.div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#141B2D]/70 p-6 backdrop-blur-sm"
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

            className="relative h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl bg-[#F4F1EA] shadow-2xl">

{/* Close Button */}

    <button onClick={onClose}
        className="absolute right-6 top-6 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#141B2D]/10 text-xl text-[#141B2D] transition-colors hover:bg-[#FF5A4E]/20">
              ✕
    </button>

{/* Header */}

    <div className="px-10 pt-12">
        <h2 className="text-center text-3xl font-extrabold tracking-tight text-[#141B2D]">
                {protocol.title}
        </h2>
    </div>

{/* Accordion Content */}

    <div className="space-y-5 p-10">

{/* Duration */}

    <Accordion title="Programme Duration"
        defaultOpen>

    <span className="inline-flex rounded-full border border-[#141B2D]/10 bg-white/70 px-5 py-2 text-sm font-medium text-[#141B2D]/80">
        {protocol.duration}
    </span>
    </Accordion>

{/* Clinical Target */}

    <Accordion title="Clinical Target">
    <div className="flex flex-wrap gap-3">
        {protocol.clinicalTarget.map((item)=>(
    <span key={item}
        className="rounded-full border border-[#141B2D]/10 bg-white/70 px-5 py-2 text-sm font-medium text-[#141B2D]/80">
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

        className="rounded-xl border border-[#141B2D]/10 bg-white/70 px-5 py-3 text-sm text-[#141B2D]/80">

        <span className="text-[#FF5A4E]">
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

    <div className="overflow-hidden rounded-2xl border border-[#141B2D]/10 bg-linear-to-b from-white to-[#F4F1EA] shadow-[0_1px_2px_rgba(20,27,45,0.03),0_18px_36px_-24px_rgba(20,27,45,0.16)]">
    <button

        onClick={()=>setOpen(!open)}

        className="flex w-full items-center justify-between px-8 py-6 text-left">

    <h3
        className="text-sm font-semibold uppercase tracking-wider text-[#141B2D]"
    >
        {title}
    </h3>

    <span
        className="text-lg text-[#FF5A4E]"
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

        <div className="border-t border-[#141B2D]/10 px-8 py-6 leading-7 text-[#141B2D]/75">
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

          className="rounded-full border border-[#141B2D]/10 bg-white/70 px-5 py-2 text-sm font-medium text-[#141B2D]/80"
        >
          {item}

        </span>

      ))}
    </div>

  );

}