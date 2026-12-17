import { useState } from 'react';
import './landing-page.css';
export type View = 'division'|'teacher'|'school'|'report';
export interface School { id: string; name: string }
export interface DashboardSelection { division: 'Pangasinan II'; schoolId: string|null; schoolYear: string }
export interface LandingPageProps {
  schools: readonly School[];
  schoolYears?: readonly string[];
  onNavigate: (view:View)=>void;
  onSignIn: ()=>void;
  onOpenDashboard: (selection:DashboardSelection)=>void;
  assetBase?: string;
  activeView?: View;
  artworkMode?: 'reference'|'vector';
}
const DEFAULT_YEAR='2026–2027';
const NAV:[View,string,string][]=[['division','Division overview','home'],['teacher','Teacher view','teachers'],['school','School view','school'],['report','Report','bars']];
const MED=[['growth','growth'],['clipboard','clipboard'],['assessment','assessment'],['book','book'],['bar-chart','bars'],['search','search']];
export default function LandingPage({schools,schoolYears=[DEFAULT_YEAR,'2027–2028','2028–2029'],onNavigate,onSignIn,onOpenDashboard,assetBase=import.meta.env.BASE_URL+'assets',activeView='division',artworkMode='reference'}:LandingPageProps){
  const asset=(path:string)=>assetBase.replace(/\/$/,'')+'/'+path;
  const [school,setSchool]=useState('');
  const [year,setYear]=useState(DEFAULT_YEAR);
  const years=Array.from(new Set([DEFAULT_YEAR,...schoolYears]));
  const schoolId=schools.some(s=>s.id===school)?school:null;
  const actualYear=years.includes(year)?year:DEFAULT_YEAR;
  const Icon=({name}:{name:string})=><span aria-hidden="true" className="dr-icon" style={{maskImage:'url("'+asset('icons/'+name+'.svg')+'")',WebkitMaskImage:'url("'+asset('icons/'+name+'.svg')+'")'}}/>;
  return <div className="dr-shell">
    <main className={'dr-stage'+(artworkMode==='vector'?' dr-vector':'')}>
      <div className="dr-background" aria-hidden="true" style={{backgroundImage:'url("'+asset('navy-background.webp')+'")'}}/>
      <div aria-hidden="true" className="dr-reference-art" style={{backgroundImage:'url("'+asset('hero-artwork.webp')+'")'}}/>
      <div aria-hidden="true" className="dr-ribbons" style={{backgroundImage:'url("'+asset('ribbons.webp')+'")'}}/>
      <div aria-hidden="true" className="dr-vector-art">
        <div className="dr-orbits"/>
        <img className="dr-rays" src={asset('sunburst.svg')} alt=""/>
        {MED.map(([name,icon])=><img key={name} className={'dr-med dr-med-'+name} src={asset('medallion-'+name+'.webp')} alt=""/>)}
      </div>
      <div className="dr-seal"><img src={asset('division-logo.webp')} alt="Schools Division Office Pangasinan II official seal"/></div>
      <header className="dr-header">
        <div className="dr-brand"><img src={asset('division-logo.webp')} alt=""/><div className="dr-brand-rule"/><div><strong>Division Reports</strong><span>SDO Pangasinan II</span></div></div>
        <nav className="dr-nav" aria-label="Report views">{NAV.map(([view,label,icon])=><button key={view} type="button" className={activeView===view?'dr-nav-active':''} aria-current={activeView===view?'page':undefined} onClick={()=>onNavigate(view)}><Icon name={icon}/><span>{label}</span></button>)}</nav>
        <button type="button" className="dr-sign" onClick={onSignIn}><Icon name="user"/>Sign in</button>
      </header>
      <section className="dr-content" aria-labelledby="dr-heading">
        <p className="dr-eyebrow"><span aria-hidden="true"/>EDUCATION ANALYTICS</p>
        <h1 id="dr-heading">Every learner counts.<br/>Every result <em>rises.</em></h1>
        <svg aria-hidden="true" className="dr-swoosh" viewBox="0 0 192 24" fill="none"><defs><linearGradient id="dr-swoosh-gradient"><stop stopColor="#ffc600"/><stop offset=".65" stopColor="#ffde24"/><stop offset="1" stopColor="#ffb200" stopOpacity=".05"/></linearGradient></defs><path d="M1 20 Q91 -13 191 16 Q99 -3 1 23Z" fill="url(#dr-swoosh-gradient)"/></svg>
        <p className="dr-description">One view of assessment results across schools, districts and<br className="dr-desktop-break"/> learning areas, so every decision starts with what learners need.</p>
        <form className="dr-form" onSubmit={e=>{e.preventDefault();onOpenDashboard({division:'Pangasinan II',schoolId,schoolYear:actualYear});}}>
          <div className="dr-fields">
            <div className="dr-field"><label htmlFor="dr-division"><Icon name="layers"/>Division</label><input id="dr-division" readOnly value="Pangasinan II"/></div>
            <div className="dr-field"><label htmlFor="dr-school"><Icon name="school"/>School</label><div className="dr-select-wrap"><select id="dr-school" value={schoolId??''} onChange={e=>setSchool(e.target.value)}><option value="">Select school</option>{schools.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select><Icon name="chevron"/></div></div>
            <div className="dr-field"><label htmlFor="dr-year"><Icon name="calendar"/>School year</label><div className="dr-select-wrap"><select id="dr-year" value={actualYear} onChange={e=>setYear(e.target.value)}>{years.map(y=><option key={y} value={y}>{y}</option>)}</select><Icon name="chevron"/></div></div>
          </div>
          <button className="dr-open" type="submit"><Icon name="grid"/><span>Open division dashboard</span><Icon name="arrow"/></button>
        </form>
      </section>
    </main>
  </div>;
}
