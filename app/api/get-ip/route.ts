import { NextResponse } from 'next/server';
import os from 'os';

export async function GET() {
  try {
    const interfaces = os.networkInterfaces();
    let ip = '';

    // 查找局域网IP（通常是192.168.x.x或10.x.x.x）
    for (const name of Object.keys(interfaces)) {
      const nets = interfaces[name];
      if (nets) {
        for (const net of nets) {
          // 跳过内部（即127.0.0.1）和非IPv4地址
          if (net.family === 'IPv4' && !net.internal) {
            ip = net.address;
            break;
          }
        }
        if (ip) break;
      }
    }

    return NextResponse.json({ ip: ip || 'localhost' });
  } catch (error) {
    return NextResponse.json({ ip: 'localhost' }, { status: 500 });
  }
}



