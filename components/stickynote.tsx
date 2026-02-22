'use client'

import { useState } from 'react'
import { Check, Trash2, Edit2, X, RotateCcw } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StickyNoteProps {
  id: string
  title: string
  description?: string
  completed: boolean
  color?: 'yellow' | 'green' | 'blue' | 'pink' | 'purple' | 'orange'
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, newTitle: string, newDescription?: string) => void
}

const colorStyles = {
  yellow: 'bg-yellow-100 hover:bg-yellow-200 border-yellow-200',
  green: 'bg-green-100 hover:bg-green-200 border-green-200',
  blue: 'bg-blue-100 hover:bg-blue-200 border-blue-200',
  pink: 'bg-pink-100 hover:bg-pink-200 border-pink-200',
  purple: 'bg-purple-100 hover:bg-purple-200 border-purple-200',
  orange: 'bg-orange-100 hover:bg-orange-200 border-orange-200',
}

const completedColorStyles = {
  yellow: 'bg-yellow-50 border-yellow-200 opacity-75',
  green: 'bg-green-50 border-green-200 opacity-75',
  blue: 'bg-blue-50 border-blue-200 opacity-75',
  pink: 'bg-pink-50 border-pink-200 opacity-75',
  purple: 'bg-purple-50 border-purple-200 opacity-75',
  orange: 'bg-orange-50 border-orange-200 opacity-75',
}

export function StickyNote({ 
  id, 
  title, 
  description, 
  completed, 
  color = 'yellow',
  onToggle, 
  onDelete,
  onEdit
}: StickyNoteProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(title)
  const [editDescription, setEditDescription] = useState(description || '')

  const handleEdit = () => {
    if (editTitle.trim()) {
      onEdit(id, editTitle, editDescription || undefined)
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setEditTitle(title)
    setEditDescription(description || '')
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <div className={cn(
        "p-4 rounded-lg border-2 shadow-md",
        colorStyles[color]
      )}>
        <div className="space-y-3">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="w-full px-3 py-2 bg-white bg-opacity-50 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
            placeholder="Title"
            autoFocus
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            rows={3}
            className="w-full px-3 py-2 bg-white bg-opacity-50 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none text-sm"
            placeholder="Description (optional)"
          />
          <div className="flex justify-end gap-2">
            <button
              onClick={handleCancel}
              className="p-1.5 text-gray-600 hover:text-gray-800 rounded hover:bg-black hover:bg-opacity-10"
            >
              <X size={16} />
            </button>
            <button
              onClick={handleEdit}
              className="p-1.5 text-green-600 hover:text-green-700 rounded hover:bg-black hover:bg-opacity-10"
            >
              <Check size={16} />
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div 
      className={cn(
        "group relative rounded-lg border-2 shadow-md transition-all duration-200 hover:shadow-lg h-64 flex flex-col",
        completed ? completedColorStyles[color] : colorStyles[color]
      )}
    >
      {/* Pin/Tape effect */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="w-8 h-8 bg-gray-400 bg-opacity-30 rounded-full rotate-45"></div>
      </div>

      {/* Content */}
      <div className="p-4 h-full flex flex-col">
        {/* Header with actions */}
        <div className="flex justify-between items-start mb-2">
          <h3 className={cn(
            "font-semibold text-gray-800 break-words flex-1 pr-2 line-clamp-2",
            completed && "line-through text-gray-500"
          )}>
            {title}
          </h3>
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => setIsEditing(true)}
              className="p-1 text-gray-500 hover:text-indigo-600 rounded hover:bg-black hover:bg-opacity-10"
              title="Edit"
            >
              <Edit2 size={14} />
            </button>
            <button
              onClick={() => onDelete(id)}
              className="p-1 text-gray-500 hover:text-red-600 rounded hover:bg-black hover:bg-opacity-10"
              title="Delete"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>

        {/* Description */}
        {description && (
          <div className={cn(
            "text-sm text-gray-700 whitespace-pre-wrap flex-1 overflow-y-auto",
            completed && "text-gray-500"
          )}>
            {description}
          </div>
        )}

        {/* Footer with complete button */}
        <div className="mt-3 flex justify-end">
          <button
            onClick={() => onToggle(id)}
            className={cn(
              "flex items-center gap-1 px-2 py-1 rounded text-xs transition-colors",
              completed 
                ? "bg-green-200 text-green-700 hover:bg-green-300" 
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            )}
          >
            {completed ? (
              <>
                <RotateCcw size={12} />
                <span>Undo</span>
              </>
            ) : (
              <>
                <Check size={12} />
                <span>Complete</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}