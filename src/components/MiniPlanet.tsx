type MiniPlanetProps = {
  className: string
  depthClassName: string
  idPrefix: string
  path: string
  duration: string
  scale?: number
}

export default function MiniPlanet({
  className,
  depthClassName,
  idPrefix,
  path,
  duration,
  scale = 1,
}: MiniPlanetProps) {
  const surfaceId = `${idPrefix}-surface`
  const trailId = `${idPrefix}-trail`
  const glowId = `${idPrefix}-glow`

  return (
    <g className={className}>
      <defs>
        <radialGradient id={surfaceId} cx="30%" cy="25%" r="78%">
          <stop offset="0%" stopColor="#ecffff" />
          <stop offset="38%" stopColor="#71e7f2" />
          <stop offset="72%" stopColor="#8c7bff" />
          <stop offset="100%" stopColor="#373b91" />
        </radialGradient>
        <linearGradient id={trailId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop stopColor="#8c7bff" stopOpacity="0" />
          <stop offset="100%" stopColor="#8eefff" stopOpacity=".9" />
        </linearGradient>
        <filter id={glowId} x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      <g className={depthClassName}>
        <g transform={`scale(${scale})`}>
          <path d="M-2 0 Q-8 -1 -16 -3" fill="none" stroke={`url(#${trailId})`} strokeWidth="2.5" strokeLinecap="round" />
          <circle r="9" fill="#7cecff" opacity=".55" filter={`url(#${glowId})`} />
          <circle r="5.5" fill={`url(#${surfaceId})`} />
          <ellipse cx="-1.7" cy="-2" rx="1.7" ry="1" fill="#f3ffff" opacity=".9" />
        </g>
      </g>
      <animateMotion dur={duration} repeatCount="indefinite" calcMode="linear" rotate="auto" path={path} />
    </g>
  )
}
