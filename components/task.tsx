'use client'

import { useState } from 'react'
import { Check, Trash2, Edit2, Clock, Tag } from 'lucide-react'
import { cn } from '@/lib/utils'

interface TaskProps {
  id: string
  title: string
  description?: string
  completed: boolean
  dueDate?: string
  tags?: string[]
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, newTitle: string) => void
}

export function Task({ 
  id, 
  title, 
  description, 
  completed, 
  dueDate, 
  tags,
  onToggle, 
  onDelete,
  onEdit 
}: TaskProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(title)

  const handleEdit = () => {
    if (editText.trim()) {
      onEdit(id, editText)
      setIsEditing(false)
    }
  }

  return (
    <div className={cn(
      "group p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow",
      completed && "opacity-75"
    )}>
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggle(id)}
          className={cn(
            "mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors",
            completed 
              ? "bg-green-500 border-green-500 text-white" 
              : "border-gray-300 hover:border-indigo-500"
          )}
        >
          {completed && <Check size={12} />}
        </button>

        <div className="flex-1">
          {isEditing ? (
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onBlur={handleEdit}
              onKeyPress={(e) => e.key === 'Enter' && handleEdit()}
              className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
              autoFocus
            />
          ) : (
            <div>
              <h3 className={cn(
                "text-lg font-medium",
                completed && "line-through text-gray-500"
              )}>
                {title}
              </h3>
              {description && (
                <p className="text-sm text-gray-600 mt-1">{description}</p>
              )}
            </div>
          )}

          {/* Task Metadata */}
          <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
            {dueDate && (
              <div className="flex items-center gap-1">
                <Clock size={12} />
                <span>{dueDate}</span>
              </div>
            )}
            {tags && tags.length > 0 && (
              <div className="flex items-center gap-1">
                <Tag size={12} />
                <div className="flex gap-1">
                  {tags.map(tag => (
                    <span key={tag} className="px-2 py-0.5 bg-gray-100 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => setIsEditing(true)}
            className="p-1 text-gray-500 hover:text-indigo-600 rounded"
          >
            <Edit2 size={16} />
          </button>
          <button
            onClick={() => onDelete(id)}
            className="p-1 text-gray-500 hover:text-red-600 rounded"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}