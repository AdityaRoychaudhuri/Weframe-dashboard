import React from 'react'
import { Card, CardTitle } from './ui/card'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { TrendingUp } from 'lucide-react'


const FranchiseOnboard = () => {
  return (
    <Card className='w-full h-full max-h-[284px] max-w-[386px]'>
        <div className='mx-4 space-y-4'>
            <CardTitle>Total Franchise Onboard</CardTitle>
            <div className="flex items-center justify-between">
            <div className="text-3xl font-bold flex items-center gap-4">
                14
                <div className="w-[66px] h-[24px] flex items-center border-2 border-[#079455] text-sm font-medium text-[#079455] bg-white rounded-full px-1">
                    <TrendingUp className="w-3.5 h-3.5 mr-1" /> 7.4%
                </div>
            </div>
            <div className="flex items-center gap-2">
                {/* Avatars */}
                <div className="flex -space-x-2">
                    <Avatar className="w-7 h-7 border-2 border-white">
                        <AvatarImage src="https://randomuser.me/api/portraits/women/1.jpg" />
                        <AvatarFallback>U1</AvatarFallback>
                    </Avatar>
                    <Avatar className="w-7 h-7 border-2 border-white">
                        <AvatarImage src="https://randomuser.me/api/portraits/men/2.jpg" />
                        <AvatarFallback>U2</AvatarFallback>
                    </Avatar>
                    <Avatar className="w-7 h-7 border-2 border-white">
                        <AvatarImage src="https://randomuser.me/api/portraits/men/3.jpg" />
                        <AvatarFallback>U3</AvatarFallback>
                    </Avatar>
                    <Avatar className="w-7 h-7 border-2 border-white">
                        <AvatarImage src="https://randomuser.me/api/portraits/women/4.jpg" />
                        <AvatarFallback>U4</AvatarFallback>
                    </Avatar>
                    <Avatar className="w-7 h-7 border-2 border-white">
                        <AvatarImage src="https://randomuser.me/api/portraits/women/4.jpg" />
                        <AvatarFallback>U4</AvatarFallback>
                    </Avatar>
                    <div className="w-7 h-7 flex items-center justify-center rounded-full bg-gray-200 text-xs font-medium border-2 border-white">
                        +7
                    </div>
                </div>
            </div>
            </div>
        </div>
        <div className='mx-4'>
            <div className="flex w-[338px] h-[12px] rounded-full overflow-hidden gap-2">
                <div className="bg-[#1F7EAA] w-[100px] rounded-full"></div>
                <div className="bg-[#2FBDFF] w-[76px] rounded-full"></div>
                <div className="bg-[#97DEFF] w-[146px] rounded-full"></div>
            </div>
        </div>

        <div className='mx-4'>
            <div className='space-y-4'>
                <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#1F7EAA]"></span>
                        <span className='text-[#475467] text-sm font-medium'>Stage 1 (Initial Enquiry)</span>
                    </div>
                    <div className='font-semibold text-lg text-[#1C222B]'>
                        02
                    </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#2FBDFF]"></span>
                        <span className='text-[#475467] text-sm font-medium'>Stage 2 (Document Submission)</span>
                    </div>
                   <div className='font-semibold text-lg text-[#1C222B]'>
                        07
                    </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#97DEFF]"></span>
                         <span className='text-[#475467] text-sm font-medium'>Stage 3 (Training)</span>
                    </div>
                    <div className='font-semibold text-lg text-[#1C222B]'>
                        05
                    </div>
                </div>
            </div>
        </div>

        

    </Card>
  )
}

export default FranchiseOnboard