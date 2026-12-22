import React from 'react';

interface WorkflowSchematicProps {
  title: string;
  compact?: boolean;
}

export const WorkflowSchematic: React.FC<WorkflowSchematicProps> = ({
  title,
  compact = false,
}) => {
  return (
    <div
      className="relative h-full w-full overflow-hidden bg-surface select-none"
      role="img"
      aria-label={title}
    >
      <svg
        viewBox="0 0 640 480"
        className="h-full w-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="pw-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path
              d="M 32 0 L 0 0 0 32"
              stroke="currentColor"
              strokeOpacity="0.07"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect width="640" height="480" fill="url(#pw-grid)" className="text-ink" />

        {/* Subtle structural frame */}
        <rect
          x="56"
          y="76"
          width="528"
          height="328"
          rx="10"
          stroke="currentColor"
          strokeOpacity="0.14"
          strokeWidth="1"
          className="text-ink"
        />

        {/* Source dictionary nodes */}
        <g className="text-ink">
          <rect
            x="92"
            y="128"
            width="124"
            height="64"
            rx="6"
            fill="currentColor"
            fillOpacity="0.04"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1.2"
          />
          <text
            x="108"
            y="156"
            fill="currentColor"
            fillOpacity="0.92"
            fontFamily="JetBrains Mono, monospace"
            fontSize="13"
            fontWeight="500"
          >
            en.ts
          </text>
          <text
            x="108"
            y="176"
            fill="currentColor"
            fillOpacity="0.5"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
          >
            dictionary
          </text>

          <rect
            x="92"
            y="212"
            width="124"
            height="64"
            rx="6"
            fill="currentColor"
            fillOpacity="0.04"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1.2"
          />
          <text
            x="108"
            y="240"
            fill="currentColor"
            fillOpacity="0.92"
            fontFamily="JetBrains Mono, monospace"
            fontSize="13"
            fontWeight="500"
          >
            ru.ts
          </text>
          <text
            x="108"
            y="260"
            fill="currentColor"
            fillOpacity="0.5"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
          >
            dictionary
          </text>

          <rect
            x="92"
            y="296"
            width="124"
            height="64"
            rx="6"
            fill="currentColor"
            fillOpacity="0.04"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1.2"
          />
          <text
            x="108"
            y="324"
            fill="currentColor"
            fillOpacity="0.92"
            fontFamily="JetBrains Mono, monospace"
            fontSize="13"
            fontWeight="500"
          >
            assets/
          </text>
          <text
            x="108"
            y="344"
            fill="currentColor"
            fillOpacity="0.5"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
          >
            media bundle
          </text>
        </g>

        {/* Connecting flow paths */}
        <path
          d="M 216 160 C 254 160, 250 244, 286 244"
          stroke="var(--pw-accent)"
          strokeOpacity="0.85"
          strokeWidth="1.5"
        />
        <path
          d="M 216 244 L 286 244"
          stroke="var(--pw-accent)"
          strokeOpacity="0.95"
          strokeWidth="1.5"
        />
        <path
          d="M 216 328 C 254 328, 250 244, 286 244"
          stroke="currentColor"
          strokeOpacity="0.32"
          strokeWidth="1.5"
          className="text-ink"
        />

        {/* Build stage node */}
        <g>
          <rect
            x="286"
            y="194"
            width="112"
            height="100"
            rx="6"
            fill="var(--pw-canvas)"
            stroke="var(--pw-accent)"
            strokeWidth="1.5"
          />
          <text
            x="342"
            y="236"
            textAnchor="middle"
            fill="var(--pw-accent)"
            fontFamily="JetBrains Mono, monospace"
            fontSize="12"
            fontWeight="500"
          >
            vite build
          </text>
          <line
            x1="306"
            y1="250"
            x2="378"
            y2="250"
            stroke="currentColor"
            strokeOpacity="0.14"
            className="text-ink"
          />
          <text
            x="342"
            y="270"
            textAnchor="middle"
            fill="currentColor"
            fillOpacity="0.58"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            className="text-ink"
          >
            typecheck
          </text>
        </g>

        {/* Output path */}
        <path
          d="M 398 244 L 444 244"
          stroke="var(--pw-accent)"
          strokeWidth="1.5"
        />
        <path
          d="M 437 238 L 445 244 L 437 250"
          stroke="var(--pw-accent)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Static output card */}
        <g className="text-ink">
          <rect
            x="448"
            y="164"
            width="104"
            height="160"
            rx="6"
            fill="currentColor"
            fillOpacity="0.05"
            stroke="currentColor"
            strokeOpacity="0.28"
            strokeWidth="1.2"
          />
          <text
            x="464"
            y="194"
            fill="currentColor"
            fillOpacity="0.92"
            fontFamily="JetBrains Mono, monospace"
            fontSize="12"
            fontWeight="500"
          >
            dist/
          </text>
          <line
            x1="464"
            y1="208"
            x2="536"
            y2="208"
            stroke="currentColor"
            strokeOpacity="0.12"
          />
          <text
            x="464"
            y="234"
            fill="currentColor"
            fillOpacity="0.6"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
          >
            index.html
          </text>
          <text
            x="464"
            y="258"
            fill="currentColor"
            fillOpacity="0.6"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
          >
            app.js
          </text>
          <text
            x="464"
            y="282"
            fill="currentColor"
            fillOpacity="0.6"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
          >
            styles.css
          </text>
          <text
            x="464"
            y="306"
            fill="var(--pw-accent)"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9.5"
          >
            static html
          </text>
        </g>

        {!compact && (
          <text
            x="56"
            y="430"
            fill="currentColor"
            fillOpacity="0.45"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10.5"
            className="text-ink"
          >
            primalworkflow.com · static publishing graph
          </text>
        )}
      </svg>
    </div>
  );
};
