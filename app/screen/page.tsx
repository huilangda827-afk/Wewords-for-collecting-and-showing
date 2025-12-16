'use client';

import { useState } from 'react';
import { useData } from '@/context/DataContext';
import FlowingWall from '@/components/FlowingWall';
import LuckyWheel from '@/components/LuckyWheel';
import WordCloud from '@/components/WordCloud';
import ControlDock from '@/components/ControlDock';
import QRCodeDisplay from '@/components/QRCodeDisplay';

type Mode = 'wall' | 'wheel' | 'cloud';

export default function ScreenPage() {
  const [mode, setMode] = useState<Mode>('wall');
  const { complaints, loading } = useData();

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Main Content Area */}
      <div className="w-full h-screen">
        {loading ? (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-gray-500">加载中...</div>
          </div>
        ) : (
          <>
            {mode === 'wall' && <FlowingWall complaints={complaints} />}
            {mode === 'wheel' && <LuckyWheel complaints={complaints} />}
            {mode === 'cloud' && <WordCloud complaints={complaints} />}
          </>
        )}
      </div>

      {/* QR Code Display - 让学生扫描进入输入页面 */}
      <QRCodeDisplay url="/input" title="扫描二维码参与吐槽" />

      {/* Floating Control Dock */}
      <ControlDock mode={mode} setMode={setMode} />
    </div>
  );
}

