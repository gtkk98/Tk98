import { useState, useEffect } from 'react';

export function useTypingEffect(words: string[], typingSpeed = 150, deletingSpeed = 100, pauseDuration = 2000) {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    
    // Determine the current word based on the loop iteration
    const i = loopNum % words.length;
    const fullText = words[i];

    if (isDeleting) {
      // Deleting characters
      timer = setTimeout(() => {
        setText(fullText.substring(0, text.length - 1));
      }, deletingSpeed);
    } else {
      // Typing characters
      timer = setTimeout(() => {
        setText(fullText.substring(0, text.length + 1));
      }, typingSpeed);
    }

    // Logic to switch between typing, pausing, and deleting
    if (!isDeleting && text === fullText) {
      timer = setTimeout(() => setIsDeleting(true), pauseDuration);
    } else if (isDeleting && text === '') {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }, typingSpeed);
    }

    return () => clearTimeout(timer); // Cleanup memory to prevent memory leaks
  }, [text, isDeleting, loopNum, words, typingSpeed, deletingSpeed, pauseDuration]);

  return text;
}