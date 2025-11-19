import React, { useState, useEffect } from 'react';
import { Plus, Trash2, CheckCircle, Circle, Loader2, Flag, Tag } from 'lucide-react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

interface Task {
    id: number;
    title: string;
    completed: number;
    priority: 'high' | 'medium' | 'low';
    category: string;
}

const TaskList: React.FC = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [newTask, setNewTask] = useState('');
    const [priority, setPriority] = useState<'high' | 'medium' | 'low'>('medium');
    const [category, setCategory] = useState('general');
    const [loading, setLoading] = useState(true);

    const categories = ['general', 'work', 'personal', 'urgent', 'learning'];

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const response = await axios.get('http://localhost:3001/api/tasks');
            setTasks(response.data);
        } catch (error) {
            console.error('Error fetching tasks:', error);
        } finally {
            setLoading(false);
        }
    };

    const addTask = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTask.trim()) return;

        try {
            const response = await axios.post('http://localhost:3001/api/tasks', {
                title: newTask,
                priority,
                category
            });
            setTasks([response.data, ...tasks]);
            setNewTask('');
            setPriority('medium');
            setCategory('general');
        } catch (error) {
            console.error('Error adding task:', error);
        }
    };

    const toggleTask = async (id: number, completed: number) => {
        try {
            const newCompleted = completed ? 0 : 1;
            await axios.put(`http://localhost:3001/api/tasks/${id}`, { completed: newCompleted });
            setTasks(tasks.map(t => t.id === id ? { ...t, completed: newCompleted } : t));

            if (newCompleted) {
                confetti({
                    particleCount: 100,
                    spread: 70,
                    origin: { y: 0.6 }
                });
            }
        } catch (error) {
            console.error('Error toggling task:', error);
        }
    };

    const deleteTask = async (id: number) => {
        try {
            await axios.delete(`http://localhost:3001/api/tasks/${id}`);
            setTasks(tasks.filter(t => t.id !== id));
        } catch (error) {
            console.error('Error deleting task:', error);
        }
    };

    const getPriorityColor = (p: string) => {
        switch (p) {
            case 'high': return 'text-red-400 bg-red-400/10 border-red-400/20';
            case 'medium': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
            case 'low': return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
            default: return 'text-gray-400';
        }
    };

    return (
        <div className="glass-panel p-6 rounded-2xl h-full flex flex-col">
            <h2 className="text-2xl font-bold mb-6 text-white/90">Tasks</h2>

            <form onSubmit={addTask} className="flex flex-col gap-3 mb-6">
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={newTask}
                        onChange={(e) => setNewTask(e.target.value)}
                        placeholder="Add a new task..."
                        className="glass-input flex-1 px-4 py-3 rounded-xl text-sm placeholder-gray-400"
                    />
                    <button
                        type="submit"
                        className="glass-button p-3 rounded-xl text-white bg-blue-600/20 hover:bg-blue-600/40"
                    >
                        <Plus className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex flex-wrap gap-2 items-center justify-between">
                    <div className="flex gap-2">
                        {(['low', 'medium', 'high'] as const).map((p) => (
                            <button
                                key={p}
                                type="button"
                                onClick={() => setPriority(p)}
                                className={`px-3 py-1 rounded-lg text-xs capitalize border transition-all ${priority === p
                                    ? getPriorityColor(p)
                                    : 'border-transparent text-gray-500 hover:bg-white/5'
                                    }`}
                            >
                                {p}
                            </button>
                        ))}
                    </div>

                    <div className="flex gap-2">
                        {categories.map((c) => (
                            <button
                                key={c}
                                type="button"
                                onClick={() => setCategory(c)}
                                className={`px-3 py-1 rounded-lg text-xs capitalize border transition-all ${category === c
                                        ? 'text-purple-400 bg-purple-400/10 border-purple-400/20'
                                        : 'border-transparent text-gray-500 hover:bg-white/5'
                                    }`}
                            >
                                {c}
                            </button>
                        ))}
                    </div>
                </div>
            </form>

            <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
                {loading ? (
                    <div className="flex justify-center py-10">
                        <Loader2 className="w-8 h-8 animate-spin text-blue-400" />
                    </div>
                ) : (
                    <AnimatePresence initial={false}>
                        {tasks.map((task) => (
                            <motion.div
                                key={task.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className={`group flex items-center justify-between p-4 rounded-xl transition-all ${task.completed ? 'bg-white/5' : 'bg-white/10'
                                    }`}
                            >
                                <div className="flex items-center gap-3 flex-1 min-w-0">
                                    <button
                                        onClick={() => toggleTask(task.id, task.completed)}
                                        className={`transition-colors ${task.completed ? 'text-green-400' : 'text-gray-400 hover:text-white'}`}
                                    >
                                        {task.completed ? <CheckCircle className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                                    </button>
                                    <div className="flex flex-col min-w-0">
                                        <span className={`truncate ${task.completed ? 'line-through text-gray-500' : 'text-gray-200'}`}>
                                            {task.title}
                                        </span>
                                        <div className="flex gap-2 mt-1">
                                            {task.priority && (
                                                <span className={`text-[10px] uppercase tracking-wider flex items-center gap-1 ${task.priority === 'high' ? 'text-red-400' :
                                                    task.priority === 'medium' ? 'text-yellow-400' : 'text-blue-400'
                                                    }`}>
                                                    <Flag className="w-3 h-3" /> {task.priority}
                                                </span>
                                            )}
                                            {task.category && (
                                                <span className="text-[10px] uppercase tracking-wider flex items-center gap-1 text-purple-400">
                                                    <Tag className="w-3 h-3" /> {task.category}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => deleteTask(task.id)}
                                    className="opacity-0 group-hover:opacity-100 transition-opacity text-red-400 hover:text-red-300 p-2"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                )}
                {!loading && tasks.length === 0 && (
                    <div className="text-center text-gray-500 py-10">
                        No tasks yet. Stay focused!
                    </div>
                )}
            </div>
        </div>
    );
};

export default TaskList;
