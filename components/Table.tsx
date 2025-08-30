import React from 'react'
import { Search, Filter, MoreHorizontal, Check } from 'lucide-react'
import { Switch } from './ui/switch' 
import { Checkbox } from './ui/checkbox'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Table, TableHeader, TableBody, TableCell, TableRow, TableHead } from './ui/table'
import ColourLabels from './ColourLabels'
import Image from 'next/image'

interface Document{
    id: string,
    name: string,
    type: string,
    size: string,
    aiInclusion: boolean,
    dashboardInclusion: boolean,
    stage: string,
    iconType: string,
}

const document: Document[] = [
    {
        id: '1',
        name: 'Tech requirements.pdf',
        size: '200 KB',
        type: 'Legal',
        aiInclusion: true,
        dashboardInclusion: true,
        stage: 'Full',
        iconType: 'PDF',
    },
    {
        id: '2',
        name: 'Dashboard screenshot.pdf',
        size: '720 KB',
        type: 'Vendors & Assets',
        aiInclusion: true,
        dashboardInclusion: true,
        stage: 'Onboarding',
        iconType: 'PDF',
    },
    {
        id: '3',
        name: 'Dashboard prototype recording.mp4',
        size: '16 MB',
        type: 'Technology',
        aiInclusion: false,
        dashboardInclusion: true,
        stage: 'Full',
        iconType: 'DOC',
    },
    {
        id: '4',
        name: 'Financial Overview',
        size: '4.2 MB',
        type: 'Financial',
        aiInclusion: true,
        dashboardInclusion: true,
        stage: 'Prospect',
        iconType: 'DOC',
    },
    {
        id: '5',
        name: 'UX Design Guidelines.docx',
        size: '400 KB',
        type: 'Legal',
        aiInclusion: true,
        dashboardInclusion: false,
        stage: 'Onboarding',
        iconType: 'DOC',
    },
    {
        id: '6',
        name: 'Dashboard interaction.aep',
        size: '12 MB',
        type: 'Legal',
        aiInclusion: true,
        dashboardInclusion: true,
        stage: 'Onboarding',
        iconType: 'PDF',
    },
    {
        id: '7',
        name: 'Briefing call recording.mp3',
        size: '18.6 MB',
        type: 'Financial',
        aiInclusion: false,
        dashboardInclusion: false,
        stage: 'Prospect',
        iconType: 'PDF',
    },
]

const getTypeVariant = (type: string): "legal" | "vendors" | "tech" | "financial" | "top" => {
  switch (type) {
    case 'Legal':
      return 'legal';
    case 'Vendors & Assets':
      return 'vendors';
    case 'Technology':
      return 'tech';
    case 'Financial':
      return 'financial';
    default:
      return 'legal'; // fallback
  }
};


const TableComponent = () => {
  return (
    <div className="p-6 max-w-7xl mx-auto border border-[#EAECF0]">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">My Uploads</h1>
          <p className="text-gray-600 mt-1">Documents that are uploaded by you.</p>
        </div>
        <Button variant="ghost" size="icon">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </div>

      <hr className="w-full border-t-2 border-[#EAECF0] my-4"/>


      {/* Search and Filter */}
      <div className="flex justify-between items-center gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search here.."
            className="pl-10"
          />
        </div>
        <Button variant="outline" className="flex items-center gap-2">
          <Filter className="h-4 w-4" />
          Filters
        </Button>
      </div>

      {/* Table */}
      <div className='border rounded-md overflow-hidden'>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-10">
                <Checkbox />
              </TableHead>
              <TableHead className="w-84">Document Name</TableHead>
              <TableHead className="w-40">Document Type</TableHead>
              <TableHead className="w-40">AI App Inclusion</TableHead>
              <TableHead className="w-40">
                Dashboard Inclusion
              </TableHead>
              <TableHead>Stage Access</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {document.map((doc) => (
              <TableRow key={doc.id} className='hover:bg-gray-50'>
                
                <TableCell>
                  <Checkbox/>
                </TableCell>
                
                <TableCell>
                  <div className='flex items-center gap-3'>
                    <div>
                      {doc.iconType === "PDF" ? 
                      <Image
                        src="/pdf.png"
                        alt='pdf-icon'
                        width={40}
                        height={40}
                      />
                      : 
                      <Image
                        src="/doc.png"
                        alt='doc-icon'
                        width={40}
                        height={40}
                      />}
                    </div>
                    <div>
                      <div className='font-medium text-gray-600 text-sm'>{doc.name}</div>
                      <div className='font-normal text-gray-600 text-sm'>{doc.size}</div>
                    </div>
                  </div>
                </TableCell>
                
                <TableCell>
                  <div className='space-y-1'>
                    <ColourLabels
                      text={doc.type}
                      variant={getTypeVariant(doc.type)}
                    />
                  </div>
                </TableCell>

                <TableCell>
                  <Switch checked={doc.aiInclusion} className='data-[state=checked]:bg-[#2FBDFF] data-[state=unchecked]:bg-[#E9EFF6]'/>
                </TableCell>

                <TableCell>
                  <Switch id={doc.id} checked={doc.dashboardInclusion} className='data-[state=checked]:bg-[#2FBDFF] data-[state=unchecked]:bg-[#E9EFF6]'/>
                </TableCell>

                <TableCell>
                  <div className='flex justify-between items-center gap-2'> {/* parent div */}
                    <Select defaultValue={doc.stage}>
                      <SelectTrigger className='w-38'>
                        <SelectValue/>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='Full'>Full</SelectItem>
                        <SelectItem value='Onboarding'>Onboarding</SelectItem>
                        <SelectItem value='Franchisees'>Franchisees</SelectItem>
                        <SelectItem value='Prospect'>Prospect</SelectItem>
                      </SelectContent>
                    </Select>
                    <div className='flex gap-2'>
                      <Button className='text-[#475467] hover:text-gray-800 hover:bg-slate/70 px-2' size="sm" variant="ghost">Delete</Button>
                      <Button className="text-[#279DD4] hover:text-blue-800 hover:bg-blue-50 px-2" size="sm" variant="ghost">Edit</Button>
                    </div>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

export default TableComponent