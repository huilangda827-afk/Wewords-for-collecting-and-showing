// "102"形状词云布局工具

interface WordPosition {
  x: number;
  y: number;
  word: string;
  size: number;
  color: string;
  rotation: number;
}

interface WordData {
  word: string;
  count: number;
  size: number;
  color: string;
}

// 创建"102"形状的mask（返回一个函数，检查点是否在形状内）
function create102Mask(width: number, height: number): (x: number, y: number) => boolean {
  return (x: number, y: number) => {
    const nx = x / width;
    const ny = y / height;
    
    // 数字1：左侧竖线
    const inOne = nx >= 0.08 && nx <= 0.22 && ny >= 0.05 && ny <= 0.95;
    
    // 数字0：中间圆形（带中心空洞）
    const centerX = 0.5;
    const centerY = 0.5;
    const outerRadius = 0.18;
    const innerRadius = 0.08;
    const distFromCenter = Math.sqrt(
      Math.pow(nx - centerX, 2) + Math.pow(ny - centerY, 2)
    );
    const inZero = distFromCenter <= outerRadius && distFromCenter >= innerRadius && nx >= 0.32 && nx <= 0.68;
    
    // 数字2：右侧多段区域
    // 上横线
    const inTwoTop = nx >= 0.68 && nx <= 0.92 && ny >= 0.05 && ny <= 0.25;
    // 中间斜线区域（简化）
    const inTwoMiddle = nx >= 0.68 && nx <= 0.92 && ny >= 0.25 && ny <= 0.55;
    // 下横线
    const inTwoBottom = nx >= 0.68 && nx <= 0.92 && ny >= 0.55 && ny <= 0.95;
    const inTwo = inTwoTop || inTwoMiddle || inTwoBottom;
    
    return inOne || inZero || inTwo;
  };
}

// 检查词是否与已有词重叠
function checkCollision(
  x: number,
  y: number,
  width: number,
  height: number,
  size: number,
  rotation: number,
  existingWords: WordPosition[]
): boolean {
  for (const word of existingWords) {
    const dx = x - word.x;
    const dy = y - word.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    // 简化的碰撞检测：基于词的大小
    const minDistance = (size + word.size) / 2 + 10; // 10px padding
    if (distance < minDistance) {
      return true;
    }
  }
  return false;
}

// 生成"102"形状的词云布局
export function generate102WordCloud(
  words: WordData[],
  containerWidth: number = 1200,
  containerHeight: number = 600
): WordPosition[] {
  const positions: WordPosition[] = [];
  const mask = create102Mask(containerWidth, containerHeight);
  const maxAttempts = 2000;
  
  // 按大小排序，大的词先放置
  const sortedWords = [...words].sort((a, b) => b.size - a.size);
  
  for (const word of sortedWords) {
    let placed = false;
    let attempts = 0;
    
    while (!placed && attempts < maxAttempts) {
      // 随机生成位置
      const x = Math.random() * containerWidth;
      const y = Math.random() * containerHeight;
      
      // 随机旋转（0或90度）
      const rotation = Math.random() < 0.5 ? 0 : 90;
      
      // 检查是否在"102"形状内
      if (mask(x, y)) {
        // 检查是否与已有词重叠
        if (!checkCollision(x, y, containerWidth, containerHeight, word.size, rotation, positions)) {
          positions.push({
            x,
            y,
            word: word.word,
            size: word.size,
            color: word.color,
            rotation,
          });
          placed = true;
        }
      }
      
      attempts++;
    }
    
    // 如果无法放置，尝试在形状边缘附近放置
    if (!placed) {
      for (let attempt = 0; attempt < 300; attempt++) {
        // 在形状区域内更密集地尝试
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 150 + 50;
        const centerX = containerWidth / 2;
        const centerY = containerHeight / 2;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;
        const rotation = Math.random() < 0.5 ? 0 : 90;
        
        if (
          mask(x, y) &&
          !checkCollision(x, y, containerWidth, containerHeight, word.size, rotation, positions)
        ) {
          positions.push({
            x,
            y,
            word: word.word,
            size: word.size,
            color: word.color,
            rotation,
          });
          placed = true;
          break;
        }
      }
    }
  }
  
  return positions;
}



