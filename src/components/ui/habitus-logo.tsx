import React from 'react';
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';

const logoVariants = cva(
  "transition-all duration-200",
  {
    variants: {
      variant: {
        light: "filter-none",
        dark: "filter-none", 
        blue: "filter-none",
        gradient: "filter-none"
      },
    },
    defaultVariants: {
      variant: "light",
    },
  }
);

interface HabitusLogoProps extends VariantProps<typeof logoVariants> {
  width?: number;
  height?: number;
  className?: string;
}

const HabitusLogo = React.forwardRef<SVGSVGElement, HabitusLogoProps>(
  ({ variant = "light", width = 32, height = 32, className, ...props }, ref) => {
    const size = Math.max(width, height);
    const uniqueId = React.useId();
    
    // Calculate responsive dimensions based on size
    const padding = size * 0.125; // 12.5% padding
    const innerSize = size - (padding * 2);
    const cornerRadius = size * 0.1875; // ~3/16 of size
    const strokeWidth = Math.max(1, size * 0.0375); // Responsive stroke width
    
    // Corner dots
    const dotRadius = size * 0.0625; // 1/16 of size
    const dotOffset = padding + (innerSize * 0.25);
    
    // Center circle
    const centerRadius = size * 0.09375; // 3/32 of size
    const centerInnerRadius = centerRadius * 0.5;
    
    // Connection lines
    const lineOpacity = 0.4;
    const lineStrokeWidth = Math.max(0.4, strokeWidth * 0.5);

    // Define color schemes based on variant
    const getColorScheme = () => {
      switch (variant) {
        case 'dark':
          return {
            mainGradient: { start: '#e5e7eb', stop: '#9ca3af' }, // gray-200 to gray-400
            techAccent: { start: '#06b6d4', stop: '#0891b2' }, // cyan-500 to cyan-600
            centerGradient: { start: '#f59e0b', stop: '#d97706' }, // amber-500 to amber-600
            centerFill: '#1f2937', // gray-800
            bgOpacity: 0.1,
            strokeOpacity: 0.6,
          };
        case 'blue':
          return {
            mainGradient: { start: '#dbeafe', stop: '#bfdbfe' }, // blue-100 to blue-200
            techAccent: { start: '#60a5fa', stop: '#3b82f6' }, // blue-400 to blue-500
            centerGradient: { start: '#fbbf24', stop: '#f59e0b' }, // amber-400 to amber-500
            centerFill: '#ffffff',
            bgOpacity: 0.2,
            strokeOpacity: 0.8,
          };
        case 'gradient':
          return {
            mainGradient: { start: '#a855f7', stop: '#3b82f6' }, // purple-500 to blue-500
            techAccent: { start: '#06b6d4', stop: '#8b5cf6' }, // cyan-500 to violet-500
            centerGradient: { start: '#f59e0b', stop: '#ef4444' }, // amber-500 to red-500
            centerFill: '#ffffff',
            bgOpacity: 0.15,
            strokeOpacity: 0.9,
          };
        case 'light':
        default:
          return {
            mainGradient: { start: '#6366f1', stop: '#3b82f6' }, // indigo-500 to blue-500
            techAccent: { start: '#06b6d4', stop: '#3b82f6' }, // cyan-500 to blue-500
            centerGradient: { start: '#f59e0b', stop: '#ef4444' }, // amber-500 to red-500
            centerFill: '#ffffff',
            bgOpacity: 0.15,
            strokeOpacity: 0.8,
          };
      }
    };

    const colors = getColorScheme();

    return (
      <svg
        ref={ref}
        width={width}
        height={height}
        viewBox={`0 0 ${size} ${size}`}
        xmlns="http://www.w3.org/2000/svg"
        className={cn(logoVariants({ variant }), className)}
        {...props}
      >
        <defs>
          <linearGradient id={`mainGradient-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: colors.mainGradient.start, stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: colors.mainGradient.stop, stopOpacity: 1 }} />
          </linearGradient>
          
          <linearGradient id={`techAccent-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: colors.techAccent.start, stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: colors.techAccent.stop, stopOpacity: 1 }} />
          </linearGradient>
          
          <linearGradient id={`centerGradient-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: colors.centerGradient.start, stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: colors.centerGradient.stop, stopOpacity: 1 }} />
          </linearGradient>
        </defs>

        {/* Background glassmorphism */}
        <rect 
          x={padding} 
          y={padding} 
          width={innerSize} 
          height={innerSize}
          fill={`url(#mainGradient-${uniqueId})`}
          opacity={colors.bgOpacity}
          rx={cornerRadius}
        />
        
        {/* Main border */}
        <rect 
          x={padding} 
          y={padding} 
          width={innerSize} 
          height={innerSize}
          fill="none"
          stroke={`url(#mainGradient-${uniqueId})`}
          strokeWidth={strokeWidth}
          rx={cornerRadius}
          opacity={colors.strokeOpacity}
        />
        
        {/* Corner management dots */}
        <circle 
          cx={dotOffset} 
          cy={dotOffset} 
          r={dotRadius} 
          fill={`url(#techAccent-${uniqueId})`} 
          opacity="0.8"
        />
        <circle 
          cx={size - dotOffset} 
          cy={dotOffset} 
          r={dotRadius} 
          fill={`url(#techAccent-${uniqueId})`} 
          opacity="0.8"
        />
        <circle 
          cx={dotOffset} 
          cy={size - dotOffset} 
          r={dotRadius} 
          fill={`url(#techAccent-${uniqueId})`} 
          opacity="0.8"
        />
        <circle 
          cx={size - dotOffset} 
          cy={size - dotOffset} 
          r={dotRadius} 
          fill={`url(#techAccent-${uniqueId})`} 
          opacity="0.8"
        />
        
        {/* Center main circle */}
        <circle 
          cx={size / 2} 
          cy={size / 2} 
          r={centerRadius} 
          fill={`url(#centerGradient-${uniqueId})`} 
          opacity="0.9"
        />
        <circle 
          cx={size / 2} 
          cy={size / 2} 
          r={centerInnerRadius} 
          fill={colors.centerFill} 
          opacity="0.9"
        />
        
        {/* Connection lines */}
        <path 
          d={`M${dotOffset} ${dotOffset} L${size - dotOffset} ${size - dotOffset} M${size - dotOffset} ${dotOffset} L${dotOffset} ${size - dotOffset}`}
          stroke={`url(#mainGradient-${uniqueId})`}
          strokeWidth={lineStrokeWidth}
          opacity={lineOpacity}
          strokeLinecap="round"
        />
        
        {/* Glass shine effect */}
        <rect 
          x={padding} 
          y={padding} 
          width={innerSize} 
          height={innerSize * 0.25}
          fill="white"
          opacity="0.25"
          rx={cornerRadius}
        />
        
        {/* Side reflection */}
        <rect 
          x={padding} 
          y={padding} 
          width={innerSize * 0.125} 
          height={innerSize}
          fill="white"
          opacity="0.15"
          rx={cornerRadius}
        />
      </svg>
    );
  }
);

HabitusLogo.displayName = 'HabitusLogo';

export { HabitusLogo, logoVariants, type HabitusLogoProps };