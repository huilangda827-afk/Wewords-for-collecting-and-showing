import { NextResponse } from 'next/server';

// 简单的内存存储（生产环境应使用数据库）
let complaintsStore: Array<{
  id: string;
  content: string;
  color: string;
  timestamp: number;
}> = [];

export async function GET() {
  return NextResponse.json({ complaints: complaintsStore });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { content, color } = body;

    if (!content || typeof content !== 'string') {
      return NextResponse.json(
        { error: 'Content is required' },
        { status: 400 }
      );
    }

    const newComplaint = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      content: content.trim(),
      color: color || getRandomColor(),
      timestamp: Date.now(),
    };

    complaintsStore.push(newComplaint);

    return NextResponse.json({ complaint: newComplaint, success: true });
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid request' },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  complaintsStore = [];
  return NextResponse.json({ success: true });
}

function getRandomColor(): string {
  const colors = [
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
  return colors[Math.floor(Math.random() * colors.length)];
}



