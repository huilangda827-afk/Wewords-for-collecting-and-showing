'use client';

import { Complaint } from '@/context/DataContext';
import { motion } from 'framer-motion';

interface FlowingWallProps {
  complaints: Complaint[];
}

export default function FlowingWall({ complaints }: FlowingWallProps) {
  if (complaints.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-white">
        <p className="text-gray-500 text-xl">暂无数据，请先提交一些吐槽</p>
      </div>
    );
  }

  // Duplicate complaints to create seamless loop
  const duplicatedComplaints = [...complaints, ...complaints];

  const truncateText = (text: string, maxLength: number = 20) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <div className="w-full h-full bg-white overflow-hidden relative">
      {/* Multiple rows of flowing cards */}
      {[0, 1, 2, 3].map((row) => (
        <motion.div
          key={row}
          className="absolute flex gap-4"
          style={{
            top: `${20 + row * 25}%`,
            left: 0,
          }}
          animate={{
            x: ['0%', '-50%'],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {duplicatedComplaints.map((complaint, idx) => (
            <motion.div
              key={`${complaint.id}-${idx}`}
              className={`${complaint.color} w-64 h-32 rounded-lg shadow-lg flex items-center justify-center p-4 flex-shrink-0`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <p className="text-white font-semibold text-lg text-center">
                {truncateText(complaint.content)}
              </p>
            </motion.div>
          ))}
        </motion.div>
      ))}
    </div>
  );
}

