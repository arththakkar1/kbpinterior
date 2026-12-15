"use client";

interface RollTextProps {
  text: string;
}

export function RollText({ text }: RollTextProps) {
  const chars = Array.from(text);
  return (
    <span className="roll" aria-hidden="true">
      <span className="roll-a">
        {chars.map((char, index) => (
          <i key={`a-${index}`} style={{ "--i": index } as React.CSSProperties}>
            {char === " " ? "\u00A0" : char}
          </i>
        ))}
      </span>
      <span className="roll-b">
        {chars.map((char, index) => (
          <i key={`b-${index}`} style={{ "--i": index } as React.CSSProperties}>
            {char === " " ? "\u00A0" : char}
          </i>
        ))}
      </span>
    </span>
  );
}
