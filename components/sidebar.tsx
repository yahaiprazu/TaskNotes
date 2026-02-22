'use client'

import { useState } from 'react'
import { 
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  PlusCircle
} from 'lucide-react'
import { cn } from '@/lib/utils'

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div 
      className={cn(
        "relative flex flex-col h-full bg-white border-r border-gray-200 transition-all duration-300",
        collapsed ? "w-20" : "w-64"
      )}
    >
      {/* Logo and Website Name */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        {!collapsed && (
          <h1 className="text-xl font-bold text-indigo-600">TaskNotes</h1>
        )}
        {collapsed && (
          <div className="w-full flex justify-center">
            <span className="text-2xl font-bold text-indigo-600">TN</span>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 rounded-lg hover:bg-gray-100"
        >
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      {/* Quick Add Task Button */}
      <div className="p-4">
        <button 
          onClick={() => {
            // This will trigger the add form on the main page
            // We'll handle this with a custom event or context later
            window.dispatchEvent(new CustomEvent('openAddNote'))
          }}
          className={cn(
            "flex items-center justify-center gap-2 w-full py-2 px-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors",
            collapsed && "px-2"
          )}
        >
          <PlusCircle size={20} />
          {!collapsed && <span>Add Note</span>}
        </button>
      </div>

      {/* Simple Navigation - Just All Tasks */}
      <nav className="flex-1 px-2 py-4">
        <div className={cn(
          "flex items-center gap-3 px-3 py-2 rounded-lg bg-indigo-50 text-indigo-600",
          collapsed && "justify-center"
        )}>
          <CheckSquare size={20} />
          {!collapsed && <span>All Notes</span>}
        </div>
      </nav>
    </div>
  )
}