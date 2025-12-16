'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export interface Complaint {
  id: string;
  content: string;
  color: string;
  timestamp: number;
}

interface DataContextType {
  complaints: Complaint[];
  addComplaint: (content: string) => Promise<void>;
  clearComplaints: () => Promise<void>;
  refreshComplaints: () => Promise<void>;
  loading: boolean;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const DOPAMINE_COLORS = [
  'bg-blue-400',
  'bg-pink-400',
  'bg-yellow-400',
  'bg-green-400',
  'bg-purple-400',
  'bg-orange-400',
  'bg-cyan-400',
  'bg-rose-400',
  'bg-indigo-400',
  'bg-emerald-400',
];

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);

  // 从服务器获取数据
  const fetchComplaints = useCallback(async () => {
    try {
      const response = await fetch('/api/complaints');
      if (response.ok) {
        const data = await response.json();
        setComplaints(data.complaints || []);
      }
    } catch (error) {
      console.error('Failed to fetch complaints:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  // 初始加载和定期刷新
  useEffect(() => {
    fetchComplaints();

    // 每2秒刷新一次数据（实现实时同步）
    const refreshInterval = setInterval(() => {
      fetchComplaints();
    }, 2000);

    return () => {
      clearInterval(refreshInterval);
    };
  }, [fetchComplaints]);

  const addComplaint = async (content: string) => {
    try {
      const color = DOPAMINE_COLORS[Math.floor(Math.random() * DOPAMINE_COLORS.length)];
      const response = await fetch('/api/complaints', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content: content.trim(), color }),
      });

      if (response.ok) {
        // 添加成功后立即刷新数据
        await fetchComplaints();
      } else {
        console.error('Failed to add complaint');
      }
    } catch (error) {
      console.error('Error adding complaint:', error);
    }
  };

  const clearComplaints = async () => {
    try {
      const response = await fetch('/api/complaints', {
        method: 'DELETE',
      });

      if (response.ok) {
        setComplaints([]);
      }
    } catch (error) {
      console.error('Error clearing complaints:', error);
    }
  };

  const refreshComplaints = fetchComplaints;

  return (
    <DataContext.Provider value={{ complaints, addComplaint, clearComplaints, refreshComplaints, loading }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}

