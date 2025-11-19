import React, { useState, useRef } from 'react';
import { CloudRain, Wind, Coffee, Volume2, VolumeX } from 'lucide-react';

const sounds = [
    { id: 'rain', name: 'Rain', icon: CloudRain, url: 'https://actions.google.com/sounds/v1/weather/rain_heavy_loud.ogg' },
    { id: 'forest', name: 'Forest', icon: Wind, url: 'https://actions.google.com/sounds/v1/ambiences/forest_morning.ogg' },
    { id: 'cafe', name: 'Cafe', icon: Coffee, url: 'https://actions.google.com/sounds/v1/ambiences/coffee_shop.ogg' },
];

const AmbientPlayer: React.FC = () => {
    const [activeSound, setActiveSound] = useState<string | null>(null);
    const [volume, setVolume] = useState(0.5);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    const toggleSound = (soundId: string, url: string) => {
        if (activeSound === soundId) {
            audioRef.current?.pause();
            setActiveSound(null);
        } else {
            if (audioRef.current) {
                audioRef.current.src = url;
                audioRef.current.volume = volume;
                audioRef.current.play().catch(e => console.error("Error playing sound:", e));
                audioRef.current.loop = true;
            } else {
                const audio = new Audio(url);
                audio.volume = volume;
                audio.loop = true;
                audio.play().catch(e => console.error("Error playing sound:", e));
                audioRef.current = audio;
            }
            setActiveSound(soundId);
        }
    };

    const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newVolume = parseFloat(e.target.value);
        setVolume(newVolume);
        if (audioRef.current) {
            audioRef.current.volume = newVolume;
        }
    };

    return (
        <div className="glass-panel p-6 rounded-2xl flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-white/90 flex items-center gap-2">
                <Volume2 className="w-5 h-5" /> Ambient Sounds
            </h2>

            <div className="grid grid-cols-3 gap-3">
                {sounds.map((sound) => (
                    <button
                        key={sound.id}
                        onClick={() => toggleSound(sound.id, sound.url)}
                        className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all ${activeSound === sound.id
                            ? 'bg-white/20 shadow-[0_0_15px_rgba(255,255,255,0.2)] border-white/30'
                            : 'bg-white/5 hover:bg-white/10 border-transparent'
                            } border`}
                    >
                        <sound.icon className={`w-6 h-6 mb-2 ${activeSound === sound.id ? 'text-blue-300' : 'text-gray-400'}`} />
                        <span className="text-xs text-gray-300">{sound.name}</span>
                    </button>
                ))}
            </div>

            <div className="flex items-center gap-3 mt-2 bg-black/20 p-2 rounded-lg">
                <VolumeX className="w-4 h-4 text-gray-400" />
                <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={volume}
                    onChange={handleVolumeChange}
                    className="w-full h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full"
                />
                <Volume2 className="w-4 h-4 text-gray-400" />
            </div>
        </div>
    );
};

export default AmbientPlayer;
