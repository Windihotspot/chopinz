import { handle, reply, readJson, HttpError, text, requireMethod } from '../_shared/https.ts'
import { requireUser, requireBusiness, requireRole, uuid, required, result, query, fields } from '../_shared/sellerAuth.ts'
Deno.serve(handle(async(req,cors)=>{
requireMethod(req,'GET','PATCH');
if(req.method==='GET'&&!query(req,'business_id')){const {user,db}=await requireUser(req);return reply(cors,{businesses:result(await db.from('business_members').select('role,business:businesses(*)').eq('user_id',user.id))})}
const b=req.method==='PATCH'?await readJson(req):{}; const id=uuid(b.business_id??query(req,'business_id')); const {user,db}=await requireBusiness(req,id,req.method==='GET'?['owner','manager','staff']:['owner','manager']);
if(req.method==='GET')return reply(cors,{business:result(await db.from('businesses').select('*,business_onboarding(*),business_legal_details(*)').eq('id',id).single())});
if(b.action==='publish'||b.action==='pause')return reply(cors,{business:result(await db.rpc('business_transition',{p_user:user.id,p_business:id,p_action:b.action}))});
const patch=fields(b,['name','description','phone','logo_path','cover_path']); for(const k of ['logo_path','cover_path'])if(k in patch && patch[k]!==null && (typeof patch[k]!=='string'||!String(patch[k]).startsWith(id+'/')))throw new HttpError(400,'Invalid media path');
if(!Object.keys(patch).length)throw new HttpError(400,'No changes'); return reply(cors,{business:result(await db.from('businesses').update({...patch,updated_at:new Date().toISOString()}).eq('id',id).select().single())});
}))
