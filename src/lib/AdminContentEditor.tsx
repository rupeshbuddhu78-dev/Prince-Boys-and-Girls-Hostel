import { useEffect, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Check, Image as ImageIcon, Save } from 'lucide-react';
import { api, demoSiteContent, type SiteContent } from './api';

export default function AdminContentEditor(){
  const queryClient=useQueryClient();
  const {data=demoSiteContent,isLoading}=useQuery({queryKey:['siteContent'],queryFn:api.siteContent});
  const [draft,setDraft]=useState<SiteContent>(data);
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState('');
  const [error,setError]=useState('');
  useEffect(()=>setDraft(data),[data]);
  const set=(key:keyof SiteContent,value:string)=>setDraft(current=>({...current,[key]:key==='menuItems'||key==='galleryImages'?value.split('\n').map(x=>x.trim()).filter(Boolean):value}));
  const field=(key:keyof SiteContent,label:string,help?:string,multiline=false)=>{
    const value=draft[key];
    return <label className={multiline?'cms-field cms-wide':'cms-field'}>{label}{help&&<small>{help}</small>}{multiline?<textarea rows={key==='galleryImages'?4:3} value={Array.isArray(value)?value.join('\n'):String(value)} onChange={e=>set(key,e.target.value)}/>:<input value={String(value)} onChange={e=>set(key,e.target.value)} />}</label>
  };
  async function save(e:React.FormEvent){e.preventDefault();setBusy(true);setMessage('');setError('');try{const saved=await api.saveSiteContent(draft);queryClient.setQueryData(['siteContent'],saved);setMessage('Website content saved. Public pages will now show these changes.')}catch(err:any){setError(err.message||'Could not save content. Confirm your owner/admin account and database connection.')}finally{setBusy(false)}}
  if(isLoading)return <div className="empty">Loading website content…</div>;
  return <form className="cms-editor" onSubmit={save}>
    <div className="cms-intro"><span className="cms-icon"><ImageIcon size={20}/></span><div><strong>Website content & images</strong><p>Edit shared copy and image links once; changes appear across public pages. Images are URL-based until a secure media-storage service is configured.</p></div></div>
    <h3>Brand & navigation</h3><div className="form-grid">{field('brandName','Business / hostel name')}{field('tagline','Short tagline')}{field('navStory','About link label')}{field('navBranches','Branches link label')}{field('navBoys','Boys hostel link label')}{field('navGirls','Girls hostel link label')}{field('navLiving','Rooms link label')}{field('navContact','Contact link label')}</div>
    <h3>Homepage hero</h3><div className="form-grid">{field('heroEyebrow','Small heading')}{field('heroTitle','Main heading')}{field('heroDescription','Description','Use only verified claims.',true)}{field('heroImage','Hero image URL','Paste an https:// image URL or a path such as /images/your-photo.webp.')}</div>
    <h3>About section</h3><div className="form-grid">{field('storyTitle','Section title')}{field('storyDescription','Section description','Avoid claims that have not been verified.',true)}{field('storyImage','Section image URL','https:// URL or site image path.')}</div>
    <h3>Food menu</h3><div className="form-grid">{field('foodTitle','Food section title')}{field('foodDescription','Short note')}{field('menuItems','Menu lines','One meal or item per line.',true)}</div>
    <h3>Gallery</h3><div className="form-grid">{field('galleryImages','Image URLs','One image URL/path per line; images are replaceable demo photos.',true)}</div>
    <h3>Verified contact details</h3><div className="form-grid">{field('contactPhone','Phone number')}{field('contactEmail','Email address')}{field('contactAddress','Business address','Only publish an address verified by the owner.',true)}</div>
    <div className="cms-actions">{error&&<p className="error">{error}</p>}{message&&<p className="cms-saved"><Check size={16}/>{message}</p>}<button className="btn btn-primary" disabled={busy}>{busy?'Saving…':'Save website changes'} <Save size={16}/></button></div>
  </form>;
}
