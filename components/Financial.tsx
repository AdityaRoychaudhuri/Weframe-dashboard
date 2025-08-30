import React from 'react'
import { Card, CardTitle } from './ui/card'
import { Separator } from './ui/separator'
import { TrendingUp } from 'lucide-react'

const Financial = () => {
  return (
    <Card className='w-full h-full max-w-[386px] max-h-[282px]'>
        <div className='mx-4 space-y-4'>
            <CardTitle>Financial Wellbeing</CardTitle>
            <div className="flex items-center justify-between">
            <div className="text-3xl font-bold flex flex-col">
                20
                <p className='text-sm font-medium text-[#475467]'>
                Total Franchisees
            </p>
            </div>
            
            <div className="w-[66px] h-[24px] flex items-center border-2 border-[#079455] text-sm font-medium text-[#079455] bg-white rounded-full px-1">
                <TrendingUp className="w-3.5 h-3.5 mr-1" /> 2.1%
            </div>
            </div>
            <Separator className='w-full mx-auto'/>
        </div>        

        <div className='flex items-center justify-between w-full px-4'>
            <div className="flex-1 h-[102px] px-4 py-2 bg-[#F6F7FB] text-center rounded-md mr-2">
                <p className="text-sm text-[#455468] mb-2">Target</p>
                <p className="font-semibold text-xl mt-5">$500,000</p>
            </div>
            <div className="flex-1 h-[102px] px-4 py-2 bg-[#F6F7FB] text-center rounded-md ml-2">
                <p className="text-sm text-[#455468] mb-2">Current</p>
                <p className="font-semibold text-xl mt-5">$450,000</p>
            </div>
        </div>
    </Card>
  )
}

export default Financial