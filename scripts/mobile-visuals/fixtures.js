// Only supplied to the independent UI gallery. No network service or account data.
import { useEffect } from "react";
export const screen={title:"messages"};
const line="+15145550101",line2="+14385550102",peer="+14185550120",other="+14505550125";
const date=n=>new Date(Date.now()-60000*n).toISOString();
const params={clavier:{prefill:peer},historique:{peer,line},vocale:{selected:"v1"}};
export function useLocalSearchParams(){return params[screen.title] || {}}
const navigation={canGoBack:()=>false,setParams:()=>{}};
export function useRouter(){return navigation}
export function useFocusEffect(fn){useEffect(fn,[fn])}
export const Stack={Screen:()=>null};
export const Redirect=()=>null;
export const AdBanner=()=>null;
export const STORE_MODE="companion";
export const callService={};
const call={status:'connected',direction:'outbound',peer,domesticTarget:peer,requestedLine:line,connectedAt:Date.now()-46000,emergency:false,muted:false,speaker:false,onHold:false};
export const useCallState=()=>call;
const me={user:{id:'sample'},account:{kind:'consumer',id:'example',plan:'premium'},
numbers:[line,line2].map((e164,i)=>({e164,id:'line'+i,state:'locked'})),
e911:{addressRegistered:true,noticeAccepted:true},
usage:{outboundMinutes:31,inboundMinutes:39,messages:79,limits:{outboundMinutes:200,inboundMinutes:300,messages:400,mmsOut:50,onNetMinutes:null}}};
export const useSession=()=>({me,status:"signedIn"});
// Voicemail subscribes on focus. There is no account and no actual sign-out in the gallery.
export function onSignedOut(){return () => {}}
export const API_URL = "https://offline.invalid";
export async function request(method, route) {
  if (method === "GET" && route === "/v1/ai/status") {
    return {configured:false, consent:false, plan:me.account.plan,
      monthlyBudgetCadCents:0, usedCadCents:0, period:"2026-12"};
  }
  throw new Error("Unsupported offline fixture");
}
const conversations=[
  [peer,line,'inbound','On se retrouve à la bibliothèque à 15 h ?',7],
  [other,line2,'outbound','Votre commande est prête. À bientôt !',26],
  ['+15145550117',line2,'inbound','Est-ce que vous livrez à Laval ?',55],
  [peer,line,'outbound','Je suis en route.',67],
].map(([p,l,d,preview,n],i)=>({peer:p,ourNumber:l,lastMessageAt:date(n),lastMessage:{id:'t'+i,direction:d,preview}}));
const calls=[[peer,line,true,9],[other,line2,false,28],[peer,line,false,56],['+18195550157',line2,true,75]].map(([p,l,missed,n],i)=>({
  id:'c'+i,peer:p,ourNumber:l,direction:i===1?'outbound':'inbound',kind:'pstn',startedAt:date(n),endedAt:date(n-1),durationS:missed?0:54,missed,status:missed?'no-answer':'completed',spamLabel:null
}));
const messages=conversations.filter(r=>r.peer===peer).map(r=>({id:r.lastMessage.id,peer,ourNumber:line,createdAt:r.lastMessageAt,direction:r.lastMessage.direction,body:r.lastMessage.preview,status:'delivered',segments:1,numMedia:0}));
const voicemails=[{id:'v1',from:other,createdAt:date(19),listened:false,durationS:33,transcript:"Bonjour, je voudrais confirmer la livraison de demain matin. Merci de me rappeler.",audioUrl:null,audioUrlExpiresAt:null},{id:'v2',from:peer,createdAt:date(72),listened:true,durationS:42,transcript:'On se rejoint au café à 14 heures.',audioUrl:null,audioUrlExpiresAt:null}];
export const api={conversations:async()=>({conversations:conversations.slice(0,3)}),calls:async()=>({calls,nextCursor:null}),
  blocks:async()=>({blocks:[]}),rate:async to=>({kind:'domestic',to}),messages:async()=>({messages}),voicemails:async()=>({voicemails})};
