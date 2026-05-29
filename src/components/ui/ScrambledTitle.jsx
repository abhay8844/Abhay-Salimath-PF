import React, { useState, useEffect, useRef } from 'react';

class TextScramble {
  constructor(el) {
    this.el = el;
    this.chars = '!<>-_\\/[]{}—=+*^?#';
    this.queue = [];
    this.frame = 0;
    this.frameRequest = 0;
    this.resolve = () => {};
    this.update = this.update.bind(this);
    this._hasScrambled = false;
  }

  setText(newText) {
    const oldText = this.el.getAttribute('data-text') || '';
    this.el.setAttribute('data-text', newText);
    
    const length = Math.max(oldText.length, newText.length);
    const promise = new Promise((resolve) => (this.resolve = resolve));
    this.queue = [];
    
    for (let i = 0; i < length; i++) {
      const from = oldText[i] || '';
      const to = newText[i] || '';
      const start = Math.floor(Math.random() * 40);
      const end = start + Math.floor(Math.random() * 40);
      this.queue.push({ from, to, start, end });
    }
    
    cancelAnimationFrame(this.frameRequest);
    this.frame = 0;
    this.update();
    return promise;
  }

  update() {
    let output = '';
    let complete = 0;
    
    for (let i = 0, n = this.queue.length; i < n; i++) {
      let { from, to, start, end, char } = this.queue[i];
      if (this.frame >= end) {
        complete++;
        output += to;
      } else if (this.frame >= start) {
        if (!char || Math.random() < 0.28) {
          char = this.chars[Math.floor(Math.random() * this.chars.length)];
          this.queue[i].char = char;
        }
        output += `<span class="dud" style="opacity: 0.5; color: var(--foreground);">${char}</span>`;
      } else {
        output += from;
      }
    }
    
    this.el.innerHTML = output;
    if (complete === this.queue.length) {
      this.resolve();
    } else {
      this.frameRequest = requestAnimationFrame(this.update);
      this.frame++;
    }
  }

  disconnect() {
    cancelAnimationFrame(this.frameRequest);
  }
}

// Wrap the animated part in a memoized component that NEVER re-renders.
// This prevents React from interfering with the manual DOM mutations (innerHTML).
const UnmanagedText = React.memo(({ elementRef }) => {
  return <span ref={elementRef} dangerouslySetInnerHTML={{ __html: '&nbsp;' }} />;
}, () => true);

const ScrambledTitle = ({ text, as: Component = 'h2', className, style }) => {
  const elementRef = useRef(null);
  const scramblerRef = useRef(null);

  useEffect(() => {
    if (elementRef.current && !scramblerRef.current) {
      scramblerRef.current = new TextScramble(elementRef.current);
    }
    return () => {
      if (scramblerRef.current) {
        scramblerRef.current.disconnect();
      }
    };
  }, []);

  useEffect(() => {
    if (!elementRef.current) return;
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && scramblerRef.current && text && !scramblerRef.current._hasScrambled) {
          scramblerRef.current._hasScrambled = true;
          scramblerRef.current.setText(text);
        }
      });
    }, { threshold: 0.1 });
    
    observer.observe(elementRef.current);
    
    return () => observer.disconnect();
  }, [text]);

  return (
    <Component className={className} style={style}>
      <UnmanagedText elementRef={elementRef} />
    </Component>
  );
};

export default ScrambledTitle;
