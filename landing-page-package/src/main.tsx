import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import LandingPage, {type View} from './LandingPage';
import './preview.css';
function Demo(){
 const [view,setView]=useState<View>('division');
 const [message,setMessage]=useState('');
 return <><LandingPage activeView={view} schools={[{id:'demo-1',name:'Example Elementary School'},{id:'demo-2',name:'Example National High School'}]} onNavigate={v=>{setView(v);setMessage('Demo navigation: '+v)}} onSignIn={()=>setMessage('Demo sign-in event. Connect your existing authentication handler.')} onOpenDashboard={s=>setMessage('Demo selection: '+JSON.stringify(s))} artworkMode={new URLSearchParams(location.search).get('artwork')==='vector'?'vector':'reference'}/>{message&&<div role="status" className="dr-demo-toast">{message}<button onClick={()=>setMessage('')} aria-label="Dismiss notification">×</button></div>}</>;
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><Demo/></React.StrictMode>);
