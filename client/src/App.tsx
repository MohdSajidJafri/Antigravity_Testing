import { useState, useEffect } from 'react';
import Layout from './components/Layout';
import TaskList from './components/TaskList';
import FocusTimer from './components/FocusTimer';
import AmbientPlayer from './components/AmbientPlayer';
import ThemePicker from './components/ThemePicker';
import DailyProgress from './components/DailyProgress';
import axios from 'axios';
import { Quote } from 'lucide-react';

function App() {
  const [quote, setQuote] = useState({ content: "The only way to do great work is to love what you do.", author: "Steve Jobs" });

  useEffect(() => {
    const fetchQuote = async () => {
      try {
        const response = await axios.get('https://api.quotable.io/random?tags=technology,inspirational');
        setQuote({ content: response.data.content, author: response.data.author });
      } catch (error) {
        console.log('Using default quote');
      }
    };
    fetchQuote();
  }, []);

  return (
    <Layout>
      <div className="lg:col-span-7 h-full flex flex-col gap-6">
        <div className="glass-panel p-6 rounded-2xl flex items-center gap-4">
          <div className="p-3 rounded-full bg-white/10 text-blue-400">
            <Quote className="w-6 h-6" />
          </div>
          <div>
            <p className="text-lg font-medium text-white/90 italic">"{quote.content}"</p>
            <p className="text-sm text-gray-400 mt-1">— {quote.author}</p>
          </div>
        </div>
        <div className="flex-1">
          <TaskList />
        </div>
      </div>
      <div className="lg:col-span-5 flex flex-col gap-6 h-full">
        <div className="flex gap-6">
          <div className="flex-1">
            <FocusTimer />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <DailyProgress />
          <AmbientPlayer />
        </div>
        <ThemePicker />
      </div>
    </Layout>
  );
}

export default App;
