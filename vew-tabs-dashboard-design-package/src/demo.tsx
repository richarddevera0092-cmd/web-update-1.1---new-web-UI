/** VISUAL FIXTURE ONLY. Do not import into the real application. */
import {useState} from 'react';
import {ActionButton,ChartGrid,DashboardShell,DataTable,FilterPanel,FilterRow,FilterSelect,Icon,MetricGrid,Panel,StatusValue,ViewHeading,type Metric} from './DashboardSystem';
import {BarChart,DonutChart,RateBars,TrendChart,type Band,type BarDatum,type Series} from './charts';
const metrics:Metric[]=[
 {label:'Schools',value:'605',description:'Total number of schools',tone:'blue',icon:'school'},
 {label:'Unique schools',value:'563',description:'Schools with assessment records',tone:'teal',icon:'landmark'},
 {label:'Learners',value:'89,600',description:'Examinee records',tone:'purple',icon:'user'},
 {label:'Teachers',value:'3,412',description:'Teaching staff on record',tone:'gold',icon:'book'},
 {label:'Elementary',value:'463',description:'Total elementary schools',tone:'blue',icon:'school'},
 {label:'Secondary',value:'142',description:'Total secondary schools',tone:'teal',icon:'school'},
 {label:'Elementary MPS',value:'58.91%',description:'Mean Percentage Score',change:'+1.12%',changeDirection:'up',tone:'orange',icon:'bars'},
 {label:'Secondary MPS',value:'58.14%',description:'Mean Percentage Score',change:'+0.84%',changeDirection:'up',tone:'red',icon:'bars'}
];
const bars:BarDatum[]=[{label:'Filipino',value:61.2,tone:'red'},{label:'English',value:57.4,tone:'red'},{label:'Mathematics',value:52.8,tone:'red'},{label:'Science',value:51.6,tone:'red'},{label:'Araling Panlipunan',value:62.9,tone:'red'},{label:'MAPEH',value:68.3,tone:'orange'},{label:'GMRC',value:71.6,tone:'orange'},{label:'EPP/TLE',value:65.2,tone:'orange'}];
const bands:Band[]=[{label:'Advancing',value:0,tone:'teal'},{label:'Benchmarking',value:25,tone:'blue'},{label:'Connecting',value:70,tone:'gold'},{label:'Developing',value:188,tone:'orange'},{label:'Emerging',value:322,tone:'red'}];
// Term 1/2 values visually approximated from the reference; final points are printed in it.
const series:Series[]=[{label:'Division',tone:'blue',values:[56.9,57.8,58.52]},{label:'Elementary',tone:'teal',values:[57.3,58.2,58.91]},{label:'Secondary',tone:'gold',values:[56.4,57.3,58.14]}];
const rows=[{level:'Elementary',schools:463,records:43200,mps:58.91,rate:22.14},{level:'Secondary',schools:142,records:46400,mps:58.14,rate:20.81},{level:'Division (overall)',schools:605,records:89600,mps:58.52,rate:21.48}];
const defaults={congress:'All congressional districts',municipal:'All municipal districts',category:'All categories',area:'All',term:'Overall',pass:'75 %',assessment:'All assessments'};
const opts=(...items:string[])=>items.map(v=>({value:v,label:v}));
export default function Demo(){
 const [filters,setFilters]=useState(defaults);
 const [notice,setNotice]=useState('');
 const n=(s:string)=>setNotice(s+' — design preview only. Connect to existing app behavior during integration.');
 const field=(key:keyof typeof defaults,label:string,options:string[])=> <FilterSelect id={'demo-'+key} label={label} value={filters[key]} options={opts(...options)} onChange={v=>setFilters(old=>({...old,[key]:v}))}/>;
 const nav=['Division overview','Teacher view','School view','Report'].map((label,i)=>({id:String(i),label,onSelect:()=>n(label)}));
 const tabs=['Schools, learners and teachers','Submission MPS','MPS','LC','Numeracy','Districts'].map((label,i)=>({id:String(i),label,onSelect:()=>n(label)}));
 return <><DashboardShell nav={nav} activeNav="0" account={<><span className="dv-account-label">Division coordinator</span><span className="dv-avatar">DC</span></>} filters={<FilterPanel photo actions={<><ActionButton variant="outline" onClick={()=>{setFilters(defaults);setNotice('Preview filters reset.')}}>Reset</ActionButton><ActionButton onClick={()=>n('Refresh')}>Refresh</ActionButton></>}>
  {field('congress','Congressional district',[defaults.congress])}{field('municipal','Municipal district',[defaults.municipal])}{field('category','Category / grade',[defaults.category,'Elementary','Secondary'])}{field('area','Learning area',[defaults.area,...bars.map(x=>x.label)])}
  <FilterRow>{field('term','Term',[defaults.term,'Term 1','Term 2','Term 3'])}{field('pass','Passing mark',['75 %','70 %','80 %'])}</FilterRow>
  {field('assessment','Assessment',[defaults.assessment])}
 </FilterPanel>}>
 <ViewHeading eyebrow="Division overview" title="SDO Pangasinan II" badges={['2025–2026','Overall','605 schools','26 municipal districts']} tabs={tabs} activeTab="0" action={<ActionButton onClick={()=>n('Download report')}><Icon name="download"/>Download report</ActionButton>}/>
 <MetricGrid metrics={metrics}/>
 <ChartGrid><Panel title="MPS by learning area" subtitle="Dashed line = 75% passing mark" className="dv-demo-first"><BarChart data={bars} passingMark={75} domain={[40,85]}/></Panel><Panel title="Schools by mastery band" subtitle="Division MPS band of each school" className="dv-demo-first"><DonutChart data={bands} centerLabel="schools"/></Panel>
 <Panel title="MPS across the terms" subtitle="Division, Elementary and Secondary" className="dv-demo-second"><TrendChart labels={['Term 1','Term 2','Term 3']} series={series} domain={[56,60]} ticks={[56,57,58,59,60]}/></Panel>
 <Panel title="Passing rate by level" subtitle="Term 3" className="dv-demo-second"><RateBars data={rows.map(r=>({label:r.level,value:r.rate}))} caption="Share of learners at or above the passing mark · Term 3"/></Panel></ChartGrid>
 <Panel title="Summary by school category" subtitle="Term 3 · all assessment areas" className="dv-demo-table"><DataTable rows={rows} rowKey={r=>r.level} columns={[{key:'level',title:'Level',render:r=>r.level},{key:'schools',title:'Schools',numeric:true,render:r=>r.schools.toLocaleString('en-US')},{key:'records',title:'Examinee records',numeric:true,render:r=>r.records.toLocaleString('en-US')},{key:'mps',title:'MPS',numeric:true,render:r=><StatusValue tone="red" value={r.mps.toFixed(2)+'%'}/>},{key:'rate',title:'Passing rate',numeric:true,render:r=>r.rate.toFixed(2)+'%'}]}/></Panel>
 </DashboardShell>{notice&&<div role="status" className="demo-notice">{notice}<button onClick={()=>setNotice('')} aria-label="Dismiss">×</button></div>}</>
}
