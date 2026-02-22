'use client'

import { useState, useEffect } from 'react'
import { StickyNote } from '@/components/stickynote'
import { Plus, Search } from 'lucide-react'
import { supabase } from '@/lib/supabase'

type Color = 'yellow' | 'green' | 'blue' | 'pink' | 'purple' | 'orange'

interface TaskType {
  id: string
  title: string
  description: string | null
  completed: boolean
  color: Color | null
  created_at: string
}

export default function Home() {
  const [tasks, setTasks] = useState<TaskType[]>([])
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [newTaskDescription, setNewTaskDescription] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [showAddForm, setShowAddForm] = useState(false)
  const [selectedColor, setSelectedColor] = useState<Color>('yellow')

  const colors: Record<Color, string> = {
    yellow: 'bg-yellow-200 hover:bg-yellow-300',
    green: 'bg-green-200 hover:bg-green-300',
    blue: 'bg-blue-200 hover:bg-blue-300',
    pink: 'bg-pink-200 hover:bg-pink-300',
    purple: 'bg-purple-200 hover:bg-purple-300',
    orange: 'bg-orange-200 hover:bg-orange-300',
  }

  // ✅ LOAD DATA FROM SUPABASE
  useEffect(() => {
    let ignore = false

    async function fetchTasks() {
      const { data, error } = await supabase
        .from('todos')
        .select('*')
        .order('created_at', { ascending: false })

      if (!ignore) {
        if (error) {
          console.error(error)
        } else {
          setTasks((data as TaskType[]) || [])
        }
      }
    }

    fetchTasks()
    return () => {
      ignore = true
    }
  }, [])

  // ✅ INSERT TASK
  const addTask = async () => {
    if (!newTaskTitle.trim()) return

    const { data, error } = await supabase
      .from('todos')
      .insert([
        {
          title: newTaskTitle,
          description: newTaskDescription || null,
          completed: false,
          color: selectedColor
        }
      ])
      .select()

    if (error) {
      console.error(error)
      return
    }

    if (data) {
      setTasks(prev => [...data, ...prev])
    }

    setNewTaskTitle('')
    setNewTaskDescription('')
    setShowAddForm(false)
    setSelectedColor('yellow')
  }

  // ✅ TOGGLE COMPLETE
  const toggleTask = async (id: string) => {
    const task = tasks.find(t => t.id === id)
    if (!task) return

    const { error } = await supabase
      .from('todos')
      .update({ completed: !task.completed })
      .eq('id', id)

    if (!error) {
      setTasks(tasks.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
      ))
    }
  }

  // ✅ DELETE TASK
  const deleteTask = async (id: string) => {
    const { error } = await supabase
      .from('todos')
      .delete()
      .eq('id', id)

    if (!error) {
      setTasks(tasks.filter(t => t.id !== id))
    }
  }

  // ✅ EDIT TASK
  const editTask = async (id: string, newTitle: string, newDescription?: string) => {
    const { error } = await supabase
      .from('todos')
      .update({
        title: newTitle,
        description: newDescription || null
      })
      .eq('id', id)

    if (!error) {
      setTasks(tasks.map(t =>
        t.id === id ? { ...t, title: newTitle, description: newDescription || null } : t
      ))
    }
  }

  // ✅ FILTER LOGIC (UNCHANGED)
  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    task.description?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const activeTasks = filteredTasks.filter(t => !t.completed)
  const completedTasks = filteredTasks.filter(t => t.completed)

  return (
    <div className="max-w-7xl mx-auto">

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Sticky Notes</h1>
        <p className="text-gray-600 mt-2">
          {activeTasks.length} active • {completedTasks.length} completed
        </p>
      </div>

      <div className="mb-10">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-500 transition-colors" size={20} />
          <input
            type="text"
            placeholder="Search your notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          />
        </div>
      </div>

      {!showAddForm ? (
        <button
          onClick={() => setShowAddForm(true)}
          className="w-full mb-10 p-6 border-2 border-dashed border-indigo-200 rounded-xl flex items-center justify-center gap-3 text-indigo-600 font-semibold hover:bg-indigo-50 hover:border-indigo-300 transition-all group"
        >
          <div className="bg-indigo-100 p-2 rounded-full group-hover:scale-110 transition-transform">
            <Plus size={24} />
          </div>
          Add New Sticky Note
        </button>
      ) : (
        <div className="mb-10 bg-white rounded-xl border border-gray-100 shadow-xl p-8 animate-in fade-in slide-in-from-top-4 duration-300">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Create New Note</h2>
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input
                type="text"
                placeholder="What needs to be done?"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                autoFocus
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description (Optional)</label>
              <textarea
                placeholder="Add more details here..."
                value={newTaskDescription}
                onChange={(e) => setNewTaskDescription(e.target.value)}
                rows={3}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none"
              />
            </div>
          </div>

          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-3">Choose a Color</label>
            <div className="flex gap-3">
              {Object.entries(colors).map(([name, bgColor]) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setSelectedColor(name as Color)}
                  className={`w-12 h-12 rounded-full ${bgColor} shadow-sm transition-all hover:scale-110 active:scale-95 ${
                    selectedColor === name ? 'ring-4 ring-indigo-400 ring-offset-4' : 'hover:ring-2 hover:ring-gray-200 hover:ring-offset-2'
                  }`}
                  title={name.charAt(0).toUpperCase() + name.slice(1)}
                />
              ))}
            </div>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={addTask} 
              className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 active:scale-[0.98] transition-all shadow-lg shadow-indigo-200"
            >
              Create Note
            </button>
            <button 
              onClick={() => setShowAddForm(false)} 
              className="px-8 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 active:scale-[0.98] transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {activeTasks.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {activeTasks.map(task => (
            <StickyNote 
              key={task.id} 
              {...task} 
              description={task.description || undefined}
              color={task.color || 'yellow'}
              onToggle={toggleTask} 
              onDelete={deleteTask} 
              onEdit={editTask} 
            />
          ))}
        </div>
      )}

      {completedTasks.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
            Completed
            <span className="bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full text-sm">
              {completedTasks.length}
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {completedTasks.map(task => (
              <StickyNote 
                key={task.id} 
                {...task} 
                description={task.description || undefined}
                color={task.color || 'yellow'}
                onToggle={toggleTask} 
                onDelete={deleteTask} 
                onEdit={editTask} 
              />
            ))}
          </div>
        </div>
      )}

      {tasks.length === 0 && !showAddForm && (
        <div className="text-center py-20 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
          <p className="text-gray-500 text-lg">No notes yet. Click the button above to add one!</p>
        </div>
      )}
    </div>
  )
}