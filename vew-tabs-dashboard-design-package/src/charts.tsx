import {useId} from 'react';
import {Legend,palette,type Tone} from './DashboardSystem';
const clamp=(n:number,lo:number,hi:number)=>Math.max(lo,Math.min(hi,n));
const fmt=(v:number)=>v.toFixed(2);
const valid=(n:number)=>Number.isFinite(n);
const clean=(id:string)=>id.replace(/[^a-zA-Z0-9_-]/g,'');
export type BarDatum={label:string;value:number;tone:Tone};
/** Optional primitive: use only if equivalent bar chart exists in the application. Preserve its axis domain, units and tooltip behavior. */
export function BarChart({data,passingMark,domain=[0,100],formatValue=fmt}:{data:readonly BarDatum[];passingMark?:number;domain?:readonly [number,number];formatValue?:(value:number)=>string}){
 const id=clean(useId()),w=512,h=212,left=3,right=3,top=16,bottom=174;
 const [min,max]=domain;const scale=(v:number)=>bottom-(clamp(v,min,max)-min)/(max-min||1)*(bottom-top);
 if(!data.length||!data.some(d=>valid(d.value)))return <div className="dv-empty">No data available</div>;
 const seg=(w-left-right)/data.length,barW=seg*.82;
 return <div className="dv-chart-scroll dv-bar-scroll"><svg className="dv-chart-svg dv-bar-svg" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`Bar chart; scale ${min} to ${max}. `+data.map(d=>d.label+' '+formatValue(d.value)).join('; ')}>
 <defs>{Object.entries(palette).map(([k,c])=><linearGradient key={k} id={id+k} x1="0" x2="0" y1="0" y2="1"><stop stopColor={c}/><stop offset="1" stopColor={c} stopOpacity=".62"/></linearGradient>)}</defs>
 {passingMark!==undefined&&passingMark>=min&&passingMark<=max&&<line x1={left} x2={w-right} y1={scale(passingMark)} y2={scale(passingMark)} stroke="#8799be" strokeOpacity=".65" strokeDasharray="4 3"/>}
 {data.map((d,i)=>{const x=left+seg*i+(seg-barW)/2,y=scale(d.value),label=d.label.split(' '),multi=d.label.length>12&&label.length>1;return <g key={d.label}><title>{d.label}: {formatValue(d.value)}</title>{valid(d.value)&&<><path d={`M ${x} ${bottom} V ${Math.min(y+4,bottom)} Q ${x} ${y} ${x+4} ${y} H ${x+barW-4} Q ${x+barW} ${y} ${x+barW} ${Math.min(y+4,bottom)} V ${bottom} Z`} fill={'url(#'+id+d.tone+')'}/><text x={x+barW/2} y={y-6} className="dv-svg-value" textAnchor="middle">{formatValue(d.value)}</text></>}<text x={x+barW/2} y={bottom+13} className="dv-svg-label" textAnchor="middle">{multi?<><tspan x={x+barW/2}>{label.slice(0,-1).join(' ')}</tspan><tspan x={x+barW/2} dy="11">{label.at(-1)}</tspan></>:d.label}</text></g>})}
 </svg></div>
}
export type Band={label:string;value:number;tone:Tone};
export function DonutChart({data,centerLabel}:{data:readonly Band[];centerLabel:string}){
 const total=data.reduce((s,d)=>s+(valid(d.value)&&d.value>0?d.value:0),0); const r=55,c=2*Math.PI*r;let offset=0;
 if(!data.length)return <div className="dv-empty">No data available</div>;
 return <div className="dv-donut"><svg viewBox="0 0 160 160" role="img" aria-label={`Total ${total} ${centerLabel}; `+data.map(d=>d.label+' '+d.value).join('; ')}><circle cx="80" cy="80" r={r} fill="none" stroke="#34425e" strokeWidth="22"/>{data.map(d=>{const len=total?Math.max(0,d.value)/total*c:0,off=offset;offset+=len;return len>0?<circle key={d.label} cx="80" cy="80" r={r} fill="none" stroke={palette[d.tone]} strokeWidth="22" strokeDasharray={len+' '+(c-len)} strokeDashoffset={-off} transform="rotate(-90 80 80)"><title>{d.label}: {d.value}</title></circle>:null})}<text x="80" y="79" className="dv-donut-number" textAnchor="middle" dominantBaseline="central">{total.toLocaleString('en-US')}</text><text x="80" y="104" className="dv-svg-label" textAnchor="middle">{centerLabel}</text></svg><Legend items={data.map(d=>({label:d.label,color:palette[d.tone],value:d.value}))}/></div>
}
export type Series={label:string;tone:Tone;values:readonly (number|null)[]};
export function TrendChart({labels,series,domain,ticks,unit='%',formatValue=fmt}:{labels:readonly string[];series:readonly Series[];domain:readonly [number,number];ticks:readonly number[];unit?:string;formatValue?:(value:number)=>string}){
 const id=clean(useId()),left=30,right=450,top=12,bottom=170;const [min,max]=domain;
 const x=(i:number)=>left+i*(right-left)/Math.max(1,labels.length-1);
 const y=(n:number)=>bottom-(clamp(n,min,max)-min)/(max-min||1)*(bottom-top);
 if(!labels.length||!series.some(s=>s.values.some(v=>v!==null&&valid(v))))return <div className="dv-empty">No data available</div>;
 return <div className="dv-trend"><div className="dv-chart-scroll"><svg className="dv-chart-svg" viewBox="0 0 510 194" role="img" aria-label={series.map(s=>s.label+': '+s.values.map((v,i)=>labels[i]+' '+(v===null?'no data':formatValue(v)+unit)).join(', ')).join('; ')}>
 <defs>{series.map((s,i)=><linearGradient key={i} id={id+'a'+i} x1="0" x2="0" y1="0" y2="1"><stop stopColor={palette[s.tone]} stopOpacity=".26"/><stop offset="1" stopColor={palette[s.tone]} stopOpacity="0"/></linearGradient>)}</defs>
 {ticks.map(t=><g key={t}><line x1={left} x2={right} y1={y(t)} y2={y(t)} stroke="#637190" strokeOpacity=".24"/><text x={left-7} y={y(t)+3} className="dv-svg-label" textAnchor="end">{t}{unit}</text></g>)}
 {series.map((s,i)=>{const points=s.values.map((v,j)=>v!==null&&valid(v)?[x(j),y(v)] as const:null);const chunks:(readonly [number,number])[][]=[];let current:(readonly [number,number])[]=[];points.forEach(p=>{if(p)current.push(p);else if(current.length){chunks.push(current);current=[]}});if(current.length)chunks.push(current);return <g key={s.label}>{chunks.map((ps,k)=><g key={k}><path d={'M'+ps.map(p=>p.join(',')).join(' L')+' L'+ps.at(-1)![0]+','+bottom+' L'+ps[0][0]+','+bottom+' Z'} fill={'url(#'+id+'a'+i+')'}/><polyline points={ps.map(p=>p.join(',')).join(' ')} stroke={palette[s.tone]} strokeWidth="2" fill="none"/></g>)}{points.map((p,j)=>p&&<circle key={j} cx={p[0]} cy={p[1]} r="3.4" fill="#16233e" stroke={palette[s.tone]} strokeWidth="1.7"><title>{s.label} · {labels[j]}: {formatValue(s.values[j]!)}{unit}</title></circle>)}{points.at(-1)&&<text x={right+7} y={points.at(-1)![1]+3} fontWeight="700" fontSize="9" fill={palette[s.tone]}>{formatValue(s.values.at(-1)!)}{unit}</text>}</g>})}
 {labels.map((l,i)=><text key={i} x={x(i)} y={bottom+14} className="dv-svg-label" textAnchor="middle">{l}</text>)}</svg></div><Legend items={series.map(s=>({label:s.label,color:palette[s.tone]}))}/></div>
}
export function RateBars({data,caption,max=100,formatValue=(v:number)=>fmt(v)+'%'}:{data:readonly{label:string;value:number}[];caption?:string;max?:number;formatValue?:(value:number)=>string}){return <div className="dv-rate-bars">{data.map(d=><div className="dv-rate-row" key={d.label}><span>{d.label}</span><div className="dv-rate-track" role="meter" aria-label={d.label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={clamp(d.value,0,max)}><div style={{width:clamp(d.value/max*100,0,100)+'%'}}/></div><b>{formatValue(d.value)}</b></div>)}{caption&&<p>{caption}</p>}</div>}
