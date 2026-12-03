import { useEffect, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowRight, CalendarDays, Check, Clock3, MapPin, MessageSquareText, ShieldCheck, Star } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { api, demoBranches, demoSiteContent, type AdmissionRecord, type BookingRecord, type FeedbackRecord } from './api';

function PageHeading({eyebrow,title,description}:{eyebrow:string;title:string;description:string}){
  useEffect(()=>{
    document.title=`${title} | Prince Boys & Girls Hostel`;
    const descriptionMeta=document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if(descriptionMeta)descriptionMeta.content=description;
    const ogTitle=document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if(ogTitle)ogTitle.content=`${title} | Prince Boys & Girls Hostel`;
    const ogDescription=document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if(ogDescription)ogDescription.content=description;
    let canonical=document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if(!canonical){canonical=document.createElement('link');canonical.rel='canonical';document.head.appendChild(canonical)}
    canonical.href=`${window.location.origin}${window.location.pathname}`;
  },[title,description]);
  return <><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p className="page-intro">{description}</p></>;
}
function DemoNotice({children='Preview content only. The hostel owner must confirm these details before publication.'}:{children?:string}){
  return <div className="demo-notice"><ShieldCheck size={17}/><span><strong>DEMO / UNVERIFIED</strong> — {children}</span></div>;
}

export function AboutPage(){
  const {data:content=demoSiteContent}=useQuery({queryKey:['siteContent'],queryFn:api.siteContent});
  return <main className="page wrap"><div className="breadcrumb"><Link to="/">Home</Link> / About</div><PageHeading eyebrow="About Prince Hostel" title={content.storyTitle||'About the hostel'} description="This page uses editable preview content. The owner must verify the business story and branch facts before publication."/><DemoNotice>Business history, images and operational statements remain unverified preview content until approved by the owner.</DemoNotice><section className="about-editorial"><div className="about-editorial-image" style={content.storyImage?{backgroundImage:`url("${content.storyImage}")`}:undefined} role="img" aria-label="Illustrative hostel story preview"/><div><span className="eyebrow">Our story · preview</span><h2>A place for a comfortable student routine</h2><p>{content.storyDescription}</p><p>Replace this section with the owner-approved story and only verified information about the hostel.</p><Link to="/branches" className="btn btn-primary">Explore branches <ArrowRight size={16}/></Link></div></section></main>;
}

export function FaqPage(){
  const items=[
    ['How do I ask about a bed?','Submit an availability enquiry with a preferred branch and room category. The team will confirm current availability and charges. An enquiry is not a reservation.'],
    ['How can I check my enquiry?','Use the reference shown after submission together with the same phone number to look up its current status.'],
    ['Are branch facilities and prices confirmed here?','No. Verify current address, facilities, rent, deposits, meals and house rules directly with the chosen branch before making a decision.'],
    ['Can I pay online through this site?','Online payment collection is not enabled. Do not enter card details, UPI PINs, OTPs or banking passwords on this site.'],
    ['What happens after I submit a registration?','New applications are reviewed by the hostel team. Admission and bed allocation require direct confirmation; submitting a form does not guarantee a place.']
  ];
  return <main className="page wrap narrow"><div className="breadcrumb"><Link to="/">Home</Link> / FAQ</div><PageHeading eyebrow="Quick answers" title="Frequently asked questions" description="General guidance for enquiries. Confirm branch-specific details with the owner before relying on them."/><div className="faq-list">{items.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div><Link to="/contact" className="btn btn-outline">Still have a question? Contact us <ArrowRight size={16}/></Link></main>;
}

export function DirectorPage(){
  return <main className="page wrap narrow"><div className="breadcrumb"><Link to="/">Home</Link> / Director’s message</div><PageHeading eyebrow="From our leadership" title="A message from the director" description="The director’s name, photograph and personal message have not been supplied yet."/><section className="form-card editorial-empty"><div className="editorial-mark">P</div><h2>Message to residents and families</h2><p>We’ll publish the director’s own words here after they are provided and approved by the hostel owner. We won’t invent a name, biography or promise on their behalf.</p><Link to="/contact" className="btn btn-primary">Contact the hostel team <ArrowRight size={16}/></Link></section></main>;
}

const demoFacilities=['Wi-Fi','CCTV','RO drinking water','Power backup','Study table','Bed and mattress','Wardrobe','Laundry','Cleaning','Mess','Parking','Common area'];
export function RoomsPricingPage(){
  const categories=['Single Sharing','Double Sharing','Triple Sharing','Four Sharing'];
  return <main className="page wrap"><div className="breadcrumb"><Link to="/">Home</Link> / Rooms & pricing</div><PageHeading eyebrow="Room options" title="Rooms and pricing" description="Compare the room categories available in the site preview. No rates, deposits, room features or bed availability have been verified for any real branch."/><DemoNotice>All rates and room-specific details are intentionally omitted until the owner supplies verified records.</DemoNotice><div className="room-category-grid">{categories.map((category,index)=><article className="room-category-card" key={category}><div className="room-category-number">0{index+1}</div><span className="eyebrow">Room category · preview</span><h2>{category}</h2><p>Room number, AC status, bathroom type, bed count, monthly rent, deposit and other charges must be confirmed for the selected branch.</p><strong>Rate and availability: contact branch</strong><Link to="/branches" className="text-link">Choose a branch <ArrowRight size={14}/></Link></article>)}</div><Link to="/booking" className="btn btn-primary">Send an enquiry <ArrowRight size={16}/></Link></main>;
}

export function FacilitiesPage(){
  return <main className="page wrap"><div className="breadcrumb"><Link to="/">Home</Link> / Facilities</div><PageHeading eyebrow="Everyday essentials" title="Facilities and services" description="Browse the facilities owners can confirm for each branch. The preview below is illustrative only; no listed facility is represented as available at a real branch."/><DemoNotice/>
    <div className="facility-grid detail-facilities">{demoFacilities.map((name,i)=><article className="facility" key={name}><span className="facility-icon">{String(i+1).padStart(2,'0')}</span><h2>{name}</h2><p>DEMO preview — confirm availability with the selected branch.</p></article>)}</div><Link className="btn btn-primary" to="/branches">Ask about a branch <ArrowRight size={16}/></Link></main>;
}

export function FoodMenuPage(){const {data:content=demoSiteContent}=useQuery({queryKey:['siteContent'],queryFn:api.siteContent});return <main className="page wrap"><div className="breadcrumb"><Link to="/">Home</Link> / Food & mess</div><PageHeading eyebrow="Meals & routine" title={content.foodTitle||'Food and weekly menu'} description={content.foodDescription||'The weekly menu can be updated by the admin team from the website CMS.'}/><DemoNotice>Menu is a sample routine. The admin can edit every day and meal from the Website CMS workspace.</DemoNotice><div className="weekly-menu">{(content.weeklyMenu||demoSiteContent.weeklyMenu).map((day,i)=><section className="weekly-day" key={day.day}><div className="weekly-day-head"><span>{String(i+1).padStart(2,'0')}</span><div><h2>{day.day}</h2><small>{day.highlight}</small></div></div>{day.meals.map(meal=><div className="weekly-meal" key={`${day.day}-${meal.label}`}><span>{meal.label}</span><strong>{meal.items}</strong><small>Sample routine · confirm timing with branch</small></div>)}</section>)}</div></main>}
export function GalleryPage(){
  const {data:content=demoSiteContent}=useQuery({queryKey:['siteContent'],queryFn:api.siteContent});
  return <main className="page wrap"><div className="breadcrumb"><Link to="/">Home</Link> / Gallery</div><PageHeading eyebrow="A look around" title="Photo gallery" description="Illustrative sample images only. Replace with current photographs of the actual hostel before using them to describe a real branch."/><DemoNotice>These are sample layout photos and are not verified pictures of Prince Hostel.</DemoNotice><div className="gallery-grid gallery-page-grid">{content.galleryImages.map((src,i)=><figure key={`${src}-${i}`}><img src={src} alt={`Illustrative hostel photo sample ${i+1}`} loading="lazy"/><figcaption>DEMO PHOTO {String(i+1).padStart(2,'0')} · Not a verified branch photo</figcaption></figure>)}</div></main>;
}

const demoTestimonials=[
  {quote:'A sample testimonial layout, awaiting a real resident’s permission and approved wording.',by:'DEMO resident 01'},
  {quote:'This fictional preview is not a statement from an actual student or family.',by:'DEMO resident 02'},
  {quote:'Replace this placeholder only with genuine feedback shared with consent.',by:'DEMO resident 03'}
];
export function TestimonialsPage(){
  return <main className="page wrap"><div className="breadcrumb"><Link to="/">Home</Link> / Testimonials</div><PageHeading eyebrow="Resident voices" title="Student testimonials" description="Real testimonials will appear here after they are collected and approved for publication."/><div className="testimonial-grid">{demoTestimonials.map((item,i)=><article className="testimonial-card" key={item.by}><div className="demo-stamp">DEMO · FICTIONAL</div><div className="star-row" aria-label="Illustrative rating">{Array.from({length:5},(_,n)=><Star size={15} key={n} fill="currentColor"/>)}</div><blockquote>“{item.quote}”</blockquote><p>{item.by}</p><span>Placeholder only; not a verified customer review.</span></article>)}</div><DemoNotice>Fictional placeholders are never presented as genuine reviews.</DemoNotice></main>;
}

export function HostelRulesPage(){
  const rules=['Confirm branch-specific check-in and visitor hours before arrival.','Ask the branch about quiet hours, guests and shared-space expectations.','Confirm all fees, deposits and refund terms in writing before payment.','Report safety, maintenance or conduct concerns to the verified branch contact.'];
  return <main className="page wrap narrow"><div className="breadcrumb"><Link to="/">Home</Link> / Hostel rules</div><PageHeading eyebrow="Resident information" title="Hostel rules" description="These are general sample prompts, not the official rules of any Prince Hostel branch."/><DemoNotice>Replace or approve all rules with the owner and display branch-specific terms before accepting admissions.</DemoNotice><ol className="rules-list">{rules.map((rule,i)=><li key={rule}><span>{String(i+1).padStart(2,'0')}</span><p>{rule}</p></li>)}</ol><Link to="/contact" className="btn btn-outline">Ask for verified branch rules <ArrowRight size={16}/></Link></main>;
}

export function OnlinePaymentPage(){
  return <main className="page wrap narrow"><div className="breadcrumb"><Link to="/">Home</Link> / Online payment</div><PageHeading eyebrow="Secure payments" title="Online payment" description="Online payments are not enabled on this site yet."/><section className="payment-notice"><ShieldCheck size={26}/><h2>No payment is being collected here</h2><p>A verified payment provider, merchant account and server-side payment verification have not been configured. Do not share card, UPI PIN, OTP or banking passwords on this website. Ask the branch to provide an approved payment method and written fee details.</p><Link to="/contact" className="btn btn-primary">Contact the team <ArrowRight size={16}/></Link></section></main>;
}

export function BranchDetailPage(){
  const {branchId=''}=useParams();
  const {data:branches=[],isLoading}=useQuery({queryKey:['branches'],queryFn:api.branches});
  const branch=(branches.length?branches:demoBranches).find(item=>item._id===branchId);
  if(isLoading)return <main className="page wrap"><p>Loading branch…</p></main>;
  if(!branch)return <main className="page wrap narrow"><PageHeading eyebrow="Branch details" title="Branch not found" description="This branch may have been removed or the link may be incorrect."/><Link to="/branches" className="btn btn-primary">Browse branches <ArrowRight size={16}/></Link></main>;
  const demo=branch._id.startsWith('demo-');
  return <main className="page wrap"><div className="breadcrumb"><Link to="/">Home</Link> / <Link to="/branches">Branches</Link> / {branch.name}</div><div className="branch-detail-layout"><div className="branch-detail-photo" style={branch.image?{backgroundImage:`url("${branch.image}")`}:undefined} role="img" aria-label={demo?'Illustrative demo hostel photo':'Branch photo'}><span className="tag">{branch.type} hostel</span></div><div className="branch-detail-copy"><PageHeading eyebrow={`${branch.type} residence · Patna`} title={branch.name} description={branch.description||'Branch information is a preview; verify current address, facilities and pricing directly with the owner.'}/>{demo&&<DemoNotice>Sample branch; location, photos and rates are not verified.</DemoNotice>}<p className="branch-meta"><MapPin size={15}/>{branch.locality}{branch.city?`, ${branch.city}`:', Patna'}</p><p>{branch.address||'A verified address has not been added yet.'}</p><h2>Rooms and current sample inventory</h2>{branch.rooms?.length?<div className="room-mini-grid">{branch.rooms.map(room=><div className="room-mini-card" key={room.number}><strong>Room {room.number}</strong><span>{room.category}</span><small>{room.available}/{room.beds} beds open · ₹{room.rent.toLocaleString('en-IN')}/month</small></div>)}</div>:<p>Current room categories, charges and available beds have not been confirmed for this listing.</p>}<div className="facility-chips">{(branch.facilities||[]).map(item=><span key={item}>{item}</span>)}</div><Link to={`/booking?branch=${branch._id}`} className="btn btn-primary">Request availability <ArrowRight size={16}/></Link>{branch.contact&&<a className="text-link branch-contact" href={`tel:${branch.contact.replace(/[^+0-9]/g,'')}`}>Call branch: {branch.contact}</a>}</div></div></main>;
}

export function BookingStatusPage(){
  const [reference,setReference]=useState('');const [phone,setPhone]=useState('');const [record,setRecord]=useState<Awaited<ReturnType<typeof api.bookingStatus>>|null>(null);const [error,setError]=useState('');const [busy,setBusy]=useState(false);
  async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);setRecord(null);setError('');try{setRecord(await api.bookingStatus(reference.trim().toUpperCase(),phone.trim()))}catch(err){setError(err instanceof Error?err.message:'Could not look up this enquiry.')}finally{setBusy(false)}}
  return <main className="page wrap narrow"><div className="breadcrumb"><Link to="/">Home</Link> / Booking status</div><PageHeading eyebrow="Admission enquiry" title="Check your booking status" description="Enter the reference shown after your enquiry and the same phone number you used when submitting it."/><form className="form-card" onSubmit={submit}><label>Booking reference<input required minLength={10} maxLength={10} pattern="[A-Za-z0-9]{10}" value={reference} onChange={e=>setReference(e.target.value.toUpperCase())} placeholder="10-character reference" autoCapitalize="characters"/></label><label>Phone number used for the enquiry<input required minLength={8} maxLength={24} value={phone} onChange={e=>setPhone(e.target.value)} autoComplete="tel"/></label>{error&&<p className="error" role="alert">{error}</p>}<button className="btn btn-primary" disabled={busy}>{busy?'Checking…':'Check status'} <ArrowRight size={16}/></button></form>{record&&<section className="status-result" role="status"><div className="status-result-icon"><Clock3 size={20}/></div><div><span>Reference {record.reference}</span><h2>{record.status}</h2><p>{record.hostelType} · {record.category} · Joining date: {new Date(record.joiningDate).toLocaleDateString('en-IN')}</p><small>This is an enquiry status only. Approval does not reserve a bed unless the branch confirms an allocation in writing.</small></div></section>}</main>;
}

export function FeedbackPage(){
  const [name,setName]=useState('');const [phone,setPhone]=useState('');const [rating,setRating]=useState('5');const [message,setMessage]=useState('');const [done,setDone]=useState(false);const [error,setError]=useState('');const [busy,setBusy]=useState(false);
  async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);setError('');try{await api.submitFeedback({name,phone,rating:Number(rating),message});setDone(true)}catch(err){setError(err instanceof Error?err.message:'Feedback could not be submitted.')}finally{setBusy(false)}}
  if(done)return <main className="page wrap narrow"><section className="success-panel"><Check size={34}/><h1>Thank you for your feedback.</h1><p>Your message was submitted to the hostel team.</p><Link to="/" className="btn btn-primary">Return home</Link></section></main>;
  return <main className="page wrap narrow"><div className="breadcrumb"><Link to="/">Home</Link> / Feedback</div><PageHeading eyebrow="Help us improve" title="Share feedback" description="Tell the team about your enquiry or experience. Please do not include passwords, payment credentials or identity-document numbers."/><form className="form-card" onSubmit={submit}><label>Your name<input maxLength={100} value={name} onChange={e=>setName(e.target.value)} autoComplete="name"/></label><label>Phone number *<input required minLength={8} maxLength={24} value={phone} onChange={e=>setPhone(e.target.value)} autoComplete="tel"/></label><label>Rating<select value={rating} onChange={e=>setRating(e.target.value)}>{[5,4,3,2,1].map(n=><option value={n} key={n}>{n} / 5</option>)}</select></label><label>Your feedback *<textarea required minLength={10} maxLength={1500} rows={5} value={message} onChange={e=>setMessage(e.target.value)}/></label>{error&&<p className="error" role="alert">{error}</p>}<button className="btn btn-primary" disabled={busy}>{busy?'Sending…':'Submit feedback'} <MessageSquareText size={16}/></button></form></main>;
}





export function AdmissionInbox(){
  const client=useQueryClient();const {data:records=[],isLoading,error}=useQuery({queryKey:['ownerAdmissions'],queryFn:api.admissionList});const [notice,setNotice]=useState('');
  async function setStatus(record:AdmissionRecord,status:AdmissionRecord['status']){setNotice('');try{await api.reviewAdmission(record._id,status);await client.invalidateQueries({queryKey:['ownerAdmissions']});setNotice(status==='Approved'?'Application approved and student login activated. No bed was allocated.':'Application status updated.')}catch(err){setNotice(err instanceof Error?err.message:'Could not update application status.')}}
  if(isLoading)return <div className="empty">Loading admission applications…</div>;
  if(error)return <div className="error" role="alert">{error instanceof Error?error.message:'Admissions inbox unavailable.'}</div>;
  if(!records.length)return <div className="empty"><CalendarDays size={24}/><h3>No student applications</h3><p>New registrations appear here after submission to an active branch.</p></div>;
  return <div className="booking-inbox"><div className="demo-notice"><ShieldCheck size={17}/><span>Admission review is separate from room allocation. Approving an application activates the student's account but does not reserve a bed.</span></div>{notice&&<p className="cms-saved" role="status">{notice}</p>}{records.map(record=><article className="booking-record" key={record._id}><div className="booking-record-head"><div><span className="eyebrow">{record.branchId?.type||'Hostel'} · {record.branchId?.name||'Branch'}</span><h3>{record.userId?.name||'Applicant'} · {record.status}</h3><p>{record.roomPreference||'Room preference not recorded'} · Joining {new Date(record.joiningDate).toLocaleDateString('en-IN')}</p></div><select value={record.status} aria-label={`Application status for ${record.userId?.name||'applicant'}`} onChange={e=>setStatus(record,e.target.value as AdmissionRecord['status'])}><option value="Submitted">Submitted</option><option value="Under Review">Under review</option><option value="Documents Required">Documents required</option><option value="Approved">Approve · activate login</option><option value="Rejected">Reject · disable login</option></select></div><div className="booking-contacts">{record.userId?.phone&&<a href={`tel:${record.userId.phone.replace(/[^+0-9]/g,'')}`}>{record.userId.phone}</a>}{record.userId?.email&&<a href={`mailto:${record.userId.email}`}>{record.userId.email}</a>}</div></article>)}</div>;
}

export function BookingInbox(){
  const client=useQueryClient();const {data:records=[],isLoading,error}=useQuery({queryKey:['ownerBookings'],queryFn:api.bookingList});const [notice,setNotice]=useState('');
  async function setStatus(record:BookingRecord,status:BookingRecord['status']){setNotice('');try{await api.reviewBooking(record._id,status);await client.invalidateQueries({queryKey:['ownerBookings']});setNotice('Enquiry status updated. No bed was allocated.')}catch(err){setNotice(err instanceof Error?err.message:'Could not update enquiry status.')}}
  if(isLoading)return <div className="empty">Loading booking enquiries…</div>;
  if(error)return <div className="error" role="alert">{error instanceof Error?error.message:'Booking inbox unavailable.'}</div>;
  if(!records.length)return <div className="empty"><CalendarDays size={24}/><h3>No booking enquiries</h3><p>New public requests appear here when a live branch database is connected.</p></div>;
  return <div className="booking-inbox"><div className="demo-notice"><ShieldCheck size={17}/><span>Enquiry review only. Changing a status never reserves a room or bed; no allocation or overbooking-prevention flow is implemented yet.</span></div>{notice&&<p className="cms-saved" role="status">{notice}</p>}{records.map(record=><article className="booking-record" key={record._id}><div className="booking-record-head"><div><span className="eyebrow">REFERENCE {record.reference} · {record.hostelType} hostel</span><h3>{record.name}</h3><p>{record.category} · Joining {new Date(record.joiningDate).toLocaleDateString('en-IN')}</p></div><select value={record.status} aria-label={`Status for booking ${record.reference}`} onChange={e=>setStatus(record,e.target.value as BookingRecord['status'])}><option value="Submitted">Submitted</option><option value="Under Review">Under Review</option><option value="Documents Required">Documents required</option><option value="Approved">Approved · enquiry only</option><option value="Rejected">Rejected</option></select></div><div className="booking-contacts"><a href={`tel:${record.phone.replace(/[^+0-9]/g,'')}`}>Applicant: {record.phone}</a>{record.guardianPhone&&<a href={`tel:${record.guardianPhone.replace(/[^+0-9]/g,'')}`}>Guardian: {record.guardianPhone}</a>}{record.email&&<a href={`mailto:${record.email}`}>{record.email}</a>}</div><p>Guardian: {record.guardianName||'Not provided'}</p></article>)}</div>;
}

export function FeedbackInbox(){
  const client=useQueryClient();const {data:records=[],isLoading,error}=useQuery({queryKey:['ownerFeedback'],queryFn:api.feedbackList});const [notice,setNotice]=useState('');
  async function setStatus(record:FeedbackRecord,status:'new'|'reviewed'|'resolved'){setNotice('');try{await api.updateFeedback(record._id,status);await client.invalidateQueries({queryKey:['ownerFeedback']});setNotice('Feedback status updated.')}catch(err){setNotice(err instanceof Error?err.message:'Could not update feedback.')}}
  if(isLoading)return <div className="empty">Loading feedback…</div>;
  if(error)return <div className="error" role="alert">{error instanceof Error?error.message:'Feedback inbox unavailable.'}</div>;
  if(!records.length)return <div className="empty"><MessageSquareText size={24}/><h3>No feedback received</h3><p>New public submissions will appear here when the database is connected.</p></div>;
  return <div className="feedback-inbox">{notice&&<p className="cms-saved" role="status">{notice}</p>}{records.map(record=><article className="feedback-record" key={record._id}><div className="feedback-record-head"><div><span className="eyebrow">{record.status.toUpperCase()} · {new Date(record.createdAt).toLocaleDateString('en-IN')}</span><h3>{record.name||'Resident / visitor'} · {record.rating}/5</h3><p>{record.phone}</p></div><select value={record.status} aria-label={`Status for feedback from ${record.name||record.phone}`} onChange={e=>setStatus(record,e.target.value as 'new'|'reviewed'|'resolved')}><option value="new">New</option><option value="reviewed">Reviewed</option><option value="resolved">Resolved</option></select></div><p>{record.message}</p></article>)}</div>;
}
