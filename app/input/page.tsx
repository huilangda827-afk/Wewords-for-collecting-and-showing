'use client';

import { useState } from 'react';
import { useData } from '@/context/DataContext';
import { motion } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';

export default function InputPage() {
  const [input, setInput] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { addComplaint } = useData();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim().length === 0) return;
    
    setSubmitted(true);
    await addComplaint(input);
    setInput('');
    
    setTimeout(() => {
      setSubmitted(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md p-6"
      >
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold mb-4 text-gray-900">
            信工102吐槽大会
          </h1>
          <p className="text-sm text-gray-600 mb-8 leading-relaxed">
            亲爱的信工102er：这一学期，辛苦了！我知道你这学期的不易：学业，生活，人际…不如让我们一起聊聊，解开心结吧！
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <textarea
            value={input}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
              const value = e.target.value;
              if (value.length <= 100) {
                setInput(value);
              }
            }}
            placeholder="输入你的吐槽..."
            className="w-full h-32 p-4 border-2 border-gray-200 rounded-lg resize-none focus:outline-none focus:border-blue-400 transition-colors text-gray-900 placeholder-gray-400"
            maxLength={100}
          />
          
          <div className="flex justify-between items-center text-sm text-gray-500">
            <span>{input.length}/100</span>
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={input.trim().length === 0}
            className="w-full py-4 bg-gradient-to-r from-blue-400 via-pink-400 to-purple-400 text-white font-semibold rounded-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {submitted ? (
              <>
                <CheckCircle2 className="w-5 h-5" />
                <span>已提交！</span>
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                <span>提交</span>
              </>
            )}
          </motion.button>
        </form>

        {submitted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="mt-4 text-center"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0]
              }}
              transition={{ 
                duration: 0.6,
                repeat: Infinity,
                repeatDelay: 0.5
              }}
              className="inline-block"
            >
              <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto" />
            </motion.div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

