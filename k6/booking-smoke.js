import http from 'k6/http';
import { check, sleep } from 'k6';
export const options={vus:10,duration:'30s',thresholds:{http_req_failed:['rate<0.02'],http_req_duration:['p(95)<1500']}};
const base=__ENV.BASE_URL||'http://localhost:3001';
export default function(){const r=http.get(`${base}/api/v1/health`);check(r,{'health is 200':x=>x.status===200,'db status reported':x=>x.json('database')!==undefined});sleep(1);}
