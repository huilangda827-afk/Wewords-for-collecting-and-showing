'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid, CircleDot, Cloud } from 'lucide-react';

type Mode = 'wall' | 'wheel' | 'cloud';

interface ControlDockProps {
  mode: Mode;
  setMode: (mode: Mode) => void;
}

export default function ControlDock({ mode, setMode }: ControlDockProps) {
  const [isHovered, setIsHovered] = useState(false);

  const buttons = [
    { id: 'wall' as Mode, label: '弹幕墙', icon: LayoutGrid },
    { id: 'wheel' as Mode, label: '转盘', icon: CircleDot },
    { id: 'cloud' as Mode, label: '词云', icon: Cloud },
  ];

  return (
    <motion.div
      className="fixed bottom-8 right-8 z-40"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="bg-white rounded-2xl shadow-2xl p-4 mb-4 flex gap-2"
          >
            {buttons.map((btn) => {
              const Icon = btn.icon;
              const isActive = mode === btn.id;
              return (
                <motion.button
                  key={btn.id}
                  onClick={() => setMode(btn.id)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-400 to-pink-400 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm font-semibold">{btn.label}</span>
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hover Trigger */}
      <motion.div
        className="w-16 h-16 bg-gradient-to-r from-blue-400 to-pink-400 rounded-full shadow-lg flex items-center justify-center cursor-pointer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <LayoutGrid className="w-6 h-6 text-white" />
      </motion.div>
    </motion.div>
  );
}



