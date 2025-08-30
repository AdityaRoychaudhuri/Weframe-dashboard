import React from 'react'
import { Card, CardTitle } from './ui/card'
import Image from 'next/image'
import { Separator } from './ui/separator'
import ColourLabels from './ColourLabels'

const KeyInsights = () => {
  return (
    <Card className='w-full h-full max-h-[282px] max-w-[386px]'>
        <div className='mx-4 space-y-4'>
            <CardTitle className='mb-6'>Key Insights & feedback</CardTitle>
            <div className="flex items-center justify-between">
                <div className="text-3xl font-bold flex flex-col">
                    10%
                    <p className='text-sm font-medium text-[#475467]'>
                    Sales Growth
                    </p>
                </div>
            
                <div className="flex flex-col items-center space-y-1">
                    <Image
                        src={"/achiever.png"}
                        alt='top-achiever'
                        width={36}
                        height={36}
                    />
                    <ColourLabels
                        text='Top Performer'
                        variant='top'
                    />
                </div>
            </div>
            <Separator className='w-full mx-auto'/>
        </div>        

        <div className='mx-4 mt-2 px-4 py-2 bg-[#F6F7FB] rounded-md space-y-1.5'>
            <h3 className='font-semibold text-sm w-fit'>
                Feedbacks
            </h3>
            <div className='flex items-start gap-1'>
                <div className='flex items-start pt-1'>
                    <span className="w-2.5 h-2.5 rounded-full bg-gray-300"></span>
                </div>
                <div className='flex items-start'>
                    <p className='font-medium text-xs'>
                        Franchisees are requesting more detailed training materials.
                    </p>
                </div>
            </div>
        </div>
    </Card>
  )
}

export default KeyInsights