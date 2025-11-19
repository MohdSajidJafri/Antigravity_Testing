import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Coffee, Brain } from 'lucide-react';
import { motion } from 'framer-motion';
import TimerSettings from './TimerSettings';

const FocusTimer: React.FC = () => {
    const [mode, setMode] = useState<'focus' | 'break'>('focus');
    const [timeLeft, setTimeLeft] = useState(25 * 60);
    const [isActive, setIsActive] = useState(false);
    const [focusDuration, setFocusDuration] = useState(25);
    const [breakDuration, setBreakDuration] = useState(5);

    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    useEffect(() => {
        // Load saved settings
        const savedFocus = localStorage.getItem('focusDuration');
        const savedBreak = localStorage.getItem('breakDuration');
        if (savedFocus) setFocusDuration(Number(savedFocus));
        if (savedBreak) setBreakDuration(Number(savedBreak));

        // Initialize timer based on loaded or default settings
        if (!isActive) {
            setTimeLeft((savedFocus ? Number(savedFocus) : 25) * 60);
        }
    }, []);

    useEffect(() => {
        if (isActive && timeLeft > 0) {
            intervalRef.current = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            if (intervalRef.current) clearInterval(intervalRef.current);
            // Play notification sound here if needed
        }

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [isActive, timeLeft]);

    const toggleTimer = () => setIsActive(!isActive);

    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(mode === 'focus' ? focusDuration * 60 : breakDuration * 60);
    };

    const switchMode = (newMode: 'focus' | 'break') => {
        setMode(newMode);
        setIsActive(false);
        setTimeLeft(newMode === 'focus' ? focusDuration * 60 : breakDuration * 60);
    };

    const handleSaveSettings = (newFocus: number, newBreak: number) => {
        setFocusDuration(newFocus);
        setBreakDuration(newBreak);
        localStorage.setItem('focusDuration', newFocus.toString());
        localStorage.setItem('breakDuration', newBreak.toString());

        // Reset timer with new settings if currently stopped or matching mode
        if (!isActive) {
            setTimeLeft(mode === 'focus' ? newFocus * 60 : newBreak * 60);
        }
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const progress = mode === 'focus'
        ? ((focusDuration * 60 - timeLeft) / (focusDuration * 60)) * 100
        : ((breakDuration * 60 - timeLeft) / (breakDuration * 60)) * 100;

    return (
        <div className="glass-panel p-8 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden min-h-[400px]">
            <TimerSettings
                focusDuration={focusDuration}
                breakDuration={breakDuration}
                onSave={handleSaveSettings}
            />

            <div className="flex gap-4 mb-8 z-10">
                <button
                    onClick={() => switchMode('focus')}
                    className={`flex items-center gap-2 px-6 py-2 rounded-full transition-all ${mode === 'focus' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'text-gray-400 hover:text-white'
                        }`}
                >
                    <Brain className="w-4 h-4" /> Focus
                </button>
                <button
                    onClick={() => switchMode('break')}
                    className={`flex items-center gap-2 px-6 py-2 rounded-full transition-all ${mode === 'break' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'text-gray-400 hover:text-white'
                        }`}
                >
                    <Coffee className="w-4 h-4" /> Break
                </button>
            </div>

            <div className="relative mb-8">
                <svg className="w-64 h-64 transform -rotate-90">
                    <circle
                        cx="128"
                        cy="128"
                        r="120"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        className="text-white/5"
                    />
                    <circle
                        cx="128"
                        cy="128"
                        r="120"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray={2 * Math.PI * 120}
                        strokeDashoffset={2 * Math.PI * 120 * (1 - progress / 100)}
                        className={`${mode === 'focus' ? 'text-blue-500' : 'text-green-500'} transition-all duration-1000 ease-linear`}
                        strokeLinecap="round"
                    />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className="text-6xl font-bold font-mono text-white tracking-wider">
                        {formatTime(timeLeft)}
                    </span>
                    <span className="text-sm text-gray-400 mt-2 uppercase tracking-widest">
                        {isActive ? 'Running' : 'Paused'}
                    </span>
                </div>
            </div>

            <div className="flex gap-6 z-10">
                <button
                    onClick={toggleTimer}
                    className="p-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white transition-all hover:scale-105 active:scale-95"
                >
                    {isActive ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 pl-1" />}
                </button>
                <button
                    onClick={resetTimer}
                    className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-all hover:scale-105 active:scale-95"
                >
                    <RotateCcw className="w-8 h-8" />
                </button>
            </div>
        </div>
    );
};

export default FocusTimer;
