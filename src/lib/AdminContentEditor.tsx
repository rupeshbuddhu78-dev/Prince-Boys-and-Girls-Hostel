import { useEffect, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Check, Image as ImageIcon, Save } from 'lucide-react';
import { api, demoSiteContent, type SiteContent } from './api';

export default function AdminContentEditor(){
  const queryClient=useQueryClient();
  const {data=demoSiteContent,isLoading}=useQuery({queryKey:['siteContent'],queryFn:api.siteContent});
  const [draft,setDraft]=useState<SiteContent>(data);
  const [busy,setBusy]=useState(false);const [message,setMessage]=useState('');const [error,setError]=useState('');
  useEffect(()=>setDraft({...demoSiteContent,...data,weeklyMenu:data.weeklyMenu?.length?data.weeklyMenu:demoSiteContent.weeklyMenu}),[data]);
  const set=(key:keyof SiteContent,value:string)=>setDraft(current=>({...current,[key]:key==='menuItems'||key==='galleryImages'?value.split('\n').map(x=>x.trim()).filter(Boolean):value} as SiteContent));
  const field=(key:keyof SiteContent,label:string,help?:string,multiline=false)=>{const value=draft[key];return <label className={multiline?'cms-field cms-wide':'cms-field'}>{label}{help&&<small>{help}</small>}{multiline?<textarea rows={key==='galleryImages'?4:3} value={Array.isArray(value)?value.join('\n'):String(value)} onChange={e=>set(key,e.target.value)}/>:<input value={String(value??'')} onChange={e=>set(key,e.target.value)}/>}</label>};
  function updateMenu(dayIndex:number,mealIndex:number,key:'label'|'items',value:string){setDraft(current=>({...current,weeklyMenu:current.weeklyMenu.map((day,i)=>i!==dayIndex?day:{...day,meals:day.meals.map((meal,j)=>j!==mealIndex?meal:{...meal,[key]:value})})}))}
  function updateDay(dayIndex:number,key:'day'|'highlight',value:string){setDraft(current=>({...current,weeklyMenu:current.weeklyMenu.map((day,i)=>i===dayIndex?{...day,[key]:value}:day)}))}
  async function save(e:React.FormEvent){e.preventDefault();setBusy(true);setMessage('');setError('');try{const saved=await api.saveSiteContent(draft);queryClient.setQueryData(['siteContent'],saved);setMessage('Website and weekly menu saved. Public pages will update immediately.')}catch(err:any){setError(err.message||'Could not save content. Confirm your owner/admin account and database connection.')}finally{setBusy(false)}}
  if(isLoading)return <div className="empty">Loading website content…</div>;
  return <form className="cms-editor" onSubmit={save}>
    <div className="cms-intro"><span className="cms-icon"><ImageIcon size={20}/></span><div><strong>Website content & images</strong><p>Edit shared copy, photos and the complete food menu. Changes save to the connected database or this demo browser when no database is configured.</p></div></div>
    <h3>Brand & navigation</h3><div className="form-grid">{field('brandName','Business / hostel name')}{field('logoUrl','Logo image URL','Paste an https:// image URL or a site image path.')}{field('tagline','Short tagline')}{field('navStory','About link label')}{field('navBranches','Branches link label')}{field('navBoys','Boys hostel link label')}{field('navGirls','Girls hostel link label')}{field('navLiving','Rooms link label')}{field('navContact','Contact link label')}</div>
    <h3>Homepage hero</h3><div className="form-grid">{field('heroEyebrow','Small heading')}{field('heroTitle','Main heading')}{field('heroDescription','Description','Use only verified claims.',true)}{field('heroImage','Hero image URL','Paste an https:// image URL or a site image path.')}</div>
    <h3>About section</h3><div className="form-grid">{field('storyTitle','Section title')}{field('storyDescription','Section description','Avoid claims that have not been verified.',true)}{field('storyImage','Section image URL','https:// URL or site image path.')}</div>
    <h3>Food menu intro</h3><div className="form-grid">{field('foodTitle','Food section title')}{field('foodDescription','Short note')}</div>
    <div className="weekly-editor">{draft.weeklyMenu.map((day,dayIndex)=><section className="weekly-edit-card" key={`${day.day}-${dayIndex}`}><div className="weekly-edit-heading"><span>{String(dayIndex+1).padStart(2,'0')}</span><input aria-label={`${day.day} name`} value={day.day} onChange={e=>updateDay(dayIndex,'day',e.target.value)}/><input aria-label={`${day.day} highlight`} value={day.highlight} onChange={e=>updateDay(dayIndex,'highlight',e.target.value)}/></div>{day.meals.map((meal,mealIndex)=><div className="weekly-edit-row" key={`${day.day}-${mealIndex}`}><input aria-label={`${day.day} meal label`} value={meal.label} onChange={e=>updateMenu(dayIndex,mealIndex,'label',e.target.value)}/><input aria-label={`${day.day} meal`} value={meal.items} onChange={e=>updateMenu(dayIndex,mealIndex,'items',e.target.value)}/></div>)}</section>)}</div>
    <h3>Gallery</h3><div className="form-grid">{field('galleryImages','Image URLs','One image URL/path per line.',true)}</div>
    <h3>Verified contact details</h3><div className="form-grid">{field('contactPhone','Phone number')}{field('contactEmail','Email address')}{field('contactAddress','Business address','Only publish an address verified by the owner.',true)}</div>
    <div className="cms-actions">{error&&<p className="error">{error}</p>}{message&&<p className="cms-saved"><Check size={16}/>{message}</p>}<button className="btn btn-primary" disabled={busy}>{busy?'Saving…':'Save website & menu'} <Save size={16}/></button></div>
  </form>;
}
