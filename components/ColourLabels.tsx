import React from 'react'

type label = {
    text: string,
    variant: "legal" | "vendors" | "tech" | "financial" | "top"
    className?: string
}

const colors = {
  legal: "text-[#175CD3] border-[#B2DDFF] bg-[#EFF8FF]",
  vendors: "text-[#067647] border-[#ABEFC6] bg-[#ECFDF3]",
  tech: "text-[#B93815] border-[#F9DBAF] bg-[#FEF6EE]",
  financial: "text-[#C11574] border-[#FCCEEE] bg-[#FDF2FA]",
  top: "text-[#279DD4] border-[#BAE9FF] bg-[#D5F2FF]/50"
};
 

export default function ColourLabels({ text, variant, className }: label){

  return (
    <span
      className={`items-center px-3 py-1 rounded-full text-xs font-medium border-1 ${colors[variant]} ${className}`}
    >
      {text}
    </span>

  )
}
