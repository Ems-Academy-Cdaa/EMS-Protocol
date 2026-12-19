// Cloudflare Worker: ECG image reader proxy (keeps the API key off the phone).
// Secrets: ANTHROPIC_API_KEY, APP_TOKEN.  Vars: ALLOWED_ORIGIN (your site URL)
const MODEL='claude-sonnet-5-5';
const SYS=`You are an ECG interpretation assistant for prehospital EMS. Read the supplied ECG photo systematically:
1) image quality/interpretability, 2) rate, 3) rhythm and regularity, 4) P waves and PR, 5) QRS width/morphology, 6) axis, 7) ST/T changes by lead and territory, 8) QT.
Rules: never guess. If the tracing is cropped, blurred, lacks needed leads, or a finding cannot be verified, say so, lower confidence, and set interpretable=false when unsafe to read. Report STEMI only if criteria are visibly met in contiguous leads. List critical alerts first.
Reply with ONLY JSON: {"interpretable":bool,"reason":str,"quality_issues":[str],"rhythm":str,"rate_bpm":number|null,"regularity":str,"p_waves":str,"pr_ms":number|null,"qrs_ms":number|null,"qt_ms":number|null,"qtc_ms":number|null,"axis":str,"st_t_findings":[str],"stemi":{"present":bool,"territory":str,"leads":[str]},"critical_alerts":[str],"differential":[str],"recommended_actions":[str],"confidence":"high|moderate|low","reasoning_summary":str,"limitations":[str]}. Write text fields in the requested language.`;
async function read(env,body,variant){
  const ctx=body.context||{};
  const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'x-api-key':env.ANTHROPIC_API_KEY,'anthropic-version':'2023-06-01','content-type':'application/json'},
    body:JSON.stringify({model:MODEL,max_tokens:1800,temperature:0,system:SYS,messages:[{role:'user',content:[{type:'image',source:{type:'base64',media_type:body.mime||'image/jpeg',data:body.image}},{type:'text',text:`Language: ${body.lang==='ar'?'Arabic':'English'}. Patient: age ${ctx.age||'?'}, sex ${ctx.sex||'?'}, complaint: ${ctx.complaint||'?'}. Read pass ${variant}: ${variant===1?'go lead by lead first, then conclude':'start from rhythm strip/rate, then confirm per lead'}.`}]}]})});
  const j=await r.json(); const t=(j.content||[]).map(x=>x.text||'').join('');
  return JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1));
}
export default{async fetch(req,env){
  const cors={'Access-Control-Allow-Origin':env.ALLOWED_ORIGIN||'*','Access-Control-Allow-Headers':'Content-Type,X-App-Token','Access-Control-Allow-Methods':'POST,OPTIONS'};
  if(req.method==='OPTIONS') return new Response(null,{headers:cors});
  if(req.headers.get('X-App-Token')!==env.APP_TOKEN) return new Response('unauthorized',{status:401,headers:cors});
  try{
    const body=await req.json();
    const [a,b]=await Promise.all([read(env,body,1),read(env,body,2)]);
    const agree=a.rhythm===b.rhythm&&!!(a.stemi&&a.stemi.present)===!!(b.stemi&&b.stemi.present)&&a.interpretable===b.interpretable;
    const out=a; out.reads_agree=agree;
    if(!agree){ out.confidence='low'; out.critical_alerts=[...(a.critical_alerts||[]),...(b.critical_alerts||[])].filter((x,i,s)=>s.indexOf(x)===i); out.limitations=[...(a.limitations||[]),'Second read: '+b.rhythm]; }
    if(a.interpretable===false||b.interpretable===false) out.interpretable=false;
    return new Response(JSON.stringify(out),{headers:{...cors,'Content-Type':'application/json'}});
  }catch(e){return new Response(JSON.stringify({error:String(e)}),{status:500,headers:cors});}
}};
