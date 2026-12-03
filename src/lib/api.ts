export type Branch={_id:string;name:string;type:'Boys'|'Girls';locality:string;address?:string;city?:string;contact?:string;startingRent?:number;description?:string;image?:string;active?:boolean;facilities?:string[];rules?:string[];rates?:{single?:number;double?:number;triple?:number;four?:number}};
export type Session={accessToken:string;user:{id:string;name:string;role:string;branchIds:string[]}};
export type BookingStatusRecord={reference:string;status:string;hostelType:string;category:string;joiningDate:string};
export type BookingRecord={_id:string;reference:string;name:string;phone:string;guardianName?:string;guardianPhone?:string;email?:string;hostelType:string;category:string;joiningDate:string;status:'Submitted'|'Under Review'|'Documents Required'|'Approved'|'Rejected';createdAt:string};
export type AdmissionRecord={_id:string;status:'Submitted'|'Under Review'|'Documents Required'|'Approved'|'Rejected';joiningDate:string;roomPreference?:string;userId?:{name:string;email?:string;phone?:string;status:string};branchId?:{name:string;type:string}};
export type FeedbackRecord={_id:string;name?:string;phone:string;rating:number;message:string;status:'new'|'reviewed'|'resolved';createdAt:string};
export type SiteContent={
  brandName:string;tagline:string;navStory:string;navBranches:string;navBoys:string;navGirls:string;navLiving:string;navContact:string;
  heroEyebrow:string;heroTitle:string;heroDescription:string;heroImage:string;
  storyTitle:string;storyDescription:string;storyImage:string;foodTitle:string;foodDescription:string;
  menuItems:string[];galleryImages:string[];contactPhone:string;contactEmail:string;contactAddress:string;
};
export const demoSiteContent:SiteContent={
  brandName:'Prince Boys and Girls Hostel',tagline:'Demo preview · verify branch details with the owner',navStory:'Our story',navBranches:'Branches',navBoys:'Boys hostel',navGirls:'Girls hostel',navLiving:'Living',navContact:'Contact',
  heroEyebrow:'Website preview · owner verification pending',heroTitle:'Find your place to grow.',heroDescription:'Explore the sample site layout. Branch locations, facilities, availability and rates must be confirmed by the hostel team.',heroImage:'/images/shared-room.webp',
  storyTitle:'The hostel story, awaiting owner copy.',storyDescription:'Development preview copy. Replace this with the owner-approved business story before publication.',storyImage:'/images/study-room.webp',foodTitle:'A thoughtful food routine',foodDescription:'Sample menu preview — confirm actual meals and timings with the branch team.',
  menuItems:['Breakfast · Poha, fruit and tea','Lunch · Dal, seasonal sabzi, rice and roti','Evening · Tea and a light snack','Dinner · Freshly prepared vegetarian meal'],
  galleryImages:['/images/shared-room.webp','/images/study-room.webp','/images/residence.webp','/images/dining-room.webp'],contactPhone:'',contactEmail:'',contactAddress:'Patna, Bihar · Add verified branch address'
};
export const demoBranches:Branch[]=[{_id:'demo-branch-boys',name:'Sample Boys Residence',type:'Boys',locality:'Sample locality',startingRent:6500,description:'Illustrative branch card. Replace with your real verified address and rates.',image:'/images/shared-room.webp'},{_id:'demo-branch-girls',name:'Sample Girls Residence',type:'Girls',locality:'Sample locality',startingRent:7200,description:'Illustrative branch card. Replace with your real verified address and rates.',image:'/images/study-room.webp'},{_id:'demo-branch-central',name:'Sample Student Residence',type:'Boys',locality:'Sample locality',startingRent:6000,description:'Illustrative branch card. Replace with your real verified address and rates.',image:'/images/residence.webp'}];
async function request<T>(path:string,init?:RequestInit):Promise<T>{const session=localStorage.getItem('prince-hostel-session');const token=session?JSON.parse(session).accessToken:'';const response=await fetch(`/api/v1${path}`,{...init,headers:{'content-type':'application/json',...(token?{authorization:`Bearer ${token}`} :{}),...(init?.headers||{})}});const json=await response.json().catch(()=>({}));if(!response.ok)throw new Error(json.message||'Request failed');return json.data as T}
export const api={
  branches:()=>request<Branch[]>('/branches').catch(()=>[]),
  siteContent:()=>request<SiteContent>('/site-content').catch(()=>demoSiteContent),
  saveSiteContent:(content:SiteContent)=>request<SiteContent>('/owner/site-content',{method:'PUT',body:JSON.stringify(content)}),
  updateBranch:(id:string,branch:Partial<Branch>)=>request<Branch>(`/owner/branches/${id}`,{method:'PUT',body:JSON.stringify(branch)}),
  createBranch:(branch:Record<string,unknown>)=>request<Branch>('/branches',{method:'POST',body:JSON.stringify(branch)}),
  summary:()=>request<{branches:number;students:number;occupancy:string;revenue:number}>('/owner/summary'),
  createBooking:(form:Record<string,unknown>)=>request<{reference:string;status:string}>('/bookings',{method:'POST',body:JSON.stringify(form)}),
  bookingStatus:(reference:string,phone:string)=>request<BookingStatusRecord>('/bookings/status',{method:'POST',body:JSON.stringify({reference,phone})}),
  bookingList:()=>request<BookingRecord[]>('/bookings'),
  admissionList:()=>request<AdmissionRecord[]>('/owner/admissions'),
  reviewAdmission:(id:string,status:AdmissionRecord['status'])=>request<AdmissionRecord>(`/owner/admissions/${id}/status`,{method:'PATCH',body:JSON.stringify({status})}),
  reviewBooking:(id:string,status:BookingRecord['status'])=>request<BookingRecord>(`/bookings/${id}/review`,{method:'POST',body:JSON.stringify({status})}),
  submitFeedback:(form:{name:string;phone:string;rating:number;message:string})=>request<{id:string;status:string}>('/feedback',{method:'POST',body:JSON.stringify(form)}),
  feedbackList:()=>request<FeedbackRecord[]>('/owner/feedback'),
  updateFeedback:(id:string,status:'new'|'reviewed'|'resolved')=>request<FeedbackRecord>(`/owner/feedback/${id}/status`,{method:'PATCH',body:JSON.stringify({status})}),
  register:(form:Record<string,unknown>)=>request('/auth/register',{method:'POST',body:JSON.stringify(form)}),
  login:(email:string,password:string)=>request<Session>('/auth/login',{method:'POST',body:JSON.stringify({email,password})})
};
