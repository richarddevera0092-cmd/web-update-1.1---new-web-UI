/** Library-neutral chart semantics. Adapt to the existing chart library; no dependencies or business rules. */
export const dashboardChartTheme = {
  fontFamily:'DV Inter, Inter, Arial, sans-serif',
  labelColor:'#b2bfd7',
  valueColor:'#f3f7ff',
  gridColor:'rgba(99,113,144,.24)',
  lineWidth:2,
  pointRadius:3.4,
  tooltip:{background:'#172640',border:'#41516c',text:'#f3f7ff',muted:'#a9b8d3',radius:8},
  legend:{markerSize:7,markerRadius:2,gap:9},
  series:{blue:'#3177ef',teal:'#16b6a8',purple:'#9765e6',gold:'#ffbf29',orange:'#f28638',red:'#e63951'},
  semanticKeys:{division:'#3177ef',elementary:'#16b6a8',secondary:'#ffbf29',advancing:'#16b6a8',benchmarking:'#3177ef',connecting:'#ffbf29',developing:'#f28638',emerging:'#e63951'},
  bar:{topRadius:4,gradientEndOpacity:.62},
  donut:{innerRadiusRatio:.66},
  percentTrack:'#354461',
  threshold:{color:'#8799be',dash:[4,3]}
} as const;
