"use client"
import React from 'react'
import { Card, CardTitle } from './ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from './ui/chart'
import { Check } from 'lucide-react'
import { Separator } from './ui/separator'
import { PieChart, Pie, Label } from 'recharts'

const chartConfig = {
    progress: {
        label: "Progress",
    },
    remaining: {
        label: "Remaining",
    }
}

type AccountProgress = {
    percent: number
}

export default function AccountProgress({ percent=80 }: AccountProgress) {
    
    const chartData = [
        {
            name: "progress",
            value: percent,
            fill: "#279DD4"
        },
        {
            name: "remaining",
            value: 100-percent,
            fill: "#EAECF0"
        }
    ]
    
  return (
    <Card className='h-full w-full max-h-[586] max-w-[316px] p-6 rounded-2xl'>
        {/* <CardContent className='w-full flex flex-col items-center space-y-4'> */}
            <CardTitle className='text-center'>Account Progress</CardTitle>
            {/* Pie chart */}
            {/* <div className='relative w-full h-full'> */}
                {/* <div className='items-center'> */}
                    <ChartContainer
                        config={chartConfig}
                        className='mx-auto h-[200px] w-[200px]'
                    >
                        <PieChart>
                            <ChartTooltip
                                cursor={false}
                                content={<ChartTooltipContent hideLabel/>}
                            />
                            <Pie
                                data={chartData}
                                dataKey="value"
                                nameKey="name"
                                innerRadius={60}
                                strokeWidth={5}
                                isAnimationActive={true}
                                startAngle={90}
                                endAngle={-270}
                                cornerRadius={5}
                            >
                                <Label
                                    content={({ viewBox }) => {
                                        if(viewBox && "cx" in viewBox && "cy" in viewBox){
                                            return (
                                                <text
                                                    x={viewBox.cx}
                                                    y={viewBox.cy}
                                                    textAnchor="middle"
                                                    dominantBaseline="middle"
                                                >
                                                    <tspan
                                                        x={viewBox.cx}
                                                        y={viewBox.cy}
                                                        className="fill-foreground text-2xl font-bold"
                                                    >
                                                        {percent}%
                                                    </tspan>
                                                </text>
                                            )
                                        }
                                    }}
                                />
                            </Pie>
                        </PieChart>
                    </ChartContainer>
                {/* </div> */}
            {/* </div> */}
            
            <Separator className='w-full mx-auto' />

            {/* Below things */}
            <div className='w-full space-y-2'>
                <div className='bg-gray-100/50 p-3'>
                    <h3 className='font-semibold'>
                        Steps Completed
                    </h3>
                    <div className='space-y-2 mt-4'>
                        <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-2">
                                <span className="w-2.5 h-2.5 rounded-full bg-gray-300"></span>
                                <span>Profile Setup</span>
                            </div>
                            <Check className="w-4 h-4 text-white bg-[#0A9952] rounded-full border-none" />
                        </div>
                        <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-2">
                                <span className="w-2.5 h-2.5 rounded-full bg-gray-300"></span>
                                <span>Initial training</span>
                            </div>
                            <Check className="w-4 h-4 text-white bg-[#0A9952] rounded-full border-none" />
                        </div>
                        <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-2">
                                <span className="w-2.5 h-2.5 rounded-full bg-gray-300"></span>
                                <span>Legal Documents</span>
                            </div>
                            <Check className="w-4 h-4 text-white bg-[#0A9952] rounded-full border-none" />
                        </div>
                    </div>
                </div>
                <div className='w-full space-y-2'>
                    <div className='bg-gray-100/50 p-3'>
                        <h3 className='font-semibold'>
                            Steps Remaining
                        </h3>
                        <div className='space-y-2 mt-4'>
                            <div className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-2">
                                    <span className="w-2.5 h-2.5 rounded-full bg-gray-300"></span>
                                    <span>Profile Setup</span>
                                </div>
                                <Check className="w-4 h-4 text-white bg-[#0A9952] opacity-30 rounded-full border-none" />
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-2">
                                    <span className="w-2.5 h-2.5 rounded-full bg-gray-25"></span>
                                    <span>Initial training</span>
                                </div>
                                <Check className="w-4 h-4 text-white bg-[#0A9952] opacity-30 rounded-full border-none" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        {/* </CardContent> */}
    </Card>
  )
}

