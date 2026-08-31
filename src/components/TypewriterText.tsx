import { useState, useEffect, CSSProperties } from 'react';

interface TypewriterProps {
  words: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseTime?: number;
  style?: CSSProperties;
  className?: string;
  cursorColor?: string;
}

export default function TypewriterText({
  words,
  typingSpeed = 80,
  deletingSpeed = 40,
  pauseTime = 2000,
  style = {},
  className = '',
  cursorColor = 'var(--color-primary, #ea580c)',
}: TypewriterProps) {
  const [wordIdx, setWordIdx] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!words || words.length === 0) return;
    const fullWord = words[wordIdx % words.length];
    let timeout: NodeJS.Timeout;

    if (!isDeleting && currentText === fullWord) {
      timeout = setTimeout(() => setIsDeleting(true), pauseTime);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setWordIdx((prev) => (prev + 1) % words.length);
    } else {
      timeout = setTimeout(
        () => {
          setCurrentText((prev) =>
            isDeleting
              ? fullWord.substring(0, prev.length - 1)
              : fullWord.substring(0, prev.length + 1)
          );
        },
        isDeleting ? deletingSpeed : typingSpeed
      );
    }

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, wordIdx, words, typingSpeed, deletingSpeed, pauseTime]);

  return (
    <span className={`typewriter-container ${className}`} style={{ display: 'inline', ...style }}>
      <span>{currentText}</span>
      <span
        className="typewriter-cursor"
        style={{
          display: 'inline-block',
          width: '3px',
          height: '0.85em',
          backgroundColor: cursorColor,
          marginLeft: '4px',
          verticalAlign: 'baseline',
          borderRadius: '1px',
        }}
      />
    </span>
  );
}
