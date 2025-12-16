'use client';

import { useState, useEffect } from 'react';
import { Copy, Check, RefreshCw } from 'lucide-react';

export default function IPDisplay() {
  const [ipAddress, setIpAddress] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchIP();
  }, []);

  const fetchIP = async () => {
    setLoading(true);
    try {
      // 尝试从API获取IP
      const response = await fetch('/api/get-ip');
      if (response.ok) {
        const data = await response.json();
        setIpAddress(data.ip || '');
      } else {
        // 如果API失败，使用window.location.hostname
        const hostname = window.location.hostname;
        if (hostname !== 'localhost' && hostname !== '127.0.0.1') {
          setIpAddress(hostname);
        } else {
          setIpAddress('需要配置局域网IP');
        }
      }
    } catch (error) {
      console.error('Failed to fetch IP:', error);
      const hostname = window.location.hostname;
      if (hostname !== 'localhost' && hostname !== '127.0.0.1') {
        setIpAddress(hostname);
      } else {
        setIpAddress('需要配置局域网IP');
      }
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async () => {
    if (!ipAddress || ipAddress === '需要配置局域网IP') return;
    try {
      await navigator.clipboard.writeText(ipAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  if (loading) {
    return (
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-800">
        正在获取IP地址...
      </div>
    );
  }

  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-semibold text-yellow-900 text-sm">本机IP地址：</h4>
        <div className="flex items-center gap-2">
          <button
            onClick={fetchIP}
            className="text-yellow-700 hover:text-yellow-900 transition-colors"
            title="刷新"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          {ipAddress !== '需要配置局域网IP' && (
            <button
              onClick={copyToClipboard}
              className="text-yellow-700 hover:text-yellow-900 transition-colors"
              title="复制IP"
            >
              {copied ? (
                <Check className="w-4 h-4 text-green-600" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <code className="bg-white px-3 py-1 rounded border border-yellow-300 text-yellow-900 font-mono text-sm flex-1">
          {ipAddress}
        </code>
      </div>
      {ipAddress === '需要配置局域网IP' && (
        <p className="text-xs text-yellow-700 mt-2">
          💡 提示：在命令行运行 <code className="bg-white px-1 rounded">npm run dev -- -H 0.0.0.0</code> 或查看网络设置获取IP
        </p>
      )}
    </div>
  );
}



