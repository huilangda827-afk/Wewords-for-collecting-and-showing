// 获取本机局域网IP地址的工具函数

export function getNetworkIP(): string {
  if (typeof window === 'undefined') {
    return 'localhost';
  }

  // 尝试从URL获取
  const hostname = window.location.hostname;
  
  // 如果不是localhost，直接返回
  if (hostname !== 'localhost' && hostname !== '127.0.0.1') {
    return hostname;
  }

  // 如果是localhost，尝试获取局域网IP
  // 注意：浏览器出于安全考虑，无法直接获取本机IP
  // 所以我们需要在开发时手动配置，或者使用环境变量
  return 'localhost';
}

// 获取完整的访问URL
export function getAccessURL(path: string = ''): string {
  if (typeof window === 'undefined') {
    return `http://localhost:3000${path}`;
  }

  const protocol = window.location.protocol;
  const hostname = window.location.hostname;
  const port = window.location.port || (protocol === 'https:' ? '443' : '80');
  
  // 如果是localhost，提示用户需要配置局域网IP
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    // 返回当前URL，但会在组件中提示用户
    return `${protocol}//${hostname}:${port}${path}`;
  }

  return `${protocol}//${hostname}${port !== '80' && port !== '443' ? `:${port}` : ''}${path}`;
}



