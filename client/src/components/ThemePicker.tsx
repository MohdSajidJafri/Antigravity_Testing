import React from 'react';
import { Palette } from 'lucide-react';

const themes = [
    { name: 'Midnight', bg: 'radial-gradient(circle at top left, #1a1a2e, #16213e, #0f3460)' },
    { name: 'Forest', bg: 'radial-gradient(circle at top left, #0f2027, #203a43, #2c5364)' },
    { name: 'Sunset', bg: 'radial-gradient(circle at top left, #351c4d, #552b66, #804674)' },
    { name: 'Ocean', bg: 'radial-gradient(circle at top left, #1a2980, #26d0ce)' },
];

const ThemePicker: React.FC = () => {
    const changeTheme = (bg: string) => {
        document.body.style.background = bg;
        document.body.style.backgroundSize = '400% 400%';
    };

    return (
        <div className="glass-panel p-4 rounded-2xl flex items-center gap-4">
            <Palette className="w-5 h-5 text-white/90" />
            <div className="flex gap-2">
                {themes.map((theme) => (
                    <button
                        key={theme.name}
                        onClick={() => changeTheme(theme.bg)}
                        className="w-6 h-6 rounded-full border border-white/20 hover:scale-110 transition-transform"
                        style={{ background: theme.bg }}
                        title={theme.name}
                    />
                ))}
            </div>
        </div>
    );
};

export default ThemePicker;
