import { memo } from 'react';

interface ClockProps {
  rotation: number;
  size?: number;
  isRunning?: boolean;
  justStopped?: boolean;
  handVisible?: boolean;
}

export const Clock = memo(({ rotation, size = 280, isRunning = false, justStopped = false, handVisible = true }: ClockProps) => {
  const strokeWidth = 3;
  const center = size / 2;
  const outerRadius = (size - strokeWidth * 2) / 2;
  const innerRadius = outerRadius - 8;
  const handLength = size * 0.38;
  
  // Button dimensions
  const buttonWidth = 24;
  const buttonHeight = 16;
  const buttonY = center - outerRadius - 20;

  return (
    <svg
      width={size}
      height={size + 50}
      viewBox={`0 0 ${size} ${size + 50}`}
      className="clock"
      style={{ marginTop: -25 }}
    >
      {/* Decorative crown/stem at top */}
      <rect
        x={center - 6}
        y={18}
        width={12}
        height={20}
        rx={3}
        fill="currentColor"
        className="text-clock-ring"
      />
      
      {/* Start button (left) */}
      <g 
        className={`transition-transform duration-150 ${isRunning ? 'stopwatch-button-pressed' : ''}`}
        style={{ 
          transformOrigin: `${center - 35}px ${buttonY + 28}px`,
          transform: isRunning ? 'translateY(2px)' : 'translateY(0)'
        }}
      >
        <rect
          x={center - 35 - buttonWidth / 2}
          y={buttonY + 20}
          width={buttonWidth}
          height={buttonHeight}
          rx={3}
          fill="currentColor"
          className="text-clock-marks"
        />
        <rect
          x={center - 35 - buttonWidth / 2 + 2}
          y={buttonY + 22}
          width={buttonWidth - 4}
          height={buttonHeight - 6}
          rx={2}
          fill="currentColor"
          className="text-clock-ring opacity-60"
        />
      </g>
      
      {/* Stop button (right) */}
      <g 
        className={`transition-transform duration-150 ${justStopped ? 'stopwatch-button-pressed' : ''}`}
        style={{ 
          transformOrigin: `${center + 35}px ${buttonY + 28}px`,
          transform: justStopped ? 'translateY(2px)' : 'translateY(0)'
        }}
      >
        <rect
          x={center + 35 - buttonWidth / 2}
          y={buttonY + 20}
          width={buttonWidth}
          height={buttonHeight}
          rx={3}
          fill="currentColor"
          className="text-clock-marks"
        />
        <rect
          x={center + 35 - buttonWidth / 2 + 2}
          y={buttonY + 22}
          width={buttonWidth - 4}
          height={buttonHeight - 6}
          rx={2}
          fill="currentColor"
          className="text-clock-ring opacity-60"
        />
      </g>
      
      {/* Main bezel ring */}
      <circle
        cx={center}
        cy={center + 25}
        r={outerRadius}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth + 4}
        className="text-clock-marks"
      />
      
      {/* Outer circle */}
      <circle
        cx={center}
        cy={center + 25}
        r={outerRadius - 3}
        fill="hsl(var(--background))"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        className="text-clock-ring"
      />
      
      {/* Inner track circle */}
      <circle
        cx={center}
        cy={center + 25}
        r={innerRadius}
        fill="none"
        stroke="currentColor"
        strokeWidth={1}
        className="text-clock-marks opacity-30"
      />
      
      {/* Minute marks (60 marks) */}
      {Array.from({ length: 60 }).map((_, i) => {
        const angle = i * 6;
        const rad = (angle - 90) * (Math.PI / 180);
        const isQuarter = i % 15 === 0;
        const isFive = i % 5 === 0;
        const innerR = isQuarter ? innerRadius - 18 : isFive ? innerRadius - 12 : innerRadius - 6;
        const outerR = innerRadius - 2;
        const lineWidth = isQuarter ? 2.5 : isFive ? 1.5 : 0.8;
        
        return (
          <line
            key={angle}
            x1={center + innerR * Math.cos(rad)}
            y1={center + 25 + innerR * Math.sin(rad)}
            x2={center + outerR * Math.cos(rad)}
            y2={center + 25 + outerR * Math.sin(rad)}
            stroke="currentColor"
            strokeWidth={lineWidth}
            className={isQuarter ? "text-clock-ring" : "text-clock-marks"}
          />
        );
      })}
      
      {/* Quarter numbers */}
      {[
        { num: '15', angle: 0 },
        { num: '30', angle: 90 },
        { num: '45', angle: 180 },
        { num: '60', angle: 270 },
      ].map(({ num, angle }) => {
        const rad = (angle - 90) * (Math.PI / 180);
        const textR = innerRadius - 32;
        return (
          <text
            key={num}
            x={center + textR * Math.cos(rad)}
            y={center + 25 + textR * Math.sin(rad)}
            textAnchor="middle"
            dominantBaseline="central"
            fill="currentColor"
            className="text-clock-ring"
            style={{ 
              fontSize: '14px', 
              fontWeight: 600,
              fontFamily: 'system-ui, sans-serif'
            }}
          >
            {num}
          </text>
        );
      })}

      {/* Hand - conditionally visible */}
      {handVisible && (
        <>
          <line
            x1={center}
            y1={center + 25}
            x2={center}
            y2={center + 25 - handLength}
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            className="text-clock-hand"
            style={{
              transformOrigin: `${center}px ${center + 25}px`,
              transform: `rotate(${rotation}deg)`,
            }}
          />
          
          {/* Hand tail */}
          <line
            x1={center}
            y1={center + 25}
            x2={center}
            y2={center + 25 + 20}
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            className="text-clock-hand"
            style={{
              transformOrigin: `${center}px ${center + 25}px`,
              transform: `rotate(${rotation}deg)`,
            }}
          />
        </>
      )}

      {/* Center hub outer */}
      <circle
        cx={center}
        cy={center + 25}
        r={12}
        fill="currentColor"
        className="text-clock-marks"
      />
      
      {/* Center hub inner */}
      <circle
        cx={center}
        cy={center + 25}
        r={8}
        fill="currentColor"
        className="text-clock-center"
      />
      
      {/* Center dot */}
      <circle
        cx={center}
        cy={center + 25}
        r={3}
        fill="hsl(var(--background))"
      />
    </svg>
  );
});

Clock.displayName = 'Clock';
