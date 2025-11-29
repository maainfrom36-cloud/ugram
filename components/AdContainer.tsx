
import React, { useEffect, useRef } from 'react';

interface AdContainerProps {
  code: string;
  className?: string;
}

export const AdContainer: React.FC<AdContainerProps> = ({ code, className }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current && code) {
      // Clear previous content
      containerRef.current.innerHTML = '';

      // Create a temporary container to parse the HTML
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = code;

      // Move elements to the real container, executing scripts manually
      Array.from(tempDiv.childNodes).forEach((node) => {
        if (node.nodeName === 'SCRIPT') {
          const oldScript = node as HTMLScriptElement;
          const newScript = document.createElement('script');
          
          // Copy attributes
          Array.from(oldScript.attributes).forEach((attr) => {
            newScript.setAttribute(attr.name, attr.value);
          });
          
          // Copy content
          newScript.textContent = oldScript.textContent;
          
          // Append to execute
          containerRef.current?.appendChild(newScript);
        } else {
          containerRef.current?.appendChild(node.cloneNode(true));
        }
      });
    }
  }, [code]);

  return <div ref={containerRef} className={className} />;
};
