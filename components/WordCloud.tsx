'use client';

import { useMemo } from 'react';
import { Complaint } from '@/context/DataContext';
import { motion } from 'framer-motion';
import { tokenizeText } from '@/utils/chineseTokenizer';

interface WordCloudProps {
  complaints: Complaint[];
}

interface WordData {
  word: string;
  count: number;
  size: number;
  color: string;
}

const COLORS = [
  'text-blue-400',
  'text-pink-400',
  'text-yellow-400',
  'text-green-400',
  'text-purple-400',
  'text-orange-400',
  'text-cyan-400',
  'text-rose-400',
  'text-indigo-400',
  'text-emerald-400',
];

export default function WordCloud({ complaints }: WordCloudProps) {
  const wordData = useMemo(() => {
    if (complaints.length === 0) return [];

    // 使用中文分词工具提取词汇
    const wordMap = new Map<string, number>();
    complaints.forEach((complaint) => {
      const words = tokenizeText(complaint.content);
      words.forEach((word) => {
        if (word.length > 0) {
          wordMap.set(word, (wordMap.get(word) || 0) + 1);
        }
      });
    });

    // Convert to array and sort by frequency
    const words: WordData[] = Array.from(wordMap.entries())
      .map(([word, count]) => ({
        word,
        count,
        size: Math.min(20 + count * 8, 64), // Size based on frequency
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      }))
      .sort((a, b) => b.count - a.count)
      .filter((w) => w.word.length >= 1) // 至少1个字符
      .slice(0, 50); // Top 50 words

    return words;
  }, [complaints]);

  if (complaints.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-white">
        <p className="text-gray-500 text-xl">暂无数据，请先提交一些吐槽</p>
      </div>
    );
  }

  if (wordData.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-white">
        <p className="text-gray-500 text-xl">暂无有效词汇，请提交包含文字的吐槽</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-white p-8 overflow-auto">
      <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">
        词云统计
      </h2>
      <p className="text-center text-gray-500 text-sm mb-6">
        共 {complaints.length} 条吐槽，提取 {wordData.length} 个关键词
      </p>
      <div className="flex flex-wrap justify-center items-center gap-4 min-h-[60vh] max-w-6xl mx-auto">
        {wordData.map((word: WordData, index: number) => (
          <motion.span
            key={`${word.word}-${index}`}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.03 }}
            className={`${word.color} font-bold cursor-pointer hover:scale-125 transition-transform inline-block`}
            style={{ fontSize: `${word.size}px` }}
            title={`"${word.word}" 出现 ${word.count} 次`}
          >
            {word.word}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

