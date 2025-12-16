'use client';

import { Complaint } from '@/context/DataContext';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface WinnerModalProps {
  leftComplaint: Complaint;
  rightComplaint: Complaint;
  onClose: () => void;
}

export default function WinnerModal({ leftComplaint, rightComplaint, onClose }: WinnerModalProps) {
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="relative bg-white rounded-2xl shadow-2xl p-8 max-w-5xl w-full"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition-colors z-10"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="text-center mb-6">
            <h2 className="text-4xl font-bold text-gray-900 mb-2">🎉 恭喜双人中奖！</h2>
            <p className="text-gray-600">左右两侧各选出一位获胜者</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Left Winner */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className={`${leftComplaint.color} rounded-xl shadow-lg p-6`}
            >
              <div className="text-center mb-4">
                <h3 className="text-2xl font-bold text-white mb-2">左侧获胜者</h3>
                <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">👈</span>
                </div>
              </div>
              <div className={`${leftComplaint.color} bg-opacity-90 rounded-lg p-4`}>
                <p className="text-white text-xl font-semibold leading-relaxed">
                  {leftComplaint.content}
                </p>
              </div>
            </motion.div>

            {/* Right Winner */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className={`${rightComplaint.color} rounded-xl shadow-lg p-6`}
            >
              <div className="text-center mb-4">
                <h3 className="text-2xl font-bold text-white mb-2">右侧获胜者</h3>
                <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">👉</span>
                </div>
              </div>
              <div className={`${rightComplaint.color} bg-opacity-90 rounded-lg p-4`}>
                <p className="text-white text-xl font-semibold leading-relaxed">
                  {rightComplaint.content}
                </p>
              </div>
            </motion.div>
          </div>

          <div className="text-center mt-6">
            <p className="text-gray-500 text-sm">点击外部或关闭按钮关闭</p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

