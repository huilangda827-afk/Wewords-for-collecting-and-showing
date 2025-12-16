// 词云布局工具：将词排列成"102"形状

interface WordPosition {
  x: number;
  y: number;
  word: string;
  size: number;
  color: string;
}

interface WordData {
  word: string;
  count: number;
  size: number;
  color: string;
}

// 检查点是否在"102"形状内
function isPointIn102Shape(x: number, y: number, width: number, height: number): boolean {
  // 将坐标归一化到0-1范围
  const nx = x / width;
  const ny = y / height;
  
  // "102"形状的精确定义
  // 数字1：左侧竖线，x: 0.08-0.22, y: 0.05-0.95
  const inOne = nx >= 0.08 && nx <= 0.22 && ny >= 0.05 && ny <= 0.95;
  
  // 数字0：中间圆形，中心在 (0.5, 0.5)，半径约0.18
  const centerX = 0.5;
  const centerY = 0.5;
  const radius = 0.18;
  const distFromCenter = Math.sqrt(
    Math.pow(nx - centerX, 2) + Math.pow(ny - centerY, 2)
  );
  // 圆形区域，但要排除中心的小圆（形成0的中间空洞）
  const innerRadius = 0.08;
  const inZero = distFromCenter <= radius && distFromCenter >= innerRadius && nx >= 0.32 && nx <= 0.68;
  
  // 数字2：右侧，由多个区域组成
  // 上横线：x: 0.68-0.92, y: 0.05-0.25
  // 中间斜线区域：x: 0.68-0.92, y: 0.25-0.55 (斜线效果)
  // 下横线：x: 0.68-0.92, y: 0.55-0.75
  // 底部横线：x: 0.68-0.92, y: 0.75-0.95
  const inTwoTop = nx >= 0.68 && nx <= 0.92 && ny >= 0.05 && ny <= 0.25;
  const inTwoMiddle = nx >= 0.68 && nx <= 0.92 && ny >= 0.25 && ny <= 0.55;
  const inTwoBottom = nx >= 0.68 && nx <= 0.92 && ny >= 0.55 && ny <= 0.95;
  const inTwo = inTwoTop || inTwoMiddle || inTwoBottom;
  
  return inOne || inZero || inTwo;
}

// 检查位置是否与已有词重叠
function isOverlapping(
  x: number,
  y: number,
  size: number,
  existingWords: WordPosition[],
  padding: number = 5
): boolean {
  for (const word of existingWords) {
    const distance = Math.sqrt(
      Math.pow(x - word.x, 2) + Math.pow(y - word.y, 2)
    );
    const minDistance = (size + word.size) / 2 + padding;
    if (distance < minDistance) {
      return true;
    }
  }
  return false;
}

// 生成"102"形状的词云布局
export function generate102Layout(
  words: WordData[],
  containerWidth: number = 1200,
  containerHeight: number = 600
): WordPosition[] {
  const positions: WordPosition[] = [];
  const maxAttempts = 1000;
  
  // 按大小排序，大的词先放置
  const sortedWords = [...words].sort((a, b) => b.size - a.size);
  
  for (const word of sortedWords) {
    let placed = false;
    let attempts = 0;
    
    while (!placed && attempts < maxAttempts) {
      // 随机生成位置
      const x = Math.random() * containerWidth;
      const y = Math.random() * containerHeight;
      
      // 检查是否在"102"形状内
      if (isPointIn102Shape(x, y, containerWidth, containerHeight)) {
        // 检查是否与已有词重叠
        if (!isOverlapping(x, y, word.size, positions)) {
          positions.push({
            x,
            y,
            word: word.word,
            size: word.size,
            color: word.color,
          });
          placed = true;
        }
      }
      
      attempts++;
    }
    
    // 如果无法放置，尝试在形状边缘附近放置
    if (!placed) {
      for (let attempt = 0; attempt < 500; attempt++) {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 200 + 100;
        const centerX = containerWidth / 2;
        const centerY = containerHeight / 2;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;
        
        if (
          isPointIn102Shape(x, y, containerWidth, containerHeight) &&
          !isOverlapping(x, y, word.size, positions)
        ) {
          positions.push({
            x,
            y,
            word: word.word,
            size: word.size,
            color: word.color,
          });
          placed = true;
          break;
        }
      }
    }
  }
  
  return positions;
}

