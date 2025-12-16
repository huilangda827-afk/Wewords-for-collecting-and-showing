'use client';

import { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { X, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import IPDisplay from './IPDisplay';

interface QRCodeDisplayProps {
  url: string;
  title?: string;
}

export default function QRCodeDisplay({ url, title = '扫描二维码参与' }: QRCodeDisplayProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [currentUrl, setCurrentUrl] = useState('');
  const [networkIP, setNetworkIP] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // 获取当前页面的完整URL
    if (typeof window !== 'undefined') {
      const updateURL = async () => {
        try {
          // 尝试获取本机IP
          const response = await fetch('/api/get-ip');
          if (response.ok) {
            const data = await response.json();
            const ip = data.ip;
            if (ip && ip !== 'localhost') {
              setNetworkIP(ip);
              const protocol = window.location.protocol;
              const port = window.location.port || '3000';
              setCurrentUrl(`${protocol}//${ip}:${port}${url}`);
            } else {
              // 使用当前hostname
              const hostname = window.location.hostname;
              const protocol = window.location.protocol;
              const port = window.location.port || '3000';
              setCurrentUrl(`${protocol}//${hostname}:${port}${url}`);
              setNetworkIP(hostname);
            }
          } else {
            // 回退到使用当前hostname
            const hostname = window.location.hostname;
            const protocol = window.location.protocol;
            const port = window.location.port || '3000';
            setCurrentUrl(`${protocol}//${hostname}:${port}${url}`);
            setNetworkIP(hostname);
          }
        } catch (error) {
          // 回退到使用当前hostname
          const hostname = window.location.hostname;
          const protocol = window.location.protocol;
          const port = window.location.port || '3000';
          setCurrentUrl(`${protocol}//${hostname}:${port}${url}`);
          setNetworkIP(hostname);
        }
      };
      updateURL();
    }
  }, [url]);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="fixed top-4 right-4 bg-white rounded-2xl shadow-2xl p-6 z-50 border-2 border-gray-200"
      >
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900">{title}</h3>
          <button
            onClick={() => setIsVisible(false)}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex flex-col items-center space-y-3">
          <div className="bg-white p-4 rounded-lg border-2 border-gray-100">
            <QRCodeSVG
              value={currentUrl}
              size={200}
              level="H"
              includeMargin={true}
            />
          </div>
          
          <div className="text-center w-full">
            <p className="text-sm text-gray-600 mb-2">访问链接：</p>
            <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-2">
              <a
                href={currentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:text-blue-600 text-xs break-all underline flex-1 text-left"
              >
                {currentUrl}
              </a>
              <button
                onClick={copyToClipboard}
                className="text-gray-500 hover:text-gray-700 transition-colors flex-shrink-0"
                title="复制链接"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
            <div className="mt-3">
              <IPDisplay />
            </div>
            {networkIP === 'localhost' || networkIP === '127.0.0.1' ? (
              <p className="text-xs text-orange-600 mt-2 bg-orange-50 p-2 rounded">
                ⚠️ 手机需与电脑在同一WiFi，使用上方IP地址访问
              </p>
            ) : (
              <p className="text-xs text-green-600 mt-2 bg-green-50 p-2 rounded">
                ✅ 手机扫描二维码或访问上方链接即可参与
              </p>
            )}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

