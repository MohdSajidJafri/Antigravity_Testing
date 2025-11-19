import React, { useState } from 'react';
import { Settings, X, Save } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface TimerSettingsProps {
    focusDuration: number;
    breakDuration: number;
    onSave: (focus: number, breakTime: number) => void;
}

const TimerSettings: React.FC<TimerSettingsProps> = ({ focusDuration, breakDuration, onSave }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [focus, setFocus] = useState(focusDuration);
    const [breakTime, setBreakTime] = useState(breakDuration);

    const handleSave = () => {
        onSave(focus, breakTime);
        setIsOpen(false);
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="absolute top-4 right-4 p-2 text-white/50 hover:text-white transition-colors"
            >
                <Settings className="w-5 h-5" />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="absolute inset-0 z-20 bg-[#1a1a2e]/95 backdrop-blur-md rounded-2xl flex flex-col items-center justify-center p-6"
                    >
                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute top-4 right-4 p-2 text-white/50 hover:text-white"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <h3 className="text-xl font-bold text-white mb-6">Timer Settings</h3>

                        <div className="w-full space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm text-gray-400">Focus Duration (minutes)</label>
                                <input
                                    type="range"
                                    min="1"
                                    max="60"
                                    value={focus}
                                    onChange={(e) => setFocus(Number(e.target.value))}
                                    className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500"
                                />
                                <div className="text-center text-2xl font-mono text-blue-400">{focus}:00</div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-gray-400">Break Duration (minutes)</label>
                                <input
                                    type="range"
                                    min="1"
                                    max="30"
                                    value={breakTime}
                                    onChange={(e) => setBreakTime(Number(e.target.value))}
                                    className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-green-500"
                                />
                                <div className="text-center text-2xl font-mono text-green-400">{breakTime}:00</div>
                            </div>

                            <button
                                onClick={handleSave}
                                className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl flex items-center justify-center gap-2 transition-colors"
                            >
                                <Save className="w-4 h-4" /> Save Settings
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default TimerSettings;
