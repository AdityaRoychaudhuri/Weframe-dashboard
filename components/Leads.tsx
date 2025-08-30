import React from 'react'
import Image from 'next/image'


type lead = {
    name: string,
    avatar: string,
    stage: string
}

type Leads = {
    leads: lead[]
}

const Leads = ({ leads } : Leads) => {
  return (
    <div className="w-full h-full max-w-[386px] max-h-[282px] border border-[#EAECF0] bg-white rounded-lg shadow-sm p-4 space-y-6">
      <h2 className="text-base font-semibold">Prospect Leads</h2>

      <div className="space-y-4">
        {leads.map((lead, index) => (
          <div
            key={index}
            className="h-[56px] max-h-[56px] flex items-center justify-between bg-gray-100 rounded-md px-3 py-2"
          >
            <div className="flex items-center gap-3">
              <Image
                src={lead.avatar}
                alt={lead.name}
                width={32}
                height={32}
                className="rounded-full"
              />
              <span className="font-medium text-sm">{lead.name}</span>
            </div>

            <span className="text-xs text-gray-500">
              Stage: {lead.stage}
            </span>
          </div>
        ))}
      </div>
    </div>

  )
}

export default Leads