'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Smartphone, Monitor, ArrowRight } from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-gray-500">加载中...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            吐槽大会
          </h1>
          <p className="text-gray-600 text-lg">
            选择您的角色进入
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* 学生输入页面 */}
          <motion.button
            onClick={() => router.push('/input')}
            whileHover={{ scale: 1.02, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="bg-gradient-to-br from-blue-400 via-pink-400 to-purple-400 rounded-2xl p-8 text-white shadow-xl hover:shadow-2xl transition-all"
          >
            <div className="flex flex-col items-center space-y-4">
              <div className="bg-white bg-opacity-20 rounded-full p-4">
                <Smartphone className="w-12 h-12" />
              </div>
              <h2 className="text-2xl font-bold">学生入口</h2>
              <p className="text-white text-opacity-90 text-sm">
                匿名提交你的吐槽
              </p>
              <div className="flex items-center gap-2 mt-4">
                <span className="text-sm">进入</span>
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          </motion.button>

          {/* 显示页面 */}
          <motion.button
            onClick={() => router.push('/screen')}
            whileHover={{ scale: 1.02, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="bg-gradient-to-br from-purple-400 via-pink-400 to-orange-400 rounded-2xl p-8 text-white shadow-xl hover:shadow-2xl transition-all"
          >
            <div className="flex flex-col items-center space-y-4">
              <div className="bg-white bg-opacity-20 rounded-full p-4">
                <Monitor className="w-12 h-12" />
              </div>
              <h2 className="text-2xl font-bold">投影屏幕</h2>
              <p className="text-white text-opacity-90 text-sm">
                查看弹幕墙、转盘和词云
              </p>
              <div className="flex items-center gap-2 mt-4">
                <span className="text-sm">进入</span>
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          </motion.button>
        </div>

        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>💡 提示：投影屏幕页面会显示二维码，学生可扫描进入输入页面</p>
        </div>
      </motion.div>
    </div>
  );
}
