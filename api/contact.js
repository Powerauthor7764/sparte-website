'use strict';
const env=process.env;
const markets=new Set(['General enquiry','Defense','Mass Transportation','Marine','Energy','UAV','Naval','OEM Automotive','Industrial','Commercial','Aerospace','Medical','Construction']);
function enabled(){return Boolean(env.RESEND_API_KEY&&env.CONTACT_FROM_EMAIL&&env.CONTACT_TO_EMAIL&&env.TURNSTILE_SITE_KEY&&env.TURNSTILE_SECRET_KEY&&env.CONTACT_DELIVERY_ENABLED==='true');}
function reply(res,code,body){res.setHeader('Cache-Control','no-store');return res.status(code).json(body);}
module.exports=async function(req,res){
  if(req.method==='GET')return reply(res,200,{enabled:enabled(),siteKey:enabled()?env.TURNSTILE_SITE_KEY:null});
  if(req.method!=='POST'){res.setHeader('Allow','GET, POST');return reply(res,405,{error:'Method not allowed.'});}
  if(!enabled())return reply(res,503,{error:'Online delivery is unavailable. Please contact Spartec directly.'});
  if(typeof req.headers.origin!=='string'||req.headers.origin!=='https://'+req.headers.host)return reply(res,403,{error:'Request not permitted.'});
  if(!(req.headers['content-type']||'').startsWith('application/json'))return reply(res,415,{error:'JSON required.'});
  let b=req.body;try{if(typeof b==='string')b=JSON.parse(b);if(!b||typeof b!=='object'||Array.isArray(b)||JSON.stringify(b).length>10000)throw Error();}catch{return reply(res,400,{error:'Invalid request.'});}
  const field=(k,max)=>typeof b[k]==='string'&&b[k].length<=max?b[k].trim():null;
  const name=field('name',150),email=field('email',254),phone=field('phone',50),market=field('market',80),message=field('message',2000),token=field('token',2048);
  if(!name||!email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||/[\r\n]/.test(email)||phone===null||!markets.has(market)||!message||!token||b.website)return reply(res,400,{error:'Please check the form and spam verification.'});
  try{
    const verify=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',body:new URLSearchParams({secret:env.TURNSTILE_SECRET_KEY,response:token}),signal:AbortSignal.timeout(8000)});
    const v=await verify.json();
    if(!verify.ok||!v.success||v.hostname!==req.headers.host.split(':')[0]||v.action!=='spartec_contact')return reply(res,400,{error:'Spam verification failed. Please try again.'});
    const send=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:env.CONTACT_FROM_EMAIL,to:[env.CONTACT_TO_EMAIL],reply_to:email,subject:'Spartec website enquiry',text:'Name: '+name+'\nEmail: '+email+'\nPhone: '+phone+'\nMarket: '+market+'\n\n'+message}),signal:AbortSignal.timeout(10000)});
    if(!send.ok)return reply(res,502,{error:'The email service could not accept your enquiry. Please contact Spartec directly.'});
    return reply(res,200,{accepted:true});
  }catch{return reply(res,502,{error:'Online delivery could not be confirmed. Please contact Spartec directly.'});}
};
