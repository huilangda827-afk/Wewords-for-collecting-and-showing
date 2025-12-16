// 中文分词工具

// 常见停用词
const STOP_WORDS = new Set([
  '的', '了', '是', '我', '你', '他', '她', '它', '们', '这', '那', '在', '有', '和', '就', '不', '人', '都', '一', '一个', '上', '也', '很', '到', '说', '要', '去', '你', '会', '着', '没有', '看', '好', '自己', '这'
]);

// 简单的中文分词函数（改进版，支持常见词组识别）
export function segmentChinese(text: string): string[] {
  const words: string[] = [];
  let currentWord = '';
  
  // 常见词组模式（可以扩展）
  const commonPhrases = [
    '模电', '数电', '高数', '线代', '概率', '大物', '实验', '作业', '考试', '上课',
    '老师', '同学', '室友', '食堂', '图书馆', '教室', '宿舍', '课程', '学分', '成绩'
  ];
  
  // 先尝试匹配常见词组
  let remainingText = text;
  for (const phrase of commonPhrases) {
    const regex = new RegExp(phrase, 'g');
    const matches = [...remainingText.matchAll(regex)];
    matches.forEach(() => {
      words.push(phrase);
    });
    remainingText = remainingText.replace(regex, ' ');
  }
  
  // 处理剩余文本
  for (let i = 0; i < remainingText.length; i++) {
    const char = remainingText[i];
    
    // 中文字符
    if (/[\u4e00-\u9fa5]/.test(char)) {
      currentWord += char;
      
      // 如果下一个字符不是中文，保存当前词（至少2个字符）
      if (i === remainingText.length - 1 || !/[\u4e00-\u9fa5]/.test(remainingText[i + 1])) {
        if (currentWord.length >= 2) {
          words.push(currentWord);
        }
        currentWord = '';
      }
    } else if (/[a-zA-Z]/.test(char)) {
      // 英文单词
      currentWord += char;
      if (i === remainingText.length - 1 || !/[a-zA-Z]/.test(remainingText[i + 1])) {
        if (currentWord.length > 0) {
          words.push(currentWord);
          currentWord = '';
        }
      }
    } else {
      // 标点符号，重置
      if (currentWord.length >= 2) {
        words.push(currentWord);
        currentWord = '';
      }
    }
  }
  
  return words.filter(w => w.length > 0);
}

// 过滤停用词
export function filterStopWords(words: string[]): string[] {
  return words.filter(word => {
    // 过滤停用词
    if (STOP_WORDS.has(word)) return false;
    // 过滤单字符（除非是重要词）
    if (word.length === 1) return false;
    return true;
  });
}

// 完整的分词流程
export function tokenizeText(text: string): string[] {
  // 先按标点符号分割句子
  const sentences = text.split(/[，。！？、；：\s]/).filter(s => s.length > 0);
  
  const allWords: string[] = [];
  sentences.forEach(sentence => {
    const words = segmentChinese(sentence);
    allWords.push(...words);
  });
  
  // 过滤停用词
  return filterStopWords(allWords);
}
