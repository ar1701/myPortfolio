import React from 'react';

/**
 * Renders a clean, theme-aware layered SVG architecture diagram
 * from structured { layers: [{ label, nodes: [{ title, subtitle, accent? }] }], flow? } data.
 */
const ArchitectureDiagram = ({ architecture, title }) => {
  if (!architecture || !architecture.layers?.length) return null;

  const { layers } = architecture;
  const maxNodes = Math.max(...layers.map(l => l.nodes.length));
  const nodeWidth = 172;
  const nodeHeight = 60;
  const colGap = 20;
  const rowGap = 44;
  const leftLabelWidth = 110;
  const padX = 24;
  const padY = 20;

  const contentWidth = maxNodes * nodeWidth + (maxNodes - 1) * colGap;
  const svgWidth = leftLabelWidth + contentWidth + padX * 2;
  const svgHeight = layers.length * nodeHeight + (layers.length - 1) * rowGap + padY * 2;

  return (
    <div style={{ width: '100%', overflowX: 'auto', padding: '4px 0' }}>
      <svg
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        role="img"
        aria-label={`${title} architecture diagram`}
        style={{ width: '100%', height: 'auto', minWidth: '520px', display: 'block' }}
      >
        <defs>
          <marker
            id={`arrow-${title.replace(/\W+/g, '')}`}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-primary)" opacity="0.85" />
          </marker>
        </defs>

        {/* Draw vertical connector arrows between consecutive layers */}
        {layers.map((layer, rowIdx) => {
          if (rowIdx === layers.length - 1) return null;
          const nextLayer = layers[rowIdx + 1];
          const y1 = padY + rowIdx * (nodeHeight + rowGap) + nodeHeight;
          const y2 = padY + (rowIdx + 1) * (nodeHeight + rowGap);

          const curWidth = layer.nodes.length * nodeWidth + (layer.nodes.length - 1) * colGap;
          const curStartX = leftLabelWidth + padX + (contentWidth - curWidth) / 2;

          const nextWidth = nextLayer.nodes.length * nodeWidth + (nextLayer.nodes.length - 1) * colGap;
          const nextStartX = leftLabelWidth + padX + (contentWidth - nextWidth) / 2;

          const curCenters = layer.nodes.map((_, i) => curStartX + i * (nodeWidth + colGap) + nodeWidth / 2);
          const nextCenters = nextLayer.nodes.map((_, i) => nextStartX + i * (nodeWidth + colGap) + nodeWidth / 2);

          // Connect symmetrically: single center bus when fan-out/fan-in, or direct when equal count
          const markerEnd = `url(#arrow-${title.replace(/\W+/g, '')})`;
          const midY = (y1 + y2) / 2;

          if (curCenters.length === nextCenters.length) {
            return curCenters.map((cx, i) => (
              <line
                key={`e-${rowIdx}-${i}`}
                x1={cx}
                y1={y1 + 2}
                x2={nextCenters[i]}
                y2={y2 - 4}
                stroke="var(--accent-primary)"
                strokeWidth="1.6"
                strokeOpacity="0.6"
                markerEnd={markerEnd}
              />
            ));
          }

          return (
            <g key={`bus-${rowIdx}`}>
              {curCenters.map((cx, i) => (
                <line
                  key={`up-${rowIdx}-${i}`}
                  x1={cx}
                  y1={y1 + 2}
                  x2={cx}
                  y2={midY}
                  stroke="var(--accent-primary)"
                  strokeWidth="1.6"
                  strokeOpacity="0.55"
                />
              ))}
              <line
                x1={Math.min(...curCenters, ...nextCenters)}
                y1={midY}
                x2={Math.max(...curCenters, ...nextCenters)}
                y2={midY}
                stroke="var(--accent-primary)"
                strokeWidth="1.6"
                strokeOpacity="0.55"
              />
              {nextCenters.map((cx, i) => (
                <line
                  key={`dn-${rowIdx}-${i}`}
                  x1={cx}
                  y1={midY}
                  x2={cx}
                  y2={y2 - 4}
                  stroke="var(--accent-primary)"
                  strokeWidth="1.6"
                  strokeOpacity="0.6"
                  markerEnd={markerEnd}
                />
              ))}
            </g>
          );
        })}

        {/* Draw layers and nodes */}
        {layers.map((layer, rowIdx) => {
          const y = padY + rowIdx * (nodeHeight + rowGap);
          const rowWidth = layer.nodes.length * nodeWidth + (layer.nodes.length - 1) * colGap;
          const startX = leftLabelWidth + padX + (contentWidth - rowWidth) / 2;

          return (
            <g key={`row-${rowIdx}`}>
              <text
                x={padX}
                y={y + nodeHeight / 2 + 4}
                fill="var(--text-muted)"
                fontSize="11"
                fontWeight="600"
                fontFamily="monospace"
                style={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}
              >
                {layer.label}
              </text>

              {layer.nodes.map((node, colIdx) => {
                const x = startX + colIdx * (nodeWidth + colGap);
                const strokeColor = node.accent || 'var(--mat-border)';
                const accentBar = node.accent || 'var(--accent-primary)';

                return (
                  <g key={`n-${rowIdx}-${colIdx}`}>
                    <rect
                      x={x}
                      y={y}
                      width={nodeWidth}
                      height={nodeHeight}
                      rx="10"
                      fill="var(--bg-secondary)"
                      stroke={strokeColor}
                      strokeWidth="1.4"
                    />
                    <rect
                      x={x}
                      y={y + 10}
                      width="3.5"
                      height={nodeHeight - 20}
                      rx="2"
                      fill={accentBar}
                      opacity="0.85"
                    />
                    <text
                      x={x + nodeWidth / 2 + 2}
                      y={y + (node.subtitle ? 25 : 34)}
                      textAnchor="middle"
                      fill="var(--text-primary)"
                      fontSize="12.5"
                      fontWeight="600"
                      fontFamily="system-ui, -apple-system, sans-serif"
                    >
                      {node.title}
                    </text>
                    {node.subtitle && (
                      <text
                        x={x + nodeWidth / 2 + 2}
                        y={y + 43}
                        textAnchor="middle"
                        fill="var(--text-secondary)"
                        fontSize="10.2"
                        fontFamily="monospace"
                      >
                        {node.subtitle}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default ArchitectureDiagram;
