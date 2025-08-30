import React from 'react'
import { Settings } from 'lucide-react'
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar'
import { Button } from './ui/button'

const Navbar = () => {
  return (
    <div className='h-16 flex items-center justify-end px-6 gap-4 bg-white border-b border-gray-200'>
        <Button 
            variant="ghost"
            size="icon"
            className='h-8 w-8'
        >
            <Settings className="h-10 w-10 text-gray-600"/>
        </Button>
        <Avatar className="h-8 w-8">
        <AvatarImage src="/user.png" alt="User" />
        <AvatarFallback className="bg-blue-500 text-white text-sm">
          JD
        </AvatarFallback>
      </Avatar>

    </div>
  )
}

export default Navbar