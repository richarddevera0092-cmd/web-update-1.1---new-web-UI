import type {CSSProperties,ReactNode} from 'react';
import './dashboard.css';
import {dashboardChartTheme} from './chart-theme';

export type Tone='blue'|'teal'|'purple'|'gold'|'orange'|'red';
export type NavItem={id:string;label:string;onSelect:()=>void};
export type Tab={id:string;label:string;onSelect:()=>void};
export type Metric={label:string;value:string|number;description?:string;change?:string;changeDirection?:'up'|'down'|'neutral';tone:Tone;icon?:string};
export type Option={value:string;label:string};
const base=import.meta.env.BASE_URL+'assets';
export const palette=dashboardChartTheme.series;
export function Icon({name,assetBase=base}:{name:string;assetBase?:string}){return <span className="dv-icon" aria-hidden="true" style={{maskImage:'url("'+assetBase+'/icons/'+name+'.svg")'}}/>}
export function DashboardShell({nav,activeNav,account,filters,children,assetBase=base,watermark=true}:{nav:readonly NavItem[];activeNav:string;account?:ReactNode;filters?:ReactNode;children:ReactNode;assetBase?:string;watermark?:boolean}){
 return <div className="dv-root"><div className="dv-stage">
  {watermark&&<div className="dv-watermark" aria-hidden="true"><div className="dv-dots"/><img className="dv-rays" src={assetBase+'/dashboard-rays.svg'} alt=""/><div className="dv-emblem"><img src={assetBase+'/division-logo.webp'} alt=""/></div>{[['gauge','growth'],['clipboard','clipboard'],['growth','growth'],['search','search']].map(([pos,name])=><div key={pos} className={'dv-medallion dv-med-'+pos}><Icon name={name} assetBase={assetBase}/></div>)}</div>}
  <header className="dv-header">
   <div className="dv-brand"><img src={assetBase+'/division-logo.webp'} alt=""/><div><strong>Division Reports</strong><small>SDO Pangasinan II</small></div></div>
   <nav className="dv-nav" aria-label="Application views">{nav.map(n=><button key={n.id} onClick={n.onSelect} aria-current={n.id===activeNav?'page':undefined} className={n.id===activeNav?'dv-nav-active':''}>{n.label}</button>)}</nav>
   <div className="dv-account">{account}</div>
  </header>
  <div className={'dv-layout'+(filters?'':' dv-no-sidebar')}>{filters&&<aside className="dv-sidebar">{filters}</aside>}<main className="dv-main">{children}</main></div>
 </div></div>
}
export function ViewHeading({eyebrow,title,badges,action,tabs,activeTab}:{eyebrow?:string;title:string;badges?:readonly ReactNode[];action?:ReactNode;tabs?:readonly Tab[];activeTab?:string}){
 return <section className="dv-heading"><div className="dv-heading-top"><div>{eyebrow&&<div className="dv-eyebrow">{eyebrow}</div>}<h1>{title}</h1>{!!badges?.length&&<div className="dv-badges">{badges.map((b,i)=><span key={i}>{b}</span>)}</div>}</div>{action&&<div className="dv-heading-action">{action}</div>}</div>
 {!!tabs?.length&&<div className="dv-tabs" aria-label="Dashboard sections">{tabs.map(t=><button key={t.id} className={t.id===activeTab?'dv-tab-active':''} aria-pressed={t.id===activeTab} onClick={t.onSelect}>{t.label}</button>)}</div>}</section>
}
export function FilterPanel({children,actions,photo,assetBase=base}:{children:ReactNode;actions?:ReactNode;photo?:boolean;assetBase?:string}){
 return <section className="dv-panel dv-filters"><h2><Icon name="filter" assetBase={assetBase}/> Filters</h2><div className="dv-filter-fields">{children}</div>{actions&&<div className="dv-filter-actions">{actions}</div>}{photo&&<img className="dv-classroom" src={assetBase+'/classroom.webp'} alt="Teacher with learners in a classroom"/>}</section>
}
export function FilterSelect({label,id,value,options,onChange}:{label:string;id:string;value:string;options:readonly Option[];onChange:(v:string)=>void}){
 return <label className="dv-field" htmlFor={id}><span>{label}</span><div className="dv-select"><select id={id} value={value} onChange={e=>onChange(e.target.value)}>{options.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}</select><Icon name="chevron"/></div></label>
}
export const FilterRow=({children}:{children:ReactNode})=><div className="dv-filter-row">{children}</div>;
export function ActionButton({children,onClick,variant='primary',type='button',disabled}:{children:ReactNode;onClick?:()=>void;variant?:'primary'|'outline';type?:'button'|'submit';disabled?:boolean}){
 return <button type={type} onClick={onClick} disabled={disabled} className={'dv-button dv-button-'+variant}>{children}</button>
}
export function MetricGrid({metrics}:{metrics:readonly Metric[]}){return <div className="dv-metric-grid">{metrics.map((m,i)=><article key={m.label+'-'+i} className="dv-panel dv-metric" style={{'--metric':palette[m.tone]} as CSSProperties}><div className="dv-metric-top"><span>{m.label}</span>{m.icon&&<Icon name={m.icon}/>}</div><div className="dv-metric-value">{m.value}</div>{(m.description||m.change)&&<div className="dv-metric-description">{m.change&&<span className={'dv-change dv-change-'+(m.changeDirection??'neutral')}>{m.changeDirection==='up'?'▲ ':m.changeDirection==='down'?'▼ ':''}{m.change}</span>}{m.description}</div>}<div className="dv-metric-accent"/></article>)}</div>}
export function Panel({title,subtitle,children,className='',actions}:{title?:string;subtitle?:string;children:ReactNode;className?:string;actions?:ReactNode}){
 return <section className={'dv-panel dv-content-panel '+className}>{(title||subtitle||actions)&&<header className="dv-panel-heading"><div>{title&&<h2>{title}</h2>}{subtitle&&<p>{subtitle}</p>}</div>{actions}</header>}{children}</section>
}
export function ChartGrid({children}:{children:ReactNode}){return <div className="dv-chart-grid">{children}</div>}
export function Legend({items}:{items:readonly {label:string;color:string;value?:string|number}[]}){return <div className="dv-legend">{items.map(i=><span key={i.label}><i style={{background:i.color}}/>{i.label}{i.value!==undefined&&<b>{i.value}</b>}</span>)}</div>}
export type Column<T>={key:string;title:string;render:(row:T)=>ReactNode;numeric?:boolean};
export function DataTable<T>({columns,rows,rowKey}:{columns:readonly Column<T>[];rows:readonly T[];rowKey:(row:T)=>string}){return <div className="dv-table-scroll"><table className="dv-table"><thead><tr>{columns.map(c=><th key={c.key} scope="col" className={c.numeric?'dv-number':''}>{c.title}</th>)}</tr></thead><tbody>{rows.map(r=><tr key={rowKey(r)}>{columns.map(c=><td key={c.key} className={c.numeric?'dv-number':''}>{c.render(r)}</td>)}</tr>)}</tbody></table></div>}
export function StatusValue({value,tone}:{value:ReactNode;tone:Tone}){return <span className="dv-status"><i style={{background:palette[tone]}}/>{value}</span>}
