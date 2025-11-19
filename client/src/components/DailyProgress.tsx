import React, { useState, useEffect } from 'react';
import { TrendingUp, CheckCircle2 } from 'lucide-react';
import axios from 'axios';

interface Task {
    id: number;
    title: string;
    completed: number;
    created_at: string;
}

const DailyProgress: React.FC = () => {
    const [stats, setStats] = useState({ total: 0, completed: 0, percentage: 0 });

    useEffect(() => {
        fetchStats();
        // Poll for updates every 5 seconds to keep in sync with TaskList
        const interval = setInterval(fetchStats, 5000);
        return () => clearInterval(interval);
    }, []);

    const fetchStats = async () => {
        try {
            const response = await axios.get('http://localhost:3001/api/tasks');
            const tasks: Task[] = response.data;

            const today = new Date().toISOString().split('T')[0];
            const todaysTasks = tasks.filter(t => t.created_at.startsWith(today));

            const total = todaysTasks.length;
            const completed = todaysTasks.filter(t => t.completed).length;
            const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

            setStats({ total, completed, percentage });
        } catch (error) {
            console.error('Error fetching stats:', error);
        }
    };

    return (
        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between h-full">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white/90 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-blue-400" /> Daily Progress
                </h3>
                <span className="text-2xl font-bold text-white">{stats.percentage}%</span>
            </div>

            <div className="relative h-4 bg-white/10 rounded-full overflow-hidden mb-4">
                <div
                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-1000 ease-out"
                    style={{ width: `${stats.percentage}%` }}
                />
            </div>

            <div className="flex justify-between text-sm text-gray-400">
                <span className="flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> {stats.completed} Completed
                </span>
                <span>{stats.total} Total Tasks</span>
            </div>
        </div>
    );
};

export default DailyProgress;
