"use client"

import React, { useState } from 'react'
import Image from 'next/image'
import { Button } from './ui/button'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { X, Menu } from 'lucide-react'

const Sidebar = () => {
    const navItems = [
        { name: "Home", href: "/" },
        { name: "Stages & Checklist", href: "/stages" },
        { name: "Upload Docs", href: "/upload" },
        { name: "Preferred Vendors", href: "/vendors" },
        { name: "Tech Stack", href: "/tech" },
        { name: "Targets", href: "/targets" },
        { name: "Zee Sales Targets", href: "/zee-sales" },
        { name: "MAI Settings", href: "/mai-settings" },
        { name: "Pending Questions", href: "/pending" },
    ]
    const pathname = usePathname()
    const [isOpen, setIsOpen] = useState(false)


  return (
    <>
        
        <div className="hidden justify-between md:flex md:w-64 bg-gradient-to-b from-[#11455D] via-[#1e81b0] to-[#11455D] text-white p-6 flex-col space-y-4 fixed left-0 top-0 h-screen z-40">
            <div className='space-y-4'>
            <div>
                <Image
                    src={"/Group.png"}
                    alt='weframe-logo'
                    width={146}
                    height={71}
                />
            </div>
            <nav className="space-y-2">
            {navItems.map((item) => {
                const isHomeActive = item.href === "/" && pathname === "/"
                return (
                <Link
                    key={item.name}
                    href={item.href}
                    className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors
                    ${isHomeActive 
                        ? "bg-white/20 text-[#5DD2DD]" 
                        : "text-white/70 hover:bg-white hover:text-gray-600"}`}
                >
                    {item.name}
                </Link>
                )
            })}
            </nav>
            </div>
            <div>
                <Link href="/logout" className='block rounded-lg px-3 py-2 text-sm font-medium text-[#FFFFFF80] transition-colors'>
                    Logout
                </Link>
            </div>
        </div>

        <div className='md:hidden p-4'>
            <button onClick={() => {setIsOpen((prev) => !prev)}}            >
                <Menu size={28} className='text-[#11455D]'/>
            </button>
        </div>

        {isOpen && (
            <div className="fixed inset-0 z-50 bg-black/20 backdrop-blur-lg md:hidden">
            <div className="w-64 bg-gradient-to-b from-[#11455D] via-[#1e81b0] to-[#11455D] h-full p-6 text-white flex justify-between space-x-3">
                <nav className="space-y-2">
                {navItems.map((item) => {
                    const isActive = pathname === item.href
                    return (
                    <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setIsOpen(false)} // close on navigation
                        className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors
                        ${
                        isActive
                            ? "bg-white/20 text-[#5DD2DD]"
                            : "text-white/70 hover:bg-white hover:text-gray-600"
                        }`}
                    >
                        {item.name}
                    </Link>
                    )
                })}
                </nav>
                <div>
                    <button onClick={() => setIsOpen((prev) => !prev)}>
                        <X size={24}/>
                    </button>
                </div>
            </div>
        </div>
        )}
    </>
  )
}

export default Sidebar