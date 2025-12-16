'use client';

import { useState, useRef, useEffect } from 'react';
import { Complaint } from '@/context/DataContext';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import WinnerModal from './WinnerModal';

interface LuckyWheelProps {
  complaints: Complaint[];
}

export default function LuckyWheel({ complaints }: LuckyWheelProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [leftWinner, setLeftWinner] = useState<Complaint | null>(null);
  const [rightWinner, setRightWinner] = useState<Complaint | null>(null);
  const [showModal, setShowModal] = useState(false);
  const wheelRef = useRef<HTMLDivElement>(null);
  const spinAudioRef = useRef<HTMLAudioElement | null>(null);
  const winAudioRef = useRef<HTMLAudioElement | null>(null);

  // 初始化音频
  useEffect(() => {
    if (typeof window !== 'undefined') {
      spinAudioRef.current = new Audio('/spin.mp3');
      winAudioRef.current = new Audio('/win.mp3');
      
      // 预加载音频
      spinAudioRef.current.preload = 'auto';
      winAudioRef.current.preload = 'auto';
      
      // 错误处理
      spinAudioRef.current.addEventListener('error', (e) => {
        console.warn('Spin audio failed to load:', e);
      });
      winAudioRef.current.addEventListener('error', (e) => {
        console.warn('Win audio failed to load:', e);
      });
    }
    
    return () => {
      if (spinAudioRef.current) {
        spinAudioRef.current.pause();
        spinAudioRef.current = null;
      }
      if (winAudioRef.current) {
        winAudioRef.current.pause();
        winAudioRef.current = null;
      }
    };
  }, []);

  const playSpinSound = () => {
    if (spinAudioRef.current) {
      spinAudioRef.current.currentTime = 0; // 重置到开始
      spinAudioRef.current.play().catch((err) => {
        console.warn('Spin sound play failed (autoplay policy):', err);
      });
    }
  };

  const playWinSound = () => {
    if (winAudioRef.current) {
      winAudioRef.current.currentTime = 0; // 重置到开始
      winAudioRef.current.play().catch((err) => {
        console.warn('Win sound play failed (autoplay policy):', err);
      });
    }
  };

  const spinWheel = () => {
    if (complaints.length === 0 || isSpinning) return;
    
    setIsSpinning(true);
    // 播放旋转音效
    playSpinSound();

    // Random rotation (multiple full spins + random angle)
    const spins = 5 + Math.random() * 5; // 5-10 full spins
    const randomAngle = Math.random() * 360;
    const totalRotation = rotation + spins * 360 + randomAngle;
    
    setRotation(totalRotation);

    // Calculate winners after animation - Task 2: Dual Winners
    setTimeout(() => {
      const normalizedAngle = (360 - (totalRotation % 360)) % 360;
      const segmentAngle = 360 / complaints.length;
      
      // Left pointer at 9 o'clock (270 degrees)
      const leftAngle = (270 - normalizedAngle + 360) % 360;
      const leftIndex = Math.floor(leftAngle / segmentAngle) % complaints.length;
      const leftComplaint = complaints[leftIndex] || complaints[0];
      
      // Right pointer at 3 o'clock (90 degrees)
      const rightAngle = (90 - normalizedAngle + 360) % 360;
      const rightIndex = Math.floor(rightAngle / segmentAngle) % complaints.length;
      const rightComplaint = complaints[rightIndex] || complaints[0];
      
      setLeftWinner(leftComplaint);
      setRightWinner(rightComplaint);
      setIsSpinning(false);
      
      // 停止旋转音效
      if (spinAudioRef.current) {
        spinAudioRef.current.pause();
        spinAudioRef.current.currentTime = 0;
      }
      
      // 播放获胜音效
      playWinSound();
      
      // Trigger confetti from both sides
      triggerConfetti();
      
      // Show modal
      setTimeout(() => {
        setShowModal(true);
      }, 500);
    }, 3000);
  };

  const triggerConfetti = () => {
    // Confetti from left side
    confetti({
      particleCount: 100,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.5 },
      colors: ['#3b82f6', '#ec4899', '#f59e0b', '#10b981', '#8b5cf6'],
    });

    // Confetti from right side
    confetti({
      particleCount: 100,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.5 },
      colors: ['#3b82f6', '#ec4899', '#f59e0b', '#10b981', '#8b5cf6'],
    });
  };

  if (complaints.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-white">
        <p className="text-gray-500 text-xl">暂无数据，请先提交一些吐槽</p>
      </div>
    );
  }

  const segmentAngle = 360 / complaints.length;

  return (
    <div className="w-full h-full bg-white flex items-center justify-center relative">
      <div className="relative">
        {/* Wheel Container */}
        <motion.div
          ref={wheelRef}
          className="relative w-96 h-96 rounded-full overflow-hidden shadow-2xl"
          animate={{ rotate: rotation }}
          transition={{
            duration: 3,
            ease: [0.17, 0.67, 0.12, 0.99], // Ease out for deceleration
          }}
        >
          {/* Wheel Segments */}
          {complaints.map((complaint, index) => {
            const startAngle = index * segmentAngle;
            const endAngle = (index + 1) * segmentAngle;
            const midAngle = (startAngle + endAngle) / 2;
            const radian = (midAngle * Math.PI) / 180;

            return (
              <div
                key={complaint.id}
                className={`absolute ${complaint.color}`}
                style={{
                  width: '100%',
                  height: '100%',
                  clipPath: `polygon(50% 50%, ${50 + 50 * Math.cos((startAngle * Math.PI) / 180)}% ${50 + 50 * Math.sin((startAngle * Math.PI) / 180)}%, ${50 + 50 * Math.cos((endAngle * Math.PI) / 180)}% ${50 + 50 * Math.sin((endAngle * Math.PI) / 180)}%)`,
                }}
              >
                <div
                  className="absolute text-white font-bold text-sm"
                  style={{
                    top: '50%',
                    left: '50%',
                    transform: `translate(-50%, -50%) rotate(${midAngle}deg) translateY(-120px) rotate(-${midAngle}deg)`,
                    whiteSpace: 'nowrap',
                    maxWidth: '100px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {complaint.content.length > 10
                    ? complaint.content.substring(0, 10) + '...'
                    : complaint.content}
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Left Pointer (9 o'clock) - Task 2 */}
        <div className="absolute top-1/2 left-0 transform -translate-y-1/2 -translate-x-2">
          <div className="w-0 h-0 border-t-[20px] border-b-[20px] border-l-[30px] border-t-transparent border-b-transparent border-l-red-500"></div>
        </div>
        
        {/* Right Pointer (3 o'clock) - Task 2 */}
        <div className="absolute top-1/2 right-0 transform -translate-y-1/2 translate-x-2">
          <div className="w-0 h-0 border-t-[20px] border-b-[20px] border-r-[30px] border-t-transparent border-b-transparent border-r-red-500"></div>
        </div>
      </div>

      {/* Spin Button */}
      <motion.button
        onClick={spinWheel}
        disabled={isSpinning || complaints.length === 0}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="absolute bottom-20 px-8 py-4 bg-gradient-to-r from-blue-400 via-pink-400 to-purple-400 text-white font-bold text-xl rounded-full shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSpinning ? '转盘中...' : '开始转盘'}
      </motion.button>

      {/* Winner Modal - Task 2: Dual Winners */}
      {showModal && leftWinner && rightWinner && (
        <WinnerModal
          leftComplaint={leftWinner}
          rightComplaint={rightWinner}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}

