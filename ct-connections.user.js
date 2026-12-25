// ==UserScript==
// @name         CT Connections (noon Middle Mile)
// @namespace    noon.egypt.controltower
// @version      3.2.2
// @description  CAI-G1 docks, late trips and dock what-if simulation in 3D, read with your own portal sign-in. Read only.
// @match        https://express-middlemile.noon.team/*
// @run-at       document-idle
// @noframes
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addStyle
// @grant        GM_info
// @grant        GM_xmlhttpRequest
// @connect      script.google.com
// @connect      script.googleusercontent.com
// ==/UserScript==
(()=>{var Uu=Object.create;var $l=Object.defineProperty;var Nu=Object.getOwnPropertyDescriptor;var Ou=Object.getOwnPropertyNames;var ku=Object.getPrototypeOf,Fu=Object.prototype.hasOwnProperty;var Xl=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Bu=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Ou(t))!Fu.call(i,s)&&s!==e&&$l(i,s,{get:()=>t[s],enumerable:!(n=Nu(t,s))||n.enumerable});return i};var Yl=(i,t,e)=>(e=i!=null?Uu(ku(i)):{},Bu(t||!i||!i.__esModule?$l(e,"default",{value:i,enumerable:!0}):e,i));var ql=Xl((tv,ia)=>{(function(i){let t={Jan:1,Feb:2,Mar:3,Apr:4,May:5,Jun:6,Jul:7,Aug:8,Sep:9,Oct:10,Nov:11,Dec:12};function e(B){let G={};return new Intl.DateTimeFormat("en-GB",{timeZone:"Africa/Cairo",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(B).forEach(K=>G[K.type]=K.value),{day:`${G.year}-${G.month}-${G.day}`,min:+G.hour*60+ +G.minute}}function n(B){let G=Date.parse(B+"T00:00:00Z");for(let K of[2,3]){let $=e(new Date(G-K*36e5));if($.day===B&&$.min===0)return(G-K*36e5)/1e3}return(G-2*36e5)/1e3}let s=(B,G)=>Math.round((Date.parse(B)-Date.parse(G))/864e5);function r(B){let G=B&&B.messages||[],K=G.find(Rt=>/trip\s+\S+\s+has\s+departed/i.test((Rt.plaintextBody||"").replace(/\*/g,""))&&!/^\s*re:/i.test(Rt.subject||""));if(!K)return null;let $=K.plaintextBody.replace(/\*/g,""),Q=$.match(/trip\s+(\S+)\s+has\s+departed\s+from\s+(\S+)\s+at\s+(\d{1,2})\s+(\w{3})\w*\s+(\d{4}),\s*(\d{1,2}):(\d{2})\s*([AP]M)\s+to\s+be\s+received\s+at\s+([A-Za-z0-9_-]+)/i);if(!Q)return null;let Z=Rt=>{let Ut=$.match(new RegExp("\\|\\s*"+Rt+"\\s*\\|\\s*([^|\\n]*)","i"));return Ut?Ut[1].trim():""},ut=`${Q[5]}-${String(t[Q[4]]).padStart(2,"0")}-${Q[3].padStart(2,"0")}`,J=(+Q[6]%12+(/pm/i.test(Q[8])?12:0))*60+ +Q[7],st=0,q=$.match(/Sealing Date\/Time\s*\|([\s\S]*?)\|\s*Content\s*\|/i);if(q)for(let Rt of q[1].split(`
`)){let Ut=Rt.match(/^\s*\|\s*[^|]+\|\s*([\d,]+)\s*\|/);Ut&&(st+=+Ut[1].replace(/,/g,""))}let _t=$.match(/Number of used pallets\s*\|\s*(\d+)/i),bt=$.match(/Number of unused pallets\s*\|\s*(\d+)/i),Nt=null;for(let Rt of G){if(Rt===K||!Rt.date)continue;let Ut=(Rt.plaintextBody||Rt.snippet||"").split(/\nOn .*wrote:|\n>/)[0];if(/\b(received|closed)\b/i.test(Ut)&&!/not\s+(yet\s+)?received/i.test(Ut)){let Kt=e(new Date(Rt.date)),O=Kt.min+1440*s(Kt.day,ut);O>J&&(Nt===null||O<Nt)&&(Nt=O)}}return{id:Q[1],o:Q[2].toUpperCase(),d:Q[9].toUpperCase(),day:ut,dep:J,type:Z("Vehicle Type")||"Unknown",plate:Z("Vehicle Plate No\\.?"),vendor:Z("Vendor")||"Unknown",pk:st,pal:_t?+_t[1]:0,palFree:bt?+bt[1]:0,rx:Nt}}function a(B){let G=String(B||"").match(/trip\s+(\S+)\s+has\s+departed\s+from\s+(\S+)\s+at\s+(\d{1,2})\s+(\w{3})\w*\s+(\d{4}),\s*(\d{1,2}):(\d{2})\s*([AP]M)\s+to\s+be\s+received\s+at\s+([A-Za-z0-9_-]+)/i);return G?{id:G[1],o:G[2].toUpperCase(),d:G[9].toUpperCase(),day:`${G[5]}-${String(t[G[4]]).padStart(2,"0")}-${G[3].padStart(2,"0")}`,dep:(+G[6]%12+(/pm/i.test(G[8])?12:0))*60+ +G[7],type:"Unknown",plate:"",vendor:"Unknown",pk:0,pal:0,palFree:0,rx:null,quick:!0}:null}let o={"CAI-G1":[30.27169,31.69197],"ALY-A1":[31.20637,29.95895],"CAI-A1":[30.2612,31.46684],"CAI-A2":[30.08943,31.05414],"CAI-A3":[30.05256,31.37596],"CAI-A4":[30.00245,31.19446],"CAI-A9":[29.97026,31.35762],"CAI-B5":[30.21821,31.70406],"CAI-Z2":[30.21821,31.70401],"CAI-C3":[29.8455,31.32658],"CAI-C4":[29.97217,31.09317],"CAI-A8":[30.05569,31.16994],"CAI-B9":[30.10303,31.30341],"CAI-C6":[29.92322,31.02772]},l={"CAI-Z5":"CAI-G1","CAI-L2":"CAI-G1","CAI-L3":"CAI-A2","CAI-G5":"CAI-A4","CAI-G6":"CAI-A9"},c={"CAI-G1":"EPX","ALY-A1":"Alexandria","CAI-A1":"Obour","CAI-A2":"Abo-Rwash","CAI-A3":"Nasr City","CAI-A4":"Haram","CAI-A9":"Qattmaya","CAI-B5":"10th of Ramadan","CAI-Z2":"10th of Ramadan","CAI-C3":"Helwan","CAI-C4":"Hadayek El Ahram","CAI-A8":"Barageel","CAI-B9":"El Zeitoun","CAI-C6":"Hadayek October"},h=[[["CAI-G1","ALY-A1","CAI-A1","CAI-A2","CAI-A3","CAI-A4","CAI-A9"],[[0,216.2,39.4,78,49.8,67.1,60.6],[212.4,0,209.7,204.5,241.3,226.3,240.2],[33.9,209.9,0,58.1,31.7,45.7,42.5],[80.3,202.1,57.3,0,40.5,27.6,47.5],[52.4,238.3,32.6,41.6,0,24.7,12.3],[69.7,220.2,46.8,23.5,29.4,0,22.9],[58.9,237.8,39.1,45.7,13.3,20.6,0]]],[["CAI-G1","CAI-B5","CAI-C3","CAI-C4","CAI-A8","CAI-B9","CAI-C6"],[[0,9.3,81.7,84.6,66.9,49.7,91.5],[10.3,0,81.4,84.3,66.6,49.4,91.2],[80.9,74.8,0,41.5,38.8,42.1,44.1],[82,76,45.3,0,17.5,34.2,12.8],[70.7,64.7,36.6,17.8,0,19.1,26.5],[51.9,45.9,43.8,35.9,19.4,0,42.8],[91.9,85.9,44.3,10.9,27.8,41.1,0]]],[["CAI-B5","ALY-A1","CAI-A1","CAI-A2","CAI-A3","CAI-A4","CAI-A9"],[[0,223.8,41.8,77.8,49.5,66.8,60.3],[219.8,0,209.7,204.5,241.3,226.3,240.2],[34.8,209.9,0,58.1,31.7,45.7,42.5],[74.3,202.1,57.3,0,40.5,27.6,47.5],[46.4,238.3,32.6,41.6,0,24.7,12.3],[63.7,220.2,46.8,23.5,29.4,0,22.9],[52.9,237.8,39.1,45.7,13.3,20.6,0]]]],u=B=>l[B]||B,f=B=>o[u(B)]||null,p=B=>c[u(B)]||"";function x(B,G){let K=Z=>Z==="CAI-Z2"?"CAI-B5":Z,$=K(u(B)),Q=K(u(G));if(!o[$]||!o[Q])return null;if($===Q)return 0;for(let[Z,ut]of h){let J=Z.indexOf($),st=Z.indexOf(Q);if(J>=0&&st>=0)return ut[J][st]}return null}function y(B,G,K){let $=K.transit[B+" → "+G];if($)return{min:$,km:x(B,G),src:"yours"};let Q=x(B,G);return Q===null?{min:null,km:null,src:null}:{min:Math.max(5,Math.round(Q/K.speed*60*(1+K.traffic/100))),km:Q,src:"road"}}let g=/^[A-Z]{2,4}-[A-Z]\d+-R-\d+-T-\d+$/,d=B=>Math.round(Date.parse(B)/864e5);function S(B){if(B=String(B??"").trim(),!B)return null;let G=B.match(/^(\d{4})-(\d{1,2})-(\d{1,2})[T ,]+(\d{1,2}):(\d{2})(?::\d{2}(?:\.\d+)?)?\s*(Z|[+-]\d{2}:?\d{2}|[AP]M)?$/i),K,$,Q,Z,ut,J;if(G){if([,K,$,Q,Z,ut,J]=G,J&&!/[AP]M/i.test(J)){let q=new Date(B.replace(" ","T"));if(isNaN(q))return null;let _t=e(q);return d(_t.day)*1440+_t.min}}else if(G=B.match(/^(?:\w{3,9},?\s+)?(\d{1,2})[\s-]([A-Za-z]{3})[a-z]*[\s,-]+(\d{4})[\s,]+(\d{1,2}):(\d{2})(?::\d{2})?\s*([AP]M)?$/i))[,Q,$,K,Z,ut,J]=G,$=t[$[0].toUpperCase()+$.slice(1).toLowerCase()];else if(G=B.match(/^([A-Za-z]{3})[a-z]*\s+(\d{1,2}),?\s+(\d{4})[\s,]+(\d{1,2}):(\d{2})(?::\d{2})?\s*([AP]M)?$/i))[,$,Q,K,Z,ut,J]=G,$=t[$[0].toUpperCase()+$.slice(1).toLowerCase()];else if(G=B.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})[\s,]+(\d{1,2}):(\d{2})(?::\d{2})?\s*([AP]M)?$/i))[,Q,$,K,Z,ut,J]=G;else return null;Z=+Z,J&&(Z=Z%12+(/pm/i.test(J)?12:0));let st=Date.UTC(+K,+$-1,+Q);return!$||+$>12||+Q>31||Z>23||isNaN(st)?null:Math.round(st/864e5)*1440+Z*60+ +ut}function v(B){let G=B.split(`
`).slice(0,5).join(`
`),K=G.includes("	")?"	":G.split(";").length>G.split(",").length?";":",",$=[],Q=[],Z="",ut=!1;for(let J=0;J<B.length;J++){let st=B[J];ut?st==='"'?B[J+1]==='"'?(Z+='"',J++):ut=!1:Z+=st:st==='"'&&!Z?ut=!0:st===K?(Q.push(Z.trim()),Z=""):st===`
`?(Q.push(Z.trim()),$.push(Q),Q=[],Z=""):st!=="\r"&&(Z+=st)}return(Z||Q.length)&&(Q.push(Z.trim()),$.push(Q)),$.filter(J=>J.some(Boolean))}function _(B){let G=(B[0]||[]).map(J=>J.toLowerCase()),K=G.length,$=-1,Q=0;for(let J=0;J<K;J++){let st=B.filter(q=>g.test(q[J]||"")).length;st>Q&&(Q=st,$=J)}let Z=J=>B.slice(1).some(st=>S(st[J])!==null),ut=(...J)=>{for(let st of J){let q=G.findIndex((_t,bt)=>st.test(_t)&&Z(bt));if(q>=0)return q}return-1};return{id:$,dock:ut(/creat/,/dock/),dep:ut(/dispatch/,/depart/,/seal/),arr:ut(/arriv/,/reach/,/receiv/,/unseal/)}}function P(B,G){let K={},$=0;for(let Q of B){let Z=Q[G.id];if(!g.test(Z||""))continue;let ut=bt=>{if(!(G[bt]>=0)||!Q[G[bt]]||/^[-–—]+$|^n\/?a$|^null$/i.test(Q[G[bt]]))return null;let Nt=S(Q[G[bt]]);return Nt===null&&$++,Nt},J=[],st=ut("dock"),q=ut("dep"),_t=ut("arr");(st!==null||q!==null)&&J.push({h:"O",a:st,d:q}),_t!==null?J.push({h:"D",a:_t,d:null}):G.arr>=0&&!(Q[G.arr]||"").match(/\d/)&&J.push({h:"D",a:null,d:null}),K[Z]=(K[Z]||[]).concat(J)}return{trips:K,n:Object.keys(K).length,bad:$}}function D(B){let G={},K=0,$="(\\d{1,2}:\\d{2}\\s*[AP]M|[-–—]+|N\\/?A)?",Q=new RegExp("Actual Timings\\s*(?:(?:\\w{3},?\\s+)?([A-Z][a-z]{2})\\s+(\\d{1,2})(?:,\\s*(\\d{4}))?)?\\s*Arrival\\s*:?\\s*"+$+"\\s*(?:Dispatched|Completed|Departure)?\\s*:?\\s*"+$,"gi"),Z;for(;Z=Q.exec(B);){let ut=B.slice(0,Z.index),J=ut.match(/[A-Z]{2,4}-[A-Z]\d+-R-\d+-T-\d+/g),st=[...ut.matchAll(/([A-Z]{2,4}-[A-Z]\d+)\s*Details/g)],q=[...ut.matchAll(/([A-Z][a-z]{2})\s+\d{1,2},\s*(\d{4})/g)];if(!J||!st.length||!Z[1]||!t[Z[1]])continue;let _t=q.length?q[q.length-1]:null,bt=Z[3]?+Z[3]:_t?+_t[2]:+e(new Date).day.slice(0,4);!Z[3]&&_t&&_t[1]==="Dec"&&Z[1]==="Jan"&&bt++;let Nt=O=>O&&/\d/.test(O)?S(`${Z[2]} ${Z[1]} ${bt}, ${O}`):null,Rt=Nt(Z[4]),Ut=Nt(Z[5]);if(Rt!==null&&Ut!==null&&Ut<Rt&&(Ut+=1440),Rt===null&&Ut===null)continue;let Kt=J[J.length-1];(G[Kt]=G[Kt]||[]).push({h:st[st.length-1][1],a:Rt,d:Ut}),K++}return{trips:G,n:Object.keys(G).length,stops:K,bad:0}}function L(B,G){let K=[...B||[]];for(let $ of G){let Q=K.findIndex(Z=>Z.h===$.h&&(Z.a!==null&&Z.a===$.a||Z.d!==null&&Z.d===$.d));Q<0?K.push($):K[Q]={h:$.h,a:$.a??K[Q].a,d:$.d??K[Q].d}}return K}function W(B,G,K){if(!B)return{};let $=B.filter(Z=>(Z.h===G.o||Z.h==="O")&&(Z.d!==null?Math.abs(Z.d-K)<=30:Z.a!==null&&Z.a<K&&K-Z.a<720)).sort((Z,ut)=>(ut.h===G.o)-(Z.h===G.o)||(ut.a??0)-(Z.a??0)),Q=B.filter(Z=>Z.a!==null&&Z.a>K&&(Z.h===G.d||Z.h==="D"&&$.length&&$[0].h==="O")).sort((Z,ut)=>(ut.h===G.d)-(Z.h===G.d)||Z.a-ut.a);return{from:$[0],to:Q[0]}}let b=B=>/^CAI-(G|Z|W)\d/.test(B)?"MM":"LM",E=()=>1200;function U(B){let G=[];B.sort((K,$)=>K.s-$.s||K.e-$.e);for(let K of B){let $=G.findIndex(Q=>Q<=K.s);$<0&&($=G.length),G[$]=K.e,K.dock=$}}function k(B){return Array.from({length:48},(G,K)=>{let $=K*30,Q=$+30,Z=[];B.forEach(st=>{let q=Math.max($,st.s),_t=Math.min(Q,st.e);_t>q&&Z.push([q,1],[_t,-1])}),Z.sort((st,q)=>st[0]-q[0]||st[1]-q[1]);let ut=0,J=0;return Z.forEach(st=>{ut+=st[1],J=Math.max(J,ut)}),J})}function it(B,G,K={}){let $=q=>G.kind[q]||b(q),Q={},Z={},ut={},J=q=>{let _t=u(q),bt=Q[_t]||(Q[_t]={name:_t,members:new Set,kind:$(_t),docks:G.hubDocks[_t]||(_t==="CAI-G1"?8:G.docks),jobs:[],inT:0,outT:0,inPk:0,outPk:0,noEta:{}});return bt.members.add(q),bt},st=B.map(q=>{let _t=q.o+" → "+q.d,bt=d(q.day)*1440,Nt=K[q.id],Rt=W(Nt,q,bt+q.dep),Ut=u(q.o)===u(q.d),Kt=Lt=>Lt==null?null:Lt-bt,O=y(q.o,q.d,G),Pt=O.min===null?null:q.dep+O.min,ft=Rt.to?Kt(Rt.to.a):null,wt=Rt.from?Kt(Rt.from.a):null,dt=Rt.to?Kt(Rt.to.d):null,$t=ft!==null&&ft>q.dep?ft:null,zt=wt!==null&&wt<q.dep?q.dep-wt:null,A=G.cap[q.type]||E(),M=q.quick?null:q.pk/A,tt=$(q.o)==="MM"&&$(q.d)==="LM"?"ML":$(q.o)==="LM"&&$(q.d)==="MM"?"LM":"X",vt=B.filter(Lt=>Lt.id===q.id&&Lt!==q&&Lt.o===q.d&&Lt.day===q.day&&Lt.dep>q.dep).map(Lt=>Lt.dep),Mt=[q.rx,...vt].filter(Lt=>Lt!=null),ht={...q,inside:Ut,rx:Mt.length?Math.min(...Mt):null,lane:_t,dr:O,eta:Pt,arrReal:$t,loadReal:zt,arr:$t??Pt,fill:M,dir:tt,notArrived:!!(Rt.from&&Rt.from.h==="O"&&Nt.some(Lt=>Lt.h==="D"&&Lt.a===null))&&$t===null},Ot=J(q.o),Et=J(q.d);Ot.outT++,Ot.outPk+=q.pk,Et.inT++,Et.inPk+=q.pk,Ot.jobs.push({s:q.dep-(zt??G.load),e:q.dep,type:"load",trip:ht,real:zt!==null}),Ut||(ht.arr===null?Et.noEta[q.o]=(Et.noEta[q.o]||0)+1:G.inbound&&Et.jobs.push({s:ht.arr,e:$t!==null&&dt>$t?dt:ht.arr+G.unload,type:"unload",trip:ht,real:$t!==null&&dt>$t}));let It=Z[_t]||(Z[_t]={name:_t,o:q.o,d:q.d,dir:tt,dr:O,n:0,pk:0,fill:0,k:0,first:q.dep,last:q.dep});if(It.n++,It.pk+=q.pk,M!==null&&(It.fill+=M,It.k++),It.first=Math.min(It.first,q.dep),It.last=Math.max(It.last,q.dep),q.plate){let Lt=ut[q.plate]||(ut[q.plate]={name:q.plate,type:q.type,vendor:q.vendor,trips:[],fill:0,unknown:0});Lt.trips.push(ht),Lt.fill+=M,ht.arr===null&&Lt.unknown++}return ht});return Object.values(Q).forEach(q=>q.jobs=q.jobs.filter(_t=>!(_t.type==="unload"&&_t.real&&q.jobs.some(bt=>bt.type==="load"&&bt.real&&bt.trip.id===_t.trip.id&&bt.s===_t.s)))),Object.values(Z).forEach(q=>q.fill=q.k?q.fill/q.k:null),Object.values(Q).forEach(q=>{U(q.jobs),q.slots=k(q.jobs),q.peak=Math.max(0,...q.slots),q.over=q.jobs.filter(bt=>bt.dock>=q.docks).length;let _t=q.jobs.reduce((bt,Nt)=>bt+(Nt.dock<q.docks?Math.max(0,Math.min(1440,Nt.e)-Math.max(0,Nt.s)):0),0);q.util=_t/(q.docks*1440)}),Object.values(ut).forEach(q=>{q.n=q.trips.length,q.fill/=q.n;let _t=q.trips.map(Rt=>[Rt.dep-(Rt.loadReal??G.load),Rt.arr===null?Rt.dep:Rt.arr+G.unload]).sort((Rt,Ut)=>Rt[0]-Ut[0]),bt=0,Nt=-1e9;for(let[Rt,Ut]of _t)bt+=Math.max(0,Math.min(1440,Ut)-Math.max(0,Rt,Nt)),Nt=Math.max(Nt,Ut);q.util=bt/1440}),{trips:st,hubs:Q,lanes:Z,vehicles:ut}}function R(B,G,K){if(B.inside)return{code:"nopin",text:"Same site",rank:5};if(B.eta===null)return{code:"nopin",text:"No pin",rank:4};let $=B.eta+G.grace;return B.arrReal!==null?B.arrReal<=$?{code:"ok",text:"On time",rank:6}:{code:"late",text:`Late ${B.arrReal-B.eta} min`,rank:0}:B.rx!==null&&B.rx<=$?{code:"ok",text:"On time (mail)",rank:6}:K-d(B.day)*1440<=$?{code:"road",text:"On the road",rank:3}:B.notArrived?{code:"missing",text:"Not arrived",rank:1}:{code:"check",text:"Overdue, check",rank:2}}function X(B){let G=[],K=0,$=7,Q=()=>($=$*16807%2147483647)/2147483647,Z=["A1","A2","A3","A4","A9","B5","B9","C3"].map(J=>"CAI-"+J),ut=["CAI-G1","CAI-Z2"];for(let J=0;J<90;J++){let st=Q()<.35,q=ut[Q()<.65?0:1],_t=Z[Math.floor(Q()*Z.length)];G.push({id:"DEMO-"+ ++K,o:st?_t:q,d:st?q:_t,day:B,dep:Math.floor(240+Q()*1100),type:Q()<.6?"Jumbo4M 5.2TN":"Jumbo6M 7TN",plate:"DEMO-V"+(1+Math.floor(Q()*30)),vendor:"Demo",pk:Math.floor(100+Q()*1700),pal:1+Math.floor(Q()*9),palFree:0,rx:null})}return G}i.Core={slots:k,drive:y,parseThread:r,parseHead:a,simulate:it,verdict:R,cairoParts:e,cairoMidnight:n,dayNo:d,defaultKind:b,defaultCapacity:E,demoTrips:X,pin:f,area:p,roadKm:x,site:u,parseTable:v,guessColumns:_,readPortal:P,readScreens:D,mergeStops:L,parseStamp:S},typeof ia<"u"&&(ia.exports=i.Core)})(globalThis)});var Zl=Xl((ev,sa)=>{(i=>{let t=i.Core,e={load:30,unload:30,docks:4,speed:60,traffic:0,grace:30,hubDocks:{},kind:{},transit:{}},n={};function s(c){if(c==null)return null;let h=Math.floor(c/60);if(!(h in n)){let u=t.cairoParts(new Date(h*36e5));n[h]=t.dayNo(u.day)*1440+u.min-h*60}return c+n[h]}let r=c=>{if(!c.length)return null;c=[...c].sort((u,f)=>u-f);let h=c.length>>1;return c.length%2?c[h]:Math.round((c[h-1]+c[h])/2)};function a(c,h,u,f){let p=y=>h.kind[y]||t.defaultKind(y),x=[];for(let y=0;y+1<c.st.length;y++){let g=c.st[y],d=c.st[y+1],S=s(g.d);if(S===null)continue;let v=s(d.a),_=S-u,P=t.drive(g.h,d.h,h),D=t.site(g.h)===t.site(d.h),L=P.min===null?null:_+P.min,W=v!==null&&v>=S?v-u:null,b=c.st.slice(y+1).some(E=>E.a!==null||E.d!==null);x.push({id:c.c,o:g.h,d:d.h,lane:g.h+" → "+d.h,day:f,dep:_,dr:P,eta:L,arrReal:W,arr:W??L,inside:D,rx:null,notArrived:c.s==="inprogress"&&!b,type:c.vt,plate:c.p,vendor:c.v,g:g.g,dir:p(g.h)==="MM"&&p(d.h)==="LM"?"ML":p(g.h)==="LM"&&p(d.h)==="MM"?"LM":"X"})}return x}function o(c,h,u,f){let p=t.dayNo(u)*1440,x=s(f)-p,y={},g={},d={},S=[],v=U=>h.kind[U]||t.defaultKind(U),_=(U,k)=>U<1440&&k>0,P=U=>{let k=t.site(U),it=y[k]||(y[k]={name:k,members:new Set,kind:v(k),docks:h.hubDocks[k]||(k==="CAI-G1"?8:h.docks),jobs:[],inT:0,outT:0,noEta:{}});return it.members.add(U),it},D=U=>d[U.p]||(d[U.p]={name:U.p,type:U.vt,vendor:U.v,iv:[],ids:new Set}),L={},W={},b=(U,k,it,R)=>{it!==null&&(!U[k]||it>U[k].v)&&(U[k]={v:it,id:R})};for(let U of Object.values(c))for(let k of U.st)k.n&&b(L,t.site(k.h)+"#"+k.n,k.k??k.a,U.c),U.p&&b(W,U.p,k.a,U.c);let E=(U,k)=>{let it=k.k??k.a,R=f-k.a,X=k.n&&L[t.site(k.h)+"#"+k.n],B=U.p&&W[U.p];return R>360||B&&B.id!==U.c&&B.v>k.a||R>120&&X&&X.id!==U.c&&X.v>it};for(let U of Object.values(c))if(!(U.s!=="completed"&&U.s!=="inprogress")){U.st.forEach((k,it)=>{let R=s(k.a);if(R===null)return;let X=s(k.d),B=s(k.k),G=R-p,K=B!==null&&B>=R&&(X===null||B<=X)?B-p:G,$=X===null&&U.s==="inprogress"&&!U.st.slice(it+1).some(Rt=>Rt.a!==null),Q=$&&E(U,k),Z=$&&!Q,ut=X!==null&&X>=R?X-p:Z?Math.max(K,x):K+h.unload;if(!_(G,Math.max(ut,G+1)))return;let J=it===U.st.length-1,st=it===0,q=U.st[it-1],_t=U.st[it+1],bt={id:U.c,o:st?k.h:q.h,d:st&&_t?_t.h:k.h,at:k.h,next:!st&&_t?_t.h:null,type:U.vt,plate:U.p,vendor:U.v,g:k.g},Nt=st?bt.d:bt.o;if(bt.dir=st?v(k.h)==="MM"&&v(Nt)==="LM"?"ML":v(k.h)==="LM"&&v(Nt)==="MM"?"LM":"X":v(Nt)==="MM"&&v(k.h)==="LM"?"ML":v(Nt)==="LM"&&v(k.h)==="MM"?"LM":"X",P(k.h).jobs.push({s:K,e:Math.max(ut,K+1),arrived:G,stay:X!==null&&X>=R?X-R:Z?Math.max(0,x-G):null,wait:K-G,open:Z,lost:Q,est:Q,no:k.n,type:st?"load":J?"unload":"stop",trip:bt}),U.p){let Rt=D(U);Rt.ids.add(U.c),Rt.iv.push([G,ut])}});for(let k of a(U,h,p,u)){let it=k.arrReal??(k.notArrived?x:k.eta??k.dep);if(U.p&&_(k.dep,Math.max(it,k.dep+1))){let X=D(U);X.ids.add(U.c),X.iv.push([k.dep,it])}if(k.dep<0||k.dep>=1440){_(k.dep,Math.max(it,k.dep+1))&&(k.earlier=!0,S.push(k),P(k.o),P(k.d));continue}S.push(k),P(k.o).outT++,P(k.d).inT++;let R=g[k.lane]||(g[k.lane]={name:k.lane,o:k.o,d:k.d,dir:k.dir,dr:k.dr,n:0,took:[],inside:k.inside});R.n++,k.arrReal!==null&&R.took.push(k.arrReal-k.dep)}}for(let U of Object.values(y)){U.jobs.sort((R,X)=>R.s-X.s||R.e-X.e),U.rows=[...new Set(U.jobs.map(R=>R.no||"?"))].sort((R,X)=>(R==="?")-(X==="?")||R.localeCompare(X,"en",{numeric:!0})),U.jobs.forEach(R=>{R.dock=U.rows.indexOf(R.no||"?"),R.over=U.jobs.filter(X=>X!==R&&X.s<=R.s&&X.e>R.s).length>=U.docks}),U.slots=t.slots(U.jobs),U.peak=Math.max(0,...U.slots),U.over=U.jobs.filter(R=>R.over).length;let k=Math.max(1,Math.min(1440,x)),it=U.jobs.reduce((R,X)=>R+Math.max(0,Math.min(k,X.e)-Math.max(0,X.s)),0);U.util=it/(U.docks*k)}for(let U of Object.values(g))U.real=r(U.took);for(let U of Object.values(d)){U.n=U.ids.size;let k=0,it=-1e9;for(let[R,X]of U.iv.sort((B,G)=>B[0]-G[0]))k+=Math.max(0,Math.min(1440,X)-Math.max(0,R,it)),it=Math.max(it,X);U.util=k/Math.max(1,Math.min(1440,x))}return{trips:S,hubs:y,lanes:g,vehicles:d}}function l(c,h,u){let f=s(u),p=t.cairoParts(new Date(u*6e4)).day,x=t.dayNo(p)*1440,y=[];for(let g of Object.values(c))if(g.s==="inprogress")for(let d of a(g,h,x,p))d.notArrived&&!d.inside&&d.eta!==null&&f-x>d.eta+h.grace&&y.push(d);return y}i.Model={DEFAULTS:e,build:o,overdue:l,median:r,cairo:s},typeof sa<"u"&&(sa.exports=i.Model)})(globalThis)});var Pv=Yl(ql()),Iv=Yl(Zl());var ln={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Rn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},zu=0,jl=1,Hu=2;var Th=1,Al=2,Qn=3,xi=0,We=1,gn=2;var pi=0,_s=1,so=2,Jl=3,Kl=4,Gu=5,Pi=100,Vu=101,Wu=102,Ql=103,tc=104,$u=200,Xu=201,Yu=202,qu=203,Ba=204,za=205,Zu=206,ju=207,Ju=208,Ku=209,Qu=210,td=211,ed=212,nd=213,id=214,sd=0,rd=1,od=2,ro=3,ad=4,ld=5,cd=6,hd=7,Rh=0,ud=1,dd=2,mi=0,fd=1,pd=2,md=3,Tl=4,gd=5,xd=6;var Ch=300,Ms=301,Ss=302,Ha=303,Ga=304,zo=306,vi=1e3,Un=1001,Va=1002,sn=1003,ec=1004;var ra=1005;var Sn=1006,vd=1007;var er=1008;var gi=1009,_d=1010,yd=1011,Rl=1012,Ph=1013,di=1014,fi=1015,nr=1016,Ih=1017,Lh=1018,Li=1020,bd=1021,Nn=1023,Md=1024,Sd=1025,Di=1026,ws=1027,wd=1028,Dh=1029,Ed=1030,Uh=1031,Nh=1033,oa=33776,aa=33777,la=33778,ca=33779,nc=35840,ic=35841,sc=35842,rc=35843,Oh=36196,oc=37492,ac=37496,lc=37808,cc=37809,hc=37810,uc=37811,dc=37812,fc=37813,pc=37814,mc=37815,gc=37816,xc=37817,vc=37818,_c=37819,yc=37820,bc=37821,ha=36492,Mc=36494,Sc=36495,Ad=36283,wc=36284,Ec=36285,Ac=36286;var oo=2300,ao=2301,ua=2302,Tc=2400,Rc=2401,Cc=2402;var kh=3e3,Ui=3001,Td=3200,Rd=3201,Fh=0,Cd=1,wn="",Be="srgb",ei="srgb-linear",Cl="display-p3",Ho="display-p3-linear",lo="linear",Ae="srgb",co="rec709",ho="p3";var Ji=7680;var Pc=519,Pd=512,Id=513,Ld=514,Bh=515,Dd=516,Ud=517,Nd=518,Od=519,Ic=35044;var Lc="300 es",Wa=1035,ti=2e3,uo=2001,Wn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dc=1234567,qs=Math.PI/180,ir=180/Math.PI;function Hi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function Ve(i,t,e){return Math.max(t,Math.min(e,i))}function Pl(i,t){return(i%t+t)%t}function kd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Fd(i,t,e){return i!==t?(e-i)/(t-i):0}function Zs(i,t,e){return(1-e)*i+e*t}function Bd(i,t,e,n){return Zs(i,t,1-Math.exp(-e*n))}function zd(i,t=1){return t-Math.abs(Pl(i,t*2)-t)}function Hd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Gd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Vd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Wd(i,t){return i+Math.random()*(t-i)}function $d(i){return i*(.5-Math.random())}function Xd(i){i!==void 0&&(Dc=i);let t=Dc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Yd(i){return i*qs}function qd(i){return i*ir}function $a(i){return(i&i-1)===0&&i!==0}function Zd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function fo(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function jd(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),p=r((n-t)/2),x=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*x,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*x,o*c);break;case"ZYZ":i.set(l*x,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ps(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function en(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var zh={DEG2RAD:qs,RAD2DEG:ir,generateUUID:Hi,clamp:Ve,euclideanModulo:Pl,mapLinear:kd,inverseLerp:Fd,lerp:Zs,damp:Bd,pingpong:zd,smoothstep:Hd,smootherstep:Gd,randInt:Vd,randFloat:Wd,randFloatSpread:$d,seededRandom:Xd,degToRad:Yd,radToDeg:qd,isPowerOfTwo:$a,ceilPowerOfTwo:Zd,floorPowerOfTwo:fo,setQuaternionFromProperEuler:jd,normalize:en,denormalize:ps},Dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ve=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],x=n[8],y=s[0],g=s[3],d=s[6],S=s[1],v=s[4],_=s[7],P=s[2],D=s[5],L=s[8];return r[0]=a*y+o*S+l*P,r[3]=a*g+o*v+l*D,r[6]=a*d+o*_+l*L,r[1]=c*y+h*S+u*P,r[4]=c*g+h*v+u*D,r[7]=c*d+h*_+u*L,r[2]=f*y+p*S+x*P,r[5]=f*g+p*v+x*D,r[8]=f*d+p*_+x*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,x=e*u+n*f+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=p*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(da.makeScale(t,e)),this}rotate(t){return this.premultiply(da.makeRotation(-t)),this}translate(t,e){return this.premultiply(da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},da=new ve;function Hh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function po(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jd(){let i=po("canvas");return i.style.display="block",i}var Uc={};function js(i){i in Uc||(Uc[i]=!0,console.warn(i))}var Nc=new ve().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Oc=new ve().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ir={[ei]:{transfer:lo,primaries:co,toReference:i=>i,fromReference:i=>i},[Be]:{transfer:Ae,primaries:co,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Ho]:{transfer:lo,primaries:ho,toReference:i=>i.applyMatrix3(Oc),fromReference:i=>i.applyMatrix3(Nc)},[Cl]:{transfer:Ae,primaries:ho,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Oc),fromReference:i=>i.applyMatrix3(Nc).convertLinearToSRGB()}},Kd=new Set([ei,Ho]),Se={enabled:!0,_workingColorSpace:ei,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Kd.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Ir[t].toReference,s=Ir[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Ir[i].primaries},getTransfer:function(i){return i===wn?lo:Ir[i].transfer}};function ys(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ki,mo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ki===void 0&&(Ki=po("canvas")),Ki.width=t.width,Ki.height=t.height;let n=Ki.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ki}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=po("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ys(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ys(e[n]/255)*255):e[n]=ys(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qd=0,go=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Hi(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(pa(s[a].image)):r.push(pa(s[a]))}else r=pa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function pa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tf=0,En=class i extends Wn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Un,s=Un,r=Sn,a=er,o=Nn,l=gi,c=i.DEFAULT_ANISOTROPY,h=wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Hi(),this.name="",this.source=new go(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(js("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ui?Be:wn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ch)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vi:t.x=t.x-Math.floor(t.x);break;case Un:t.x=t.x<0?0:1;break;case Va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vi:t.y=t.y-Math.floor(t.y);break;case Un:t.y=t.y<0?0:1;break;case Va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return js("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Be?Ui:kh}set encoding(t){js("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Ui?Be:wn}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Ch;En.DEFAULT_ANISOTROPY=1;var Le=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],x=l[9],y=l[2],g=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(p+1)/2,P=(d+1)/2,D=(h+f)/4,L=(u+y)/4,W=(x+g)/4;return v>_&&v>P?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=D/n,r=L/n):_>P?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=D/s,r=W/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=L/r,s=W/r),this.set(n,s,r,e),this}let S=Math.sqrt((g-x)*(g-x)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(g-x)/S,this.y=(u-y)/S,this.z=(f-h)/S,this.w=Math.acos((c+p+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xa=class extends Wn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(js("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ui?Be:wn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new En(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new go(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends Xa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xo=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ya=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],x=r[a+2],y=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=x,t[e+3]=y;return}if(u!==y||l!==f||c!==p||h!==x){let g=1-o,d=l*f+c*p+h*x+u*y,S=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let P=Math.sqrt(v),D=Math.atan2(P,d*S);g=Math.sin(g*D)/P,o=Math.sin(o*D)/P}let _=o*S;if(l=l*g+f*_,c=c*g+p*_,h=h*g+x*_,u=u*g+y*_,g===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],x=r[a+3];return t[e]=o*x+h*u+l*p-c*f,t[e+1]=l*x+h*f+c*u-o*p,t[e+2]=c*x+h*p+o*f-l*u,t[e+3]=h*x-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u-f*p*x;break;case"YXZ":this._x=f*h*u+c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u+f*p*x;break;case"ZXY":this._x=f*h*u-c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u-f*p*x;break;case"ZYX":this._x=f*h*u-c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u+f*p*x;break;case"YZX":this._x=f*h*u+c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u-f*p*x;break;case"XZY":this._x=f*h*u-c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u+f*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ma.copy(this).projectOnVector(t),this.sub(ma)}reflect(t){return this.sub(ma.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ma=new Y,kc=new vn,On=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lr.copy(n.boundingBox)),Lr.applyMatrix4(t.matrixWorld),this.union(Lr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),Dr.subVectors(this.max,Hs),Qi.subVectors(t.a,Hs),ts.subVectors(t.b,Hs),es.subVectors(t.c,Hs),ai.subVectors(ts,Qi),li.subVectors(es,ts),Ei.subVectors(Qi,es);let e=[0,-ai.z,ai.y,0,-li.z,li.y,0,-Ei.z,Ei.y,ai.z,0,-ai.x,li.z,0,-li.x,Ei.z,0,-Ei.x,-ai.y,ai.x,0,-li.y,li.x,0,-Ei.y,Ei.x,0];return!ga(e,Qi,ts,es,Dr)||(e=[1,0,0,0,1,0,0,0,1],!ga(e,Qi,ts,es,Dr))?!1:(Ur.crossVectors(ai,li),e=[Ur.x,Ur.y,Ur.z],ga(e,Qi,ts,es,Dr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},qn=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Pn=new Y,Lr=new On,Qi=new Y,ts=new Y,es=new Y,ai=new Y,li=new Y,Ei=new Y,Hs=new Y,Dr=new Y,Ur=new Y,Ai=new Y;function ga(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ai.fromArray(i,r);let o=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),l=t.dot(Ai),c=e.dot(Ai),h=n.dot(Ai);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ef=new On,Gs=new Y,xa=new Y,Ni=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ef.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gs.subVectors(t,this.center);let e=Gs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gs.copy(t.center).add(xa)),this.expandByPoint(Gs.copy(t.center).sub(xa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Zn=new Y,va=new Y,Nr=new Y,ci=new Y,_a=new Y,Or=new Y,ya=new Y,Es=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){va.copy(t).add(e).multiplyScalar(.5),Nr.copy(e).sub(t).normalize(),ci.copy(this.origin).sub(va);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Nr),o=ci.dot(this.direction),l=-ci.dot(Nr),c=ci.lengthSq(),h=Math.abs(1-a*a),u,f,p,x;if(h>0)if(u=a*l-o,f=a*o-l,x=r*h,u>=0)if(f>=-x)if(f<=x){let y=1/h;u*=y,f*=y,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-x?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=x?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(va).addScaledVector(Nr,f),p}intersectSphere(t,e){Zn.subVectors(t.center,this.origin);let n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,n,s,r){_a.subVectors(e,t),Or.subVectors(n,t),ya.crossVectors(_a,Or);let a=this.direction.dot(ya),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ci.subVectors(this.origin,t);let l=o*this.direction.dot(Or.crossVectors(ci,Or));if(l<0)return null;let c=o*this.direction.dot(_a.cross(ci));if(c<0||l+c>a)return null;let h=-o*ci.dot(ya);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Te=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,f,p,x,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,p,x,y,g)}set(t,e,n,s,r,a,o,l,c,h,u,f,p,x,y,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=x,d[11]=y,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),a=1/ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*u,x=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+x*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=x+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,x=c*h,y=c*u;e[0]=f+y*o,e[4]=x*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-x,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,x=c*h,y=c*u;e[0]=f-y*o,e[4]=-a*u,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*h,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,p=a*u,x=o*h,y=o*u;e[0]=l*h,e[4]=x*c-p,e[8]=f*c+y,e[1]=l*u,e[5]=y*c+f,e[9]=p*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,x=o*l,y=o*c;e[0]=l*h,e[4]=y-f*u,e[8]=x*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+x,e[10]=f-y*u}else if(t.order==="XZY"){let f=a*l,p=a*c,x=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+y,e[5]=a*h,e[9]=p*u-x,e[2]=x*u-p,e[6]=o*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nf,t,sf)}lookAt(t,e,n){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),hi.crossVectors(n,pn),hi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),hi.crossVectors(n,pn)),hi.normalize(),kr.crossVectors(pn,hi),s[0]=hi.x,s[4]=kr.x,s[8]=pn.x,s[1]=hi.y,s[5]=kr.y,s[9]=pn.y,s[2]=hi.z,s[6]=kr.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],x=n[2],y=n[6],g=n[10],d=n[14],S=n[3],v=n[7],_=n[11],P=n[15],D=s[0],L=s[4],W=s[8],b=s[12],E=s[1],U=s[5],k=s[9],it=s[13],R=s[2],X=s[6],B=s[10],G=s[14],K=s[3],$=s[7],Q=s[11],Z=s[15];return r[0]=a*D+o*E+l*R+c*K,r[4]=a*L+o*U+l*X+c*$,r[8]=a*W+o*k+l*B+c*Q,r[12]=a*b+o*it+l*G+c*Z,r[1]=h*D+u*E+f*R+p*K,r[5]=h*L+u*U+f*X+p*$,r[9]=h*W+u*k+f*B+p*Q,r[13]=h*b+u*it+f*G+p*Z,r[2]=x*D+y*E+g*R+d*K,r[6]=x*L+y*U+g*X+d*$,r[10]=x*W+y*k+g*B+d*Q,r[14]=x*b+y*it+g*G+d*Z,r[3]=S*D+v*E+_*R+P*K,r[7]=S*L+v*U+_*X+P*$,r[11]=S*W+v*k+_*B+P*Q,r[15]=S*b+v*it+_*G+P*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],x=t[3],y=t[7],g=t[11],d=t[15];return x*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*p-n*l*p)+y*(+e*l*p-e*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+g*(+e*c*u-e*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+d*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],x=t[12],y=t[13],g=t[14],d=t[15],S=u*g*c-y*f*c+y*l*p-o*g*p-u*l*d+o*f*d,v=x*f*c-h*g*c-x*l*p+a*g*p+h*l*d-a*f*d,_=h*y*c-x*u*c+x*o*p-a*y*p-h*o*d+a*u*d,P=x*u*l-h*y*l-x*o*f+a*y*f+h*o*g-a*u*g,D=e*S+n*v+s*_+r*P;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/D;return t[0]=S*L,t[1]=(y*f*r-u*g*r-y*s*p+n*g*p+u*s*d-n*f*d)*L,t[2]=(o*g*r-y*l*r+y*s*c-n*g*c-o*s*d+n*l*d)*L,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*p-n*l*p)*L,t[4]=v*L,t[5]=(h*g*r-x*f*r+x*s*p-e*g*p-h*s*d+e*f*d)*L,t[6]=(x*l*r-a*g*r-x*s*c+e*g*c+a*s*d-e*l*d)*L,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*p+e*l*p)*L,t[8]=_*L,t[9]=(x*u*r-h*y*r-x*n*p+e*y*p+h*n*d-e*u*d)*L,t[10]=(a*y*r-x*o*r+x*n*c-e*y*c-a*n*d+e*o*d)*L,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*p-e*o*p)*L,t[12]=P*L,t[13]=(h*y*s-x*u*s+x*n*f-e*y*f-h*n*g+e*u*g)*L,t[14]=(x*o*s-a*y*s-x*n*l+e*y*l+a*n*g-e*o*g)*L,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,x=r*u,y=a*h,g=a*u,d=o*u,S=l*c,v=l*h,_=l*u,P=n.x,D=n.y,L=n.z;return s[0]=(1-(y+d))*P,s[1]=(p+_)*P,s[2]=(x-v)*P,s[3]=0,s[4]=(p-_)*D,s[5]=(1-(f+d))*D,s[6]=(g+S)*D,s[7]=0,s[8]=(x+v)*L,s[9]=(g-S)*L,s[10]=(1-(f+y))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ns.set(s[0],s[1],s[2]).length(),a=ns.set(s[4],s[5],s[6]).length(),o=ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],In.copy(this);let c=1/r,h=1/a,u=1/o;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=u,In.elements[9]*=u,In.elements[10]*=u,e.setFromRotationMatrix(In),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=ti){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,x;if(o===ti)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===uo)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ti){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*c,p=(n+s)*h,x,y;if(o===ti)x=(a+r)*u,y=-2*u;else if(o===uo)x=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ns=new Y,In=new Te,nf=new Y(0,0,0),sf=new Y(1,1,1),hi=new Y,kr=new Y,pn=new Y,Fc=new Te,Bc=new vn,vo=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bc.setFromEuler(this),this.setFromQuaternion(Bc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vo.DEFAULT_ORDER="XYZ";var sr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rf=0,zc=new Y,is=new vn,jn=new Te,Fr=new Y,Vs=new Y,of=new Y,af=new vn,Hc=new Y(1,0,0),Gc=new Y(0,1,0),Vc=new Y(0,0,1),lf={type:"added"},cf={type:"removed"},rn=class i extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new vo,n=new vn,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new ve}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(Hc,t)}rotateY(t){return this.rotateOnAxis(Gc,t)}rotateZ(t){return this.rotateOnAxis(Vc,t)}translateOnAxis(t,e){return zc.copy(t).applyQuaternion(this.quaternion),this.position.add(zc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hc,t)}translateY(t){return this.translateOnAxis(Gc,t)}translateZ(t){return this.translateOnAxis(Vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fr.copy(t):Fr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Vs,Fr,this.up):jn.lookAt(Fr,Vs,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),is.setFromRotationMatrix(jn),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(lf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cf)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,t,of),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,af,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};rn.DEFAULT_UP=new Y(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new Y,Jn=new Y,ba=new Y,Kn=new Y,ss=new Y,rs=new Y,Wc=new Y,Ma=new Y,Sa=new Y,wa=new Y,Br=!1,ms=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),Jn.subVectors(n,e),ba.subVectors(t,e);let a=Ln.dot(Ln),o=Ln.dot(Jn),l=Ln.dot(ba),c=Jn.dot(Jn),h=Jn.dot(ba),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,x=(a*h-o*l)*f;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getUV(t,e,n,s,r,a,o,l){return Br===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Br=!0),this.getInterpolation(t,e,n,s,r,a,o,l)}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kn.x),l.addScaledVector(a,Kn.y),l.addScaledVector(o,Kn.z),l)}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),Jn.subVectors(t,e),Ln.cross(Jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Ln.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Br===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Br=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ss.subVectors(s,n),rs.subVectors(r,n),Ma.subVectors(t,n);let l=ss.dot(Ma),c=rs.dot(Ma);if(l<=0&&c<=0)return e.copy(n);Sa.subVectors(t,s);let h=ss.dot(Sa),u=rs.dot(Sa);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ss,a);wa.subVectors(t,r);let p=ss.dot(wa),x=rs.dot(wa);if(x>=0&&p<=x)return e.copy(r);let y=p*c-l*x;if(y<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(rs,o);let g=h*x-p*u;if(g<=0&&u-h>=0&&p-x>=0)return Wc.subVectors(r,s),o=(u-h)/(u-h+(p-x)),e.copy(s).addScaledVector(Wc,o);let d=1/(g+y+f);return a=y*d,o=f*d,e.copy(n).addScaledVector(ss,a).addScaledVector(rs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},zr={h:0,s:0,l:0};function Ea(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ce=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Se.workingColorSpace){if(t=Pl(t,1),e=Ve(e,0,1),n=Ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ea(a,r,t+1/3),this.g=Ea(a,r,t),this.b=Ea(a,r,t-1/3)}return Se.toWorkingColorSpace(this,s),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let n=Gh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}copyLinearToSRGB(t){return this.r=fa(t.r),this.g=fa(t.g),this.b=fa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return Se.fromWorkingColorSpace(Ke.copy(this),t),Math.round(Ve(Ke.r*255,0,255))*65536+Math.round(Ve(Ke.g*255,0,255))*256+Math.round(Ve(Ke.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.fromWorkingColorSpace(Ke.copy(this),e);let n=Ke.r,s=Ke.g,r=Ke.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.fromWorkingColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=Be){Se.fromWorkingColorSpace(Ke.copy(this),t);let e=Ke.r,n=Ke.g,s=Ke.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(zr);let n=Zs(ui.h,zr.h,e),s=Zs(ui.s,zr.s,e),r=Zs(ui.l,zr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new ce;ce.NAMES=Gh;var hf=0,Oi=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=_s,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ba,this.blendDst=za,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ba&&(n.blendSrc=this.blendSrc),this.blendDst!==za&&(n.blendDst=this.blendDst),this.blendEquation!==Pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ro&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},An=class extends Oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ke=new Y,Hr=new Dt,Ye=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ic,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hr.fromBufferAttribute(this,e),Hr.applyMatrix3(t),this.setXY(e,Hr.x,Hr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ps(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=en(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ps(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ps(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ps(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ps(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array),r=en(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ic&&(t.usage=this.usage),t}};var _o=class extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var yo=class extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Oe=class extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}};var uf=0,Mn=new Te,Aa=new rn,os=new Y,mn=new On,Ws=new On,Ge=new Y,on=class i extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hh(t)?yo:_o)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ve().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return Aa.lookAt(t),Aa.updateMatrix(),this.applyMatrix4(Aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Oe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ws.setFromBufferAttribute(o),this.morphTargetsRelative?(Ge.addVectors(mn.min,Ws.min),mn.expandByPoint(Ge),Ge.addVectors(mn.max,Ws.max),mn.expandByPoint(Ge)):(mn.expandByPoint(Ws.min),mn.expandByPoint(Ws.max))}mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ge.fromBufferAttribute(o,c),l&&(os.fromBufferAttribute(t,c),Ge.add(os)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let E=0;E<o;E++)c[E]=new Y,h[E]=new Y;let u=new Y,f=new Y,p=new Y,x=new Dt,y=new Dt,g=new Dt,d=new Y,S=new Y;function v(E,U,k){u.fromArray(s,E*3),f.fromArray(s,U*3),p.fromArray(s,k*3),x.fromArray(a,E*2),y.fromArray(a,U*2),g.fromArray(a,k*2),f.sub(u),p.sub(u),y.sub(x),g.sub(x);let it=1/(y.x*g.y-g.x*y.y);isFinite(it)&&(d.copy(f).multiplyScalar(g.y).addScaledVector(p,-y.y).multiplyScalar(it),S.copy(p).multiplyScalar(y.x).addScaledVector(f,-g.x).multiplyScalar(it),c[E].add(d),c[U].add(d),c[k].add(d),h[E].add(S),h[U].add(S),h[k].add(S))}let _=this.groups;_.length===0&&(_=[{start:0,count:n.length}]);for(let E=0,U=_.length;E<U;++E){let k=_[E],it=k.start,R=k.count;for(let X=it,B=it+R;X<B;X+=3)v(n[X+0],n[X+1],n[X+2])}let P=new Y,D=new Y,L=new Y,W=new Y;function b(E){L.fromArray(r,E*3),W.copy(L);let U=c[E];P.copy(U),P.sub(L.multiplyScalar(L.dot(U))).normalize(),D.crossVectors(W,U);let it=D.dot(h[E])<0?-1:1;l[E*4]=P.x,l[E*4+1]=P.y,l[E*4+2]=P.z,l[E*4+3]=it}for(let E=0,U=_.length;E<U;++E){let k=_[E],it=k.start,R=k.count;for(let X=it,B=it+R;X<B;X+=3)b(n[X+0]),b(n[X+1]),b(n[X+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new Y,r=new Y,a=new Y,o=new Y,l=new Y,c=new Y,h=new Y,u=new Y;if(t)for(let f=0,p=t.count;f<p;f+=3){let x=t.getX(f+0),y=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,x=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*h;for(let d=0;d<h;d++)f[x++]=c[p++]}return new Ye(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$c=new Te,Ti=new Es,Gr=new Ni,Xc=new Y,as=new Y,ls=new Y,cs=new Y,Ta=new Y,Vr=new Y,Wr=new Dt,$r=new Dt,Xr=new Dt,Yc=new Y,qc=new Y,Zc=new Y,Yr=new Y,qr=new Y,ae=class extends rn{constructor(t=new on,e=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Vr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ta.fromBufferAttribute(u,t),a?Vr.addScaledVector(Ta,h):Vr.addScaledVector(Ta.sub(e),h))}e.add(Vr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(r),Ti.copy(t.ray).recast(t.near),!(Gr.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Gr,Xc)===null||Ti.origin.distanceToSquared(Xc)>(t.far-t.near)**2))&&($c.copy(r).invert(),Ti.copy(t.ray).applyMatrix4($c),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,y=f.length;x<y;x++){let g=f[x],d=a[g.materialIndex],S=Math.max(g.start,p.start),v=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let _=S,P=v;_<P;_+=3){let D=o.getX(_),L=o.getX(_+1),W=o.getX(_+2);s=Zr(this,d,t,n,c,h,u,D,L,W),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let g=x,d=y;g<d;g+=3){let S=o.getX(g),v=o.getX(g+1),_=o.getX(g+2);s=Zr(this,a,t,n,c,h,u,S,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,y=f.length;x<y;x++){let g=f[x],d=a[g.materialIndex],S=Math.max(g.start,p.start),v=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let _=S,P=v;_<P;_+=3){let D=_,L=_+1,W=_+2;s=Zr(this,d,t,n,c,h,u,D,L,W),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=x,d=y;g<d;g+=3){let S=g,v=g+1,_=g+2;s=Zr(this,a,t,n,c,h,u,S,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function df(i,t,e,n,s,r,a,o){let l;if(t.side===We?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===xi,o),l===null)return null;qr.copy(o),qr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(qr);return c<e.near||c>e.far?null:{distance:c,point:qr.clone(),object:i}}function Zr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,as),i.getVertexPosition(l,ls),i.getVertexPosition(c,cs);let h=df(i,t,e,n,as,ls,cs,Yr);if(h){s&&(Wr.fromBufferAttribute(s,o),$r.fromBufferAttribute(s,l),Xr.fromBufferAttribute(s,c),h.uv=ms.getInterpolation(Yr,as,ls,cs,Wr,$r,Xr,new Dt)),r&&(Wr.fromBufferAttribute(r,o),$r.fromBufferAttribute(r,l),Xr.fromBufferAttribute(r,c),h.uv1=ms.getInterpolation(Yr,as,ls,cs,Wr,$r,Xr,new Dt),h.uv2=h.uv1),a&&(Yc.fromBufferAttribute(a,o),qc.fromBufferAttribute(a,l),Zc.fromBufferAttribute(a,c),h.normal=ms.getInterpolation(Yr,as,ls,cs,Yc,qc,Zc,new Y),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new Y,materialIndex:0};ms.getNormal(as,ls,cs,u.normal),h.face=u}return h}var qe=class i extends on{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(u,2));function x(y,g,d,S,v,_,P,D,L,W,b){let E=_/L,U=P/W,k=_/2,it=P/2,R=D/2,X=L+1,B=W+1,G=0,K=0,$=new Y;for(let Q=0;Q<B;Q++){let Z=Q*U-it;for(let ut=0;ut<X;ut++){let J=ut*E-k;$[y]=J*S,$[g]=Z*v,$[d]=R,c.push($.x,$.y,$.z),$[y]=0,$[g]=0,$[d]=D>0?1:-1,h.push($.x,$.y,$.z),u.push(ut/L),u.push(1-Q/W),G+=1}}for(let Q=0;Q<W;Q++)for(let Z=0;Z<L;Z++){let ut=f+Z+X*Q,J=f+Z+X*(Q+1),st=f+(Z+1)+X*(Q+1),q=f+(Z+1)+X*Q;l.push(ut,J,q),l.push(J,st,q),K+=6}o.addGroup(p,K,b),p+=K,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function As(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=As(i[e]);for(let s in n)t[s]=n[s]}return t}function ff(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vh(i){return i.getRenderTarget()===null?i.outputColorSpace:Se.workingColorSpace}var pf={clone:As,merge:nn},mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends Oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mf,this.fragmentShader=gf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=ff(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},bo=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qe=class extends bo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hs=-90,us=1,qa=class extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qe(hs,us,t,e);s.layers=this.layers,this.add(s);let r=new Qe(hs,us,t,e);r.layers=this.layers,this.add(r);let a=new Qe(hs,us,t,e);a.layers=this.layers,this.add(a);let o=new Qe(hs,us,t,e);o.layers=this.layers,this.add(o);let l=new Qe(hs,us,t,e);l.layers=this.layers,this.add(l);let c=new Qe(hs,us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===uo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Mo=class extends En{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ms,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Za=class extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(js("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Ui?Be:wn),this.texture=new Mo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new qe(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:pi});r.uniforms.tEquirect.value=e;let a=new ae(s,r),o=e.minFilter;return e.minFilter===er&&(e.minFilter=Sn),new qa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ra=new Y,xf=new Y,vf=new ve,Dn=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ra.subVectors(n,e).cross(xf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ra),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vf.getNormalMatrix(t),s=this.coplanarPoint(Ra).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ri=new Ni,jr=new Y,rr=class{constructor(t=new Dn,e=new Dn,n=new Dn,s=new Dn,r=new Dn,a=new Dn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],x=s[9],y=s[10],g=s[11],d=s[12],S=s[13],v=s[14],_=s[15];if(n[0].setComponents(l-r,f-c,g-p,_-d).normalize(),n[1].setComponents(l+r,f+c,g+p,_+d).normalize(),n[2].setComponents(l+a,f+h,g+x,_+S).normalize(),n[3].setComponents(l-a,f-h,g-x,_-S).normalize(),n[4].setComponents(l-o,f-u,g-y,_-v).normalize(),e===ti)n[5].setComponents(l+o,f+u,g+y,_+v).normalize();else if(e===uo)n[5].setComponents(o,u,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(t){return Ri.center.set(0,0,0),Ri.radius=.7071067811865476,Ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(jr.x=s.normal.x>0?t.max.x:t.min.x,jr.y=s.normal.y>0?t.max.y:t.min.y,jr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(jr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Wh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _f(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,f=c.usage,p=u.byteLength,x=i.createBuffer();i.bindBuffer(h,x),i.bufferData(h,u,f),c.onUploadCallback();let y;if(u instanceof Float32Array)y=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)y=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)y=i.SHORT;else if(u instanceof Uint32Array)y=i.UNSIGNED_INT;else if(u instanceof Int32Array)y=i.INT;else if(u instanceof Int8Array)y=i.BYTE;else if(u instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:y,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,h,u){let f=h.array,p=h._updateRange,x=h.updateRanges;if(i.bindBuffer(u,c),p.count===-1&&x.length===0&&i.bufferSubData(u,0,f),x.length!==0){for(let y=0,g=x.length;y<g;y++){let d=x[y];e?i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}p.count!==-1&&(e?i.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):i.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var _n=class i extends on{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,p=[],x=[],y=[],g=[];for(let d=0;d<h;d++){let S=d*f-a;for(let v=0;v<c;v++){let _=v*u-r;x.push(_,-S,0),y.push(0,0,1),g.push(v/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let S=0;S<o;S++){let v=S+c*d,_=S+c*(d+1),P=S+1+c*(d+1),D=S+1+c*d;p.push(v,_,D),p.push(_,P,D)}this.setIndex(p),this.setAttribute("position",new Oe(x,3)),this.setAttribute("normal",new Oe(y,3)),this.setAttribute("uv",new Oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},yf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Ef=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Af=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Tf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rf=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Cf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Pf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,If=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Df=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Uf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Vf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Wf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,$f=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Xf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jf=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Kf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,np=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,op=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ap=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,up=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,fp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,_p=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,yp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Ap=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Pp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Up=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Np=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,kp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$p=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Zp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,im=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,sm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,om=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,fm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,pm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ym=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Am=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Tm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Rm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Im=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Lm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Dm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Um=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Om=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,km=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Fm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,zm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Hm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Wm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$m=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ym=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,qm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Jm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Km=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ge={alphahash_fragment:yf,alphahash_pars_fragment:bf,alphamap_fragment:Mf,alphamap_pars_fragment:Sf,alphatest_fragment:wf,alphatest_pars_fragment:Ef,aomap_fragment:Af,aomap_pars_fragment:Tf,batching_pars_vertex:Rf,batching_vertex:Cf,begin_vertex:Pf,beginnormal_vertex:If,bsdfs:Lf,iridescence_fragment:Df,bumpmap_pars_fragment:Uf,clipping_planes_fragment:Nf,clipping_planes_pars_fragment:Of,clipping_planes_pars_vertex:kf,clipping_planes_vertex:Ff,color_fragment:Bf,color_pars_fragment:zf,color_pars_vertex:Hf,color_vertex:Gf,common:Vf,cube_uv_reflection_fragment:Wf,defaultnormal_vertex:$f,displacementmap_pars_vertex:Xf,displacementmap_vertex:Yf,emissivemap_fragment:qf,emissivemap_pars_fragment:Zf,colorspace_fragment:jf,colorspace_pars_fragment:Jf,envmap_fragment:Kf,envmap_common_pars_fragment:Qf,envmap_pars_fragment:tp,envmap_pars_vertex:ep,envmap_physical_pars_fragment:fp,envmap_vertex:np,fog_vertex:ip,fog_pars_vertex:sp,fog_fragment:rp,fog_pars_fragment:op,gradientmap_pars_fragment:ap,lightmap_fragment:lp,lightmap_pars_fragment:cp,lights_lambert_fragment:hp,lights_lambert_pars_fragment:up,lights_pars_begin:dp,lights_toon_fragment:pp,lights_toon_pars_fragment:mp,lights_phong_fragment:gp,lights_phong_pars_fragment:xp,lights_physical_fragment:vp,lights_physical_pars_fragment:_p,lights_fragment_begin:yp,lights_fragment_maps:bp,lights_fragment_end:Mp,logdepthbuf_fragment:Sp,logdepthbuf_pars_fragment:wp,logdepthbuf_pars_vertex:Ep,logdepthbuf_vertex:Ap,map_fragment:Tp,map_pars_fragment:Rp,map_particle_fragment:Cp,map_particle_pars_fragment:Pp,metalnessmap_fragment:Ip,metalnessmap_pars_fragment:Lp,morphcolor_vertex:Dp,morphnormal_vertex:Up,morphtarget_pars_vertex:Np,morphtarget_vertex:Op,normal_fragment_begin:kp,normal_fragment_maps:Fp,normal_pars_fragment:Bp,normal_pars_vertex:zp,normal_vertex:Hp,normalmap_pars_fragment:Gp,clearcoat_normal_fragment_begin:Vp,clearcoat_normal_fragment_maps:Wp,clearcoat_pars_fragment:$p,iridescence_pars_fragment:Xp,opaque_fragment:Yp,packing:qp,premultiplied_alpha_fragment:Zp,project_vertex:jp,dithering_fragment:Jp,dithering_pars_fragment:Kp,roughnessmap_fragment:Qp,roughnessmap_pars_fragment:tm,shadowmap_pars_fragment:em,shadowmap_pars_vertex:nm,shadowmap_vertex:im,shadowmask_pars_fragment:sm,skinbase_vertex:rm,skinning_pars_vertex:om,skinning_vertex:am,skinnormal_vertex:lm,specularmap_fragment:cm,specularmap_pars_fragment:hm,tonemapping_fragment:um,tonemapping_pars_fragment:dm,transmission_fragment:fm,transmission_pars_fragment:pm,uv_pars_fragment:mm,uv_pars_vertex:gm,uv_vertex:xm,worldpos_vertex:vm,background_vert:_m,background_frag:ym,backgroundCube_vert:bm,backgroundCube_frag:Mm,cube_vert:Sm,cube_frag:wm,depth_vert:Em,depth_frag:Am,distanceRGBA_vert:Tm,distanceRGBA_frag:Rm,equirect_vert:Cm,equirect_frag:Pm,linedashed_vert:Im,linedashed_frag:Lm,meshbasic_vert:Dm,meshbasic_frag:Um,meshlambert_vert:Nm,meshlambert_frag:Om,meshmatcap_vert:km,meshmatcap_frag:Fm,meshnormal_vert:Bm,meshnormal_frag:zm,meshphong_vert:Hm,meshphong_frag:Gm,meshphysical_vert:Vm,meshphysical_frag:Wm,meshtoon_vert:$m,meshtoon_frag:Xm,points_vert:Ym,points_frag:qm,shadow_vert:Zm,shadow_frag:jm,sprite_vert:Jm,sprite_frag:Km},Vt={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Vn={basic:{uniforms:nn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:nn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new ce(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:nn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:nn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:nn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new ce(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:nn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:nn([Vt.points,Vt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:nn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:nn([Vt.common,Vt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:nn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:nn([Vt.sprite,Vt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:nn([Vt.common,Vt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:nn([Vt.lights,Vt.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};Vn.physical={uniforms:nn([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var Jr={r:0,b:0,g:0};function Qm(i,t,e,n,s,r,a){let o=new ce(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function x(g,d){let S=!1,v=d.isScene===!0?d.background:null;v&&v.isTexture&&(v=(d.backgroundBlurriness>0?e:t).get(v)),v===null?y(o,l):v&&v.isColor&&(y(v,1),S=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),v&&(v.isCubeTexture||v.mapping===zo)?(h===void 0&&(h=new ae(new qe(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:As(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,D,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=Se.getTransfer(v.colorSpace)!==Ae,(u!==v||f!==v.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,p=i.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ae(new _n(2,2),new kn({name:"BackgroundMaterial",uniforms:As(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=Se.getTransfer(v.colorSpace)!==Ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,p=i.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function y(g,d){g.getRGB(Jr,Vh(i)),n.buffers.color.setClear(Jr.r,Jr.g,Jr.b,d,a)}return{getClearColor:function(){return o},setClearColor:function(g,d=1){o.set(g),l=d,y(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,y(o,l)},render:x}}function tg(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=g(null),c=l,h=!1;function u(R,X,B,G,K){let $=!1;if(a){let Q=y(G,B,X);c!==Q&&(c=Q,p(c.object)),$=d(R,G,B,K),$&&S(R,G,B,K)}else{let Q=X.wireframe===!0;(c.geometry!==G.id||c.program!==B.id||c.wireframe!==Q)&&(c.geometry=G.id,c.program=B.id,c.wireframe=Q,$=!0)}K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),($||h)&&(h=!1,W(R,X,B,G),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function p(R){return n.isWebGL2?i.bindVertexArray(R):r.bindVertexArrayOES(R)}function x(R){return n.isWebGL2?i.deleteVertexArray(R):r.deleteVertexArrayOES(R)}function y(R,X,B){let G=B.wireframe===!0,K=o[R.id];K===void 0&&(K={},o[R.id]=K);let $=K[X.id];$===void 0&&($={},K[X.id]=$);let Q=$[G];return Q===void 0&&(Q=g(f()),$[G]=Q),Q}function g(R){let X=[],B=[],G=[];for(let K=0;K<s;K++)X[K]=0,B[K]=0,G[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:B,attributeDivisors:G,object:R,attributes:{},index:null}}function d(R,X,B,G){let K=c.attributes,$=X.attributes,Q=0,Z=B.getAttributes();for(let ut in Z)if(Z[ut].location>=0){let st=K[ut],q=$[ut];if(q===void 0&&(ut==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),ut==="instanceColor"&&R.instanceColor&&(q=R.instanceColor)),st===void 0||st.attribute!==q||q&&st.data!==q.data)return!0;Q++}return c.attributesNum!==Q||c.index!==G}function S(R,X,B,G){let K={},$=X.attributes,Q=0,Z=B.getAttributes();for(let ut in Z)if(Z[ut].location>=0){let st=$[ut];st===void 0&&(ut==="instanceMatrix"&&R.instanceMatrix&&(st=R.instanceMatrix),ut==="instanceColor"&&R.instanceColor&&(st=R.instanceColor));let q={};q.attribute=st,st&&st.data&&(q.data=st.data),K[ut]=q,Q++}c.attributes=K,c.attributesNum=Q,c.index=G}function v(){let R=c.newAttributes;for(let X=0,B=R.length;X<B;X++)R[X]=0}function _(R){P(R,0)}function P(R,X){let B=c.newAttributes,G=c.enabledAttributes,K=c.attributeDivisors;B[R]=1,G[R]===0&&(i.enableVertexAttribArray(R),G[R]=1),K[R]!==X&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,X),K[R]=X)}function D(){let R=c.newAttributes,X=c.enabledAttributes;for(let B=0,G=X.length;B<G;B++)X[B]!==R[B]&&(i.disableVertexAttribArray(B),X[B]=0)}function L(R,X,B,G,K,$,Q){Q===!0?i.vertexAttribIPointer(R,X,B,K,$):i.vertexAttribPointer(R,X,B,G,K,$)}function W(R,X,B,G){if(n.isWebGL2===!1&&(R.isInstancedMesh||G.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let K=G.attributes,$=B.getAttributes(),Q=X.defaultAttributeValues;for(let Z in $){let ut=$[Z];if(ut.location>=0){let J=K[Z];if(J===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&(J=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&(J=R.instanceColor)),J!==void 0){let st=J.normalized,q=J.itemSize,_t=e.get(J);if(_t===void 0)continue;let bt=_t.buffer,Nt=_t.type,Rt=_t.bytesPerElement,Ut=n.isWebGL2===!0&&(Nt===i.INT||Nt===i.UNSIGNED_INT||J.gpuType===Ph);if(J.isInterleavedBufferAttribute){let Kt=J.data,O=Kt.stride,Pt=J.offset;if(Kt.isInstancedInterleavedBuffer){for(let ft=0;ft<ut.locationSize;ft++)P(ut.location+ft,Kt.meshPerAttribute);R.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Kt.meshPerAttribute*Kt.count)}else for(let ft=0;ft<ut.locationSize;ft++)_(ut.location+ft);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let ft=0;ft<ut.locationSize;ft++)L(ut.location+ft,q/ut.locationSize,Nt,st,O*Rt,(Pt+q/ut.locationSize*ft)*Rt,Ut)}else{if(J.isInstancedBufferAttribute){for(let Kt=0;Kt<ut.locationSize;Kt++)P(ut.location+Kt,J.meshPerAttribute);R.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Kt=0;Kt<ut.locationSize;Kt++)_(ut.location+Kt);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let Kt=0;Kt<ut.locationSize;Kt++)L(ut.location+Kt,q/ut.locationSize,Nt,st,q*Rt,q/ut.locationSize*Kt*Rt,Ut)}}else if(Q!==void 0){let st=Q[Z];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(ut.location,st);break;case 3:i.vertexAttrib3fv(ut.location,st);break;case 4:i.vertexAttrib4fv(ut.location,st);break;default:i.vertexAttrib1fv(ut.location,st)}}}}D()}function b(){k();for(let R in o){let X=o[R];for(let B in X){let G=X[B];for(let K in G)x(G[K].object),delete G[K];delete X[B]}delete o[R]}}function E(R){if(o[R.id]===void 0)return;let X=o[R.id];for(let B in X){let G=X[B];for(let K in G)x(G[K].object),delete G[K];delete X[B]}delete o[R.id]}function U(R){for(let X in o){let B=o[X];if(B[R.id]===void 0)continue;let G=B[R.id];for(let K in G)x(G[K].object),delete G[K];delete B[R.id]}}function k(){it(),h=!0,c!==l&&(c=l,p(c.object))}function it(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:k,resetDefaultState:it,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:U,initAttributes:v,enableAttribute:_,disableUnusedAttributes:D}}function eg(i,t,e,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,f){if(f===0)return;let p,x;if(s)p=i,x="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[x](r,h,u,f),e.update(u,r,f)}function c(h,u,f){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<f;x++)this.render(h[x],u[x]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,f);let x=0;for(let y=0;y<f;y++)x+=u[y];e.update(x,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function ng(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=f>0,_=a||t.has("OES_texture_float"),P=v&&_,D=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:g,maxVaryings:d,maxFragmentUniforms:S,vertexTextures:v,floatFragmentTextures:_,floatVertexTextures:P,maxSamples:D}}function ig(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Dn,o=new ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let x=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,d=i.get(u);if(!s||x===null||x.length===0||r&&!g)r?h(null):c();else{let S=r?0:n,v=S*4,_=d.clippingState||null;l.value=_,_=h(x,f,v,p);for(let P=0;P!==v;++P)_[P]=e[P];d.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,x){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,x!==!0||g===null){let d=p+y*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<d)&&(g=new Float32Array(d));for(let v=0,_=p;v!==y;++v,_+=4)a.copy(u[v]).applyMatrix4(S,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function sg(i){let t=new WeakMap;function e(a,o){return o===Ha?a.mapping=Ms:o===Ga&&(a.mapping=Ss),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ha||o===Ga)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Za(l.height/2);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var So=class extends bo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gs=4,jc=[.125,.215,.35,.446,.526,.582],Ii=20,Ca=new So,Jc=new ce,Pa=null,Ia=0,La=0,Ci=(1+Math.sqrt(5))/2,ds=1/Ci,Kc=[new Y(1,1,1),new Y(-1,1,1),new Y(1,1,-1),new Y(-1,1,-1),new Y(0,Ci,ds),new Y(0,Ci,-ds),new Y(ds,0,Ci),new Y(-ds,0,Ci),new Y(Ci,ds,0),new Y(-Ci,ds,0)],Ts=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Pa=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pa,Ia,La),t.scissorTest=!1,Kr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===Ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pa=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:nr,format:Nn,colorSpace:ei,depthBuffer:!1},s=Qc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rg(r)),this._blurMaterial=og(r,t,e)}return s}_compileMaterial(t){let e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,Ca)}_sceneToCubeUV(t,e,n,s){let o=new Qe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Jc),h.toneMapping=mi,h.autoClear=!1;let p=new An({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),x=new ae(new qe,p),y=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,y=!0):(p.color.copy(Jc),y=!0);for(let d=0;d<6;d++){let S=d%3;S===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):S===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let v=this._cubeSize;Kr(s,S*v,d>2?v:0,v,v),h.setRenderTarget(s),y&&h.render(x,o),h.render(t,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ms||t.mapping===Ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=eh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=th());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Kr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ca)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Kc[(s-1)%Kc.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ae(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ii-1),y=r/x,g=isFinite(r)?1+Math.floor(h*y):Ii;g>Ii&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ii}`);let d=[],S=0;for(let L=0;L<Ii;++L){let W=L/y,b=Math.exp(-W*W/2);d.push(b),L===0?S+=b:L<g&&(S+=2*b)}for(let L=0;L<d.length;L++)d[L]=d[L]/S;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=x,f.mipInt.value=v-n;let _=this._sizeLods[s],P=3*_*(s>v-gs?s-v+gs:0),D=4*(this._cubeSize-_);Kr(e,P,D,3*_,2*_),l.setRenderTarget(e),l.render(u,Ca)}};function rg(i){let t=[],e=[],n=[],s=i,r=i-gs+1+jc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-gs?l=jc[a-i+gs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,y=3,g=2,d=1,S=new Float32Array(y*x*p),v=new Float32Array(g*x*p),_=new Float32Array(d*x*p);for(let D=0;D<p;D++){let L=D%3*2/3-1,W=D>2?0:-1,b=[L,W,0,L+2/3,W,0,L+2/3,W+1,0,L,W,0,L+2/3,W+1,0,L,W+1,0];S.set(b,y*x*D),v.set(f,g*x*D);let E=[D,D,D,D,D,D];_.set(E,d*x*D)}let P=new on;P.setAttribute("position",new Ye(S,y)),P.setAttribute("uv",new Ye(v,g)),P.setAttribute("faceIndex",new Ye(_,d)),t.push(P),s>gs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Qc(i,t,e){let n=new ni(i,t,e);return n.texture.mapping=zo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Kr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function og(i,t,e){let n=new Float32Array(Ii),s=new Y(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:Ii,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function th(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function eh(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Il(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ag(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ha||l===Ga,h=l===Ms||l===Ss;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new Ts(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Ts(i));let f=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function lg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cg(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);for(let x in f.morphAttributes){let y=f.morphAttributes[x];for(let g=0,d=y.length;g<d;g++)t.remove(y[g])}f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let x in f)t.update(f[x],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let x in p){let y=p[x];for(let g=0,d=y.length;g<d;g++)t.update(y[g],i.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,x=u.attributes.position,y=0;if(p!==null){let S=p.array;y=p.version;for(let v=0,_=S.length;v<_;v+=3){let P=S[v+0],D=S[v+1],L=S[v+2];f.push(P,D,D,L,L,P)}}else if(x!==void 0){let S=x.array;y=x.version;for(let v=0,_=S.length/3-1;v<_;v+=3){let P=v+0,D=v+1,L=v+2;f.push(P,D,D,L,L,P)}}else return;let g=new(Hh(f)?yo:_o)(f,1);g.version=y;let d=r.get(u);d&&t.remove(d),r.set(u,g)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function hg(i,t,e,n){let s=n.isWebGL2,r;function a(p){r=p}let o,l;function c(p){o=p.type,l=p.bytesPerElement}function h(p,x){i.drawElements(r,x,o,p*l),e.update(x,r,1)}function u(p,x,y){if(y===0)return;let g,d;if(s)g=i,d="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[d](r,x,o,p*l,y),e.update(x,r,y)}function f(p,x,y){if(y===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<y;d++)this.render(p[d]/l,x[d]);else{g.multiDrawElementsWEBGL(r,x,0,o,p,0,y);let d=0;for(let S=0;S<y;S++)d+=x[S];e.update(d,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function ug(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function dg(i,t){return i[0]-t[0]}function fg(i,t){return Math.abs(t[1])-Math.abs(i[1])}function pg(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new Le,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(t.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=p!==void 0?p.length:0,y=r.get(h);if(y===void 0||y.count!==x){let R=function(){k.dispose(),r.delete(h),h.removeEventListener("dispose",R)};y!==void 0&&y.texture.dispose();let S=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,_=h.morphAttributes.color!==void 0,P=h.morphAttributes.position||[],D=h.morphAttributes.normal||[],L=h.morphAttributes.color||[],W=0;S===!0&&(W=1),v===!0&&(W=2),_===!0&&(W=3);let b=h.attributes.position.count*W,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let U=new Float32Array(b*E*4*x),k=new xo(U,b,E,x);k.type=fi,k.needsUpdate=!0;let it=W*4;for(let X=0;X<x;X++){let B=P[X],G=D[X],K=L[X],$=b*E*4*X;for(let Q=0;Q<B.count;Q++){let Z=Q*it;S===!0&&(a.fromBufferAttribute(B,Q),U[$+Z+0]=a.x,U[$+Z+1]=a.y,U[$+Z+2]=a.z,U[$+Z+3]=0),v===!0&&(a.fromBufferAttribute(G,Q),U[$+Z+4]=a.x,U[$+Z+5]=a.y,U[$+Z+6]=a.z,U[$+Z+7]=0),_===!0&&(a.fromBufferAttribute(K,Q),U[$+Z+8]=a.x,U[$+Z+9]=a.y,U[$+Z+10]=a.z,U[$+Z+11]=K.itemSize===4?a.w:1)}}y={count:x,texture:k,size:new Dt(b,E)},r.set(h,y),h.addEventListener("dispose",R)}let g=0;for(let S=0;S<f.length;S++)g+=f[S];let d=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",d),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",y.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",y.size)}else{let p=f===void 0?0:f.length,x=n[h.id];if(x===void 0||x.length!==p){x=[];for(let v=0;v<p;v++)x[v]=[v,0];n[h.id]=x}for(let v=0;v<p;v++){let _=x[v];_[0]=v,_[1]=f[v]}x.sort(fg);for(let v=0;v<8;v++)v<p&&x[v][1]?(o[v][0]=x[v][0],o[v][1]=x[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(dg);let y=h.morphAttributes.position,g=h.morphAttributes.normal,d=0;for(let v=0;v<8;v++){let _=o[v],P=_[0],D=_[1];P!==Number.MAX_SAFE_INTEGER&&D?(y&&h.getAttribute("morphTarget"+v)!==y[P]&&h.setAttribute("morphTarget"+v,y[P]),g&&h.getAttribute("morphNormal"+v)!==g[P]&&h.setAttribute("morphNormal"+v,g[P]),s[v]=D,d+=D):(y&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),g&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let S=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(i,"morphTargetBaseInfluence",S),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function mg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var wo=class extends En{constructor(t,e,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:Di,h!==Di&&h!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Di&&(n=di),n===void 0&&h===ws&&(n=Li),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:sn,this.minFilter=l!==void 0?l:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},$h=new En,Xh=new wo(1,1);Xh.compareFunction=Bh;var Yh=new xo,qh=new Ya,Zh=new Mo,nh=[],ih=[],sh=new Float32Array(16),rh=new Float32Array(9),oh=new Float32Array(4);function Is(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=nh[s];if(r===void 0&&(r=new Float32Array(s),nh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Go(i,t){let e=ih[t];e===void 0&&(e=new Int32Array(t),ih[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function gg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function yg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ze(e,n))return;oh.set(n),i.uniformMatrix2fv(this.addr,!1,oh),He(e,n)}}function bg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ze(e,n))return;rh.set(n),i.uniformMatrix3fv(this.addr,!1,rh),He(e,n)}}function Mg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ze(e,n))return;sh.set(n),i.uniformMatrix4fv(this.addr,!1,sh),He(e,n)}}function Sg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function Eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function Ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function Tg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function Ig(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Xh:$h;e.setTexture2D(t||r,s)}function Lg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||qh,s)}function Dg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Zh,s)}function Ug(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yh,s)}function Ng(i){switch(i){case 5126:return gg;case 35664:return xg;case 35665:return vg;case 35666:return _g;case 35674:return yg;case 35675:return bg;case 35676:return Mg;case 5124:case 35670:return Sg;case 35667:case 35671:return wg;case 35668:case 35672:return Eg;case 35669:case 35673:return Ag;case 5125:return Tg;case 36294:return Rg;case 36295:return Cg;case 36296:return Pg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Ug}}function Og(i,t){i.uniform1fv(this.addr,t)}function kg(i,t){let e=Is(t,this.size,2);i.uniform2fv(this.addr,e)}function Fg(i,t){let e=Is(t,this.size,3);i.uniform3fv(this.addr,e)}function Bg(i,t){let e=Is(t,this.size,4);i.uniform4fv(this.addr,e)}function zg(i,t){let e=Is(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Hg(i,t){let e=Is(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Gg(i,t){let e=Is(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Vg(i,t){i.uniform1iv(this.addr,t)}function Wg(i,t){i.uniform2iv(this.addr,t)}function $g(i,t){i.uniform3iv(this.addr,t)}function Xg(i,t){i.uniform4iv(this.addr,t)}function Yg(i,t){i.uniform1uiv(this.addr,t)}function qg(i,t){i.uniform2uiv(this.addr,t)}function Zg(i,t){i.uniform3uiv(this.addr,t)}function jg(i,t){i.uniform4uiv(this.addr,t)}function Jg(i,t,e){let n=this.cache,s=t.length,r=Go(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||$h,r[a])}function Kg(i,t,e){let n=this.cache,s=t.length,r=Go(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||qh,r[a])}function Qg(i,t,e){let n=this.cache,s=t.length,r=Go(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Zh,r[a])}function t0(i,t,e){let n=this.cache,s=t.length,r=Go(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yh,r[a])}function e0(i){switch(i){case 5126:return Og;case 35664:return kg;case 35665:return Fg;case 35666:return Bg;case 35674:return zg;case 35675:return Hg;case 35676:return Gg;case 5124:case 35670:return Vg;case 35667:case 35671:return Wg;case 35668:case 35672:return $g;case 35669:case 35673:return Xg;case 5125:return Yg;case 36294:return qg;case 36295:return Zg;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Jg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return t0}}var ja=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ng(e.type)}},Ja=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=e0(e.type)}},Ka=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Da=/(\w+)(\])?(\[|\.)?/g;function ah(i,t){i.seq.push(t),i.map[t.id]=t}function n0(i,t,e){let n=i.name,s=n.length;for(Da.lastIndex=0;;){let r=Da.exec(n),a=Da.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ah(e,c===void 0?new ja(o,i,t):new Ja(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Ka(o),ah(e,u)),e=u}}}var bs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);n0(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function lh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var i0=37297,s0=0;function r0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function o0(i){let t=Se.getPrimaries(Se.workingColorSpace),e=Se.getPrimaries(i),n;switch(t===e?n="":t===ho&&e===co?n="LinearDisplayP3ToLinearSRGB":t===co&&e===ho&&(n="LinearSRGBToLinearDisplayP3"),i){case ei:case Ho:return[n,"LinearTransferOETF"];case Be:case Cl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function ch(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+r0(i.getShaderSource(t),a)}else return s}function a0(i,t){let e=o0(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function l0(i,t){let e;switch(t){case fd:e="Linear";break;case pd:e="Reinhard";break;case md:e="OptimizedCineon";break;case Tl:e="ACESFilmic";break;case xd:e="AgX";break;case gd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function c0(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(xs).join(`
`)}function h0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(xs).join(`
`)}function u0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function d0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function xs(i){return i!==""}function hh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function uh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var f0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qa(i){return i.replace(f0,m0)}var p0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function m0(i,t){let e=ge[t];if(e===void 0){let n=p0.get(t);if(n!==void 0)e=ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Qa(e)}var g0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dh(i){return i.replace(g0,x0)}function x0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fh(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function v0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Th?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Al?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qn&&(t="SHADOWMAP_TYPE_VSM"),t}function _0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ms:case Ss:t="ENVMAP_TYPE_CUBE";break;case zo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function y0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ss&&(t="ENVMAP_MODE_REFRACTION"),t}function b0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Rh:t="ENVMAP_BLENDING_MULTIPLY";break;case ud:t="ENVMAP_BLENDING_MIX";break;case dd:t="ENVMAP_BLENDING_ADD";break}return t}function M0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function S0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=v0(e),c=_0(e),h=y0(e),u=b0(e),f=M0(e),p=e.isWebGL2?"":c0(e),x=h0(e),y=u0(r),g=s.createProgram(),d,S,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(xs).join(`
`),d.length>0&&(d+=`
`),S=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(xs).join(`
`),S.length>0&&(S+=`
`)):(d=[fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),S=[p,fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?ge.tonemapping_pars_fragment:"",e.toneMapping!==mi?l0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,a0("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xs).join(`
`)),a=Qa(a),a=hh(a,e),a=uh(a,e),o=Qa(o),o=hh(o,e),o=uh(o,e),a=dh(a),o=dh(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,d=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,S=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);let _=v+d+a,P=v+S+o,D=lh(s,s.VERTEX_SHADER,_),L=lh(s,s.FRAGMENT_SHADER,P);s.attachShader(g,D),s.attachShader(g,L),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function W(k){if(i.debug.checkShaderErrors){let it=s.getProgramInfoLog(g).trim(),R=s.getShaderInfoLog(D).trim(),X=s.getShaderInfoLog(L).trim(),B=!0,G=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,D,L);else{let K=ch(s,D,"vertex"),$=ch(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+it+`
`+K+`
`+$)}else it!==""?console.warn("THREE.WebGLProgram: Program Info Log:",it):(R===""||X==="")&&(G=!1);G&&(k.diagnostics={runnable:B,programLog:it,vertexShader:{log:R,prefix:d},fragmentShader:{log:X,prefix:S}})}s.deleteShader(D),s.deleteShader(L),b=new bs(s,g),E=d0(s,g)}let b;this.getUniforms=function(){return b===void 0&&W(this),b};let E;this.getAttributes=function(){return E===void 0&&W(this),E};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(g,i0)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=s0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=D,this.fragmentShader=L,this}var w0=0,tl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new el(t),e.set(t,n)),n}},el=class{constructor(t){this.id=w0++,this.code=t,this.usedTimes=0}};function E0(i,t,e,n,s,r,a){let o=new sr,l=new tl,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return b===0?"uv":`uv${b}`}function g(b,E,U,k,it){let R=k.fog,X=it.geometry,B=b.isMeshStandardMaterial?k.environment:null,G=(b.isMeshStandardMaterial?e:t).get(b.envMap||B),K=G&&G.mapping===zo?G.image.height:null,$=x[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let Q=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Z=Q!==void 0?Q.length:0,ut=0;X.morphAttributes.position!==void 0&&(ut=1),X.morphAttributes.normal!==void 0&&(ut=2),X.morphAttributes.color!==void 0&&(ut=3);let J,st,q,_t;if($){let Ht=Vn[$];J=Ht.vertexShader,st=Ht.fragmentShader}else J=b.vertexShader,st=b.fragmentShader,l.update(b),q=l.getVertexShaderID(b),_t=l.getFragmentShaderID(b);let bt=i.getRenderTarget(),Nt=it.isInstancedMesh===!0,Rt=it.isBatchedMesh===!0,Ut=!!b.map,Kt=!!b.matcap,O=!!G,Pt=!!b.aoMap,ft=!!b.lightMap,wt=!!b.bumpMap,dt=!!b.normalMap,$t=!!b.displacementMap,zt=!!b.emissiveMap,A=!!b.metalnessMap,M=!!b.roughnessMap,tt=b.anisotropy>0,vt=b.clearcoat>0,Mt=b.iridescence>0,ht=b.sheen>0,Ot=b.transmission>0,Et=tt&&!!b.anisotropyMap,It=vt&&!!b.clearcoatMap,Lt=vt&&!!b.clearcoatNormalMap,jt=vt&&!!b.clearcoatRoughnessMap,St=Mt&&!!b.iridescenceMap,re=Mt&&!!b.iridescenceThicknessMap,F=ht&&!!b.sheenColorMap,yt=ht&&!!b.sheenRoughnessMap,kt=!!b.specularMap,Tt=!!b.specularColorMap,Zt=!!b.specularIntensityMap,oe=Ot&&!!b.transmissionMap,pe=Ot&&!!b.thicknessMap,le=!!b.gradientMap,Ft=!!b.alphaMap,m=b.alphaTest>0,w=!!b.alphaHash,T=!!b.extensions,N=!!X.attributes.uv1,et=!!X.attributes.uv2,xt=!!X.attributes.uv3,mt=mi;return b.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(mt=i.toneMapping),{isWebGL2:h,shaderID:$,shaderType:b.type,shaderName:b.name,vertexShader:J,fragmentShader:st,defines:b.defines,customVertexShaderID:q,customFragmentShaderID:_t,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Rt,instancing:Nt,instancingColor:Nt&&it.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:bt===null?i.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:ei,map:Ut,matcap:Kt,envMap:O,envMapMode:O&&G.mapping,envMapCubeUVHeight:K,aoMap:Pt,lightMap:ft,bumpMap:wt,normalMap:dt,displacementMap:f&&$t,emissiveMap:zt,normalMapObjectSpace:dt&&b.normalMapType===Cd,normalMapTangentSpace:dt&&b.normalMapType===Fh,metalnessMap:A,roughnessMap:M,anisotropy:tt,anisotropyMap:Et,clearcoat:vt,clearcoatMap:It,clearcoatNormalMap:Lt,clearcoatRoughnessMap:jt,iridescence:Mt,iridescenceMap:St,iridescenceThicknessMap:re,sheen:ht,sheenColorMap:F,sheenRoughnessMap:yt,specularMap:kt,specularColorMap:Tt,specularIntensityMap:Zt,transmission:Ot,transmissionMap:oe,thicknessMap:pe,gradientMap:le,opaque:b.transparent===!1&&b.blending===_s,alphaMap:Ft,alphaTest:m,alphaHash:w,combine:b.combine,mapUv:Ut&&y(b.map.channel),aoMapUv:Pt&&y(b.aoMap.channel),lightMapUv:ft&&y(b.lightMap.channel),bumpMapUv:wt&&y(b.bumpMap.channel),normalMapUv:dt&&y(b.normalMap.channel),displacementMapUv:$t&&y(b.displacementMap.channel),emissiveMapUv:zt&&y(b.emissiveMap.channel),metalnessMapUv:A&&y(b.metalnessMap.channel),roughnessMapUv:M&&y(b.roughnessMap.channel),anisotropyMapUv:Et&&y(b.anisotropyMap.channel),clearcoatMapUv:It&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:jt&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:re&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:F&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:yt&&y(b.sheenRoughnessMap.channel),specularMapUv:kt&&y(b.specularMap.channel),specularColorMapUv:Tt&&y(b.specularColorMap.channel),specularIntensityMapUv:Zt&&y(b.specularIntensityMap.channel),transmissionMapUv:oe&&y(b.transmissionMap.channel),thicknessMapUv:pe&&y(b.thicknessMap.channel),alphaMapUv:Ft&&y(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(dt||tt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,vertexUv1s:N,vertexUv2s:et,vertexUv3s:xt,pointsUvs:it.isPoints===!0&&!!X.attributes.uv&&(Ut||Ft),fog:!!R,useFog:b.fog===!0,fogExp2:R&&R.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:it.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ut,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Ut&&b.map.isVideoTexture===!0&&Se.getTransfer(b.map.colorSpace)===Ae,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===gn,flipSided:b.side===We,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:T&&b.extensions.derivatives===!0,extensionFragDepth:T&&b.extensions.fragDepth===!0,extensionDrawBuffers:T&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:T&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:T&&b.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function d(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let U in b.defines)E.push(U),E.push(b.defines[U]);return b.isRawShaderMaterial===!1&&(S(E,b),v(E,b),E.push(i.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function S(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function v(b,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),b.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),b.push(o.mask)}function _(b){let E=x[b.type],U;if(E){let k=Vn[E];U=pf.clone(k.uniforms)}else U=b.uniforms;return U}function P(b,E){let U;for(let k=0,it=c.length;k<it;k++){let R=c[k];if(R.cacheKey===E){U=R,++U.usedTimes;break}}return U===void 0&&(U=new S0(i,E,b,r),c.push(U)),U}function D(b){if(--b.usedTimes===0){let E=c.indexOf(b);c[E]=c[c.length-1],c.pop(),b.destroy()}}function L(b){l.remove(b)}function W(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:_,acquireProgram:P,releaseProgram:D,releaseShaderCache:L,programs:c,dispose:W}}function A0(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function T0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ph(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function mh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,p,x,y,g){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:x,renderOrder:u.renderOrder,z:y,group:g},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=x,d.renderOrder=u.renderOrder,d.z=y,d.group=g),t++,d}function o(u,f,p,x,y,g){let d=a(u,f,p,x,y,g);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(u,f,p,x,y,g){let d=a(u,f,p,x,y,g);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||T0),n.length>1&&n.sort(f||ph),s.length>1&&s.sort(f||ph)}function h(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function R0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new mh,i.set(n,[a])):s>=r.length?(a=new mh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function C0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Y,color:new ce};break;case"SpotLight":e={position:new Y,direction:new Y,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function P0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var I0=0;function L0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function D0(i,t){let e=new C0,n=P0(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new Y);let r=new Y,a=new Te,o=new Te;function l(h,u){let f=0,p=0,x=0;for(let k=0;k<9;k++)s.probe[k].set(0,0,0);let y=0,g=0,d=0,S=0,v=0,_=0,P=0,D=0,L=0,W=0,b=0;h.sort(L0);let E=u===!0?Math.PI:1;for(let k=0,it=h.length;k<it;k++){let R=h[k],X=R.color,B=R.intensity,G=R.distance,K=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)f+=X.r*B*E,p+=X.g*B*E,x+=X.b*B*E;else if(R.isLightProbe){for(let $=0;$<9;$++)s.probe[$].addScaledVector(R.sh.coefficients[$],B);b++}else if(R.isDirectionalLight){let $=e.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity*E),R.castShadow){let Q=R.shadow,Z=n.get(R);Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,s.directionalShadow[y]=Z,s.directionalShadowMap[y]=K,s.directionalShadowMatrix[y]=R.shadow.matrix,_++}s.directional[y]=$,y++}else if(R.isSpotLight){let $=e.get(R);$.position.setFromMatrixPosition(R.matrixWorld),$.color.copy(X).multiplyScalar(B*E),$.distance=G,$.coneCos=Math.cos(R.angle),$.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),$.decay=R.decay,s.spot[d]=$;let Q=R.shadow;if(R.map&&(s.spotLightMap[L]=R.map,L++,Q.updateMatrices(R),R.castShadow&&W++),s.spotLightMatrix[d]=Q.matrix,R.castShadow){let Z=n.get(R);Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,s.spotShadow[d]=Z,s.spotShadowMap[d]=K,D++}d++}else if(R.isRectAreaLight){let $=e.get(R);$.color.copy(X).multiplyScalar(B),$.halfWidth.set(R.width*.5,0,0),$.halfHeight.set(0,R.height*.5,0),s.rectArea[S]=$,S++}else if(R.isPointLight){let $=e.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity*E),$.distance=R.distance,$.decay=R.decay,R.castShadow){let Q=R.shadow,Z=n.get(R);Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,Z.shadowCameraNear=Q.camera.near,Z.shadowCameraFar=Q.camera.far,s.pointShadow[g]=Z,s.pointShadowMap[g]=K,s.pointShadowMatrix[g]=R.shadow.matrix,P++}s.point[g]=$,g++}else if(R.isHemisphereLight){let $=e.get(R);$.skyColor.copy(R.color).multiplyScalar(B*E),$.groundColor.copy(R.groundColor).multiplyScalar(B*E),s.hemi[v]=$,v++}}S>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Vt.LTC_FLOAT_1,s.rectAreaLTC2=Vt.LTC_FLOAT_2):(s.rectAreaLTC1=Vt.LTC_HALF_1,s.rectAreaLTC2=Vt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Vt.LTC_FLOAT_1,s.rectAreaLTC2=Vt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Vt.LTC_HALF_1,s.rectAreaLTC2=Vt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=p,s.ambient[2]=x;let U=s.hash;(U.directionalLength!==y||U.pointLength!==g||U.spotLength!==d||U.rectAreaLength!==S||U.hemiLength!==v||U.numDirectionalShadows!==_||U.numPointShadows!==P||U.numSpotShadows!==D||U.numSpotMaps!==L||U.numLightProbes!==b)&&(s.directional.length=y,s.spot.length=d,s.rectArea.length=S,s.point.length=g,s.hemi.length=v,s.directionalShadow.length=_,s.directionalShadowMap.length=_,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=_,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=D+L-W,s.spotLightMap.length=L,s.numSpotLightShadowsWithMaps=W,s.numLightProbes=b,U.directionalLength=y,U.pointLength=g,U.spotLength=d,U.rectAreaLength=S,U.hemiLength=v,U.numDirectionalShadows=_,U.numPointShadows=P,U.numSpotShadows=D,U.numSpotMaps=L,U.numLightProbes=b,s.version=I0++)}function c(h,u){let f=0,p=0,x=0,y=0,g=0,d=u.matrixWorldInverse;for(let S=0,v=h.length;S<v;S++){let _=h[S];if(_.isDirectionalLight){let P=s.directional[f];P.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(d),f++}else if(_.isSpotLight){let P=s.spot[x];P.position.setFromMatrixPosition(_.matrixWorld),P.position.applyMatrix4(d),P.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(d),x++}else if(_.isRectAreaLight){let P=s.rectArea[y];P.position.setFromMatrixPosition(_.matrixWorld),P.position.applyMatrix4(d),o.identity(),a.copy(_.matrixWorld),a.premultiply(d),o.extractRotation(a),P.halfWidth.set(_.width*.5,0,0),P.halfHeight.set(0,_.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let P=s.point[p];P.position.setFromMatrixPosition(_.matrixWorld),P.position.applyMatrix4(d),p++}else if(_.isHemisphereLight){let P=s.hemi[g];P.direction.setFromMatrixPosition(_.matrixWorld),P.direction.transformDirection(d),g++}}}return{setup:l,setupView:c,state:s}}function gh(i,t){let e=new D0(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function U0(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),l;return o===void 0?(l=new gh(i,t),e.set(r,[l])):a>=o.length?(l=new gh(i,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var nl=class extends Oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},il=class extends Oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},N0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function k0(i,t,e){let n=new rr,s=new Dt,r=new Dt,a=new Le,o=new nl({depthPacking:Rd}),l=new il,c={},h=e.maxTextureSize,u={[xi]:We,[We]:xi,[gn]:gn},f=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:N0,fragmentShader:O0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new on;x.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ae(x,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Th;let d=this.type;this.render=function(D,L,W){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||D.length===0)return;let b=i.getRenderTarget(),E=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),k=i.state;k.setBlending(pi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let it=d!==Qn&&this.type===Qn,R=d===Qn&&this.type!==Qn;for(let X=0,B=D.length;X<B;X++){let G=D[X],K=G.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let $=K.getFrameExtents();if(s.multiply($),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,K.mapSize.y=r.y)),K.map===null||it===!0||R===!0){let Z=this.type!==Qn?{minFilter:sn,magFilter:sn}:{};K.map!==null&&K.map.dispose(),K.map=new ni(s.x,s.y,Z),K.map.texture.name=G.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();let Q=K.getViewportCount();for(let Z=0;Z<Q;Z++){let ut=K.getViewport(Z);a.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),k.viewport(a),K.updateMatrices(G,Z),n=K.getFrustum(),_(L,W,K.camera,G,this.type)}K.isPointLightShadow!==!0&&this.type===Qn&&S(K,W),K.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(b,E,U)};function S(D,L){let W=t.update(y);f.defines.VSM_SAMPLES!==D.blurSamples&&(f.defines.VSM_SAMPLES=D.blurSamples,p.defines.VSM_SAMPLES=D.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new ni(s.x,s.y)),f.uniforms.shadow_pass.value=D.map.texture,f.uniforms.resolution.value=D.mapSize,f.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(L,null,W,f,y,null),p.uniforms.shadow_pass.value=D.mapPass.texture,p.uniforms.resolution.value=D.mapSize,p.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(L,null,W,p,y,null)}function v(D,L,W,b){let E=null,U=W.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(U!==void 0)E=U;else if(E=W.isPointLight===!0?l:o,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let k=E.uuid,it=L.uuid,R=c[k];R===void 0&&(R={},c[k]=R);let X=R[it];X===void 0&&(X=E.clone(),R[it]=X,L.addEventListener("dispose",P)),E=X}if(E.visible=L.visible,E.wireframe=L.wireframe,b===Qn?E.side=L.shadowSide!==null?L.shadowSide:L.side:E.side=L.shadowSide!==null?L.shadowSide:u[L.side],E.alphaMap=L.alphaMap,E.alphaTest=L.alphaTest,E.map=L.map,E.clipShadows=L.clipShadows,E.clippingPlanes=L.clippingPlanes,E.clipIntersection=L.clipIntersection,E.displacementMap=L.displacementMap,E.displacementScale=L.displacementScale,E.displacementBias=L.displacementBias,E.wireframeLinewidth=L.wireframeLinewidth,E.linewidth=L.linewidth,W.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let k=i.properties.get(E);k.light=W}return E}function _(D,L,W,b,E){if(D.visible===!1)return;if(D.layers.test(L.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&E===Qn)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,D.matrixWorld);let it=t.update(D),R=D.material;if(Array.isArray(R)){let X=it.groups;for(let B=0,G=X.length;B<G;B++){let K=X[B],$=R[K.materialIndex];if($&&$.visible){let Q=v(D,$,b,E);D.onBeforeShadow(i,D,L,W,it,Q,K),i.renderBufferDirect(W,null,it,Q,D,K),D.onAfterShadow(i,D,L,W,it,Q,K)}}}else if(R.visible){let X=v(D,R,b,E);D.onBeforeShadow(i,D,L,W,it,X,null),i.renderBufferDirect(W,null,it,X,D,null),D.onAfterShadow(i,D,L,W,it,X,null)}}let k=D.children;for(let it=0,R=k.length;it<R;it++)_(k[it],L,W,b,E)}function P(D){D.target.removeEventListener("dispose",P);for(let W in c){let b=c[W],E=D.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}function F0(i,t,e){let n=e.isWebGL2;function s(){let m=!1,w=new Le,T=null,N=new Le(0,0,0,0);return{setMask:function(et){T!==et&&!m&&(i.colorMask(et,et,et,et),T=et)},setLocked:function(et){m=et},setClear:function(et,xt,mt,Wt,Ht){Ht===!0&&(et*=Wt,xt*=Wt,mt*=Wt),w.set(et,xt,mt,Wt),N.equals(w)===!1&&(i.clearColor(et,xt,mt,Wt),N.copy(w))},reset:function(){m=!1,T=null,N.set(-1,0,0,0)}}}function r(){let m=!1,w=null,T=null,N=null;return{setTest:function(et){et?Rt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(et){w!==et&&!m&&(i.depthMask(et),w=et)},setFunc:function(et){if(T!==et){switch(et){case sd:i.depthFunc(i.NEVER);break;case rd:i.depthFunc(i.ALWAYS);break;case od:i.depthFunc(i.LESS);break;case ro:i.depthFunc(i.LEQUAL);break;case ad:i.depthFunc(i.EQUAL);break;case ld:i.depthFunc(i.GEQUAL);break;case cd:i.depthFunc(i.GREATER);break;case hd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}T=et}},setLocked:function(et){m=et},setClear:function(et){N!==et&&(i.clearDepth(et),N=et)},reset:function(){m=!1,w=null,T=null,N=null}}}function a(){let m=!1,w=null,T=null,N=null,et=null,xt=null,mt=null,Wt=null,Ht=null;return{setTest:function(ne){m||(ne?Rt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(ne){w!==ne&&!m&&(i.stencilMask(ne),w=ne)},setFunc:function(ne,Yt,Ee){(T!==ne||N!==Yt||et!==Ee)&&(i.stencilFunc(ne,Yt,Ee),T=ne,N=Yt,et=Ee)},setOp:function(ne,Yt,Ee){(xt!==ne||mt!==Yt||Wt!==Ee)&&(i.stencilOp(ne,Yt,Ee),xt=ne,mt=Yt,Wt=Ee)},setLocked:function(ne){m=ne},setClear:function(ne){Ht!==ne&&(i.clearStencil(ne),Ht=ne)},reset:function(){m=!1,w=null,T=null,N=null,et=null,xt=null,mt=null,Wt=null,Ht=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap,f={},p={},x=new WeakMap,y=[],g=null,d=!1,S=null,v=null,_=null,P=null,D=null,L=null,W=null,b=new ce(0,0,0),E=0,U=!1,k=null,it=null,R=null,X=null,B=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,$=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(Q)[1]),K=$>=1):Q.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),K=$>=2);let Z=null,ut={},J=i.getParameter(i.SCISSOR_BOX),st=i.getParameter(i.VIEWPORT),q=new Le().fromArray(J),_t=new Le().fromArray(st);function bt(m,w,T,N){let et=new Uint8Array(4),xt=i.createTexture();i.bindTexture(m,xt),i.texParameteri(m,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(m,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let mt=0;mt<T;mt++)n&&(m===i.TEXTURE_3D||m===i.TEXTURE_2D_ARRAY)?i.texImage3D(w,0,i.RGBA,1,1,N,0,i.RGBA,i.UNSIGNED_BYTE,et):i.texImage2D(w+mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,et);return xt}let Nt={};Nt[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),Nt[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Nt[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Nt[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Rt(i.DEPTH_TEST),l.setFunc(ro),zt(!1),A(jl),Rt(i.CULL_FACE),dt(pi);function Rt(m){f[m]!==!0&&(i.enable(m),f[m]=!0)}function Ut(m){f[m]!==!1&&(i.disable(m),f[m]=!1)}function Kt(m,w){return p[m]!==w?(i.bindFramebuffer(m,w),p[m]=w,n&&(m===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=w),m===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=w)),!0):!1}function O(m,w){let T=y,N=!1;if(m)if(T=x.get(w),T===void 0&&(T=[],x.set(w,T)),m.isWebGLMultipleRenderTargets){let et=m.texture;if(T.length!==et.length||T[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,mt=et.length;xt<mt;xt++)T[xt]=i.COLOR_ATTACHMENT0+xt;T.length=et.length,N=!0}}else T[0]!==i.COLOR_ATTACHMENT0&&(T[0]=i.COLOR_ATTACHMENT0,N=!0);else T[0]!==i.BACK&&(T[0]=i.BACK,N=!0);N&&(e.isWebGL2?i.drawBuffers(T):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(T))}function Pt(m){return g!==m?(i.useProgram(m),g=m,!0):!1}let ft={[Pi]:i.FUNC_ADD,[Vu]:i.FUNC_SUBTRACT,[Wu]:i.FUNC_REVERSE_SUBTRACT};if(n)ft[Ql]=i.MIN,ft[tc]=i.MAX;else{let m=t.get("EXT_blend_minmax");m!==null&&(ft[Ql]=m.MIN_EXT,ft[tc]=m.MAX_EXT)}let wt={[$u]:i.ZERO,[Xu]:i.ONE,[Yu]:i.SRC_COLOR,[Ba]:i.SRC_ALPHA,[Qu]:i.SRC_ALPHA_SATURATE,[Ju]:i.DST_COLOR,[Zu]:i.DST_ALPHA,[qu]:i.ONE_MINUS_SRC_COLOR,[za]:i.ONE_MINUS_SRC_ALPHA,[Ku]:i.ONE_MINUS_DST_COLOR,[ju]:i.ONE_MINUS_DST_ALPHA,[td]:i.CONSTANT_COLOR,[ed]:i.ONE_MINUS_CONSTANT_COLOR,[nd]:i.CONSTANT_ALPHA,[id]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(m,w,T,N,et,xt,mt,Wt,Ht,ne){if(m===pi){d===!0&&(Ut(i.BLEND),d=!1);return}if(d===!1&&(Rt(i.BLEND),d=!0),m!==Gu){if(m!==S||ne!==U){if((v!==Pi||D!==Pi)&&(i.blendEquation(i.FUNC_ADD),v=Pi,D=Pi),ne)switch(m){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case so:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",m);break}else switch(m){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case so:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",m);break}_=null,P=null,L=null,W=null,b.set(0,0,0),E=0,S=m,U=ne}return}et=et||w,xt=xt||T,mt=mt||N,(w!==v||et!==D)&&(i.blendEquationSeparate(ft[w],ft[et]),v=w,D=et),(T!==_||N!==P||xt!==L||mt!==W)&&(i.blendFuncSeparate(wt[T],wt[N],wt[xt],wt[mt]),_=T,P=N,L=xt,W=mt),(Wt.equals(b)===!1||Ht!==E)&&(i.blendColor(Wt.r,Wt.g,Wt.b,Ht),b.copy(Wt),E=Ht),S=m,U=!1}function $t(m,w){m.side===gn?Ut(i.CULL_FACE):Rt(i.CULL_FACE);let T=m.side===We;w&&(T=!T),zt(T),m.blending===_s&&m.transparent===!1?dt(pi):dt(m.blending,m.blendEquation,m.blendSrc,m.blendDst,m.blendEquationAlpha,m.blendSrcAlpha,m.blendDstAlpha,m.blendColor,m.blendAlpha,m.premultipliedAlpha),l.setFunc(m.depthFunc),l.setTest(m.depthTest),l.setMask(m.depthWrite),o.setMask(m.colorWrite);let N=m.stencilWrite;c.setTest(N),N&&(c.setMask(m.stencilWriteMask),c.setFunc(m.stencilFunc,m.stencilRef,m.stencilFuncMask),c.setOp(m.stencilFail,m.stencilZFail,m.stencilZPass)),tt(m.polygonOffset,m.polygonOffsetFactor,m.polygonOffsetUnits),m.alphaToCoverage===!0?Rt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function zt(m){k!==m&&(m?i.frontFace(i.CW):i.frontFace(i.CCW),k=m)}function A(m){m!==zu?(Rt(i.CULL_FACE),m!==it&&(m===jl?i.cullFace(i.BACK):m===Hu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),it=m}function M(m){m!==R&&(K&&i.lineWidth(m),R=m)}function tt(m,w,T){m?(Rt(i.POLYGON_OFFSET_FILL),(X!==w||B!==T)&&(i.polygonOffset(w,T),X=w,B=T)):Ut(i.POLYGON_OFFSET_FILL)}function vt(m){m?Rt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function Mt(m){m===void 0&&(m=i.TEXTURE0+G-1),Z!==m&&(i.activeTexture(m),Z=m)}function ht(m,w,T){T===void 0&&(Z===null?T=i.TEXTURE0+G-1:T=Z);let N=ut[T];N===void 0&&(N={type:void 0,texture:void 0},ut[T]=N),(N.type!==m||N.texture!==w)&&(Z!==T&&(i.activeTexture(T),Z=T),i.bindTexture(m,w||Nt[m]),N.type=m,N.texture=w)}function Ot(){let m=ut[Z];m!==void 0&&m.type!==void 0&&(i.bindTexture(m.type,null),m.type=void 0,m.texture=void 0)}function Et(){try{i.compressedTexImage2D.apply(i,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function It(){try{i.compressedTexImage3D.apply(i,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function Lt(){try{i.texSubImage2D.apply(i,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function jt(){try{i.texSubImage3D.apply(i,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function St(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function re(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function F(){try{i.texStorage2D.apply(i,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function yt(){try{i.texStorage3D.apply(i,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function kt(){try{i.texImage2D.apply(i,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function Tt(){try{i.texImage3D.apply(i,arguments)}catch(m){console.error("THREE.WebGLState:",m)}}function Zt(m){q.equals(m)===!1&&(i.scissor(m.x,m.y,m.z,m.w),q.copy(m))}function oe(m){_t.equals(m)===!1&&(i.viewport(m.x,m.y,m.z,m.w),_t.copy(m))}function pe(m,w){let T=u.get(w);T===void 0&&(T=new WeakMap,u.set(w,T));let N=T.get(m);N===void 0&&(N=i.getUniformBlockIndex(w,m.name),T.set(m,N))}function le(m,w){let N=u.get(w).get(m);h.get(w)!==N&&(i.uniformBlockBinding(w,N,m.__bindingPointIndex),h.set(w,N))}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},Z=null,ut={},p={},x=new WeakMap,y=[],g=null,d=!1,S=null,v=null,_=null,P=null,D=null,L=null,W=null,b=new ce(0,0,0),E=0,U=!1,k=null,it=null,R=null,X=null,B=null,q.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Rt,disable:Ut,bindFramebuffer:Kt,drawBuffers:O,useProgram:Pt,setBlending:dt,setMaterial:$t,setFlipSided:zt,setCullFace:A,setLineWidth:M,setPolygonOffset:tt,setScissorTest:vt,activeTexture:Mt,bindTexture:ht,unbindTexture:Ot,compressedTexImage2D:Et,compressedTexImage3D:It,texImage2D:kt,texImage3D:Tt,updateUBOMapping:pe,uniformBlockBinding:le,texStorage2D:F,texStorage3D:yt,texSubImage2D:Lt,texSubImage3D:jt,compressedTexSubImage2D:St,compressedTexSubImage3D:re,scissor:Zt,viewport:oe,reset:Ft}}function B0(i,t,e,n,s,r,a){let o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,M){return p?new OffscreenCanvas(A,M):po("canvas")}function y(A,M,tt,vt){let Mt=1;if((A.width>vt||A.height>vt)&&(Mt=vt/Math.max(A.width,A.height)),Mt<1||M===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let ht=M?fo:Math.floor,Ot=ht(Mt*A.width),Et=ht(Mt*A.height);u===void 0&&(u=x(Ot,Et));let It=tt?x(Ot,Et):u;return It.width=Ot,It.height=Et,It.getContext("2d").drawImage(A,0,0,Ot,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+Ot+"x"+Et+")."),It}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function g(A){return $a(A.width)&&$a(A.height)}function d(A){return o?!1:A.wrapS!==Un||A.wrapT!==Un||A.minFilter!==sn&&A.minFilter!==Sn}function S(A,M){return A.generateMipmaps&&M&&A.minFilter!==sn&&A.minFilter!==Sn}function v(A){i.generateMipmap(A)}function _(A,M,tt,vt,Mt=!1){if(o===!1)return M;if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ht=M;if(M===i.RED&&(tt===i.FLOAT&&(ht=i.R32F),tt===i.HALF_FLOAT&&(ht=i.R16F),tt===i.UNSIGNED_BYTE&&(ht=i.R8)),M===i.RED_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ht=i.R8UI),tt===i.UNSIGNED_SHORT&&(ht=i.R16UI),tt===i.UNSIGNED_INT&&(ht=i.R32UI),tt===i.BYTE&&(ht=i.R8I),tt===i.SHORT&&(ht=i.R16I),tt===i.INT&&(ht=i.R32I)),M===i.RG&&(tt===i.FLOAT&&(ht=i.RG32F),tt===i.HALF_FLOAT&&(ht=i.RG16F),tt===i.UNSIGNED_BYTE&&(ht=i.RG8)),M===i.RGBA){let Ot=Mt?lo:Se.getTransfer(vt);tt===i.FLOAT&&(ht=i.RGBA32F),tt===i.HALF_FLOAT&&(ht=i.RGBA16F),tt===i.UNSIGNED_BYTE&&(ht=Ot===Ae?i.SRGB8_ALPHA8:i.RGBA8),tt===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),tt===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function P(A,M,tt){return S(A,tt)===!0||A.isFramebufferTexture&&A.minFilter!==sn&&A.minFilter!==Sn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function D(A){return A===sn||A===ec||A===ra?i.NEAREST:i.LINEAR}function L(A){let M=A.target;M.removeEventListener("dispose",L),b(M),M.isVideoTexture&&h.delete(M)}function W(A){let M=A.target;M.removeEventListener("dispose",W),U(M)}function b(A){let M=n.get(A);if(M.__webglInit===void 0)return;let tt=A.source,vt=f.get(tt);if(vt){let Mt=vt[M.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&E(A),Object.keys(vt).length===0&&f.delete(tt)}n.remove(A)}function E(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let tt=A.source,vt=f.get(tt);delete vt[M.__cacheKey],a.memory.textures--}function U(A){let M=A.texture,tt=n.get(A),vt=n.get(M);if(vt.__webglTexture!==void 0&&(i.deleteTexture(vt.__webglTexture),a.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let Mt=0;Mt<6;Mt++){if(Array.isArray(tt.__webglFramebuffer[Mt]))for(let ht=0;ht<tt.__webglFramebuffer[Mt].length;ht++)i.deleteFramebuffer(tt.__webglFramebuffer[Mt][ht]);else i.deleteFramebuffer(tt.__webglFramebuffer[Mt]);tt.__webglDepthbuffer&&i.deleteRenderbuffer(tt.__webglDepthbuffer[Mt])}else{if(Array.isArray(tt.__webglFramebuffer))for(let Mt=0;Mt<tt.__webglFramebuffer.length;Mt++)i.deleteFramebuffer(tt.__webglFramebuffer[Mt]);else i.deleteFramebuffer(tt.__webglFramebuffer);if(tt.__webglDepthbuffer&&i.deleteRenderbuffer(tt.__webglDepthbuffer),tt.__webglMultisampledFramebuffer&&i.deleteFramebuffer(tt.__webglMultisampledFramebuffer),tt.__webglColorRenderbuffer)for(let Mt=0;Mt<tt.__webglColorRenderbuffer.length;Mt++)tt.__webglColorRenderbuffer[Mt]&&i.deleteRenderbuffer(tt.__webglColorRenderbuffer[Mt]);tt.__webglDepthRenderbuffer&&i.deleteRenderbuffer(tt.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let Mt=0,ht=M.length;Mt<ht;Mt++){let Ot=n.get(M[Mt]);Ot.__webglTexture&&(i.deleteTexture(Ot.__webglTexture),a.memory.textures--),n.remove(M[Mt])}n.remove(M),n.remove(A)}let k=0;function it(){k=0}function R(){let A=k;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),k+=1,A}function X(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function B(A,M){let tt=n.get(A);if(A.isVideoTexture&&$t(A),A.isRenderTargetTexture===!1&&A.version>0&&tt.__version!==A.version){let vt=A.image;if(vt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(tt,A,M);return}}e.bindTexture(i.TEXTURE_2D,tt.__webglTexture,i.TEXTURE0+M)}function G(A,M){let tt=n.get(A);if(A.version>0&&tt.__version!==A.version){q(tt,A,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,tt.__webglTexture,i.TEXTURE0+M)}function K(A,M){let tt=n.get(A);if(A.version>0&&tt.__version!==A.version){q(tt,A,M);return}e.bindTexture(i.TEXTURE_3D,tt.__webglTexture,i.TEXTURE0+M)}function $(A,M){let tt=n.get(A);if(A.version>0&&tt.__version!==A.version){_t(tt,A,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture,i.TEXTURE0+M)}let Q={[vi]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[Va]:i.MIRRORED_REPEAT},Z={[sn]:i.NEAREST,[ec]:i.NEAREST_MIPMAP_NEAREST,[ra]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[vd]:i.LINEAR_MIPMAP_NEAREST,[er]:i.LINEAR_MIPMAP_LINEAR},ut={[Pd]:i.NEVER,[Od]:i.ALWAYS,[Id]:i.LESS,[Bh]:i.LEQUAL,[Ld]:i.EQUAL,[Nd]:i.GEQUAL,[Dd]:i.GREATER,[Ud]:i.NOTEQUAL};function J(A,M,tt){if(tt?(i.texParameteri(A,i.TEXTURE_WRAP_S,Q[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Q[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Q[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Z[M.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Z[M.minFilter])):(i.texParameteri(A,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(A,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(M.wrapS!==Un||M.wrapT!==Un)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(A,i.TEXTURE_MAG_FILTER,D(M.magFilter)),i.texParameteri(A,i.TEXTURE_MIN_FILTER,D(M.minFilter)),M.minFilter!==sn&&M.minFilter!==Sn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ut[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let vt=t.get("EXT_texture_filter_anisotropic");if(M.magFilter===sn||M.minFilter!==ra&&M.minFilter!==er||M.type===fi&&t.has("OES_texture_float_linear")===!1||o===!1&&M.type===nr&&t.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||n.get(M).__currentAnisotropy)&&(i.texParameterf(A,vt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy)}}function st(A,M){let tt=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",L));let vt=M.source,Mt=f.get(vt);Mt===void 0&&(Mt={},f.set(vt,Mt));let ht=X(M);if(ht!==A.__cacheKey){Mt[ht]===void 0&&(Mt[ht]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,tt=!0),Mt[ht].usedTimes++;let Ot=Mt[A.__cacheKey];Ot!==void 0&&(Mt[A.__cacheKey].usedTimes--,Ot.usedTimes===0&&E(M)),A.__cacheKey=ht,A.__webglTexture=Mt[ht].texture}return tt}function q(A,M,tt){let vt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(vt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(vt=i.TEXTURE_3D);let Mt=st(A,M),ht=M.source;e.bindTexture(vt,A.__webglTexture,i.TEXTURE0+tt);let Ot=n.get(ht);if(ht.version!==Ot.__version||Mt===!0){e.activeTexture(i.TEXTURE0+tt);let Et=Se.getPrimaries(Se.workingColorSpace),It=M.colorSpace===wn?null:Se.getPrimaries(M.colorSpace),Lt=M.colorSpace===wn||Et===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let jt=d(M)&&g(M.image)===!1,St=y(M.image,jt,!1,s.maxTextureSize);St=zt(M,St);let re=g(St)||o,F=r.convert(M.format,M.colorSpace),yt=r.convert(M.type),kt=_(M.internalFormat,F,yt,M.colorSpace,M.isVideoTexture);J(vt,M,re);let Tt,Zt=M.mipmaps,oe=o&&M.isVideoTexture!==!0&&kt!==Oh,pe=Ot.__version===void 0||Mt===!0,le=P(M,St,re);if(M.isDepthTexture)kt=i.DEPTH_COMPONENT,o?M.type===fi?kt=i.DEPTH_COMPONENT32F:M.type===di?kt=i.DEPTH_COMPONENT24:M.type===Li?kt=i.DEPTH24_STENCIL8:kt=i.DEPTH_COMPONENT16:M.type===fi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===Di&&kt===i.DEPTH_COMPONENT&&M.type!==Rl&&M.type!==di&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=di,yt=r.convert(M.type)),M.format===ws&&kt===i.DEPTH_COMPONENT&&(kt=i.DEPTH_STENCIL,M.type!==Li&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=Li,yt=r.convert(M.type))),pe&&(oe?e.texStorage2D(i.TEXTURE_2D,1,kt,St.width,St.height):e.texImage2D(i.TEXTURE_2D,0,kt,St.width,St.height,0,F,yt,null));else if(M.isDataTexture)if(Zt.length>0&&re){oe&&pe&&e.texStorage2D(i.TEXTURE_2D,le,kt,Zt[0].width,Zt[0].height);for(let Ft=0,m=Zt.length;Ft<m;Ft++)Tt=Zt[Ft],oe?e.texSubImage2D(i.TEXTURE_2D,Ft,0,0,Tt.width,Tt.height,F,yt,Tt.data):e.texImage2D(i.TEXTURE_2D,Ft,kt,Tt.width,Tt.height,0,F,yt,Tt.data);M.generateMipmaps=!1}else oe?(pe&&e.texStorage2D(i.TEXTURE_2D,le,kt,St.width,St.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,St.width,St.height,F,yt,St.data)):e.texImage2D(i.TEXTURE_2D,0,kt,St.width,St.height,0,F,yt,St.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){oe&&pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,kt,Zt[0].width,Zt[0].height,St.depth);for(let Ft=0,m=Zt.length;Ft<m;Ft++)Tt=Zt[Ft],M.format!==Nn?F!==null?oe?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ft,0,0,0,Tt.width,Tt.height,St.depth,F,Tt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ft,kt,Tt.width,Tt.height,St.depth,0,Tt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ft,0,0,0,Tt.width,Tt.height,St.depth,F,yt,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ft,kt,Tt.width,Tt.height,St.depth,0,F,yt,Tt.data)}else{oe&&pe&&e.texStorage2D(i.TEXTURE_2D,le,kt,Zt[0].width,Zt[0].height);for(let Ft=0,m=Zt.length;Ft<m;Ft++)Tt=Zt[Ft],M.format!==Nn?F!==null?oe?e.compressedTexSubImage2D(i.TEXTURE_2D,Ft,0,0,Tt.width,Tt.height,F,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,Ft,kt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?e.texSubImage2D(i.TEXTURE_2D,Ft,0,0,Tt.width,Tt.height,F,yt,Tt.data):e.texImage2D(i.TEXTURE_2D,Ft,kt,Tt.width,Tt.height,0,F,yt,Tt.data)}else if(M.isDataArrayTexture)oe?(pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,kt,St.width,St.height,St.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,F,yt,St.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,St.width,St.height,St.depth,0,F,yt,St.data);else if(M.isData3DTexture)oe?(pe&&e.texStorage3D(i.TEXTURE_3D,le,kt,St.width,St.height,St.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,F,yt,St.data)):e.texImage3D(i.TEXTURE_3D,0,kt,St.width,St.height,St.depth,0,F,yt,St.data);else if(M.isFramebufferTexture){if(pe)if(oe)e.texStorage2D(i.TEXTURE_2D,le,kt,St.width,St.height);else{let Ft=St.width,m=St.height;for(let w=0;w<le;w++)e.texImage2D(i.TEXTURE_2D,w,kt,Ft,m,0,F,yt,null),Ft>>=1,m>>=1}}else if(Zt.length>0&&re){oe&&pe&&e.texStorage2D(i.TEXTURE_2D,le,kt,Zt[0].width,Zt[0].height);for(let Ft=0,m=Zt.length;Ft<m;Ft++)Tt=Zt[Ft],oe?e.texSubImage2D(i.TEXTURE_2D,Ft,0,0,F,yt,Tt):e.texImage2D(i.TEXTURE_2D,Ft,kt,F,yt,Tt);M.generateMipmaps=!1}else oe?(pe&&e.texStorage2D(i.TEXTURE_2D,le,kt,St.width,St.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,F,yt,St)):e.texImage2D(i.TEXTURE_2D,0,kt,F,yt,St);S(M,re)&&v(vt),Ot.__version=ht.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function _t(A,M,tt){if(M.image.length!==6)return;let vt=st(A,M),Mt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+tt);let ht=n.get(Mt);if(Mt.version!==ht.__version||vt===!0){e.activeTexture(i.TEXTURE0+tt);let Ot=Se.getPrimaries(Se.workingColorSpace),Et=M.colorSpace===wn?null:Se.getPrimaries(M.colorSpace),It=M.colorSpace===wn||Ot===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let Lt=M.isCompressedTexture||M.image[0].isCompressedTexture,jt=M.image[0]&&M.image[0].isDataTexture,St=[];for(let Ft=0;Ft<6;Ft++)!Lt&&!jt?St[Ft]=y(M.image[Ft],!1,!0,s.maxCubemapSize):St[Ft]=jt?M.image[Ft].image:M.image[Ft],St[Ft]=zt(M,St[Ft]);let re=St[0],F=g(re)||o,yt=r.convert(M.format,M.colorSpace),kt=r.convert(M.type),Tt=_(M.internalFormat,yt,kt,M.colorSpace),Zt=o&&M.isVideoTexture!==!0,oe=ht.__version===void 0||vt===!0,pe=P(M,re,F);J(i.TEXTURE_CUBE_MAP,M,F);let le;if(Lt){Zt&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Tt,re.width,re.height);for(let Ft=0;Ft<6;Ft++){le=St[Ft].mipmaps;for(let m=0;m<le.length;m++){let w=le[m];M.format!==Nn?yt!==null?Zt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,m,0,0,w.width,w.height,yt,w.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,m,Tt,w.width,w.height,0,w.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,m,0,0,w.width,w.height,yt,kt,w.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,m,Tt,w.width,w.height,0,yt,kt,w.data)}}}else{le=M.mipmaps,Zt&&oe&&(le.length>0&&pe++,e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Tt,St[0].width,St[0].height));for(let Ft=0;Ft<6;Ft++)if(jt){Zt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,St[Ft].width,St[Ft].height,yt,kt,St[Ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Tt,St[Ft].width,St[Ft].height,0,yt,kt,St[Ft].data);for(let m=0;m<le.length;m++){let T=le[m].image[Ft].image;Zt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,m+1,0,0,T.width,T.height,yt,kt,T.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,m+1,Tt,T.width,T.height,0,yt,kt,T.data)}}else{Zt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,yt,kt,St[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Tt,yt,kt,St[Ft]);for(let m=0;m<le.length;m++){let w=le[m];Zt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,m+1,0,0,yt,kt,w.image[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,m+1,Tt,yt,kt,w.image[Ft])}}}S(M,F)&&v(i.TEXTURE_CUBE_MAP),ht.__version=Mt.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function bt(A,M,tt,vt,Mt,ht){let Ot=r.convert(tt.format,tt.colorSpace),Et=r.convert(tt.type),It=_(tt.internalFormat,Ot,Et,tt.colorSpace);if(!n.get(M).__hasExternalTextures){let jt=Math.max(1,M.width>>ht),St=Math.max(1,M.height>>ht);Mt===i.TEXTURE_3D||Mt===i.TEXTURE_2D_ARRAY?e.texImage3D(Mt,ht,It,jt,St,M.depth,0,Ot,Et,null):e.texImage2D(Mt,ht,It,jt,St,0,Ot,Et,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),dt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,Mt,n.get(tt).__webglTexture,0,wt(M)):(Mt===i.TEXTURE_2D||Mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,vt,Mt,n.get(tt).__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(A,M,tt){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer&&!M.stencilBuffer){let vt=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(tt||dt(M)){let Mt=M.depthTexture;Mt&&Mt.isDepthTexture&&(Mt.type===fi?vt=i.DEPTH_COMPONENT32F:Mt.type===di&&(vt=i.DEPTH_COMPONENT24));let ht=wt(M);dt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,vt,M.width,M.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,vt,M.width,M.height)}else i.renderbufferStorage(i.RENDERBUFFER,vt,M.width,M.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,A)}else if(M.depthBuffer&&M.stencilBuffer){let vt=wt(M);tt&&dt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,i.DEPTH24_STENCIL8,M.width,M.height):dt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,i.DEPTH24_STENCIL8,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,A)}else{let vt=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let Mt=0;Mt<vt.length;Mt++){let ht=vt[Mt],Ot=r.convert(ht.format,ht.colorSpace),Et=r.convert(ht.type),It=_(ht.internalFormat,Ot,Et,ht.colorSpace),Lt=wt(M);tt&&dt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,It,M.width,M.height):dt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt,It,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,It,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),B(M.depthTexture,0);let vt=n.get(M.depthTexture).__webglTexture,Mt=wt(M);if(M.depthTexture.format===Di)dt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,vt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,vt,0);else if(M.depthTexture.format===ws)dt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,vt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,vt,0);else throw new Error("Unknown depthTexture format")}function Ut(A){let M=n.get(A),tt=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");Rt(M.__webglFramebuffer,A)}else if(tt){M.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[vt]),M.__webglDepthbuffer[vt]=i.createRenderbuffer(),Nt(M.__webglDepthbuffer[vt],A,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=i.createRenderbuffer(),Nt(M.__webglDepthbuffer,A,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(A,M,tt){let vt=n.get(A);M!==void 0&&bt(vt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),tt!==void 0&&Ut(A)}function O(A){let M=A.texture,tt=n.get(A),vt=n.get(M);A.addEventListener("dispose",W),A.isWebGLMultipleRenderTargets!==!0&&(vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture()),vt.__version=M.version,a.memory.textures++);let Mt=A.isWebGLCubeRenderTarget===!0,ht=A.isWebGLMultipleRenderTargets===!0,Ot=g(A)||o;if(Mt){tt.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(o&&M.mipmaps&&M.mipmaps.length>0){tt.__webglFramebuffer[Et]=[];for(let It=0;It<M.mipmaps.length;It++)tt.__webglFramebuffer[Et][It]=i.createFramebuffer()}else tt.__webglFramebuffer[Et]=i.createFramebuffer()}else{if(o&&M.mipmaps&&M.mipmaps.length>0){tt.__webglFramebuffer=[];for(let Et=0;Et<M.mipmaps.length;Et++)tt.__webglFramebuffer[Et]=i.createFramebuffer()}else tt.__webglFramebuffer=i.createFramebuffer();if(ht)if(s.drawBuffers){let Et=A.texture;for(let It=0,Lt=Et.length;It<Lt;It++){let jt=n.get(Et[It]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&A.samples>0&&dt(A)===!1){let Et=ht?M:[M];tt.__webglMultisampledFramebuffer=i.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let It=0;It<Et.length;It++){let Lt=Et[It];tt.__webglColorRenderbuffer[It]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,tt.__webglColorRenderbuffer[It]);let jt=r.convert(Lt.format,Lt.colorSpace),St=r.convert(Lt.type),re=_(Lt.internalFormat,jt,St,Lt.colorSpace,A.isXRRenderTarget===!0),F=wt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,F,re,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,tt.__webglColorRenderbuffer[It])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(tt.__webglDepthRenderbuffer=i.createRenderbuffer(),Nt(tt.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,vt.__webglTexture),J(i.TEXTURE_CUBE_MAP,M,Ot);for(let Et=0;Et<6;Et++)if(o&&M.mipmaps&&M.mipmaps.length>0)for(let It=0;It<M.mipmaps.length;It++)bt(tt.__webglFramebuffer[Et][It],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,It);else bt(tt.__webglFramebuffer[Et],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);S(M,Ot)&&v(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ht){let Et=A.texture;for(let It=0,Lt=Et.length;It<Lt;It++){let jt=Et[It],St=n.get(jt);e.bindTexture(i.TEXTURE_2D,St.__webglTexture),J(i.TEXTURE_2D,jt,Ot),bt(tt.__webglFramebuffer,A,jt,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,0),S(jt,Ot)&&v(i.TEXTURE_2D)}e.unbindTexture()}else{let Et=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(o?Et=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Et,vt.__webglTexture),J(Et,M,Ot),o&&M.mipmaps&&M.mipmaps.length>0)for(let It=0;It<M.mipmaps.length;It++)bt(tt.__webglFramebuffer[It],A,M,i.COLOR_ATTACHMENT0,Et,It);else bt(tt.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,Et,0);S(M,Ot)&&v(Et),e.unbindTexture()}A.depthBuffer&&Ut(A)}function Pt(A){let M=g(A)||o,tt=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let vt=0,Mt=tt.length;vt<Mt;vt++){let ht=tt[vt];if(S(ht,M)){let Ot=A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Et=n.get(ht).__webglTexture;e.bindTexture(Ot,Et),v(Ot),e.unbindTexture()}}}function ft(A){if(o&&A.samples>0&&dt(A)===!1){let M=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],tt=A.width,vt=A.height,Mt=i.COLOR_BUFFER_BIT,ht=[],Ot=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(A),It=A.isWebGLMultipleRenderTargets===!0;if(It)for(let Lt=0;Lt<M.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Lt=0;Lt<M.length;Lt++){ht.push(i.COLOR_ATTACHMENT0+Lt),A.depthBuffer&&ht.push(Ot);let jt=Et.__ignoreDepthValues!==void 0?Et.__ignoreDepthValues:!1;if(jt===!1&&(A.depthBuffer&&(Mt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&(Mt|=i.STENCIL_BUFFER_BIT)),It&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Lt]),jt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ot]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ot])),It){let St=n.get(M[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,St,0)}i.blitFramebuffer(0,0,tt,vt,0,0,tt,vt,Mt,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),It)for(let Lt=0;Lt<M.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Lt]);let jt=n.get(M[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}}function wt(A){return Math.min(s.maxSamples,A.samples)}function dt(A){let M=n.get(A);return o&&A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function $t(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function zt(A,M){let tt=A.colorSpace,vt=A.format,Mt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===Wa||tt!==ei&&tt!==wn&&(Se.getTransfer(tt)===Ae?o===!1?t.has("EXT_sRGB")===!0&&vt===Nn?(A.format=Wa,A.minFilter=Sn,A.generateMipmaps=!1):M=mo.sRGBToLinear(M):(vt!==Nn||Mt!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),M}this.allocateTextureUnit=R,this.resetTextureUnits=it,this.setTexture2D=B,this.setTexture2DArray=G,this.setTexture3D=K,this.setTextureCube=$,this.rebindTextures=Kt,this.setupRenderTarget=O,this.updateRenderTargetMipmap=Pt,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=dt}function z0(i,t,e){let n=e.isWebGL2;function s(r,a=wn){let o,l=Se.getTransfer(a);if(r===gi)return i.UNSIGNED_BYTE;if(r===Ih)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Lh)return i.UNSIGNED_SHORT_5_5_5_1;if(r===_d)return i.BYTE;if(r===yd)return i.SHORT;if(r===Rl)return i.UNSIGNED_SHORT;if(r===Ph)return i.INT;if(r===di)return i.UNSIGNED_INT;if(r===fi)return i.FLOAT;if(r===nr)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===bd)return i.ALPHA;if(r===Nn)return i.RGBA;if(r===Md)return i.LUMINANCE;if(r===Sd)return i.LUMINANCE_ALPHA;if(r===Di)return i.DEPTH_COMPONENT;if(r===ws)return i.DEPTH_STENCIL;if(r===Wa)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===wd)return i.RED;if(r===Dh)return i.RED_INTEGER;if(r===Ed)return i.RG;if(r===Uh)return i.RG_INTEGER;if(r===Nh)return i.RGBA_INTEGER;if(r===oa||r===aa||r===la||r===ca)if(l===Ae)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===oa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===aa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===la)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ca)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===oa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===aa)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===la)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ca)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===nc||r===ic||r===sc||r===rc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===nc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ic)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===sc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===rc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Oh)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===oc||r===ac)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===oc)return l===Ae?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===ac)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===lc||r===cc||r===hc||r===uc||r===dc||r===fc||r===pc||r===mc||r===gc||r===xc||r===vc||r===_c||r===yc||r===bc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===lc)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===cc)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===hc)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===uc)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===dc)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===fc)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===pc)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===mc)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===gc)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===xc)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===vc)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===_c)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===yc)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===bc)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ha||r===Mc||r===Sc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===ha)return l===Ae?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Mc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Sc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ad||r===wc||r===Ec||r===Ac)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===ha)return o.COMPRESSED_RED_RGTC1_EXT;if(r===wc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ec)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ac)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Li?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var sl=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},xn=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},H0={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),d=this._getHandJoint(c,y);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,x=.005;c.inputState.pinching&&f>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(H0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},rl=class extends Wn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,x=null,y=e.getContextAttributes(),g=null,d=null,S=[],v=[],_=new Dt,P=null,D=new Qe;D.layers.enable(1),D.viewport=new Le;let L=new Qe;L.layers.enable(2),L.viewport=new Le;let W=[D,L],b=new sl;b.layers.enable(1),b.layers.enable(2);let E=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let st=S[J];return st===void 0&&(st=new Js,S[J]=st),st.getTargetRaySpace()},this.getControllerGrip=function(J){let st=S[J];return st===void 0&&(st=new Js,S[J]=st),st.getGripSpace()},this.getHand=function(J){let st=S[J];return st===void 0&&(st=new Js,S[J]=st),st.getHandSpace()};function k(J){let st=v.indexOf(J.inputSource);if(st===-1)return;let q=S[st];q!==void 0&&(q.update(J.inputSource,J.frame,c||a),q.dispatchEvent({type:J.type,data:J.inputSource}))}function it(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",it),s.removeEventListener("inputsourceschange",R);for(let J=0;J<S.length;J++){let st=v[J];st!==null&&(v[J]=null,S[J].disconnect(st))}E=null,U=null,t.setRenderTarget(g),p=null,f=null,u=null,s=null,d=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",it),s.addEventListener("inputsourceschange",R),y.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(_),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let st={antialias:s.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new ni(p.framebufferWidth,p.framebufferHeight,{format:Nn,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let st=null,q=null,_t=null;y.depth&&(_t=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=y.stencil?ws:Di,q=y.stencil?Li:di);let bt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),d=new ni(f.textureWidth,f.textureHeight,{format:Nn,type:gi,depthTexture:new wo(f.textureWidth,f.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0});let Nt=t.properties.get(d);Nt.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ut.setContext(s),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function R(J){for(let st=0;st<J.removed.length;st++){let q=J.removed[st],_t=v.indexOf(q);_t>=0&&(v[_t]=null,S[_t].disconnect(q))}for(let st=0;st<J.added.length;st++){let q=J.added[st],_t=v.indexOf(q);if(_t===-1){for(let Nt=0;Nt<S.length;Nt++)if(Nt>=v.length){v.push(q),_t=Nt;break}else if(v[Nt]===null){v[Nt]=q,_t=Nt;break}if(_t===-1)break}let bt=S[_t];bt&&bt.connect(q)}}let X=new Y,B=new Y;function G(J,st,q){X.setFromMatrixPosition(st.matrixWorld),B.setFromMatrixPosition(q.matrixWorld);let _t=X.distanceTo(B),bt=st.projectionMatrix.elements,Nt=q.projectionMatrix.elements,Rt=bt[14]/(bt[10]-1),Ut=bt[14]/(bt[10]+1),Kt=(bt[9]+1)/bt[5],O=(bt[9]-1)/bt[5],Pt=(bt[8]-1)/bt[0],ft=(Nt[8]+1)/Nt[0],wt=Rt*Pt,dt=Rt*ft,$t=_t/(-Pt+ft),zt=$t*-Pt;st.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(zt),J.translateZ($t),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert();let A=Rt+$t,M=Ut+$t,tt=wt-zt,vt=dt+(_t-zt),Mt=Kt*Ut/M*A,ht=O*Ut/M*A;J.projectionMatrix.makePerspective(tt,vt,Mt,ht,A,M),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}function K(J,st){st===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(st.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;b.near=L.near=D.near=J.near,b.far=L.far=D.far=J.far,(E!==b.near||U!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),E=b.near,U=b.far);let st=J.parent,q=b.cameras;K(b,st);for(let _t=0;_t<q.length;_t++)K(q[_t],st);q.length===2?G(b,D,L):b.projectionMatrix.copy(D.projectionMatrix),$(J,b,st)};function $(J,st,q){q===null?J.matrix.copy(st.matrixWorld):(J.matrix.copy(q.matrixWorld),J.matrix.invert(),J.matrix.multiply(st.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(st.projectionMatrix),J.projectionMatrixInverse.copy(st.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ir*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)};let Q=null;function Z(J,st){if(h=st.getViewerPose(c||a),x=st,h!==null){let q=h.views;p!==null&&(t.setRenderTargetFramebuffer(d,p.framebuffer),t.setRenderTarget(d));let _t=!1;q.length!==b.cameras.length&&(b.cameras.length=0,_t=!0);for(let bt=0;bt<q.length;bt++){let Nt=q[bt],Rt=null;if(p!==null)Rt=p.getViewport(Nt);else{let Kt=u.getViewSubImage(f,Nt);Rt=Kt.viewport,bt===0&&(t.setRenderTargetTextures(d,Kt.colorTexture,f.ignoreDepthValues?void 0:Kt.depthStencilTexture),t.setRenderTarget(d))}let Ut=W[bt];Ut===void 0&&(Ut=new Qe,Ut.layers.enable(bt),Ut.viewport=new Le,W[bt]=Ut),Ut.matrix.fromArray(Nt.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(Nt.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),bt===0&&(b.matrix.copy(Ut.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),_t===!0&&b.cameras.push(Ut)}}for(let q=0;q<S.length;q++){let _t=v[q],bt=S[q];_t!==null&&bt!==void 0&&bt.update(_t,st,c||a)}Q&&Q(J,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),x=null}let ut=new Wh;ut.setAnimationLoop(Z),this.setAnimationLoop=function(J){Q=J},this.dispose=function(){}}};function G0(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,Vh(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,S,v,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),u(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d)):d.isMeshStandardMaterial?(r(g,d),f(g,d),d.isMeshPhysicalMaterial&&p(g,d,_)):d.isMeshMatcapMaterial?(r(g,d),x(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),y(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,S,v):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===We&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===We&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let S=t.get(d).envMap;if(S&&(g.envMap.value=S,g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap){g.lightMap.value=d.lightMap;let v=i._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=d.lightMapIntensity*v,e(d.lightMap,g.lightMapTransform)}d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,S,v){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*S,g.scale.value=v*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),t.get(d).envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,S){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===We&&g.clearcoatNormalScale.value.negate())),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,d){d.matcap&&(g.matcap.value=d.matcap)}function y(g,d){let S=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function V0(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(S,v){let _=v.program;n.uniformBlockBinding(S,_)}function c(S,v){let _=s[S.id];_===void 0&&(x(S),_=h(S),s[S.id]=_,S.addEventListener("dispose",g));let P=v.program;n.updateUBOMapping(S,P);let D=t.render.frame;r[S.id]!==D&&(f(S),r[S.id]=D)}function h(S){let v=u();S.__bindingPointIndex=v;let _=i.createBuffer(),P=S.__size,D=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,P,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let v=s[S.id],_=S.uniforms,P=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let D=0,L=_.length;D<L;D++){let W=Array.isArray(_[D])?_[D]:[_[D]];for(let b=0,E=W.length;b<E;b++){let U=W[b];if(p(U,D,b,P)===!0){let k=U.__offset,it=Array.isArray(U.value)?U.value:[U.value],R=0;for(let X=0;X<it.length;X++){let B=it[X],G=y(B);typeof B=="number"||typeof B=="boolean"?(U.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,k+R,U.__data)):B.isMatrix3?(U.__data[0]=B.elements[0],U.__data[1]=B.elements[1],U.__data[2]=B.elements[2],U.__data[3]=0,U.__data[4]=B.elements[3],U.__data[5]=B.elements[4],U.__data[6]=B.elements[5],U.__data[7]=0,U.__data[8]=B.elements[6],U.__data[9]=B.elements[7],U.__data[10]=B.elements[8],U.__data[11]=0):(B.toArray(U.__data,R),R+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,v,_,P){let D=S.value,L=v+"_"+_;if(P[L]===void 0)return typeof D=="number"||typeof D=="boolean"?P[L]=D:P[L]=D.clone(),!0;{let W=P[L];if(typeof D=="number"||typeof D=="boolean"){if(W!==D)return P[L]=D,!0}else if(W.equals(D)===!1)return W.copy(D),!0}return!1}function x(S){let v=S.uniforms,_=0,P=16;for(let L=0,W=v.length;L<W;L++){let b=Array.isArray(v[L])?v[L]:[v[L]];for(let E=0,U=b.length;E<U;E++){let k=b[E],it=Array.isArray(k.value)?k.value:[k.value];for(let R=0,X=it.length;R<X;R++){let B=it[R],G=y(B),K=_%P;K!==0&&P-K<G.boundary&&(_+=P-K),k.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=G.storage}}}let D=_%P;return D>0&&(_+=P-D),S.__size=_,S.__cache={},this}function y(S){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function g(S){let v=S.target;v.removeEventListener("dispose",g);let _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var or=class{constructor(t={}){let{canvas:e=Jd(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=a;let p=new Uint32Array(4),x=new Int32Array(4),y=null,g=null,d=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Be,this._useLegacyLights=!1,this.toneMapping=mi,this.toneMappingExposure=1;let v=this,_=!1,P=0,D=0,L=null,W=-1,b=null,E=new Le,U=new Le,k=null,it=new ce(0),R=0,X=e.width,B=e.height,G=1,K=null,$=null,Q=new Le(0,0,X,B),Z=new Le(0,0,X,B),ut=!1,J=new rr,st=!1,q=!1,_t=null,bt=new Te,Nt=new Dt,Rt=new Y,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Kt(){return L===null?G:1}let O=n;function Pt(C,nt){for(let at=0;at<C.length;at++){let lt=C[at],ot=e.getContext(lt,nt);if(ot!==null)return ot}return null}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",m,!1),e.addEventListener("webglcontextcreationerror",w,!1),O===null){let nt=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&nt.shift(),O=Pt(nt,C),O===null)throw Pt(nt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&O instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),O.getShaderPrecisionFormat===void 0&&(O.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ft,wt,dt,$t,zt,A,M,tt,vt,Mt,ht,Ot,Et,It,Lt,jt,St,re,F,yt,kt,Tt,Zt,oe;function pe(){ft=new lg(O),wt=new ng(O,ft,t),ft.init(wt),Tt=new z0(O,ft,wt),dt=new F0(O,ft,wt),$t=new ug(O),zt=new A0,A=new B0(O,ft,dt,zt,wt,Tt,$t),M=new sg(v),tt=new ag(v),vt=new _f(O,wt),Zt=new tg(O,ft,vt,wt),Mt=new cg(O,vt,$t,Zt),ht=new mg(O,Mt,vt,$t),F=new pg(O,wt,A),jt=new ig(zt),Ot=new E0(v,M,tt,ft,wt,Zt,jt),Et=new G0(v,zt),It=new R0,Lt=new U0(ft,wt),re=new Qm(v,M,tt,dt,ht,f,l),St=new k0(v,ht,wt),oe=new V0(O,$t,wt,dt),yt=new eg(O,ft,$t,wt),kt=new hg(O,ft,$t,wt),$t.programs=Ot.programs,v.capabilities=wt,v.extensions=ft,v.properties=zt,v.renderLists=It,v.shadowMap=St,v.state=dt,v.info=$t}pe();let le=new rl(v,O);this.xr=le,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let C=ft.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ft.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(C){C!==void 0&&(G=C,this.setSize(X,B,!1))},this.getSize=function(C){return C.set(X,B)},this.setSize=function(C,nt,at=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=C,B=nt,e.width=Math.floor(C*G),e.height=Math.floor(nt*G),at===!0&&(e.style.width=C+"px",e.style.height=nt+"px"),this.setViewport(0,0,C,nt)},this.getDrawingBufferSize=function(C){return C.set(X*G,B*G).floor()},this.setDrawingBufferSize=function(C,nt,at){X=C,B=nt,G=at,e.width=Math.floor(C*at),e.height=Math.floor(nt*at),this.setViewport(0,0,C,nt)},this.getCurrentViewport=function(C){return C.copy(E)},this.getViewport=function(C){return C.copy(Q)},this.setViewport=function(C,nt,at,lt){C.isVector4?Q.set(C.x,C.y,C.z,C.w):Q.set(C,nt,at,lt),dt.viewport(E.copy(Q).multiplyScalar(G).floor())},this.getScissor=function(C){return C.copy(Z)},this.setScissor=function(C,nt,at,lt){C.isVector4?Z.set(C.x,C.y,C.z,C.w):Z.set(C,nt,at,lt),dt.scissor(U.copy(Z).multiplyScalar(G).floor())},this.getScissorTest=function(){return ut},this.setScissorTest=function(C){dt.setScissorTest(ut=C)},this.setOpaqueSort=function(C){K=C},this.setTransparentSort=function(C){$=C},this.getClearColor=function(C){return C.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor.apply(re,arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha.apply(re,arguments)},this.clear=function(C=!0,nt=!0,at=!0){let lt=0;if(C){let ot=!1;if(L!==null){let Xt=L.texture.format;ot=Xt===Nh||Xt===Uh||Xt===Dh}if(ot){let Xt=L.texture.type,te=Xt===gi||Xt===di||Xt===Rl||Xt===Li||Xt===Ih||Xt===Lh,ie=re.getClearColor(),I=re.getClearAlpha(),H=ie.r,z=ie.g,V=ie.b;te?(p[0]=H,p[1]=z,p[2]=V,p[3]=I,O.clearBufferuiv(O.COLOR,0,p)):(x[0]=H,x[1]=z,x[2]=V,x[3]=I,O.clearBufferiv(O.COLOR,0,x))}else lt|=O.COLOR_BUFFER_BIT}nt&&(lt|=O.DEPTH_BUFFER_BIT),at&&(lt|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",m,!1),e.removeEventListener("webglcontextcreationerror",w,!1),It.dispose(),Lt.dispose(),zt.dispose(),M.dispose(),tt.dispose(),ht.dispose(),Zt.dispose(),oe.dispose(),Ot.dispose(),le.dispose(),le.removeEventListener("sessionstart",Ht),le.removeEventListener("sessionend",ne),_t&&(_t.dispose(),_t=null),Yt.stop()};function Ft(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function m(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let C=$t.autoReset,nt=St.enabled,at=St.autoUpdate,lt=St.needsUpdate,ot=St.type;pe(),$t.autoReset=C,St.enabled=nt,St.autoUpdate=at,St.needsUpdate=lt,St.type=ot}function w(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function T(C){let nt=C.target;nt.removeEventListener("dispose",T),N(nt)}function N(C){et(C),zt.remove(C)}function et(C){let nt=zt.get(C).programs;nt!==void 0&&(nt.forEach(function(at){Ot.releaseProgram(at)}),C.isShaderMaterial&&Ot.releaseShaderCache(C))}this.renderBufferDirect=function(C,nt,at,lt,ot,Xt){nt===null&&(nt=Ut);let te=ot.isMesh&&ot.matrixWorld.determinant()<0,ie=na(C,nt,at,lt,ot);dt.setMaterial(lt,te);let I=at.index,H=1;if(lt.wireframe===!0){if(I=Mt.getWireframeAttribute(at),I===void 0)return;H=2}let z=at.drawRange,V=at.attributes.position,j=z.start*H,pt=(z.start+z.count)*H;Xt!==null&&(j=Math.max(j,Xt.start*H),pt=Math.min(pt,(Xt.start+Xt.count)*H)),I!==null?(j=Math.max(j,0),pt=Math.min(pt,I.count)):V!=null&&(j=Math.max(j,0),pt=Math.min(pt,V.count));let rt=pt-j;if(rt<0||rt===1/0)return;Zt.setup(ot,lt,ie,at,I);let Bt,Ct=yt;if(I!==null&&(Bt=vt.get(I),Ct=kt,Ct.setIndex(Bt)),ot.isMesh)lt.wireframe===!0?(dt.setLineWidth(lt.wireframeLinewidth*Kt()),Ct.setMode(O.LINES)):Ct.setMode(O.TRIANGLES);else if(ot.isLine){let At=lt.linewidth;At===void 0&&(At=1),dt.setLineWidth(At*Kt()),ot.isLineSegments?Ct.setMode(O.LINES):ot.isLineLoop?Ct.setMode(O.LINE_LOOP):Ct.setMode(O.LINE_STRIP)}else ot.isPoints?Ct.setMode(O.POINTS):ot.isSprite&&Ct.setMode(O.TRIANGLES);if(ot.isBatchedMesh)Ct.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else if(ot.isInstancedMesh)Ct.renderInstances(j,rt,ot.count);else if(at.isInstancedBufferGeometry){let At=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,fe=Math.min(at.instanceCount,At);Ct.renderInstances(j,rt,fe)}else Ct.render(j,rt)};function xt(C,nt,at){C.transparent===!0&&C.side===gn&&C.forceSinglePass===!1?(C.side=We,C.needsUpdate=!0,si(C,nt,at),C.side=xi,C.needsUpdate=!0,si(C,nt,at),C.side=gn):si(C,nt,at)}this.compile=function(C,nt,at=null){at===null&&(at=C),g=Lt.get(at),g.init(),S.push(g),at.traverseVisible(function(ot){ot.isLight&&ot.layers.test(nt.layers)&&(g.pushLight(ot),ot.castShadow&&g.pushShadow(ot))}),C!==at&&C.traverseVisible(function(ot){ot.isLight&&ot.layers.test(nt.layers)&&(g.pushLight(ot),ot.castShadow&&g.pushShadow(ot))}),g.setupLights(v._useLegacyLights);let lt=new Set;return C.traverse(function(ot){let Xt=ot.material;if(Xt)if(Array.isArray(Xt))for(let te=0;te<Xt.length;te++){let ie=Xt[te];xt(ie,at,ot),lt.add(ie)}else xt(Xt,at,ot),lt.add(Xt)}),S.pop(),g=null,lt},this.compileAsync=function(C,nt,at=null){let lt=this.compile(C,nt,at);return new Promise(ot=>{function Xt(){if(lt.forEach(function(te){zt.get(te).currentProgram.isReady()&&lt.delete(te)}),lt.size===0){ot(C);return}setTimeout(Xt,10)}ft.get("KHR_parallel_shader_compile")!==null?Xt():setTimeout(Xt,10)})};let mt=null;function Wt(C){mt&&mt(C)}function Ht(){Yt.stop()}function ne(){Yt.start()}let Yt=new Wh;Yt.setAnimationLoop(Wt),typeof self<"u"&&Yt.setContext(self),this.setAnimationLoop=function(C){mt=C,le.setAnimationLoop(C),C===null?Yt.stop():Yt.start()},le.addEventListener("sessionstart",Ht),le.addEventListener("sessionend",ne),this.render=function(C,nt){if(nt!==void 0&&nt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),nt.parent===null&&nt.matrixWorldAutoUpdate===!0&&nt.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(nt),nt=le.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,nt,L),g=Lt.get(C,S.length),g.init(),S.push(g),bt.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),J.setFromProjectionMatrix(bt),q=this.localClippingEnabled,st=jt.init(this.clippingPlanes,q),y=It.get(C,d.length),y.init(),d.push(y),Ee(C,nt,0,v.sortObjects),y.finish(),v.sortObjects===!0&&y.sort(K,$),this.info.render.frame++,st===!0&&jt.beginShadows();let at=g.state.shadowsArray;if(St.render(at,C,nt),st===!0&&jt.endShadows(),this.info.autoReset===!0&&this.info.reset(),re.render(y,C),g.setupLights(v._useLegacyLights),nt.isArrayCamera){let lt=nt.cameras;for(let ot=0,Xt=lt.length;ot<Xt;ot++){let te=lt[ot];un(y,C,te,te.viewport)}}else un(y,C,nt);L!==null&&(A.updateMultisampleRenderTarget(L),A.updateRenderTargetMipmap(L)),C.isScene===!0&&C.onAfterRender(v,C,nt),Zt.resetDefaultState(),W=-1,b=null,S.pop(),S.length>0?g=S[S.length-1]:g=null,d.pop(),d.length>0?y=d[d.length-1]:y=null};function Ee(C,nt,at,lt){if(C.visible===!1)return;if(C.layers.test(nt.layers)){if(C.isGroup)at=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(nt);else if(C.isLight)g.pushLight(C),C.castShadow&&g.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||J.intersectsSprite(C)){lt&&Rt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(bt);let te=ht.update(C),ie=C.material;ie.visible&&y.push(C,te,ie,at,Rt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||J.intersectsObject(C))){let te=ht.update(C),ie=C.material;if(lt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Rt.copy(C.boundingSphere.center)):(te.boundingSphere===null&&te.computeBoundingSphere(),Rt.copy(te.boundingSphere.center)),Rt.applyMatrix4(C.matrixWorld).applyMatrix4(bt)),Array.isArray(ie)){let I=te.groups;for(let H=0,z=I.length;H<z;H++){let V=I[H],j=ie[V.materialIndex];j&&j.visible&&y.push(C,te,j,at,Rt.z,V)}}else ie.visible&&y.push(C,te,ie,at,Rt.z,null)}}let Xt=C.children;for(let te=0,ie=Xt.length;te<ie;te++)Ee(Xt[te],nt,at,lt)}function un(C,nt,at,lt){let ot=C.opaque,Xt=C.transmissive,te=C.transparent;g.setupLightsView(at),st===!0&&jt.setGlobalState(v.clippingPlanes,at),Xt.length>0&&bn(ot,Xt,nt,at),lt&&dt.viewport(E.copy(lt)),ot.length>0&&xe(ot,nt,at),Xt.length>0&&xe(Xt,nt,at),te.length>0&&xe(te,nt,at),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function bn(C,nt,at,lt){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;let Xt=wt.isWebGL2;_t===null&&(_t=new ni(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")?nr:gi,minFilter:er,samples:Xt?4:0})),v.getDrawingBufferSize(Nt),Xt?_t.setSize(Nt.x,Nt.y):_t.setSize(fo(Nt.x),fo(Nt.y));let te=v.getRenderTarget();v.setRenderTarget(_t),v.getClearColor(it),R=v.getClearAlpha(),R<1&&v.setClearColor(16777215,.5),v.clear();let ie=v.toneMapping;v.toneMapping=mi,xe(C,at,lt),A.updateMultisampleRenderTarget(_t),A.updateRenderTargetMipmap(_t);let I=!1;for(let H=0,z=nt.length;H<z;H++){let V=nt[H],j=V.object,pt=V.geometry,rt=V.material,Bt=V.group;if(rt.side===gn&&j.layers.test(lt.layers)){let Ct=rt.side;rt.side=We,rt.needsUpdate=!0,tn(j,at,lt,pt,rt,Bt),rt.side=Ct,rt.needsUpdate=!0,I=!0}}I===!0&&(A.updateMultisampleRenderTarget(_t),A.updateRenderTargetMipmap(_t)),v.setRenderTarget(te),v.setClearColor(it,R),v.toneMapping=ie}function xe(C,nt,at){let lt=nt.isScene===!0?nt.overrideMaterial:null;for(let ot=0,Xt=C.length;ot<Xt;ot++){let te=C[ot],ie=te.object,I=te.geometry,H=lt===null?te.material:lt,z=te.group;ie.layers.test(at.layers)&&tn(ie,nt,at,I,H,z)}}function tn(C,nt,at,lt,ot,Xt){C.onBeforeRender(v,nt,at,lt,ot,Xt),C.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ot.onBeforeRender(v,nt,at,lt,C,Xt),ot.transparent===!0&&ot.side===gn&&ot.forceSinglePass===!1?(ot.side=We,ot.needsUpdate=!0,v.renderBufferDirect(at,nt,lt,ot,C,Xt),ot.side=xi,ot.needsUpdate=!0,v.renderBufferDirect(at,nt,lt,ot,C,Xt),ot.side=gn):v.renderBufferDirect(at,nt,lt,ot,C,Xt),C.onAfterRender(v,nt,at,lt,ot,Xt)}function si(C,nt,at){nt.isScene!==!0&&(nt=Ut);let lt=zt.get(C),ot=g.state.lights,Xt=g.state.shadowsArray,te=ot.state.version,ie=Ot.getParameters(C,ot.state,Xt,nt,at),I=Ot.getProgramCacheKey(ie),H=lt.programs;lt.environment=C.isMeshStandardMaterial?nt.environment:null,lt.fog=nt.fog,lt.envMap=(C.isMeshStandardMaterial?tt:M).get(C.envMap||lt.environment),H===void 0&&(C.addEventListener("dispose",T),H=new Map,lt.programs=H);let z=H.get(I);if(z!==void 0){if(lt.currentProgram===z&&lt.lightsStateVersion===te)return Tr(C,ie),z}else ie.uniforms=Ot.getUniforms(C),C.onBuild(at,ie,v),C.onBeforeCompile(ie,v),z=Ot.acquireProgram(ie,I),H.set(I,z),lt.uniforms=ie.uniforms;let V=lt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(V.clippingPlanes=jt.uniform),Tr(C,ie),lt.needsLights=Hn(C),lt.lightsStateVersion=te,lt.needsLights&&(V.ambientLightColor.value=ot.state.ambient,V.lightProbe.value=ot.state.probe,V.directionalLights.value=ot.state.directional,V.directionalLightShadows.value=ot.state.directionalShadow,V.spotLights.value=ot.state.spot,V.spotLightShadows.value=ot.state.spotShadow,V.rectAreaLights.value=ot.state.rectArea,V.ltc_1.value=ot.state.rectAreaLTC1,V.ltc_2.value=ot.state.rectAreaLTC2,V.pointLights.value=ot.state.point,V.pointLightShadows.value=ot.state.pointShadow,V.hemisphereLights.value=ot.state.hemi,V.directionalShadowMap.value=ot.state.directionalShadowMap,V.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,V.spotShadowMap.value=ot.state.spotShadowMap,V.spotLightMatrix.value=ot.state.spotLightMatrix,V.spotLightMap.value=ot.state.spotLightMap,V.pointShadowMap.value=ot.state.pointShadowMap,V.pointShadowMatrix.value=ot.state.pointShadowMatrix),lt.currentProgram=z,lt.uniformsList=null,z}function Zi(C){if(C.uniformsList===null){let nt=C.currentProgram.getUniforms();C.uniformsList=bs.seqWithValue(nt.seq,C.uniforms)}return C.uniformsList}function Tr(C,nt){let at=zt.get(C);at.outputColorSpace=nt.outputColorSpace,at.batching=nt.batching,at.instancing=nt.instancing,at.instancingColor=nt.instancingColor,at.skinning=nt.skinning,at.morphTargets=nt.morphTargets,at.morphNormals=nt.morphNormals,at.morphColors=nt.morphColors,at.morphTargetsCount=nt.morphTargetsCount,at.numClippingPlanes=nt.numClippingPlanes,at.numIntersection=nt.numClipIntersection,at.vertexAlphas=nt.vertexAlphas,at.vertexTangents=nt.vertexTangents,at.toneMapping=nt.toneMapping}function na(C,nt,at,lt,ot){nt.isScene!==!0&&(nt=Ut),A.resetTextureUnits();let Xt=nt.fog,te=lt.isMeshStandardMaterial?nt.environment:null,ie=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ei,I=(lt.isMeshStandardMaterial?tt:M).get(lt.envMap||te),H=lt.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,z=!!at.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),V=!!at.morphAttributes.position,j=!!at.morphAttributes.normal,pt=!!at.morphAttributes.color,rt=mi;lt.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(rt=v.toneMapping);let Bt=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Ct=Bt!==void 0?Bt.length:0,At=zt.get(lt),fe=g.state.lights;if(st===!0&&(q===!0||C!==b)){let ee=C===b&&lt.id===W;jt.setState(lt,C,ee)}let Jt=!1;lt.version===At.__version?(At.needsLights&&At.lightsStateVersion!==fe.state.version||At.outputColorSpace!==ie||ot.isBatchedMesh&&At.batching===!1||!ot.isBatchedMesh&&At.batching===!0||ot.isInstancedMesh&&At.instancing===!1||!ot.isInstancedMesh&&At.instancing===!0||ot.isSkinnedMesh&&At.skinning===!1||!ot.isSkinnedMesh&&At.skinning===!0||ot.isInstancedMesh&&At.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&At.instancingColor===!1&&ot.instanceColor!==null||At.envMap!==I||lt.fog===!0&&At.fog!==Xt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==jt.numPlanes||At.numIntersection!==jt.numIntersection)||At.vertexAlphas!==H||At.vertexTangents!==z||At.morphTargets!==V||At.morphNormals!==j||At.morphColors!==pt||At.toneMapping!==rt||wt.isWebGL2===!0&&At.morphTargetsCount!==Ct)&&(Jt=!0):(Jt=!0,At.__version=lt.version);let Re=At.currentProgram;Jt===!0&&(Re=si(lt,nt,ot));let ue=!1,an=!1,Ze=!1,me=Re.getUniforms(),dn=At.uniforms;if(dt.useProgram(Re.program)&&(ue=!0,an=!0,Ze=!0),lt.id!==W&&(W=lt.id,an=!0),ue||b!==C){me.setValue(O,"projectionMatrix",C.projectionMatrix),me.setValue(O,"viewMatrix",C.matrixWorldInverse);let ee=me.map.cameraPosition;ee!==void 0&&ee.setValue(O,Rt.setFromMatrixPosition(C.matrixWorld)),wt.logarithmicDepthBuffer&&me.setValue(O,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&me.setValue(O,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,an=!0,Ze=!0)}if(ot.isSkinnedMesh){me.setOptional(O,ot,"bindMatrix"),me.setOptional(O,ot,"bindMatrixInverse");let ee=ot.skeleton;ee&&(wt.floatVertexTextures?(ee.boneTexture===null&&ee.computeBoneTexture(),me.setValue(O,"boneTexture",ee.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ot.isBatchedMesh&&(me.setOptional(O,ot,"batchingTexture"),me.setValue(O,"batchingTexture",ot._matricesTexture,A));let Si=at.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0&&wt.isWebGL2===!0)&&F.update(ot,at,Re),(an||At.receiveShadow!==ot.receiveShadow)&&(At.receiveShadow=ot.receiveShadow,me.setValue(O,"receiveShadow",ot.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(dn.envMap.value=I,dn.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1),an&&(me.setValue(O,"toneMappingExposure",v.toneMappingExposure),At.needsLights&&ri(dn,Ze),Xt&&lt.fog===!0&&Et.refreshFogUniforms(dn,Xt),Et.refreshMaterialUniforms(dn,lt,G,B,_t),bs.upload(O,Zi(At),dn,A)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(bs.upload(O,Zi(At),dn,A),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&me.setValue(O,"center",ot.center),me.setValue(O,"modelViewMatrix",ot.modelViewMatrix),me.setValue(O,"normalMatrix",ot.normalMatrix),me.setValue(O,"modelMatrix",ot.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){let ee=lt.uniformsGroups;for(let _e=0,De=ee.length;_e<De;_e++)if(wt.isWebGL2){let Ce=ee[_e];oe.update(Ce,Re),oe.bind(Ce,Re)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Re}function ri(C,nt){C.ambientLightColor.needsUpdate=nt,C.lightProbe.needsUpdate=nt,C.directionalLights.needsUpdate=nt,C.directionalLightShadows.needsUpdate=nt,C.pointLights.needsUpdate=nt,C.pointLightShadows.needsUpdate=nt,C.spotLights.needsUpdate=nt,C.spotLightShadows.needsUpdate=nt,C.rectAreaLights.needsUpdate=nt,C.hemisphereLights.needsUpdate=nt}function Hn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(C,nt,at){zt.get(C.texture).__webglTexture=nt,zt.get(C.depthTexture).__webglTexture=at;let lt=zt.get(C);lt.__hasExternalTextures=!0,lt.__hasExternalTextures&&(lt.__autoAllocateDepthBuffer=at===void 0,lt.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),lt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,nt){let at=zt.get(C);at.__webglFramebuffer=nt,at.__useDefaultFramebuffer=nt===void 0},this.setRenderTarget=function(C,nt=0,at=0){L=C,P=nt,D=at;let lt=!0,ot=null,Xt=!1,te=!1;if(C){let I=zt.get(C);I.__useDefaultFramebuffer!==void 0?(dt.bindFramebuffer(O.FRAMEBUFFER,null),lt=!1):I.__webglFramebuffer===void 0?A.setupRenderTarget(C):I.__hasExternalTextures&&A.rebindTextures(C,zt.get(C.texture).__webglTexture,zt.get(C.depthTexture).__webglTexture);let H=C.texture;(H.isData3DTexture||H.isDataArrayTexture||H.isCompressedArrayTexture)&&(te=!0);let z=zt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(z[nt])?ot=z[nt][at]:ot=z[nt],Xt=!0):wt.isWebGL2&&C.samples>0&&A.useMultisampledRTT(C)===!1?ot=zt.get(C).__webglMultisampledFramebuffer:Array.isArray(z)?ot=z[at]:ot=z,E.copy(C.viewport),U.copy(C.scissor),k=C.scissorTest}else E.copy(Q).multiplyScalar(G).floor(),U.copy(Z).multiplyScalar(G).floor(),k=ut;if(dt.bindFramebuffer(O.FRAMEBUFFER,ot)&&wt.drawBuffers&&lt&&dt.drawBuffers(C,ot),dt.viewport(E),dt.scissor(U),dt.setScissorTest(k),Xt){let I=zt.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+nt,I.__webglTexture,at)}else if(te){let I=zt.get(C.texture),H=nt||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,I.__webglTexture,at||0,H)}W=-1},this.readRenderTargetPixels=function(C,nt,at,lt,ot,Xt,te){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ie=zt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&te!==void 0&&(ie=ie[te]),ie){dt.bindFramebuffer(O.FRAMEBUFFER,ie);try{let I=C.texture,H=I.format,z=I.type;if(H!==Nn&&Tt.convert(H)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let V=z===nr&&(ft.has("EXT_color_buffer_half_float")||wt.isWebGL2&&ft.has("EXT_color_buffer_float"));if(z!==gi&&Tt.convert(z)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_TYPE)&&!(z===fi&&(wt.isWebGL2||ft.has("OES_texture_float")||ft.has("WEBGL_color_buffer_float")))&&!V){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}nt>=0&&nt<=C.width-lt&&at>=0&&at<=C.height-ot&&O.readPixels(nt,at,lt,ot,Tt.convert(H),Tt.convert(z),Xt)}finally{let I=L!==null?zt.get(L).__webglFramebuffer:null;dt.bindFramebuffer(O.FRAMEBUFFER,I)}}},this.copyFramebufferToTexture=function(C,nt,at=0){let lt=Math.pow(2,-at),ot=Math.floor(nt.image.width*lt),Xt=Math.floor(nt.image.height*lt);A.setTexture2D(nt,0),O.copyTexSubImage2D(O.TEXTURE_2D,at,0,0,C.x,C.y,ot,Xt),dt.unbindTexture()},this.copyTextureToTexture=function(C,nt,at,lt=0){let ot=nt.image.width,Xt=nt.image.height,te=Tt.convert(at.format),ie=Tt.convert(at.type);A.setTexture2D(at,0),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,at.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,at.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,at.unpackAlignment),nt.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,lt,C.x,C.y,ot,Xt,te,ie,nt.image.data):nt.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,lt,C.x,C.y,nt.mipmaps[0].width,nt.mipmaps[0].height,te,nt.mipmaps[0].data):O.texSubImage2D(O.TEXTURE_2D,lt,C.x,C.y,te,ie,nt.image),lt===0&&at.generateMipmaps&&O.generateMipmap(O.TEXTURE_2D),dt.unbindTexture()},this.copyTextureToTexture3D=function(C,nt,at,lt,ot=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Xt=C.max.x-C.min.x+1,te=C.max.y-C.min.y+1,ie=C.max.z-C.min.z+1,I=Tt.convert(lt.format),H=Tt.convert(lt.type),z;if(lt.isData3DTexture)A.setTexture3D(lt,0),z=O.TEXTURE_3D;else if(lt.isDataArrayTexture||lt.isCompressedArrayTexture)A.setTexture2DArray(lt,0),z=O.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,lt.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,lt.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,lt.unpackAlignment);let V=O.getParameter(O.UNPACK_ROW_LENGTH),j=O.getParameter(O.UNPACK_IMAGE_HEIGHT),pt=O.getParameter(O.UNPACK_SKIP_PIXELS),rt=O.getParameter(O.UNPACK_SKIP_ROWS),Bt=O.getParameter(O.UNPACK_SKIP_IMAGES),Ct=at.isCompressedTexture?at.mipmaps[ot]:at.image;O.pixelStorei(O.UNPACK_ROW_LENGTH,Ct.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ct.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,C.min.x),O.pixelStorei(O.UNPACK_SKIP_ROWS,C.min.y),O.pixelStorei(O.UNPACK_SKIP_IMAGES,C.min.z),at.isDataTexture||at.isData3DTexture?O.texSubImage3D(z,ot,nt.x,nt.y,nt.z,Xt,te,ie,I,H,Ct.data):at.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),O.compressedTexSubImage3D(z,ot,nt.x,nt.y,nt.z,Xt,te,ie,I,Ct.data)):O.texSubImage3D(z,ot,nt.x,nt.y,nt.z,Xt,te,ie,I,H,Ct),O.pixelStorei(O.UNPACK_ROW_LENGTH,V),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,j),O.pixelStorei(O.UNPACK_SKIP_PIXELS,pt),O.pixelStorei(O.UNPACK_SKIP_ROWS,rt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Bt),ot===0&&lt.generateMipmaps&&O.generateMipmap(z),dt.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?A.setTextureCube(C,0):C.isData3DTexture?A.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?A.setTexture2DArray(C,0):A.setTexture2D(C,0),dt.unbindTexture()},this.resetState=function(){P=0,D=0,L=null,dt.reset(),Zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Cl?"display-p3":"srgb",e.unpackColorSpace=Se.workingColorSpace===Ho?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Be?Ui:kh}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Ui?Be:ei}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},ol=class extends or{};ol.prototype.isWebGL1Renderer=!0;var Eo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ce(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Rs=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var ar=class extends Ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fs=new Te,xh=new Te,Qr=[],vh=new On,W0=new Te,$s=new ae,Xs=new Ni,Ao=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ar(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,W0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new On),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fs),vh.copy(t.boundingBox).applyMatrix4(fs),this.boundingBox.union(vh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fs),Xs.copy(t.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(Xs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(n),t.ray.intersectsSphere(Xs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fs),xh.multiplyMatrices(n,fs),$s.matrixWorld=xh,$s.raycast(t,Qr);for(let a=0,o=Qr.length;a<o;a++){let l=Qr[a];l.instanceId=r,l.object=this,e.push(l)}Qr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ar(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var To=class extends En{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Dt:new Y);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new Y,s=[],r=[],a=[],o=new Y,l=new Te;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new Y)}r[0]=new Y,a[0]=new Y;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Ve(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ve(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},lr=class extends Tn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e){let n=e||new Dt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},al=class extends lr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ll(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var to=new Y,Ua=new Ll,Na=new Ll,Oa=new Ll,cr=class extends Tn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Y){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(to.subVectors(s[0],s[1]).add(s[0]),c=to);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(to.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=to),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(h),p);y<1e-4&&(y=1),x<1e-4&&(x=y),g<1e-4&&(g=y),Ua.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,x,y,g),Na.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,x,y,g),Oa.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,x,y,g)}else this.curveType==="catmullrom"&&(Ua.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Na.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Oa.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Ua.calc(l),Na.calc(l),Oa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Y().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function _h(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function $0(i,t){let e=1-i;return e*e*t}function X0(i,t){return 2*(1-i)*i*t}function Y0(i,t){return i*i*t}function Ks(i,t,e,n){return $0(i,t)+X0(i,e)+Y0(i,n)}function q0(i,t){let e=1-i;return e*e*e*t}function Z0(i,t){let e=1-i;return 3*e*e*i*t}function j0(i,t){return 3*(1-i)*i*i*t}function J0(i,t){return i*i*i*t}function Qs(i,t,e,n,s){return q0(i,t)+Z0(i,e)+j0(i,n)+J0(i,s)}var Ro=class extends Tn{constructor(t=new Dt,e=new Dt,n=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qs(t,s.x,r.x,a.x,o.x),Qs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ll=class extends Tn{constructor(t=new Y,e=new Y,n=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qs(t,s.x,r.x,a.x,o.x),Qs(t,s.y,r.y,a.y,o.y),Qs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Co=class extends Tn{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hr=class extends Tn{constructor(t=new Y,e=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Y){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Po=class extends Tn{constructor(t=new Dt,e=new Dt,n=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ks(t,s.x,r.x,a.x),Ks(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ur=class extends Tn{constructor(t=new Y,e=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ks(t,s.x,r.x,a.x),Ks(t,s.y,r.y,a.y),Ks(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Io=class extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(_h(o,l.x,c.x,h.x,u.x),_h(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}},cl=Object.freeze({__proto__:null,ArcCurve:al,CatmullRomCurve3:cr,CubicBezierCurve:Ro,CubicBezierCurve3:ll,EllipseCurve:lr,LineCurve:Co,LineCurve3:hr,QuadraticBezierCurve:Po,QuadraticBezierCurve3:ur,SplineCurve:Io}),dr=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new cl[s.type]().fromJSON(s))}return this}},Lo=class extends dr{constructor(t){super(),this.type="Path",this.currentPoint=new Dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Co(this.currentPoint.clone(),new Dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Po(this.currentPoint.clone(),new Dt(t,e),new Dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ro(this.currentPoint.clone(),new Dt(t,e),new Dt(n,s),new Dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Io(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new lr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var fr=class i extends on{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],x=0,y=[],g=n/2,d=0;S(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Oe(u,3)),this.setAttribute("normal",new Oe(f,3)),this.setAttribute("uv",new Oe(p,2));function S(){let _=new Y,P=new Y,D=0,L=(e-t)/n;for(let W=0;W<=r;W++){let b=[],E=W/r,U=E*(e-t)+t;for(let k=0;k<=s;k++){let it=k/s,R=it*l+o,X=Math.sin(R),B=Math.cos(R);P.x=U*X,P.y=-E*n+g,P.z=U*B,u.push(P.x,P.y,P.z),_.set(X,L,B).normalize(),f.push(_.x,_.y,_.z),p.push(it,1-E),b.push(x++)}y.push(b)}for(let W=0;W<s;W++)for(let b=0;b<r;b++){let E=y[b][W],U=y[b+1][W],k=y[b+1][W+1],it=y[b][W+1];h.push(E,U,it),h.push(U,k,it),D+=6}c.addGroup(d,D,0),d+=D}function v(_){let P=x,D=new Dt,L=new Y,W=0,b=_===!0?t:e,E=_===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,g*E,0),f.push(0,E,0),p.push(.5,.5),x++;let U=x;for(let k=0;k<=s;k++){let R=k/s*l+o,X=Math.cos(R),B=Math.sin(R);L.x=b*B,L.y=g*E,L.z=b*X,u.push(L.x,L.y,L.z),f.push(0,E,0),D.x=X*.5+.5,D.y=B*.5*E+.5,p.push(D.x,D.y),x++}for(let k=0;k<s;k++){let it=P+k,R=U+k;_===!0?h.push(R,R+1,it):h.push(R+1,R,it),W+=3}c.addGroup(d,W,_===!0?1:2),d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Do=class i extends fr{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hl=class i extends on{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Oe(r,3)),this.setAttribute("normal",new Oe(r.slice(),3)),this.setAttribute("uv",new Oe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let v=new Y,_=new Y,P=new Y;for(let D=0;D<e.length;D+=3)p(e[D+0],v),p(e[D+1],_),p(e[D+2],P),l(v,_,P,S)}function l(S,v,_,P){let D=P+1,L=[];for(let W=0;W<=D;W++){L[W]=[];let b=S.clone().lerp(_,W/D),E=v.clone().lerp(_,W/D),U=D-W;for(let k=0;k<=U;k++)k===0&&W===D?L[W][k]=b:L[W][k]=b.clone().lerp(E,k/U)}for(let W=0;W<D;W++)for(let b=0;b<2*(D-W)-1;b++){let E=Math.floor(b/2);b%2===0?(f(L[W][E+1]),f(L[W+1][E]),f(L[W][E])):(f(L[W][E+1]),f(L[W+1][E+1]),f(L[W+1][E]))}}function c(S){let v=new Y;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(S),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let S=new Y;for(let v=0;v<r.length;v+=3){S.x=r[v+0],S.y=r[v+1],S.z=r[v+2];let _=g(S)/2/Math.PI+.5,P=d(S)/Math.PI+.5;a.push(_,1-P)}x(),u()}function u(){for(let S=0;S<a.length;S+=6){let v=a[S+0],_=a[S+2],P=a[S+4],D=Math.max(v,_,P),L=Math.min(v,_,P);D>.9&&L<.1&&(v<.2&&(a[S+0]+=1),_<.2&&(a[S+2]+=1),P<.2&&(a[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function p(S,v){let _=S*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function x(){let S=new Y,v=new Y,_=new Y,P=new Y,D=new Dt,L=new Dt,W=new Dt;for(let b=0,E=0;b<r.length;b+=9,E+=6){S.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),D.set(a[E+0],a[E+1]),L.set(a[E+2],a[E+3]),W.set(a[E+4],a[E+5]),P.copy(S).add(v).add(_).divideScalar(3);let U=g(P);y(D,E+0,S,U),y(L,E+2,v,U),y(W,E+4,_,U)}}function y(S,v,_,P){P<0&&S.x===1&&(a[v]=S.x-1),_.x===0&&_.z===0&&(a[v]=P/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function d(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var pr=class extends Lo{constructor(t){super(t),this.uuid=Hi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Lo().fromJSON(s))}return this}},K0={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=jh(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,p;if(n&&(r=ix(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let x=e;x<s;x+=e)u=i[x],f=i[x+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return mr(r,a,e,o,l,p,0),a}};function jh(i,t,e,n,s){let r,a;if(s===px(i,t,e,n)>0)for(r=t;r<e;r+=n)a=yh(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=yh(r,i[r],i[r+1],a);return a&&Vo(a,a.next)&&(xr(a),a=a.next),a}function ki(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Vo(e,e.next)||Ne(e.prev,e,e.next)===0)){if(xr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function mr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&lx(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?tx(i,n,s,r):Q0(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),xr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ex(ki(i),t,e),mr(i,t,e,n,s,r,2)):a===2&&nx(i,t,e,n,s,r):mr(ki(i),t,e,n,s,r,1);break}}}function Q0(i){let t=i.prev,e=i,n=i.next;if(Ne(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=f&&x.y>=u&&x.y<=p&&vs(s,o,r,l,a,c,x.x,x.y)&&Ne(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function tx(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ne(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,p=o<l?o<c?o:c:l<c?l:c,x=h<u?h<f?h:f:u<f?u:f,y=o>l?o>c?o:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,d=ul(p,x,t,e,n),S=ul(y,g,t,e,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=d&&_&&_.z<=S;){if(v.x>=p&&v.x<=y&&v.y>=x&&v.y<=g&&v!==s&&v!==a&&vs(o,h,l,u,c,f,v.x,v.y)&&Ne(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=p&&_.x<=y&&_.y>=x&&_.y<=g&&_!==s&&_!==a&&vs(o,h,l,u,c,f,_.x,_.y)&&Ne(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=d;){if(v.x>=p&&v.x<=y&&v.y>=x&&v.y<=g&&v!==s&&v!==a&&vs(o,h,l,u,c,f,v.x,v.y)&&Ne(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=S;){if(_.x>=p&&_.x<=y&&_.y>=x&&_.y<=g&&_!==s&&_!==a&&vs(o,h,l,u,c,f,_.x,_.y)&&Ne(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ex(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Vo(s,r)&&Jh(s,n,n.next,r)&&gr(s,r)&&gr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),xr(n),xr(n.next),n=i=r),n=n.next}while(n!==i);return ki(n)}function nx(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ux(a,o)){let l=Kh(a,o);a=ki(a,a.next),l=ki(l,l.next),mr(a,t,e,n,s,r,0),mr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ix(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=jh(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(hx(c));for(s.sort(sx),r=0;r<s.length;r++)e=rx(s[r],e);return e}function sx(i,t){return i.x-t.x}function rx(i,t){let e=ox(i,t);if(!e)return t;let n=Kh(e,i);return ki(n,n.next),ki(e,e.next)}function ox(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&vs(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),gr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&ax(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function ax(i,t){return Ne(i.prev,i,t.prev)<0&&Ne(t.next,i,i.next)<0}function lx(i,t,e,n){let s=i;do s.z===0&&(s.z=ul(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,cx(s)}function cx(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function ul(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function hx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function vs(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function ux(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!dx(i,t)&&(gr(i,t)&&gr(t,i)&&fx(i,t)&&(Ne(i.prev,i,t.prev)||Ne(i,t.prev,t))||Vo(i,t)&&Ne(i.prev,i,i.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Vo(i,t){return i.x===t.x&&i.y===t.y}function Jh(i,t,e,n){let s=no(Ne(i,t,e)),r=no(Ne(i,t,n)),a=no(Ne(e,n,i)),o=no(Ne(e,n,t));return!!(s!==r&&a!==o||s===0&&eo(i,e,t)||r===0&&eo(i,n,t)||a===0&&eo(e,i,n)||o===0&&eo(e,t,n))}function eo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function no(i){return i>0?1:i<0?-1:0}function dx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Jh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function gr(i,t){return Ne(i.prev,i,i.next)<0?Ne(i,t,i.next)>=0&&Ne(i,i.prev,t)>=0:Ne(i,t,i.prev)<0||Ne(i,i.next,t)<0}function fx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Kh(i,t){let e=new dl(i.i,i.x,i.y),n=new dl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function yh(i,t,e,n){let s=new dl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function px(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var tr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];bh(t),Mh(n,t);let a=t.length;e.forEach(bh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Mh(n,e[l]);let o=K0.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function bh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Mh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Uo=class i extends on{constructor(t=new pr([new Dt(.5,.5),new Dt(-.5,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Oe(s,3)),this.setAttribute("uv",new Oe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:mx,v,_=!1,P,D,L,W;d&&(v=d.getSpacedPoints(h),_=!0,f=!1,P=d.computeFrenetFrames(h,!1),D=new Y,L=new Y,W=new Y),f||(g=0,p=0,x=0,y=0);let b=o.extractPoints(c),E=b.shape,U=b.holes;if(!tr.isClockWise(E)){E=E.reverse();for(let O=0,Pt=U.length;O<Pt;O++){let ft=U[O];tr.isClockWise(ft)&&(U[O]=ft.reverse())}}let it=tr.triangulateShape(E,U),R=E;for(let O=0,Pt=U.length;O<Pt;O++){let ft=U[O];E=E.concat(ft)}function X(O,Pt,ft){return Pt||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(Pt,ft)}let B=E.length,G=it.length;function K(O,Pt,ft){let wt,dt,$t,zt=O.x-Pt.x,A=O.y-Pt.y,M=ft.x-O.x,tt=ft.y-O.y,vt=zt*zt+A*A,Mt=zt*tt-A*M;if(Math.abs(Mt)>Number.EPSILON){let ht=Math.sqrt(vt),Ot=Math.sqrt(M*M+tt*tt),Et=Pt.x-A/ht,It=Pt.y+zt/ht,Lt=ft.x-tt/Ot,jt=ft.y+M/Ot,St=((Lt-Et)*tt-(jt-It)*M)/(zt*tt-A*M);wt=Et+zt*St-O.x,dt=It+A*St-O.y;let re=wt*wt+dt*dt;if(re<=2)return new Dt(wt,dt);$t=Math.sqrt(re/2)}else{let ht=!1;zt>Number.EPSILON?M>Number.EPSILON&&(ht=!0):zt<-Number.EPSILON?M<-Number.EPSILON&&(ht=!0):Math.sign(A)===Math.sign(tt)&&(ht=!0),ht?(wt=-A,dt=zt,$t=Math.sqrt(vt)):(wt=zt,dt=A,$t=Math.sqrt(vt/2))}return new Dt(wt/$t,dt/$t)}let $=[];for(let O=0,Pt=R.length,ft=Pt-1,wt=O+1;O<Pt;O++,ft++,wt++)ft===Pt&&(ft=0),wt===Pt&&(wt=0),$[O]=K(R[O],R[ft],R[wt]);let Q=[],Z,ut=$.concat();for(let O=0,Pt=U.length;O<Pt;O++){let ft=U[O];Z=[];for(let wt=0,dt=ft.length,$t=dt-1,zt=wt+1;wt<dt;wt++,$t++,zt++)$t===dt&&($t=0),zt===dt&&(zt=0),Z[wt]=K(ft[wt],ft[$t],ft[zt]);Q.push(Z),ut=ut.concat(Z)}for(let O=0;O<g;O++){let Pt=O/g,ft=p*Math.cos(Pt*Math.PI/2),wt=x*Math.sin(Pt*Math.PI/2)+y;for(let dt=0,$t=R.length;dt<$t;dt++){let zt=X(R[dt],$[dt],wt);bt(zt.x,zt.y,-ft)}for(let dt=0,$t=U.length;dt<$t;dt++){let zt=U[dt];Z=Q[dt];for(let A=0,M=zt.length;A<M;A++){let tt=X(zt[A],Z[A],wt);bt(tt.x,tt.y,-ft)}}}let J=x+y;for(let O=0;O<B;O++){let Pt=f?X(E[O],ut[O],J):E[O];_?(L.copy(P.normals[0]).multiplyScalar(Pt.x),D.copy(P.binormals[0]).multiplyScalar(Pt.y),W.copy(v[0]).add(L).add(D),bt(W.x,W.y,W.z)):bt(Pt.x,Pt.y,0)}for(let O=1;O<=h;O++)for(let Pt=0;Pt<B;Pt++){let ft=f?X(E[Pt],ut[Pt],J):E[Pt];_?(L.copy(P.normals[O]).multiplyScalar(ft.x),D.copy(P.binormals[O]).multiplyScalar(ft.y),W.copy(v[O]).add(L).add(D),bt(W.x,W.y,W.z)):bt(ft.x,ft.y,u/h*O)}for(let O=g-1;O>=0;O--){let Pt=O/g,ft=p*Math.cos(Pt*Math.PI/2),wt=x*Math.sin(Pt*Math.PI/2)+y;for(let dt=0,$t=R.length;dt<$t;dt++){let zt=X(R[dt],$[dt],wt);bt(zt.x,zt.y,u+ft)}for(let dt=0,$t=U.length;dt<$t;dt++){let zt=U[dt];Z=Q[dt];for(let A=0,M=zt.length;A<M;A++){let tt=X(zt[A],Z[A],wt);_?bt(tt.x,tt.y+v[h-1].y,v[h-1].x+ft):bt(tt.x,tt.y,u+ft)}}}st(),q();function st(){let O=s.length/3;if(f){let Pt=0,ft=B*Pt;for(let wt=0;wt<G;wt++){let dt=it[wt];Nt(dt[2]+ft,dt[1]+ft,dt[0]+ft)}Pt=h+g*2,ft=B*Pt;for(let wt=0;wt<G;wt++){let dt=it[wt];Nt(dt[0]+ft,dt[1]+ft,dt[2]+ft)}}else{for(let Pt=0;Pt<G;Pt++){let ft=it[Pt];Nt(ft[2],ft[1],ft[0])}for(let Pt=0;Pt<G;Pt++){let ft=it[Pt];Nt(ft[0]+B*h,ft[1]+B*h,ft[2]+B*h)}}n.addGroup(O,s.length/3-O,0)}function q(){let O=s.length/3,Pt=0;_t(R,Pt),Pt+=R.length;for(let ft=0,wt=U.length;ft<wt;ft++){let dt=U[ft];_t(dt,Pt),Pt+=dt.length}n.addGroup(O,s.length/3-O,1)}function _t(O,Pt){let ft=O.length;for(;--ft>=0;){let wt=ft,dt=ft-1;dt<0&&(dt=O.length-1);for(let $t=0,zt=h+g*2;$t<zt;$t++){let A=B*$t,M=B*($t+1),tt=Pt+wt+A,vt=Pt+dt+A,Mt=Pt+dt+M,ht=Pt+wt+M;Rt(tt,vt,Mt,ht)}}}function bt(O,Pt,ft){l.push(O),l.push(Pt),l.push(ft)}function Nt(O,Pt,ft){Ut(O),Ut(Pt),Ut(ft);let wt=s.length/3,dt=S.generateTopUV(n,s,wt-3,wt-2,wt-1);Kt(dt[0]),Kt(dt[1]),Kt(dt[2])}function Rt(O,Pt,ft,wt){Ut(O),Ut(Pt),Ut(wt),Ut(Pt),Ut(ft),Ut(wt);let dt=s.length/3,$t=S.generateSideWallUV(n,s,dt-6,dt-3,dt-2,dt-1);Kt($t[0]),Kt($t[1]),Kt($t[3]),Kt($t[1]),Kt($t[2]),Kt($t[3])}function Ut(O){s.push(l[O*3+0]),s.push(l[O*3+1]),s.push(l[O*3+2])}function Kt(O){r.push(O.x),r.push(O.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return gx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new cl[s.type]().fromJSON(s)),new i(n,t.options)}},mx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Dt(r,a),new Dt(o,l),new Dt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],p=t[s*3+1],x=t[s*3+2],y=t[r*3],g=t[r*3+1],d=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Dt(a,1-l),new Dt(c,1-u),new Dt(f,1-x),new Dt(y,1-d)]:[new Dt(o,1-l),new Dt(h,1-u),new Dt(p,1-x),new Dt(g,1-d)]}};function gx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var No=class i extends hl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Fi=class i extends on{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new Y,f=new Y,p=[],x=[],y=[],g=[];for(let d=0;d<=n;d++){let S=[],v=d/n,_=0;d===0&&a===0?_=.5/e:d===n&&l===Math.PI&&(_=-.5/e);for(let P=0;P<=e;P++){let D=P/e;u.x=-t*Math.cos(s+D*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(s+D*r)*Math.sin(a+v*o),x.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),g.push(D+_,1-v),S.push(c++)}h.push(S)}for(let d=0;d<n;d++)for(let S=0;S<e;S++){let v=h[d][S+1],_=h[d][S],P=h[d+1][S],D=h[d+1][S+1];(d!==0||a>0)&&p.push(v,_,D),(d!==n-1||l<Math.PI)&&p.push(_,P,D)}this.setIndex(p),this.setAttribute("position",new Oe(x,3)),this.setAttribute("normal",new Oe(y,3)),this.setAttribute("uv",new Oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var we=class extends Oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fh,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function io(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function xx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Cs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fl=class extends Cs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tc,endingEnd:Tc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rc:r=t,o=2*e-n;break;case Cc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rc:a=t,l=2*n-e;break;case Cc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),y=x*x,g=y*x,d=-f*g+2*f*y-f*x,S=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*x+1,v=(-1-p)*g+(1.5+p)*y+.5*x,_=p*g-p*y;for(let P=0;P!==o;++P)r[P]=d*a[h+P]+S*a[c+P]+v*a[l+P]+_*a[u+P];return r}},pl=class extends Cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},ml=class extends Cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=io(e,this.TimeBufferType),this.values=io(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:io(t.times,Array),values:io(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case oo:e=this.InterpolantFactoryMethodDiscrete;break;case ao:e=this.InterpolantFactoryMethodLinear;break;case ua:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return ao;case this.InterpolantFactoryMethodSmooth:return ua}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&xx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ua,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,p=u+n;for(let x=0;x!==n;++x){let y=e[u+x];if(y!==e[f+x]||y!==e[p+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=ao;var Bi=class extends Fn{};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=oo;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends Fn{};gl.prototype.ValueTypeName="color";var xl=class extends Fn{};xl.prototype.ValueTypeName="number";var vl=class extends Cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)vn.slerpFlat(r,0,a,c-o,a,c,l);return r}},vr=class extends Fn{InterpolantFactoryMethodLinear(t){return new vl(this.times,this.values,this.getValueSize(),t)}};vr.prototype.ValueTypeName="quaternion";vr.prototype.DefaultInterpolation=ao;vr.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Fn{};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=oo;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends Fn{};_l.prototype.ValueTypeName="vector";var yl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],x=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null}}},vx=new yl,bl=class{constructor(t){this.manager=t!==void 0?t:vx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};bl.DEFAULT_MATERIAL_NAME="__DEFAULT";var _r=class extends rn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Oo=class extends _r{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ka=new Te,Sh=new Y,wh=new Y,ko=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Sh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sh),wh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wh),e.updateMatrixWorld(),ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ka),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Eh=new Te,Ys=new Y,Fa=new Y,Ml=class extends ko{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Dt(4,2),this._viewportCount=6,this._viewports=[new Le(2,1,1,1),new Le(0,1,1,1),new Le(3,1,1,1),new Le(1,1,1,1),new Le(3,0,1,1),new Le(1,0,1,1)],this._cubeDirections=[new Y(1,0,0),new Y(-1,0,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,1,0),new Y(0,-1,0)],this._cubeUps=[new Y(0,1,0),new Y(0,1,0),new Y(0,1,0),new Y(0,1,0),new Y(0,0,1),new Y(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ys.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ys),Fa.copy(n.position),Fa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Fa),n.updateMatrixWorld(),s.makeTranslation(-Ys.x,-Ys.y,-Ys.z),Eh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eh)}},Ps=class extends _r{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ml}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Sl=class extends ko{constructor(){super(new So(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fo=class extends _r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Sl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Dl="\\[\\]\\.:\\/",_x=new RegExp("["+Dl+"]","g"),Ul="[^"+Dl+"]",yx="[^"+Dl.replace("\\.","")+"]",bx=/((?:WC+[\/:])*)/.source.replace("WC",Ul),Mx=/(WCOD+)?/.source.replace("WCOD",yx),Sx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ul),wx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ul),Ex=new RegExp("^"+bx+Mx+Sx+wx+"$"),Ax=["material","materials","bones","map"],wl=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_x,"")}static parseTrackName(t){let e=Ex.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ax.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=wl;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nv=new Float32Array(1);var Bo=class{constructor(t,e,n=0,s=1/0){this.ray=new Es(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return El(t,this,n,e),n.sort(Ah),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)El(t[s],this,n,e);return n.sort(Ah),n}};function Ah(i,t){return i.distance-t.distance}function El(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)El(s[r],t,e,!0)}}var yr=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ve(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Qh={type:"change"},Nl={type:"start"},tu={type:"end"},Wo=new Es,eu=new Dn,Rx=Math.cos(70*zh.DEG2RAD),$o=class extends Wn{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new Y,this.cursor=new Y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ln.ROTATE,MIDDLE:ln.DOLLY,RIGHT:ln.PAN},this.touches={ONE:Rn.ROTATE,TWO:Rn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(F){F.addEventListener("keydown",ht),this._domElementKeyEvents=F},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",ht),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(Qh),n.update(),r=s.NONE},this.update=(function(){let F=new Y,yt=new vn().setFromUnitVectors(t.up,new Y(0,1,0)),kt=yt.clone().invert(),Tt=new Y,Zt=new vn,oe=new Y,pe=2*Math.PI;return function(Ft=null){let m=n.object.position;F.copy(m).sub(n.target),F.applyQuaternion(yt),o.setFromVector3(F),n.autoRotate&&r===s.NONE&&U(b(Ft)),n.enableDamping?(o.theta+=l.theta*n.dampingFactor,o.phi+=l.phi*n.dampingFactor):(o.theta+=l.theta,o.phi+=l.phi);let w=n.minAzimuthAngle,T=n.maxAzimuthAngle;isFinite(w)&&isFinite(T)&&(w<-Math.PI?w+=pe:w>Math.PI&&(w-=pe),T<-Math.PI?T+=pe:T>Math.PI&&(T-=pe),w<=T?o.theta=Math.max(w,Math.min(T,o.theta)):o.theta=o.theta>(w+T)/2?Math.max(w,o.theta):Math.min(T,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&D||n.object.isOrthographicCamera?o.radius=$(o.radius):o.radius=$(o.radius*c),F.setFromSpherical(o),F.applyQuaternion(kt),m.copy(n.target).add(F),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),h.set(0,0,0));let N=!1;if(n.zoomToCursor&&D){let et=null;if(n.object.isPerspectiveCamera){let xt=F.length();et=$(xt*c);let mt=xt-et;n.object.position.addScaledVector(_,mt),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let xt=new Y(P.x,P.y,0);xt.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),N=!0;let mt=new Y(P.x,P.y,0);mt.unproject(n.object),n.object.position.sub(mt).add(xt),n.object.updateMatrixWorld(),et=F.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;et!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(et).add(n.object.position):(Wo.origin.copy(n.object.position),Wo.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Wo.direction))<Rx?t.lookAt(n.target):(eu.setFromNormalAndCoplanarPoint(n.object.up,n.target),Wo.intersectPlane(eu,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),N=!0);return c=1,D=!1,N||Tt.distanceToSquared(n.object.position)>a||8*(1-Zt.dot(n.object.quaternion))>a||oe.distanceToSquared(n.target)>0?(n.dispatchEvent(Qh),Tt.copy(n.object.position),Zt.copy(n.object.quaternion),oe.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",It),n.domElement.removeEventListener("pointerdown",zt),n.domElement.removeEventListener("pointercancel",M),n.domElement.removeEventListener("wheel",Mt),n.domElement.removeEventListener("pointermove",A),n.domElement.removeEventListener("pointerup",M),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",ht),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,a=1e-6,o=new yr,l=new yr,c=1,h=new Y,u=new Dt,f=new Dt,p=new Dt,x=new Dt,y=new Dt,g=new Dt,d=new Dt,S=new Dt,v=new Dt,_=new Y,P=new Dt,D=!1,L=[],W={};function b(F){return F!==null?2*Math.PI/60*n.autoRotateSpeed*F:2*Math.PI/60/60*n.autoRotateSpeed}function E(F){let yt=Math.abs(F)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*yt)}function U(F){l.theta-=F}function k(F){l.phi-=F}let it=(function(){let F=new Y;return function(kt,Tt){F.setFromMatrixColumn(Tt,0),F.multiplyScalar(-kt),h.add(F)}})(),R=(function(){let F=new Y;return function(kt,Tt){n.screenSpacePanning===!0?F.setFromMatrixColumn(Tt,1):(F.setFromMatrixColumn(Tt,0),F.crossVectors(n.object.up,F)),F.multiplyScalar(kt),h.add(F)}})(),X=(function(){let F=new Y;return function(kt,Tt){let Zt=n.domElement;if(n.object.isPerspectiveCamera){let oe=n.object.position;F.copy(oe).sub(n.target);let pe=F.length();pe*=Math.tan(n.object.fov/2*Math.PI/180),it(2*kt*pe/Zt.clientHeight,n.object.matrix),R(2*Tt*pe/Zt.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(it(kt*(n.object.right-n.object.left)/n.object.zoom/Zt.clientWidth,n.object.matrix),R(Tt*(n.object.top-n.object.bottom)/n.object.zoom/Zt.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function B(F){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=F:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function G(F){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=F:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function K(F,yt){if(!n.zoomToCursor)return;D=!0;let kt=n.domElement.getBoundingClientRect(),Tt=F-kt.left,Zt=yt-kt.top,oe=kt.width,pe=kt.height;P.x=Tt/oe*2-1,P.y=-(Zt/pe)*2+1,_.set(P.x,P.y,1).unproject(n.object).sub(n.object.position).normalize()}function $(F){return Math.max(n.minDistance,Math.min(n.maxDistance,F))}function Q(F){u.set(F.clientX,F.clientY)}function Z(F){K(F.clientX,F.clientX),d.set(F.clientX,F.clientY)}function ut(F){x.set(F.clientX,F.clientY)}function J(F){f.set(F.clientX,F.clientY),p.subVectors(f,u).multiplyScalar(n.rotateSpeed);let yt=n.domElement;U(2*Math.PI*p.x/yt.clientHeight),k(2*Math.PI*p.y/yt.clientHeight),u.copy(f),n.update()}function st(F){S.set(F.clientX,F.clientY),v.subVectors(S,d),v.y>0?B(E(v.y)):v.y<0&&G(E(v.y)),d.copy(S),n.update()}function q(F){y.set(F.clientX,F.clientY),g.subVectors(y,x).multiplyScalar(n.panSpeed),X(g.x,g.y),x.copy(y),n.update()}function _t(F){K(F.clientX,F.clientY),F.deltaY<0?G(E(F.deltaY)):F.deltaY>0&&B(E(F.deltaY)),n.update()}function bt(F){let yt=!1;switch(F.code){case n.keys.UP:F.ctrlKey||F.metaKey||F.shiftKey?k(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):X(0,n.keyPanSpeed),yt=!0;break;case n.keys.BOTTOM:F.ctrlKey||F.metaKey||F.shiftKey?k(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):X(0,-n.keyPanSpeed),yt=!0;break;case n.keys.LEFT:F.ctrlKey||F.metaKey||F.shiftKey?U(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):X(n.keyPanSpeed,0),yt=!0;break;case n.keys.RIGHT:F.ctrlKey||F.metaKey||F.shiftKey?U(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):X(-n.keyPanSpeed,0),yt=!0;break}yt&&(F.preventDefault(),n.update())}function Nt(F){if(L.length===1)u.set(F.pageX,F.pageY);else{let yt=re(F),kt=.5*(F.pageX+yt.x),Tt=.5*(F.pageY+yt.y);u.set(kt,Tt)}}function Rt(F){if(L.length===1)x.set(F.pageX,F.pageY);else{let yt=re(F),kt=.5*(F.pageX+yt.x),Tt=.5*(F.pageY+yt.y);x.set(kt,Tt)}}function Ut(F){let yt=re(F),kt=F.pageX-yt.x,Tt=F.pageY-yt.y,Zt=Math.sqrt(kt*kt+Tt*Tt);d.set(0,Zt)}function Kt(F){n.enableZoom&&Ut(F),n.enablePan&&Rt(F)}function O(F){n.enableZoom&&Ut(F),n.enableRotate&&Nt(F)}function Pt(F){if(L.length==1)f.set(F.pageX,F.pageY);else{let kt=re(F),Tt=.5*(F.pageX+kt.x),Zt=.5*(F.pageY+kt.y);f.set(Tt,Zt)}p.subVectors(f,u).multiplyScalar(n.rotateSpeed);let yt=n.domElement;U(2*Math.PI*p.x/yt.clientHeight),k(2*Math.PI*p.y/yt.clientHeight),u.copy(f)}function ft(F){if(L.length===1)y.set(F.pageX,F.pageY);else{let yt=re(F),kt=.5*(F.pageX+yt.x),Tt=.5*(F.pageY+yt.y);y.set(kt,Tt)}g.subVectors(y,x).multiplyScalar(n.panSpeed),X(g.x,g.y),x.copy(y)}function wt(F){let yt=re(F),kt=F.pageX-yt.x,Tt=F.pageY-yt.y,Zt=Math.sqrt(kt*kt+Tt*Tt);S.set(0,Zt),v.set(0,Math.pow(S.y/d.y,n.zoomSpeed)),B(v.y),d.copy(S);let oe=(F.pageX+yt.x)*.5,pe=(F.pageY+yt.y)*.5;K(oe,pe)}function dt(F){n.enableZoom&&wt(F),n.enablePan&&ft(F)}function $t(F){n.enableZoom&&wt(F),n.enableRotate&&Pt(F)}function zt(F){n.enabled!==!1&&(L.length===0&&(n.domElement.setPointerCapture(F.pointerId),n.domElement.addEventListener("pointermove",A),n.domElement.addEventListener("pointerup",M)),Lt(F),F.pointerType==="touch"?Ot(F):tt(F))}function A(F){n.enabled!==!1&&(F.pointerType==="touch"?Et(F):vt(F))}function M(F){jt(F),L.length===0&&(n.domElement.releasePointerCapture(F.pointerId),n.domElement.removeEventListener("pointermove",A),n.domElement.removeEventListener("pointerup",M)),n.dispatchEvent(tu),r=s.NONE}function tt(F){let yt;switch(F.button){case 0:yt=n.mouseButtons.LEFT;break;case 1:yt=n.mouseButtons.MIDDLE;break;case 2:yt=n.mouseButtons.RIGHT;break;default:yt=-1}switch(yt){case ln.DOLLY:if(n.enableZoom===!1)return;Z(F),r=s.DOLLY;break;case ln.ROTATE:if(F.ctrlKey||F.metaKey||F.shiftKey){if(n.enablePan===!1)return;ut(F),r=s.PAN}else{if(n.enableRotate===!1)return;Q(F),r=s.ROTATE}break;case ln.PAN:if(F.ctrlKey||F.metaKey||F.shiftKey){if(n.enableRotate===!1)return;Q(F),r=s.ROTATE}else{if(n.enablePan===!1)return;ut(F),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Nl)}function vt(F){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;J(F);break;case s.DOLLY:if(n.enableZoom===!1)return;st(F);break;case s.PAN:if(n.enablePan===!1)return;q(F);break}}function Mt(F){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(F.preventDefault(),n.dispatchEvent(Nl),_t(F),n.dispatchEvent(tu))}function ht(F){n.enabled===!1||n.enablePan===!1||bt(F)}function Ot(F){switch(St(F),L.length){case 1:switch(n.touches.ONE){case Rn.ROTATE:if(n.enableRotate===!1)return;Nt(F),r=s.TOUCH_ROTATE;break;case Rn.PAN:if(n.enablePan===!1)return;Rt(F),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case Rn.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Kt(F),r=s.TOUCH_DOLLY_PAN;break;case Rn.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;O(F),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Nl)}function Et(F){switch(St(F),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;Pt(F),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;ft(F),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;dt(F),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;$t(F),n.update();break;default:r=s.NONE}}function It(F){n.enabled!==!1&&F.preventDefault()}function Lt(F){L.push(F.pointerId)}function jt(F){delete W[F.pointerId];for(let yt=0;yt<L.length;yt++)if(L[yt]==F.pointerId){L.splice(yt,1);return}}function St(F){let yt=W[F.pointerId];yt===void 0&&(yt=new Dt,W[F.pointerId]=yt),yt.set(F.pageX,F.pageY)}function re(F){let yt=F.pointerId===L[0]?L[1]:L[0];return W[yt]}n.domElement.addEventListener("contextmenu",It),n.domElement.addEventListener("pointerdown",zt),n.domElement.addEventListener("pointercancel",M),n.domElement.addEventListener("wheel",Mt,{passive:!1}),this.update()}};function $n(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new on,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let x=0;x<p.count;++x)u.push(p.getX(x)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=nu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let y=0;y<a[h].length;++y)p.push(a[h][y][f]);let x=nu(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function nu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let a=new t(r),o=0;for(let c=0;c<i.length;++c)a.set(i[c].array,o),o+=i[c].array.length;let l=new Ye(a,e,n);return s!==void 0&&(l.gpuType=s),l}var Xo=class extends Rs{constructor(t=null){super();let e=new qe;e.deleteAttribute("uv");let n=new we({side:We}),s=new we,r=5;t!==null&&t._useLegacyLights===!1&&(r=900);let a=new Ps(16777215,r,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new ae(e,n);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new ae(e,s);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new ae(e,s);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new ae(e,s);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new ae(e,s);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let f=new ae(e,s);f.position.set(2.291,-.756,-2.621),f.rotation.set(0,-.286,0),f.scale.set(1.546,1.552,1.496),this.add(f);let p=new ae(e,s);p.position.set(-2.193,-.369,-5.547),p.rotation.set(0,.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);let x=new ae(e,Ls(50));x.position.set(-16.116,14.37,8.208),x.scale.set(.1,2.428,2.739),this.add(x);let y=new ae(e,Ls(50));y.position.set(-16.109,18.021,-8.207),y.scale.set(.1,2.425,2.751),this.add(y);let g=new ae(e,Ls(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let d=new ae(e,Ls(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let S=new ae(e,Ls(20));S.position.set(3.235,11.486,-12.541),S.scale.set(2.5,2,.1),this.add(S);let v=new ae(e,Ls(100));v.position.set(0,20,0),v.scale.set(1,.1,1),this.add(v)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ls(i){let t=new An;return t.color.setScalar(i),t}var Bn={"CAI-B5>CAI-A1":"317043,302180 316994,302217 317089,302282 317065,302312 317207,302400 317196,302417 316453,301900 315922,301790 314790,301641 314683,301869 314574,302004 314580,302490 314663,302570 314645,302585 314667,302613","CAI-B5>CAI-A2":"317043,302180 316994,302217 317089,302282 317065,302312 317207,302400 317194,302416 316453,301900 315922,301790 314686,301613 313916,301397 313678,301292 313509,301263 313242,301066 313058,301156 312542,301077 312400,301015 312190,301125 312088,301115 311896,301009 311241,300979 310975,301014 310595,300921 310467,300921 310452,300951 310445,300886 310542,300897","CAI-B5>CAI-A3":"317043,302180 316994,302217 317089,302282 317065,302312 317207,302400 317196,302417 316453,301900 315922,301790 314712,301621 314666,301569 314635,301338 314606,301317 314644,301294 314644,301238 314382,300885 314322,300747 314075,300522 313793,300492 313796,300536 313763,300528","CAI-B5>CAI-A4":"317043,302180 316994,302217 317089,302282 317065,302312 317207,302400 317196,302417 316453,301900 315922,301790 314846,301654 314014,301425 313676,301177 313693,301101 313121,300776 312916,300695 312792,300774 312649,300686 312454,300612 312329,300498 312353,300446 312195,300401 312160,300201 312035,300103 312042,300049 311949,300025","CAI-B5>CAI-A9":"317043,302180 316994,302217 317089,302282 317065,302312 317207,302400 317196,302417 316453,301900 315922,301790 314707,301618 314662,301558 314635,301338 314606,301317 314645,301291 314641,301233 314382,300885 314322,300747 314182,300635 314043,300457 313981,300066 313908,299970 313745,299903 313692,299920 313696,299969 313541,299920 313575,299864 313524,299785 313578,299777 313557,299749 313576,299700","CAI-G1>CAI-A1":"316989,302769 316307,303450 316136,303481 315607,303707 315334,303374 314837,302998 314722,302756 314575,302630 314632,302674 314595,302641 314667,302613","CAI-G1>CAI-A2":"316989,302769 317171,302587 317161,302464 317187,302409 316447,301898 315922,301790 314686,301613 313916,301397 313678,301292 313509,301263 313242,301066 313058,301156 312542,301077 312400,301015 312190,301125 312088,301115 311896,301009 311241,300979 310975,301014 310595,300921 310467,300921 310452,300951 310445,300886 310542,300897","CAI-G1>CAI-A3":"316989,302769 317171,302587 317161,302464 317187,302409 316695,302059 316438,301896 315922,301790 314712,301621 314666,301569 314635,301338 314606,301317 314644,301294 314644,301238 314382,300885 314322,300747 314075,300522 313793,300492 313796,300536 313763,300528","CAI-G1>CAI-A4":"316989,302769 317171,302587 317161,302464 317187,302409 316469,301906 315922,301790 314846,301654 314014,301425 313676,301177 313693,301101 313121,300776 312916,300695 312792,300774 312649,300686 312454,300612 312329,300498 312353,300446 312195,300401 312160,300201 312035,300103 312042,300049 311949,300025","CAI-G1>CAI-A8":"316989,302769 317171,302587 317161,302464 317187,302409 316464,301904 315922,301790 314852,301655 314335,301518 314013,301425 313676,301177 313691,301100 313123,300777 312919,300695 312795,300775 312649,300686 312454,300612 312376,300540 312160,300625 311896,300594 311738,300635 311752,300569 311699,300557","CAI-G1>CAI-A9":"316989,302769 317171,302587 317161,302464 317187,302409 316469,301906 315922,301790 314863,301657 314703,301615 314644,301500 314634,301332 314606,301317 314645,301291 314641,301233 314382,300885 314322,300747 314182,300635 314043,300457 313982,300067 313908,299970 313745,299903 313692,299920 313696,299969 313541,299920 313575,299864 313524,299785 313578,299777 313557,299749 313576,299700","CAI-G1>ALY-A1":"316989,302769 316307,303450 315608,303707 315525,303647 315296,303960 314603,304366 313767,304628 313401,304591 312344,304681 311852,304971 311656,304995 311022,306218 310662,306585 310378,307138 309873,307128 309400,307528 308425,307935 308012,308183 307516,308121 305663,309594 303933,310598 301414,311271 301070,311267 300462,311904 300129,312034 299678,312040 299534,311977 299590,312064","CAI-G1>CAI-B5":"316989,302769 317171,302587 317162,302457 317248,302338 317214,302314 317240,302262 317074,302161 317043,302180","CAI-G1>CAI-B9":"316989,302769 317171,302587 317161,302464 317187,302409 316464,301904 315922,301790 314840,301653 313920,301398 313678,301292 313506,301262 313109,300958 313037,301029","CAI-G1>CAI-C3":"316989,302769 317171,302587 317175,302394 316459,301902 315918,301792 315849,301850 315895,301803 315922,301662 315833,301436 315826,301169 315896,300855 315995,300796 316121,300527 316015,300374 315969,300231 315804,300089 315291,299386 315231,299237 315128,299175 315034,299064 314976,299044 314331,299188 313947,299170 313841,299088 313795,298890 313696,298799 313555,298776 313383,298804 313171,298757 313144,298787 313250,298614 313266,298455","CAI-G1>CAI-C4":"316989,302769 317171,302587 317161,302464 317187,302409 316469,301906 315922,301790 314846,301654 314014,301425 313676,301177 313693,301101 313121,300776 312916,300695 312792,300774 312649,300686 312453,300612 312329,300498 312353,300446 312194,300401 312161,300202 312090,300134 312091,299864 312019,299846 311899,299872 311807,299845 311611,299587 311441,299517 311358,299435 311280,299418 311143,299459 311051,299450 310883,299517 310905,299720 310932,299722","CAI-G1>CAI-C6":"316989,302769 317171,302587 317161,302464 317187,302409 316469,301906 315922,301790 314846,301654 314014,301425 313676,301177 313693,301101 313121,300776 312916,300695 312792,300774 312649,300686 312450,300609 312329,300498 312353,300446 312194,300401 312161,300202 312090,300134 312091,299864 312019,299846 311899,299872 311810,299846 311609,299585 311441,299517 311317,299421 311140,299459 311043,299452 310740,299579 310666,299582 310765,299566 310756,299539 310278,299231"};for(let i in Bn)Bn[i]=Bn[i].split(" ").map(t=>t.split(",").map(e=>e/1e4));var Qt=(i,t,e)=>new Y(i,t,e),cn=(i,t,e)=>Math.max(t,Math.min(e,i)),Gi=(i,t,e)=>i+(t-i)*e,Ds=i=>i*i*(3-2*i),zn={ML:"#e8833a",LM:"#2f9fd8",X:"#8b7bd8"},Cx="#e5484d",Vi=11,he=()=>(Vi=Vi*16807%2147483647)/2147483647;function $i(i,t,e=0,n=0,s=0,r=0,a=0,o=0){let l=i.index?i.toNonIndexed():i;l.deleteAttribute("uv"),r&&l.rotateX(r),a&&l.rotateY(a),o&&l.rotateZ(o),l.translate(e,n,s);let c=new ce(t),h=l.attributes.position.count,u=new Float32Array(h*3);for(let f=0;f<h;f++)u[f*3]=c.r,u[f*3+1]=c.g,u[f*3+2]=c.b;return l.setAttribute("color",new Ye(u,3)),l}var gt=(i,t,e,n,s,r,a,...o)=>$i(new qe(i,t,e),n,s,r,a,...o),Cn=(i,t,e,n,s,r,a,o,...l)=>$i(new fr(i,t,e,n),s,r,a,o,...l),Wi={},br=i=>i?6.6:4.8;function Yo(i,t,e="map"){let n=i+t+e;if(Wi[n])return Wi[n];let s=br(i),r=[],a="#f1f3f5",o="#1b1f26",l="#8d97a3",c=e==="open",h=e==="map"?t:"#f4f6f8";if(r.push(gt(.9,.24,s+1.9,"#2a2f38",0,.82,s/2+.9)),c)r.push(gt(2.34,.1,s,"#8b6f4a",0,1.1,s/2),gt(2.36,.22,s,t,0,1.12,s/2),gt(2.3,2.44,.06,a,0,2.32,s-.03));else if(r.push(gt(2.34,2.5,s,a,0,2.32,s/2),gt(2.37,e==="map"?.34:.5,s*.985,t,0,1.58,s/2)),e==="yard"){for(let x=.3;x<s-.1;x+=.42)r.push(gt(2.385,2.36,.025,"#d3d9df",0,2.36,x));for(let x=.55;x<s;x+=1.1)r.push(gt(2.2,.03,.05,"#cfd5db",0,3.58,x));r.push(gt(1.02,2.2,.03,"#e2e6ea",.56,2.3,-.012),gt(1.02,2.2,.03,"#e2e6ea",-.56,2.3,-.012));for(let x of[-1,1])for(let y of[1.4,2.3,3.2])r.push(gt(.16,.07,.05,l,x*1.05,y,-.03));for(let x of[-1,1])for(let y=.5;y<s;y+=1.5)r.push(gt(.02,.06,.12,"#ffb02e",x*1.2,1.24,y))}for(let x of[-1,1])r.push(gt(.08,2.54,.08,l,x*1.15,2.32,0),gt(.08,2.54,.08,l,x*1.15,2.32,s)),r.push(gt(.08,.08,s,l,x*1.15,3.56,s/2),gt(.08,.1,s,l,x*1.15,1.08,s/2)),r.push(gt(.05,.4,s*.45,"#5c6672",x*1.05,.78,s*.52));c||r.push(gt(.03,2.3,.03,"#9aa3ad",0,2.3,-.015),gt(.05,.9,.05,l,.18,2,-.03),gt(.05,.9,.05,l,-.18,2,-.03)),r.push(gt(2.2,.16,.12,o,0,.72,-.05),gt(.28,.14,.05,"#d62f2f",.9,.92,-.05),gt(.28,.14,.05,"#d62f2f",-.9,.92,-.05));let u=(x,y,g)=>r.push(Cn(.46,.46,g,18,"#14171c",x,.46,y,0,0,Math.PI/2),Cn(.24,.24,g+.03,12,"#b9c1ca",x,.46,y,0,0,Math.PI/2));for(let x of[-1,1])u(x*.92,1.35,.52),i&&u(x*.92,2.4,.52),u(x*.98,s+1.35,.3);let f=new pr;f.moveTo(0,.62),f.lineTo(0,2.72),f.quadraticCurveTo(.05,2.86,.25,2.88),f.lineTo(1.05,2.84),f.quadraticCurveTo(1.25,2.8,1.33,2.62),f.lineTo(1.74,1.72),f.quadraticCurveTo(1.84,1.5,1.84,1.3),f.lineTo(1.84,.62),f.lineTo(0,.62);let p=new Uo(f,{depth:1.98,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelSegments:2,curveSegments:6});if(r.push($i(p,h,.99,0,s+.22,0,-Math.PI/2)),e!=="map"){r.push(gt(2.13,.16,1.5,t,0,1.36,s+1),gt(1.9,.22,.5,"#20262e",0,2.92,s+1.12),gt(.7,.5,1.3,"#59626d",-.95,.72,s*.2+1.2),Cn(.3,.3,1.2,14,"#aeb6bf",.98,.74,s*.72,Math.PI/2));for(let x of[-1,1])r.push(gt(.36,.2,.9,o,x*.98,.98,s+1.35),gt(.5,.5,.04,"#20242a",x*.92,.42,.55),gt(.03,.06,.2,"#c5ccd3",x*1.075,1.72,s+.52));r.push(gt(.04,.5,.03,o,.3,2.1,s+1.93,-.43),gt(.04,.5,.03,o,-.45,2.1,s+1.93,-.43))}r.push(gt(1.82,1,.05,"#16222e",0,2.2,s+.22+1.6,-.43));for(let x of[-1,1])r.push(gt(.03,.72,.82,"#16222e",x*1.065,2.2,s+.85),gt(.03,1.7,.025,"#000000",x*1.063,1.6,s+.38)),r.push(gt(.1,.5,.16,o,x*1.26,2.15,s+1.62),gt(.26,.05,.05,o,x*1.14,2.36,s+1.6)),r.push(gt(.38,.22,.06,"#fff7d8",x*.76,1.08,s+2.13),gt(.14,.12,.06,"#ff9d2e",x*1,.92,s+2.13));return r.push(gt(1.1,.42,.05,o,0,1.22,s+2.13),gt(2.1,.3,.16,"#3a414c",0,.68,s+2.1),gt(1.7,.5,.7,e==="map"?a:h,0,3.08,s+.75,-.25)),r.push(gt(.5,.28,.04,"#f2f2f2",0,.7,s+2.2)),Wi[n]=$n(r)}var Os=24;function iu(i,t){let e="cargo"+i+t;if(Wi[e])return Wi[e];let n=br(i)-.3,s=Vi,r=[],a=Math.min(t,Os)/Os,o=n*a,l=["#a9783f","#946430","#b9864c","#9d6e38","#b07f49"];Vi=97;let c=Math.max(1,Math.round(n/.62)),h=Math.max(1,Math.ceil(c*a)),u=n/c;for(let f=0;f<h;f++){let p=n+.1-(f+.5)*u,x=f===h-1?Math.max(1,Math.round((c*a-f)*4)):4;r.push(gt(2.1,.1,u*.9,"#8a6a43",0,1.22,p));for(let y=0;y<3;y++)for(let g=0;g<x;g++){let d=he()<.08?"#d9b32e":l[Math.floor(he()*5)],S=(y-1)*.7+he()*.04-.02,v=1.53+g*.54,_=.47+he()*.03;r.push(gt(.63,_,u*.84,d,S,v,p),gt(.07,_+.008,u*.848,"#e3cda3",S,v,p),gt(.2,.14,.01,"#f3f1ea",S+.16,v+.08,p-u*.425))}}if(t>Os)for(let f=0;f<Math.min(9,(t-Os)*2+2);f++)r.push(gt(.62,.4,.6,"#d9483f",(f%3-1)*.7,3.82+Math.floor(f/6)*.42,.7+Math.floor(f/3)%2*.7));return Vi=s,Wi[e]=$n(r)}function Ol(i="#ff8a1f"){return $n([gt(.17,.8,.2,"#27313f",-.12,.4,0),gt(.17,.8,.2,"#27313f",.12,.4,.05),gt(.5,.62,.28,i,0,1.1,0),gt(.51,.07,.29,"#f4f6d0",0,1.02,0),gt(.51,.07,.29,"#f4f6d0",0,1.24,0),gt(.13,.6,.15,i,-.33,1.1,.05,-.3),gt(.13,.6,.15,i,.33,1.12,.1,-.7),$i(new Fi(.15,10,8),"#a9764f",0,1.58,0),$i(new Fi(.18,10,6,0,6.3,0,1.6),"#f7f7f2",0,1.62,0)])}var su=(i,t,e)=>{let n=$n([gt(1.1,.6,1.9,"#f0b71c",0,.65,0),gt(1.1,.5,.5,"#2b2f36",0,.8,-.9),...[-1,1].flatMap(s=>[gt(.07,1.3,.07,"#2b2f36",s*.48,1.55,-.5),gt(.07,1.3,.07,"#2b2f36",s*.48,1.55,.5),gt(.09,2.5,.1,"#3b4048",s*.3,1.35,1.08),gt(.12,.06,1.1,"#3b4048",s*.28,.2,1.65),Cn(.27,.27,.2,14,"#15181c",s*.52,.27,.65,0,0,Math.PI/2),Cn(.24,.24,.2,14,"#15181c",s*.5,.24,-.7,0,0,Math.PI/2)]),gt(1.05,.06,1.1,"#2b2f36",0,2.22,0),gt(.5,.5,.1,"#20242a",0,1.2,-.42)]);return n.rotateY(e),n.translate(i,0,t),n},Us=new we({vertexColors:!0,roughness:.34,metalness:.16}),Ns=new we({vertexColors:!0,roughness:.85,metalness:.05}),qo=Object.fromEntries(Object.entries({none:"#dfe9f2",low:"#f0b429",good:"#3ecf7a",over:"#ff4d50"}).map(([i,t])=>[i,new we({color:t,transparent:!0,opacity:i==="none"?.1:.15,roughness:.1,metalness:.1,depthWrite:!1,side:gn})])),ru=new An({color:"#fff1c4",transparent:!0,opacity:.06,depthWrite:!1,blending:so,side:gn}),Zo=new An({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),Fl={},ou=$n([-1,1].map(i=>{let t=new Do(1.5,9,18,1,!0);return t.rotateX(-Math.PI/2),t.translate(i*.8,.8,4.5),t})),au=new _n(4.6,11).rotateX(-Math.PI/2),lu=i=>Fl[i]||(Fl[i]=new qe(2.36,2.46,br(i)).translate(0,2.34,br(i)/2)),kl=i=>/6\s*M|7\s*TN/i.test(i||"");function Xn(i,t,e=!0,n=!0){let s=new ae(i,t);return s.castShadow=e,s.receiveShadow=n,s}function Yn(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new To(s);return n&&(r.colorSpace=Be),r.anisotropy=8,r}var jo=(i,t,e,n,s,r)=>{for(let a=0;a<n;a++){i.fillStyle=s[Math.floor(he()*s.length)],i.globalAlpha=he()*r;let o=1+he()*3;i.fillRect(he()*t,he()*e,o,o)}i.globalAlpha=1},Jo='"Segoe UI",system-ui,-apple-system,sans-serif';function cu(i,t){let e=new or({antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(devicePixelRatio,2)),e.shadowMap.enabled=!0,e.shadowMap.type=Al,e.shadowMap.autoUpdate=!1,e.toneMapping=Tl,i.prepend(e.domElement);let n=document.createElement("div");n.className="labels",i.append(n);let s=new Rs,r=new Qe(38,1,.5,900),a=new Ts(e);Us.envMap=a.fromScene(new Xo(e),.04).texture;let o=new $o(r,e.domElement);Object.assign(o,{enableDamping:!0,dampingFactor:.12,zoomToCursor:!0,screenSpacePanning:!1,rotateSpeed:.6,zoomSpeed:.9,keyPanSpeed:20});let l=new Oo("#dfeaff","#8b7a5e",1),c=new Fo("#fff",2.5);c.castShadow=!0,c.shadow.mapSize.set(4096,4096),c.shadow.bias=-4e-4,c.shadow.normalBias=.06,s.add(l,c,c.target),s.fog=new Eo("#cfdbe6",200,600);let h=new ae(new Fi(500,24,12),new kn({side:We,depthWrite:!1,fog:!1,uniforms:{top:{value:new ce},low:{value:new ce},day:{value:1},sunDir:{value:Qt(0,1,0)}},vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform vec3 top,low,sunDir;uniform float day;
      float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){vec3 d=normalize(p),c=mix(low,top,smoothstep(-.02,.45,d.y));
        if(d.y>.01){vec2 q=d.xz/(d.y+.12)*1.3;float f=n(q)*.5+n(q*2.1)*.27+n(q*4.3)*.15+n(q*8.7)*.08;c=mix(c,mix(low*1.15,vec3(1.),day),smoothstep(.52,.82,f)*smoothstep(.01,.2,d.y)*mix(.18,.75,day));
          vec2 g=floor(d.xz/(d.y+.3)*170.);c+=step(.9975,h(g))*(1.-day)*h(g+3.)*.8;}
        float s=max(dot(d,normalize(sunDir)),0.);c+=vec3(1.,.85,.6)*(pow(s,900.)*2.+pow(s,18.)*.22)*day;
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}));s.add(h);let u=new xn,f=new xn;s.add(u,f);let p="dock",x=0,y=null,g=null,d={},S="auto",v=!0,_=!0,P=null,D=30,L=!1,W=()=>{v=!0};o.addEventListener("change",W);let b=5.4,E=31,U=44,k=[],it=[],R=54,X=null,B=null,G=[],K="";Zo.map||(Zo.map=Yn(64,128,(I,H,z)=>{let V=I.createRadialGradient(32,32,2,32,32,31);V.addColorStop(0,"rgba(0,0,0,.62)"),V.addColorStop(.55,"rgba(0,0,0,.4)"),V.addColorStop(1,"rgba(0,0,0,0)"),I.scale(1,2),I.fillStyle=V,I.fillRect(0,0,H,z)}));let $=new we({color:"#fff6dd",emissive:"#ffe2a8",emissiveIntensity:0}),Q=new Set([Us,Ns,ru,Zo,$,ou,au,...Object.values(qo)]);function Z(){let I=Xn(Yo(!1,zn.ML,"yard"),Us),H=I.userData;return H.load=Xn(iu(!1,1),Ns),H.glass=new ae(lu(!1),qo.none),H.beam=new ae(ou,ru),H.haze=new ae(au,Zo),H.haze.position.set(0,.07,3.6),H.glass.renderOrder=2,H.beam.visible=!1,I.add(H.load,H.glass,H.beam,H.haze),I.visible=!1,I}let ut=!0;function J(I,H,z,V){let j=H.trip,pt=kl(j.type),rt=I.userData,Bt=ut&&!!j.fill,Ct=br(pt);if(I.geometry=Yo(pt,zn[j.dir],Bt?"open":"yard"),rt.job=H,rt.load.visible=rt.glass.visible=Bt,Bt){let fe=z>=1&&j.fill>1?Os+Math.min(4,Math.ceil((j.fill-1)*20)):Math.round(Math.min(1,j.fill)*z*Os);rt.load.visible=fe>0,fe&&(rt.load.geometry=iu(pt,fe)),rt.glass.geometry=lu(pt),rt.glass.material=qo[j.band]||qo.none}let At=x%1440;rt.beam.visible=V&&(At<370||At>1050),rt.beam.position.z=Ct+2.2,rt.haze.scale.z=pt?1.12:.95,rt.haze.position.z=Ct/2+1}let st=[0,1,2,3].map(()=>{let I=new Ps("#ffd9a0",0,70,1.4);return u.add(I),I}),q=new xn;u.add(q);let _t=Yn(64,256,(I,H,z)=>{I.fillStyle="#c9d0d7",I.fillRect(0,0,H,z);for(let V=0;V<z;V+=16)I.fillStyle="#aab3bc",I.fillRect(0,V,H,3),I.fillStyle="#e2e7eb",I.fillRect(0,V+3,H,3)}),bt=Yn(64,64,(I,H,z)=>{I.fillStyle="#dfe3e7",I.fillRect(0,0,H,z);for(let V=0;V<H;V+=16)I.fillStyle="#c3c9cf",I.fillRect(V,0,4,z),I.fillStyle="#eef1f3",I.fillRect(V+5,0,3,z)});bt.wrapS=bt.wrapT=vi;let Nt=Yn(512,512,(I,H,z)=>{I.fillStyle="#565b61",I.fillRect(0,0,H,z),jo(I,H,z,26e3,["#2f3338","#7d838a","#444950","#696f76"],.35);for(let V=0;V<14;V++){I.strokeStyle="rgba(30,32,36,.25)",I.lineWidth=1+he()*2,I.beginPath();let j=he()*H,pt=he()*z;I.moveTo(j,pt);for(let rt=0;rt<6;rt++)I.lineTo(j+=he()*60-30,pt+=he()*60-30);I.stroke()}});Nt.wrapS=Nt.wrapT=vi;let Rt=Yn(512,512,(I,H,z)=>{I.fillStyle="#c9b48d",I.fillRect(0,0,H,z),jo(I,H,z,18e3,["#b39d75","#d9c7a2","#a8926a"],.3)});Rt.wrapS=Rt.wrapT=vi,Rt.repeat.set(40,40);let Ut=Yn(512,512,(I,H,z)=>{I.fillStyle="#b3b5b2",I.fillRect(0,0,H,z),jo(I,H,z,16e3,["#8f928f","#cfd1cd","#a2a5a1"],.3),I.strokeStyle="rgba(70,74,74,.55)",I.lineWidth=3,I.strokeRect(0,0,H,z);for(let V=0;V<9;V++){let j=I.createRadialGradient(0,0,0,0,0,1),pt=he()*H,rt=he()*z,Bt=14+he()*40;j.addColorStop(0,"rgba(40,40,42,.32)"),j.addColorStop(1,"rgba(40,40,42,0)"),I.save(),I.translate(pt,rt),I.scale(Bt,Bt*.7),I.fillStyle=j,I.fillRect(-1,-1,2,2),I.restore()}});Ut.wrapS=Ut.wrapT=vi;function Kt(I,H){return new ae(new _n(I,H).rotateX(-Math.PI/2),new An({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,opacity:.55,map:Yn(1024,512,(z,V,j)=>{z.lineCap="round";let pt=k.length,rt=V/I,Bt=At=>V/2+At*rt,Ct=At=>At/H*j;for(let At=0;At<pt*3;At++){let fe=-(pt-1)/2*b+At%pt*b+(he()-.5)*.5,Jt=he()*9-2;for(let Re of[-.95,.95])z.strokeStyle=`rgba(18,19,22,${.1+he()*.2})`,z.lineWidth=.34*rt,z.beginPath(),z.moveTo(Bt(fe+Re),Ct(0)),z.bezierCurveTo(Bt(fe+Re),Ct(12),Bt(fe+Re+Jt*.2),Ct(17),Bt(fe+Re+Jt+8),Ct(23+Re)),z.stroke()}})}))}function O(I,H,z,V,j,pt,rt){let Bt=new ae(new _n(pt,rt),new we({transparent:!0,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,map:Yn(512,Math.round(512*rt/pt),(Ct,At,fe)=>{Ct.fillStyle=z,Ct.font=`700 ${H}px ${Jo}`,Ct.textAlign="center",Ct.textBaseline="middle",Ct.fillText(I,At/2,fe/2)})}));return Bt.rotation.x=-Math.PI/2,Bt.position.set(V,.06,j),Bt.receiveShadow=!0,Bt}function Pt(I,H,z,V,j,pt){return new ae(new _n(V,j),new we({roughness:.5,emissive:"#ffffff",emissiveIntensity:.18,map:Yn(1024,Math.round(1024*j/V),(rt,Bt,Ct)=>{rt.fillStyle=H,rt.fillRect(0,0,Bt,Ct),rt.fillStyle=z,rt.font=`700 ${pt}px ${Jo}`,rt.textAlign="center",rt.textBaseline="middle",rt.fillText(I,Bt/2,Ct/2+pt*.04)})}))}let ft=I=>{I.traverse(H=>{if(H.isMesh){!Q.has(H.geometry)&&!Object.values(Wi).includes(H.geometry)&&!Object.values(Fl).includes(H.geometry)&&H.geometry.dispose();for(let z of[].concat(H.material))Q.has(z)||(z.map&&![_t,bt,Nt,Rt,Ut].includes(z.map)&&z.map.dispose(),z.dispose())}}),I.clear()};function wt(I){let H=I.join();if(H===K)return;K=H,Vi=11,k.forEach(ct=>ct.chip.remove()),it.forEach(ct=>ct.chip.remove()),ft(q),k=[],it=[],G=[];let z=I.length;R=Math.max(8,z)*b+6;let V=9.4,j=30,pt=-(z-1)/2*b;X=Qt(R/2+15,0,36);let rt=ct=>(q.add(ct),ct),Bt=(ct,qt,se,Pe,Fe,fn)=>{let Ue=rt(new ae(new _n(ct,qt),se));return Ue.rotation.x=-Math.PI/2,Ue.position.set(Pe,fn,Fe),Ue.receiveShadow=!0,Ue};Bt(900,900,new we({map:Rt,roughness:1}),0,0,-.04);let Ct=Nt.clone();Ct.repeat.set(8,5),Bt(R+26,62,new we({map:Ct,bumpMap:Ct,bumpScale:1.2,roughness:.88}),2,28,0);let At=Nt.clone();At.repeat.set(2,24),Bt(12,300,new we({map:At,roughness:.95}),R/2+27,20,-.01),Bt(16,9,new we({map:Ct,roughness:.95}),R/2+18,36,.005);let fe=Ut.clone();fe.repeat.set(R/6.5,2),Bt(R,13,new we({map:fe,bumpMap:fe,bumpScale:.6,roughness:.9}),0,6.5,.02);let Jt=bt.clone();Jt.repeat.set(R/3,1),rt(Xn(new qe(R,V,j),[0,1,2,3,4,5].map(ct=>new we(ct===2?{color:"#b9bfc5",roughness:.9}:{map:Jt,roughness:.6,metalness:.25})))).position.set(0,V/2,-j/2);let ue=[],an="#3b4350",Ze="#f3d21b";ue.push(gt(R+.3,1,.3,an,0,.5,.02),gt(R+.5,.7,j+.5,"#4a5361",0,V+.1,-j/2),gt(R-.4,.3,j-.4,"#aab1b8",0,V+.4,-j/2)),ue.push(gt(R+.1,.55,.12,Ze,0,7.15,.06)),ue.push(gt(R+.4,.22,2.6,"#5a6472",0,5.75,1.25),gt(R+.4,.3,.1,Ze,0,5.72,2.58));for(let ct=0;ct<Math.floor(R/11);ct++){let qt=-R/2+7+ct*11;ue.push(gt(1.6,.16,j*.7,"#dfe9f2",qt,V+.6,-j/2),gt(2.4,1.3,2,"#cdd3d9",qt+4.6,V+1.15,-8-ct%3*6),Cn(.7,.7,.2,16,"#59626d",qt+4.6,V+1.88,-8-ct%3*6))}let me=-R/2-6;ue.push(gt(12,7.4,16,"#e9e4da",me,3.7,-9),gt(12.4,.4,16.4,"#4a5361",me,7.55,-9),gt(2,2.6,.1,"#22303d",me+3.4,1.3,-.95),gt(3.4,.15,1.6,an,me+3.4,2.85,-.3));let dn=[];for(let ct=0;ct<2;ct++)for(let qt=0;qt<4;qt++)(ct||qt<3)&&dn.push(gt(1.9,1.5,.08,"#ffffff",me-4.4+qt*2.7,2.1+ct*3.1,-.97));I.forEach((ct,qt)=>{let se=pt+qt*b,Pe=1.05;for(let Gn of[-1,1])ue.push(gt(.42,3.7,.55,"#22262d",se+Gn*1.68,Pe+1.75,.2),gt(.26,.8,.3,"#14171b",se+Gn*1.05,.85,.32),gt(.3,.5,.1,Ze,se+Gn*1.68,.75,.4),gt(.14,1,.14,Ze,se+Gn*2.3,.5,1.9));ue.push(gt(3.78,.42,.55,"#22262d",se,Pe+3.55,.2),gt(2.5,.14,.9,"#6d7681",se,.98,.35));let Fe=rt(new ae(new _n(2.96,3.4),new we({color:"#2b2a26",emissive:"#ffcf87",emissiveIntensity:.35})));Fe.position.set(se,Pe+1.7,.07);let fn=rt(new ae(new _n(2.96,3.4).translate(0,-1.7,0),new we({map:_t,roughness:.5,metalness:.3})));fn.position.set(se,Pe+3.4,.1),fn.receiveShadow=!0,rt(Pt(ct==="?"?"?":ct,"#1d232c","#ffffff",1.5,.95,560)).position.set(se,6.42,.1);let ji=new we({color:"#111",emissive:"#30c46c",emissiveIntensity:1.6});rt(new ae(new Fi(.17,12,8),ji)).position.set(se+2.28,3.2,.22),ue.push(gt(.44,.9,.2,"#14171b",se+2.28,3.05,.08)),rt(O(ct,330,"#f4f4f0",se,11.2,2.6,2));let Rr=rt(Z()),zs=rt(new ae(new qe(b-.3,6,11),new An({visible:!1})));zs.position.set(se,3,5),zs.userData.dock=qt;let wi=document.createElement("button");wi.className="chip",wi.onclick=()=>t.dock(qt),n.append(wi);let oi=rt(Xn(Ol(qt%2?"#ff8a1f":"#d6ef3a"),Ns));oi.position.set(se+2.15,0,9.4),oi.visible=!1,k.push({i:qt,no:ct,x:se,man:oi,door:fn,lampM:ji,inside:Fe,truck:Rr,chip:wi,open:0,at:Qt(se,9.9,.4)})}),rt(Kt(R+20,26)).position.set(0,.045,13.5);for(let ct=0;ct<=z;ct++)ue.push(gt(.13,.02,12.4,"#f1efe6",pt+(ct-.5)*b,.05,6.6));let ee=Math.min(8,Math.floor(R/b));for(let ct=0;ct<=ee;ct++)ue.push(gt(.12,.02,10,"#e9c51a",(ct-ee/2)*b,.03,U+4.4));rt(O("WAITING",120,"#e9c51a",0,U-2,16,3.4));for(let ct=0;ct<ee;ct++){let qt=rt(Z()),se=document.createElement("button");se.className="chip wait",n.append(se);let Pe={x:(ct-(ee-1)/2)*b,truck:qt,chip:se,at:Qt((ct-(ee-1)/2)*b,4.4,U+3)};se.onclick=()=>Pe.job&&t.job(Pe.job),qt.userData.wait=Pe,it.push(Pe)}for(let ct=-R/2+4;ct<R/2+8;ct+=5)ue.push(gt(2.2,.02,.14,"#d9d9d2",ct,.03,23.5),gt(2.2,.02,.14,"#d9d9d2",ct,.03,40.5));let _e=R/2+15,De=-R/2-13,Ce=59;for(let ct=De;ct<=_e;ct+=3)ue.push(gt(.1,2.2,.1,"#6d7681",ct,1.1,Ce));ue.push(gt(_e-De,.06,.05,"#89929c",(_e+De)/2,2.1,Ce),gt(_e-De,.06,.05,"#89929c",(_e+De)/2,1.2,Ce),gt(_e-De,.5,.25,"#b8b3a6",(_e+De)/2,.25,Ce));for(let ct=0;ct<Ce;ct+=3)Math.abs(ct-36)>5&&ue.push(gt(.1,2.2,.1,"#6d7681",_e,1.1,ct));for(let[ct,qt]of[[0,31],[41,Ce]])ue.push(gt(.05,.06,qt-ct,"#89929c",_e,2.1,(ct+qt)/2),gt(.05,.06,qt-ct,"#89929c",_e,1.2,(ct+qt)/2),gt(.25,.5,qt-ct,"#b8b3a6",_e,.25,(ct+qt)/2));ue.push(gt(2.6,2.8,2.6,"#e9e4da",_e+1.2,1.4,29),gt(3.1,.25,3.1,an,_e+1.2,2.9,29),gt(2.64,.9,1.7,"#22303d",_e+1.2,1.8,29),gt(.4,1.1,.4,Ze,_e,.55,31.4)),B=rt(Xn($n([gt(.14,.14,9,"#f4f4f4",0,0,4.5),...[1,3,5,7].map(ct=>gt(.15,.15,1,"#d93636",0,0,ct+.5))]),Ns)),B.position.set(_e,1.05,31.4);for(let[ct,qt]of[[De+2,20],[-R*.2,57.5],[R*.27,57.5],[_e-1.5,22]])ue.push(Cn(.1,.16,11,8,"#7b848e",ct,5.5,qt),gt(1.6,.18,.5,"#3b4350",ct,11,qt)),G.push(Qt(ct,10.6,qt)),rt(new ae(new qe(1.4,.06,.4),$)).position.set(ct,10.88,qt);for(let ct=0;ct<z;ct++)rt(new ae(new qe(1.1,.08,.16),$)).position.set(pt+ct*b,5.6,1.9);G.forEach((ct,qt)=>st[qt].position.copy(ct));let $e=(ct,qt,se=1)=>{let Pe=5.2*se,Fe=he()*.5-.25;for(let Ue=0;Ue<7;Ue++)ue.push(Cn(.17*se,.21*se,Pe/7+.03,7,Ue%2?"#8b7050":"#7a6144",ct+Fe*(Ue/7)**2,Pe/7*(Ue+.5),qt));let fn=he()*6;for(let Ue=0;Ue<13;Ue++){let ji=fn+Ue*6.283/13,Wl=["#56763c","#688a48","#4b6a36"][Ue%3],Rr=ct+Fe,zs=Pe,wi=qt;for(let oi=0;oi<4;oi++){let Gn=.72*se,Cr=.5-oi*.42-Ue%2*.22,Pr=new qe((.62-oi*.13)*se,.03,Gn);Pr.translate(0,0,Gn/2),Pr.rotateX(-Cr),Pr.rotateY(ji),ue.push($i(Pr,Wl,Rr,zs,wi)),Rr+=Math.sin(ji)*Math.cos(Cr)*Gn,wi+=Math.cos(ji)*Math.cos(Cr)*Gn,zs+=Math.sin(Cr)*Gn}}};ue.push(su(R/2+5,5,-.7),su(R/2+9.5,1.5,2.2));{let ct=Ol("#d6ef3a");ct.rotateY(-1),ct.translate(R/2+7.2,0,6.4),ue.push(ct);let qt=Ol();qt.rotateY(1.9),qt.translate(R/2+13.2,0,32.8),ue.push(qt)}for(let ct=0;ct<5;ct++){let qt=R/2+3+ct%3*2.3,se=-2-Math.floor(ct/3)*2.2,Pe=3+ct*7%5;for(let Fe=0;Fe<Pe;Fe++)ue.push(gt(1.2,.13,1.2,Fe%2?"#a9824f":"#9b7545",qt,.08+Fe*.16,se))}for(let ct=0;ct<4;ct++)for(let qt=0;qt<2;qt++)ue.push(gt(1.1,.85,1.1,["#c69a63","#b98a52","#d1a974"][(ct+qt)%3],R/2+10.4+ct%2*1.3,.55+qt*.88,-3-Math.floor(ct/2)*1.4));for(let ct=0;ct<4;ct++)ue.push(Cn(.16,.3,.75,10,"#f26a1b",R/2+1.5+ct*3.2,.38,10.8),Cn(.215,.235,.14,10,"#f7f7f2",R/2+1.5+ct*3.2,.46,10.8));let Xe=(ct,qt,se=1)=>{if(he()<.6)return $e(ct,qt,se);ue.push(Cn(.13*se,.2*se,2.4*se,6,"#7a6248",ct,1.2*se,qt));for(let[Pe,Fe,fn,Ue]of[[0,3.1,0,1.3],[.6,2.6,.3,.9],[-.5,2.7,-.4,.95]])ue.push($i(new No(Ue*se,1),["#5d7a45","#6b8a50","#527040"][Math.floor(he()*3)],ct+Pe*se,Fe*se,qt+fn*se))};for(let ct=0;ct<9;ct++)Xe(De+4+ct*(_e-De-8)/8,Ce+3.5+he()*2,.9+he()*.5);for(let ct=0;ct<5;ct++)Xe(De-3-he()*2,4+ct*12,.9+he()*.5);let Me=(ct,qt,se)=>ue.push(gt(1.75,.55,4.1,se,ct,.62,qt),gt(1.55,.5,2.1,"#1c2833",ct,1.12,qt-.15),gt(1.45,.06,1.7,se,ct,1.39,qt-.15),...[-1,1].flatMap(Pe=>[-1.25,1.25].map(Fe=>Cn(.32,.32,.2,12,"#14171c",ct+Pe*.8,.32,qt+Fe,0,0,Math.PI/2))));["#c9ced4","#39424f","#a33a35","#eceff1"].forEach((ct,qt)=>Me(me-4+qt*2.7,4.2,ct)),ue.push(...[0,1,2,3,4].map(ct=>gt(.1,.02,5,"#f1efe6",me-5.35+ct*2.7,.05,4.2)));for(let ct=0;ct<16;ct++){let qt=he()*360-180,se=-48-he()*110;ue.push(gt(12+he()*26,5+he()*8,12+he()*18,["#cfc6b4","#d8d2c6","#bfb8aa","#c7cdd2"][ct%4],qt,4,se))}for(let ct=0;ct<9;ct++){let qt=13+he()*9,se=10+he()*13,Pe=-115+ct*29+he()*8,Fe=-92-he()*50;ue.push(gt(qt,se,12,["#c9b79a","#d6c8b0","#bda98a"][ct%3],Pe,se/2,Fe));for(let fn=2.4;fn<se-1;fn+=3)for(let Ue=-qt/2+1.6;Ue<qt/2-1;Ue+=2.7)(he()<.45?dn:ue).push(gt(1.2,1.4,.1,"#4a5a68",Pe+Ue,fn,Fe+6.03))}rt(Xn($n(ue),Ns));let be=rt(Xn($n(dn),new we({color:"#5f7f98",roughness:.1,metalness:.4,emissive:"#ffd58f",emissiveIntensity:0,envMap:Us.envMap}),!1));q.userData.glass=be.material,rt(Pt("CAI-G1  SORT CENTER","#4a5361","#ffffff",21,1.7,62)).position.set(0,8.35,.08)}function dt(I,H){let z=Qt(X.x+6,0,36),V=Qt(H-7,0,E);if(I<.55){let Ct=Ds(I/.55),At=cn(Ct*3,0,1);return{p:Qt(Gi(z.x,V.x,Ct),0,Gi(36,E,Ds(At))),r:-Math.PI/2-Math.sin(At*Math.PI)*.22}}let j=Ds((I-.55)/.45),pt=Qt(H+1,0,E-1),rt=Qt(H,0,.75),Bt=1-j;return{p:Qt(Bt*Bt*V.x+2*Bt*j*pt.x+j*j*rt.x,0,Bt*Bt*V.z+2*Bt*j*pt.z+j*j*rt.z),r:-Math.PI/2*(1-Ds(cn(j*1.5,0,1)))}}function $t(I,H){let z=Ds(I);if(z<.4)return{p:Qt(H,0,Gi(.75,20,z/.4)),r:0};let V=(z-.4)/.6,j=1-V,pt=Qt(H,0,38),rt=Qt(X.x+8,0,36.5),Bt=Qt(H,0,20),Ct=Qt(j*j*Bt.x+2*j*V*pt.x+V*V*rt.x,0,j*j*Bt.z+2*j*V*pt.z+V*V*rt.z),At=2*j*(pt.x-Bt.x)+2*V*(rt.x-pt.x),fe=2*j*(pt.z-Bt.z)+2*V*(rt.z-pt.z);return{p:Ct,r:Math.atan2(At,fe)}}let zt=2,A=2,M=I=>I.replace(/^CAI-/,""),tt=I=>String(I).replace(/[&<>"']/g,H=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[H]);function vt(){if(!g)return;let I=!1;for(let z of k){let V=null,j="free",pt=0;for(let Jt of g.jobs)if(!(Jt.dock!==z.i||Jt.noDock)){if(x>=Jt.s&&(x<Jt.e||Jt.open)){V=Jt,j="dock";break}x>=Jt.e&&x<Jt.e+A?(V=Jt,j="out",pt=(x-Jt.e)/A):!V&&x>=Jt.s-zt&&x<Jt.s&&(V=Jt,j="in",pt=(x-Jt.s+zt)/zt)}if(z.job=V,z.truck.visible=!!V,V){let Jt=j==="dock"?{p:Qt(z.x,0,.75),r:0}:j==="in"?dt(pt,z.x):$t(pt,z.x),Re=cn((x-V.s)/Math.max(1,V.open?D:V.e-V.s),0,1),ue=V.type==="unload"?j==="in"?1:j==="dock"?1-Re:0:j==="in"?0:j==="dock"?Re:1;J(z.truck,V,ue,j!=="dock"),z.truck.position.copy(Jt.p),z.truck.rotation.y=Jt.r,j!=="dock"&&Jt.p.distanceTo(X)<16&&(I=!0)}z.man.visible=j!=="free",z.man.rotation.y=j==="dock"?Math.PI+.5:-.6;let rt=j==="dock",Bt=rt?Math.floor(x-V.arrived):0,Ct=rt&&Bt>D;z.door.scale.y=rt?.06:1,z.inside.material.emissiveIntensity=rt?.9:.1,z.lampM.emissive.set(rt?"#ff3b30":"#30c46c");let At="chip"+(rt?Ct?" over":" busy":" free")+(d.dock===z.i?" sel":""),fe=rt?`<b>${V.type==="load"?"→":"←"} ${tt(M(V.type==="load"?V.trip.d:V.trip.o))}</b><span>${Bt} min</span>${V.trip.fill?`<em class="f-${V.trip.band}">${Math.round(V.trip.fill*100)}% full</em>`:""}<i style="width:${Math.min(100,Bt/D*100)}%"></i>`:"<span>Free</span>";z.chip.className!==At&&(z.chip.className=At),z.html!==fe&&(z.chip.innerHTML=z.html=fe)}let H=g.jobs.filter(z=>z.noDock?x>=z.s&&x<z.e:x>=z.arrived&&x<z.s-zt);it.forEach((z,V)=>{let j=z.job=H[V];if(z.truck.visible=!!j,z.chip.style.display=j?"":"none",!j)return;J(z.truck,j,j.type==="unload"?1:0,!1),z.truck.position.set(z.x,0,U);let pt=`<b>${tt(M(j.type==="load"?j.trip.d:j.trip.o))}</b><span>${j.noDock?"no dock":"at gate "+Math.floor(x-j.arrived)+"m"}</span>`;z.html!==pt&&(z.chip.innerHTML=z.html=pt)}),B&&(B.rotation.x=I?-1.25:0)}let Mt=2.4,ht=I=>(I-31.38)*96.3*Mt,Ot=I=>(30.08-I)*111*Mt,Et=[30.86,31.98],It=[30.44,29.74],Lt={},jt=[],St=new xn,re=new xn,F=new xn,yt="",kt="";f.add(St,re,F);let Tt=[[31.262,29.74],[31.288,29.8],[31.29,29.86],[31.262,29.93],[31.232,29.98],[31.224,30.02],[31.222,30.06],[31.236,30.1],[31.215,30.135],[31.15,30.165],[31.122,30.185]],Zt=[[31.122,30.185],[31.05,30.21],[30.98,30.27],[30.95,30.35],[30.9,30.44]],oe=[[31.122,30.185],[31.14,30.25],[31.2,30.32],[31.2,30.38],[31.23,30.44]],pe=(I,H)=>{let z=pt=>pt==="CAI-Z2"?"CAI-B5":pt,V=z(I),j=z(H);return Bn[V+">"+j]||(Bn[j+">"+V]?[...Bn[j+">"+V]].reverse():null)},le=I=>I[0]>=Et[0]&&I[0]<=Et[1]&&I[1]<=It[0]&&I[1]>=It[1];function Ft(I){let H=[];for(let z=0;z<I.length;z++)if(le(I[z]))H.push(I[z]);else if(H.length)break;return H}(function(){Vi=5;let H=2048,z=Math.round(H*(Ot(It[1])-Ot(It[0]))/(ht(Et[1])-ht(Et[0]))),V=ee=>(ee-Et[0])/(Et[1]-Et[0])*H,j=ee=>(It[0]-ee)/(It[0]-It[1])*z,pt=Yn(H,z,(ee,_e,De)=>{ee.fillStyle="#e2d3b3",ee.fillRect(0,0,_e,De);let Ce=(Me,be,je,ct)=>{let qt=ee.createRadialGradient(V(Me),j(be),0,V(Me),j(be),je);qt.addColorStop(0,ct),qt.addColorStop(1,ct.replace(/[\d.]+\)$/,"0)")),ee.fillStyle=qt,ee.fillRect(0,0,_e,De)};for(let[Me,be,je]of[[31.02,30.36,420],[31.18,30.38,420],[31.25,30.27,330],[31.1,30.22,300],[31.02,30.13,200],[31.35,30.38,300]])Ce(Me,be,je,"rgba(158,180,116,.75)");for(let[Me,be]of[...Tt])Ce(Me,be,110,"rgba(158,180,116,.55)");for(let[Me,be,je]of[[31.25,30.05,330],[31.35,30.09,280],[31.2,30,220],[31.45,30.03,240],[31.31,29.86,130],[31.47,30.24,140],[31.73,30.28,190],[31,29.96,200]])Ce(Me,be,je,"rgba(197,192,184,.8)");jo(ee,_e,De,3e4,["#cdbb95","#f1e6cc","#b9ad92"],.22);let $e=(Me,be,je)=>{ee.strokeStyle=be,ee.lineWidth=je,ee.lineJoin=ee.lineCap="round",ee.beginPath(),Me.forEach((ct,qt)=>qt?ee.lineTo(V(ct[0]),j(ct[1])):ee.moveTo(V(ct[0]),j(ct[1]))),ee.stroke()},Xe=Me=>new cr(Me.map(be=>Qt(be[0],be[1],0))).getPoints(60).map(be=>[be.x,be.y]);for(let[Me,be]of[[Tt,24],[Zt,15],[oe,13]])$e(Xe(Me),"#7fa7b8",be+6);for(let[Me,be]of[[Tt,24],[Zt,15],[oe,13]])$e(Xe(Me),"#5f9fc0",be);for(let Me of Object.values(Bn))$e(Me,"#a9a08d",11);for(let Me of Object.values(Bn))$e(Me,"#fbf8f0",7);ee.fillStyle="#3f7d9c",ee.font=`italic 600 26px ${Jo}`,ee.save(),ee.translate(V(31.272)-30,j(29.905)),ee.rotate(-1.25),ee.fillText("Nile",0,0),ee.restore(),ee.fillStyle="rgba(90,80,60,.75)",ee.font=`600 24px ${Jo}`,ee.textAlign="left",ee.fillText("Hubs without a map pin",V(31.655),j(30.012))}),rt=ht(Et[1])-ht(Et[0]),Bt=Ot(It[1])-Ot(It[0]),Ct=(ht(Et[0])+ht(Et[1]))/2,At=(Ot(It[0])+Ot(It[1]))/2,fe=new ae(new _n(rt,Bt),new we({map:pt,roughness:1}));fe.rotation.x=-Math.PI/2,fe.position.set(Ct,0,At),fe.receiveShadow=!0,f.add(fe);let Jt=Xn(new qe(rt,3,Bt),new we({color:"#a8916a",roughness:1}),!1);Jt.position.set(Ct,-1.52,At),f.add(Jt);let Re=new ae(new _n(1600,1600),new we({color:"#d9c9a8",roughness:1}));Re.rotation.x=-Math.PI/2,Re.position.y=-3,Re.receiveShadow=!1,f.add(Re);let ue=[...Object.values(Bn),Tt,Zt,oe].map(ee=>ee.map(_e=>[ht(_e[0]),Ot(_e[1])])),an=(ee,_e,De)=>ue.some(Ce=>{for(let $e=1;$e<Ce.length;$e++){let[Xe,Me]=Ce[$e-1],be=Ce[$e][0]-Xe,je=Ce[$e][1]-Me,ct=cn(((ee-Xe)*be+(_e-Me)*je)/(be*be+je*je||1),0,1);if(Math.hypot(ee-Xe-ct*be,_e-Me-ct*je)<De)return!0}return!1}),Ze=[];for(let[ee,_e,De,Ce]of[[31.25,30.05,13,420],[31.35,30.09,11,300],[31.2,30,8,200],[31.45,30.03,9,130],[31.31,29.86,4,60],[31.47,30.24,5,60],[31.74,30.29,6,90],[30.98,29.95,7,110]])for(let $e=0;$e<Ce;$e++){let Xe=Math.sqrt(-2*Math.log(1-he()*.97))*De*.75,Me=he()*6.283,be=ht(ee)+Math.cos(Me)*Xe,je=Ot(_e)+Math.sin(Me)*Xe;an(be,je,1.5)||Ze.push([be,je,.5+he()*.7,.4+he()*he()*2.2,.5+he()*.7])}let me=new Ao(new qe(1,1,1),new we({roughness:.9}),Ze.length),dn=new Te,Si=new vn;Ze.forEach(([ee,_e,De,Ce,$e],Xe)=>{Si.setFromAxisAngle(Qt(0,1,0),Xe%5*.3),me.setMatrixAt(Xe,dn.compose(Qt(ee,Ce/2,_e),Si,Qt(De,Ce,$e))),me.setColorAt(Xe,new ce(["#e6dfd0","#d8cfbd","#efe9dd","#cfc8bb"][Xe%4]))}),me.castShadow=me.receiveShadow=!0,f.add(me)})();function m(I,H){let z=I?6.4:4.4,V=I?4.6:3.2,j=I?2.2:1.5,pt=[gt(z+2,.16,V+3,"#7b8087",0,.08,.4),gt(z,j,V,"#eef0f2",0,j/2,-.5),gt(z+.15,.3,V+.15,H,0,j,-.5),gt(z-.5,.14,V-.5,"#aab1b8",0,j+.15,-.5)],rt=I?6:4;for(let Bt=0;Bt<rt;Bt++)pt.push(gt(z/rt*.62,j*.5,.06,"#4b5563",(Bt-(rt-1)/2)*z/rt,j*.27,V/2-.47));return $n(pt)}function w(){let I=Object.values(y.hubs).sort((z,V)=>z.name.localeCompare(V.name)),H=I.map(z=>z.name+z.kind).join();if(H!==yt){yt=H,F.traverse(V=>V.geometry?.dispose()),F.clear(),Object.values(Lt).forEach(V=>V.tag.remove()),Lt={};let z=0;for(let V of I){let j=t.pin(V.name),pt,rt=t.area(V.name);if(V.name==="ALY-A1"){let fe=Ft(Bn["CAI-G1>ALY-A1"]),Jt=fe[fe.length-1];pt=Qt(ht(Jt[0]),0,Ot(Jt[1])+1.5),rt="Alexandria, 216 km"}else j?pt=Qt(ht(j[1])+(V.name==="CAI-Z2"?-5:V.name==="CAI-B5"?5:0),0,Ot(j[0])-(V.name==="CAI-G1"?3:0)+(/Z2|B5/.test(V.name)?3:0)):(pt=Qt(ht(31.685)+z%6*11.6,0,Ot(29.985)+Math.floor(z/6)*9),z++,rt="");let Bt=V.kind==="MM",Ct=Xn(m(Bt,Bt?"#6d5fc4":"#d9772f"),Ns);Ct.position.copy(pt),Ct.userData.hub=V.name,j||Ct.scale.setScalar(.72),F.add(Ct);let At=document.createElement("button");At.className="tag"+(Bt?" mm":"")+(j?"":" loose"),At.innerHTML=`<b>${tt(V.name)}</b>${rt?`<span>${tt(rt)}</span>`:""}`,At.onclick=()=>t.hub(V.name),n.append(At),Lt[V.name]={p:pt,tag:At,m:Ct,pin:!!j,rank:V.name==="CAI-G1"?-1e6:j?-V.jobs.length-100:-V.jobs.length,at:Qt(pt.x,(Bt?3.4:2.5)*(j?1:.72),pt.z)}}Lt=Object.fromEntries(Object.entries(Lt).sort((V,j)=>V[1].rank-j[1].rank))}mt()}let T={};function N(I,H){let z=I+">"+H,V=Lt[I],j=Lt[H];if(!V||!j)return null;if(T[z]&&T[z].key===yt)return T[z].c;let pt=pe(I,H),rt;if(pt)pt=Ft(I==="ALY-A1"?[...pt].reverse():pt),I==="ALY-A1"&&pt.reverse(),rt=pt.map(Ct=>Qt(ht(Ct[0]),.1,Ot(Ct[1]))),rt[0]=Qt(V.p.x,.1,V.p.z+2.4),rt[rt.length-1]=Qt(j.p.x,.1,j.p.z+2.4);else{let Ct=V.p.clone().lerp(j.p,.5),At=j.p.clone().sub(V.p);Ct.add(Qt(-At.z,0,At.x).multiplyScalar(.08)),rt=new ur(V.p.clone().add(Qt(0,.1,2.2)),Ct,j.p.clone().add(Qt(0,.1,2.2))).getPoints(20)}rt=rt.filter((Ct,At)=>!At||Ct.distanceTo(rt[At-1])>.05);let Bt=new dr;for(let Ct=1;Ct<rt.length;Ct++)Bt.add(new hr(rt[Ct-1],rt[Ct]));return T[z]={key:yt,c:{path:Bt,pts:rt,road:!!pt}},T[z].c}function et(I,H,z,V,j,pt){let rt=[],Bt=[];I.forEach((fe,Jt)=>{let Re=I[Math.max(0,Jt-1)],ue=I[Math.min(I.length-1,Jt+1)],an=ue.clone().sub(Re).setY(0).normalize(),Ze=Qt(-an.z,0,an.x);for(let me of[-1,1])rt.push(fe.x+Ze.x*(pt+me*H/2),j,fe.z+Ze.z*(pt+me*H/2));if(Jt){let me=Jt*2;Bt.push(me-2,me,me-1,me-1,me,me+1)}});let Ct=new on;Ct.setAttribute("position",new Oe(rt,3)),Ct.setIndex(Bt);let At=new ae(Ct,new An({color:z,transparent:!0,opacity:V,side:gn,depthWrite:!1,toneMapped:!1}));return At.renderOrder=Math.round(j*100),At}let xt=I=>t.site(I);function mt(){St.traverse(z=>{z.geometry?.dispose(),z.material?.dispose()}),St.clear(),re.clear(),jt.forEach(z=>z.tag?.remove()),jt=[];let I=new Set,H=0;for(let z of Object.values(y.lanes)){let V=xt(z.o),j=xt(z.d);if(V===j||I.has(V+j))continue;I.add(V+j);let pt=N(V,j);if(!pt)continue;let rt=d.leg?xt(d.leg.o)===V&&xt(d.leg.d)===j:d.hub?V===d.hub||j===d.hub:!1,Bt=(d.leg||d.hub)&&!rt;!pt.road&&!rt||St.add(et(pt.pts,rt?.75:.5,zn[z.dir],rt?.95:Bt?.1:.5,.12+(rt?.1:0)+H++%8*.004,.45))}for(let z of y.trips){let V=xt(z.o),j=xt(z.d);if(V===j||z.arr===null||z.arr<=z.dep)continue;let pt=N(V,j);if(!pt)continue;let rt=Xn(Yo(kl(z.type),zn[z.dir]),Us);rt.scale.setScalar(.42),rt.userData.leg=z,rt.visible=!1,re.add(rt),jt.push({t:z,m:rt,c:pt})}}function Wt(){for(let I of jt){let H=I.t,z=(x-H.dep)/(H.arr-H.dep),V=H.notArrived&&L&&x>H.arr,j=d.leg&&d.leg.id===H.id&&d.leg.o===H.o&&d.leg.dep===H.dep,pt=z>=0&&(z<=1||V)&&(!d.hub||xt(H.o)===d.hub||xt(H.d)===d.hub||j);if(I.m.visible=pt,pt){let rt=cn(z,.001,V?.93:.999),Bt=I.c.path.getPointAt(rt),Ct=I.c.path.getPointAt(Math.min(1,rt+.004)),At=Ct.clone().sub(Bt).setY(0).normalize();I.m.position.set(Bt.x-At.z*.45,.16,Bt.z+At.x*.45),I.m.rotation.y=Math.atan2(At.x,At.z);let fe=t.isLate(H,x);I.m.geometry=Yo(kl(H.type),fe?Cx:zn[H.dir]),I.m.scale.setScalar(j?.8:.5),(fe||j)&&!I.tag&&(I.tag=document.createElement("button"),I.tag.onclick=()=>t.leg(H),n.append(I.tag),I.tag.innerHTML=`<b>${tt(M(H.o))} → ${tt(M(H.d))}</b>`),I.tag&&(I.tag.className="truck"+(fe?" late":"")+(j?" sel":""))}I.tag&&(I.tag.show=pt&&(j||t.isLate(H,x)))}for(let[I,H]of Object.entries(Lt))H.tag.classList.toggle("sel",d.hub===I)}let Ht=(I,H,z)=>new ce(I).lerp(new ce(H),z);function ne(){let I=S==="auto"&&p==="dock",H=I?x%1440/60:10.5,z=Math.sin((H-6.2)/11*Math.PI),V=H>6&&H<18?cn(z*3,0,1):0,j=cn(1-Math.abs(z)*4,0,1)*(H>5.2&&H<18.4?1:0),pt=(H-6.2)/11*Math.PI,rt=Ht("#0b1424","#5f97cf",V),Bt=Ht("#24324a","#cfdde8",V).lerp(new ce("#f0b27a"),j*.6);h.material.uniforms.top.value=rt,h.material.uniforms.low.value=Bt,s.fog.color=Bt;let Ct=p==="dock"?90:190;V>.02?c.position.set(Math.cos(pt)*Ct,Math.max(.32,Math.sin(pt))*Ct,Ct*.62):c.position.set(-Ct*.5,Ct*.8,Ct*.6),h.material.uniforms.day.value=V,h.material.uniforms.sunDir.value.copy(c.position),$.emissiveIntensity=(1-V)*2.4,c.color=V>.02?Ht("#ffb877","#fff4e4",cn(z*2.2,0,1)):new ce("#a9c0ee"),c.intensity=p==="map"?2.6:V>.02?Gi(1.2,3,V):.7,Us.envMapIntensity=Gi(.22,.5,V),l.intensity=p==="map"?1.5:Gi(.62,1.5,V),l.color=Ht("#8fa6d6","#dfeaff",V),e.toneMappingExposure=p==="dock"?Gi(1.15,1,V):.95,st.forEach(Jt=>Jt.intensity=(1-V)*420),q.userData.glass&&(q.userData.glass.emissiveIntensity=(1-V)*.9);let At=c.shadow.camera,fe=p==="dock"?Math.max(48,R*.85):150;At.left=At.bottom=-fe,At.right=At.top=fe,At.near=1,At.far=Ct*3,At.updateProjectionMatrix(),c.target.position.set(p==="dock"?4:0,0,p==="dock"?22:10)}let Yt=()=>i.clientWidth/i.clientHeight<1.05;function Ee(I="overview"){let H=i.clientWidth/i.clientHeight;if(p==="dock"){let z=(R+8)/2/Math.tan(19*Math.PI/180)/cn(H,.45,1.5);return I==="front"?[Qt(0,9+z*.08,z*1.02+4),Qt(0,4,0)]:I==="top"?[Qt(0,Math.max(92,z*1.35),27),Qt(0,0,26)]:Yt()?[Qt(-12,56,94),Qt(0,1,17)]:[Qt(-z*.34,z*.56+5,z*1.08+24),Qt(2,3,15)]}return I==="top"?[Qt(4,Yt()?330:225,6),Qt(4,0,5)]:I==="front"?[Qt(2,58,150),Qt(2,0,16)]:Yt()?[Qt(4,230,150),Qt(4,0,8)]:[Qt(22,168/Math.min(1.25,H)*1.18,150/Math.min(1.25,H)*1.1),Qt(22,0,6)]}function un(I,H,z=750){P={a:r.position.clone(),b:I,c:o.target.clone(),d:H,t:performance.now(),ms:matchMedia("(prefers-reduced-motion:reduce)").matches?1:z},W()}let bn={};function xe(I,H){if(I!==p||H){bn[p]=[r.position.clone(),o.target.clone()];let z=!bn[I]||H;p=I,u.visible=I==="dock",f.visible=I==="map",o.mouseButtons=I==="map"?{LEFT:ln.PAN,MIDDLE:ln.DOLLY,RIGHT:ln.ROTATE}:{LEFT:ln.ROTATE,MIDDLE:ln.DOLLY,RIGHT:ln.PAN},o.touches=I==="map"?{ONE:Rn.PAN,TWO:Rn.DOLLY_ROTATE}:{ONE:Rn.ROTATE,TWO:Rn.DOLLY_PAN},o.minDistance=I==="dock"?14:22,o.maxDistance=I==="dock"?190:340,o.maxPolarAngle=I==="dock"?1.45:1.2,s.fog.near=I==="dock"?160:420,s.fog.far=I==="dock"?520:900,P=null;let[V,j]=z?Ee():bn[I];r.position.copy(V),o.target.copy(j),_=!0,ri()}}function tn(I){let H=r.position.clone().sub(o.target);un(o.target.clone().add(H.setLength(cn(H.length()*I,o.minDistance,o.maxDistance))),o.target.clone(),260)}function si(I){let H=r.position.clone().sub(o.target).applyAxisAngle(Qt(0,1,0),I);un(o.target.clone().add(H),o.target.clone(),320)}function Zi(I){let H=k[I];H&&un(Qt(H.x-9,9.5,25),Qt(H.x,2.4,4))}function Tr(I){let H=Lt[I];H&&un(Qt(H.p.x,44,H.p.z+42),H.p.clone())}function na(I){let H=N(xt(I.o),xt(I.d));if(!H)return;let z=new On().setFromPoints(H.pts),V=z.getCenter(Qt()),j=z.getSize(Qt()),pt=Math.max(46,j.x*1.45/Math.min(1.5,i.clientWidth/i.clientHeight),j.z*1.7);un(Qt(V.x,pt*1.05,V.z+pt*.85),V.setY(0))}function ri(){y&&(p==="dock"?vt():Wt(),ne(),_=!0,W())}let Hn=Qt();function C(I,H,z=!0){Hn.copy(H).project(r);let V=i.clientWidth,j=i.clientHeight,pt=z&&Hn.z<1&&Math.abs(Hn.x)<1.05&&Math.abs(Hn.y)<1.05;if(I.style.visibility=pt?"":"hidden",!pt)return null;let rt=(Hn.x+1)/2*V,Bt=(1-Hn.y)/2*j;return I.style.transform=`translate(-50%,-100%) translate(${rt.toFixed(1)}px,${Bt.toFixed(1)}px)`,[rt,Bt]}function nt(){let I=p==="dock";if(k.length){let j=Hn.copy(k[0].at).project(r).x,pt=Hn.copy(k[Math.min(1,k.length-1)].at).project(r).x,rt=Math.abs(pt-j)/2*i.clientWidth;n.classList.toggle("tight",rt<62),n.classList.toggle("tiny",rt<40)}for(let j of k)C(j.chip,j.at,I);for(let j of it)C(j.chip,j.at,I&&!!j.job);let H=[],z=r.position.distanceTo(o.target)>120;n.classList.toggle("far",z);let V=(j,pt,rt,Bt)=>{let Ct=[j-rt/2,pt-Bt,j+rt/2,pt];return H.some(At=>Ct[0]<At[2]&&Ct[2]>At[0]&&Ct[1]<At[3]&&Ct[3]>At[1])?!1:(H.push(Ct),!0)};for(let j of jt)if(j.tag){let pt=C(j.tag,Qt(j.m.position.x,2.4,j.m.position.z),!I&&j.tag.show);pt&&H.push([pt[0]-34,pt[1]-22,pt[0]+34,pt[1]])}for(let[j,pt]of Object.entries(Lt)){let rt=C(pt.tag,pt.at,!I);rt&&!V(rt[0],rt[1],pt.tag.offsetWidth||60,pt.tag.offsetHeight||20)&&d.hub!==j&&(pt.tag.style.visibility="hidden")}}function at(I){if(P){let rt=cn((I-P.t)/P.ms,0,1),Bt=Ds(rt);r.position.lerpVectors(P.a,P.b,Bt),o.target.lerpVectors(P.c,P.d,Bt),rt>=1&&(P=null),v=!0}o.update();let H=p==="dock"?[R*.7,-30,62]:[150,-100,95],z=o.target,V=cn(z.x,-H[0],H[0])-z.x,j=cn(z.z,H[1],H[2])-z.z,pt=cn(z.y,0,8)-z.y;(V||j||pt)&&(z.add(Qt(V,pt,j)),r.position.add(Qt(V,pt,j))),v&&(v=!1,_&&(e.shadowMap.needsUpdate=!0,_=!1),h.position.copy(r.position),e.render(s,r),nt())}new ResizeObserver(()=>{let I=i.clientWidth,H=i.clientHeight;if(!I||!H)return;e.setSize(I,H);let z=r.aspect;if(r.aspect=I/H,r.updateProjectionMatrix(),v=!0,Math.abs(z-r.aspect)>.25){let[V,j]=Ee();r.position.copy(V),o.target.copy(j),P=null}_=!0,at(performance.now())}).observe(i);let lt=null,ot=new Bo,Xt=e.domElement,te=I=>{let H=Xt.getBoundingClientRect();ot.setFromCamera(new Dt((I.clientX-H.left)/H.width*2-1,-(I.clientY-H.top)/H.height*2+1),r);let z=p==="dock"?q.children.filter(j=>j.userData.dock!==void 0||j.visible&&j.userData.job):[...re.children.filter(j=>j.visible),...F.children],V=ot.intersectObjects(z,!1)[0];return V?V.object.userData:null};Xt.addEventListener("pointerdown",I=>{lt=[I.clientX,I.clientY],P=null}),Xt.addEventListener("pointerup",I=>{if(!lt||Math.hypot(I.clientX-lt[0],I.clientY-lt[1])>5)return;let H=te(I);if(!H)return t.none();H.dock!==void 0?t.dock(H.dock):H.job?t.job(H.job):H.leg?t.leg(H.leg):H.hub&&t.hub(H.hub)});let ie=0;return Xt.addEventListener("pointermove",I=>{I.buttons||performance.now()-ie<60||(ie=performance.now(),Xt.style.cursor=te(I)?"pointer":"grab")}),Xt.addEventListener("dblclick",()=>tn(.6)),{data(I,H){y=I,g=H.g1,D=H.target,L=H.live,wt(H.rows),w(),ri()},time(I,H){x=I,L=H,ri()},select(I){d=I||{},y&&(mt(),ri())},light(I){S=I,ri()},loads(I){ut=I,ri()},setView:xe,home:I=>un(...Ee(I)),zoom:tn,turn:si,focusDock:Zi,focusHub:Tr,focusLeg:na,frame:at,jobAt:I=>k[I]&&k[I].job,get view(){return p}}}var hu={docks:null,volume:0,mode:"actual",minutes:30,spread:0,changeover:5},uu=100,Px=15,du=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},fu=i=>{i=[...i].sort((e,n)=>e-n);let t=i.length>>1;return i.length%2?i[t]:Math.round((i[t-1]+i[t])/2)};function Ix(i,t){let e=i.filter(o=>o.arrived>=0&&o.arrived<1440),n={load:[],other:[]},s=o=>o.type==="load"?"load":"other",r=o=>o.stay!==null&&!o.open&&!o.est&&o.e>o.s;e.filter(r).forEach(o=>n[s(o)].push(o.e-o.s));let a={load:n.load.length?fu(n.load):t.load,other:n.other.length?fu(n.other):t.unload};for(let o of["load","other"])n[o].length||(n[o]=[a[o]]);return{pool:n,list:e.map(o=>({job:o,kind:s(o),arrive:o.arrived,service:r(o)?o.e-o.s:a[s(o)],measured:r(o)}))}}function Lx(i,t,e){return i.kind!=="load"||e.mode==="actual"?Math.max(1,t):Math.max(1,e.mode==="cap"?Math.min(t,e.minutes):e.minutes)}function pu(i,t,e){let n=du(e+1),s=du(7777+e),r=(h,u)=>Math.max(0,Math.min(1439,Math.round(h+(s()*2-1)*u))),a=i.list.map(h=>({...h})),o=Math.max(0,Math.round(a.length*(1+t.volume/100)));for(;a.length>o;)a.splice(Math.floor(n()*a.length),1);let l=i.list;for(;a.length<o&&l.length;){let h=l[Math.floor(n()*l.length)];a.push({...h,arrive:r(h.arrive,45),added:!0})}for(let h of a){if(e){h.arrive=r(h.arrive,10);let u=i.pool[h.kind];h.service=u[Math.floor(s()*u.length)]}t.spread&&(h.arrive=r(h.arrive,t.spread)),h.service=Lx(h,h.service,t)}a.sort((h,u)=>h.arrive-u.arrive);let c=Array(t.docks).fill(-1e9);for(let h of a){let u=c.findIndex(f=>f<=h.arrive);u<0&&(u=c.indexOf(Math.min(...c))),h.dock=u,h.start=Math.max(h.arrive,c[u]),h.end=h.start+h.service,h.wait=h.start-h.arrive,c[u]=h.end+t.changeover}return a}var Dx=i=>{let t=[];i.forEach(([s,r])=>{r>s&&t.push([s,1],[r,-1])}),t.sort((s,r)=>s[0]-r[0]||s[1]-r[1]);let e=0,n=0;for(let s of t)e+=s[1],n=Math.max(n,e);return n};function Ux(i,t){let e=i.length||1,n=Math.max(1440,...i.map(s=>s.end));return{trucks:i.length,wait:i.reduce((s,r)=>s+r.wait,0)/e,worst:Math.max(0,...i.map(s=>s.wait)),waited:i.filter(s=>s.wait>Px).length,queue:Dx(i.map(s=>[s.arrive,s.start])),use:i.reduce((s,r)=>s+r.service,0)/(t.docks*n)}}function Bl(i,t){let e={};for(let n=1;n<=uu;n++){let s=Ux(pu(i,t,n),t);for(let r in s)e[r]=(e[r]||0)+s[r]/uu}return e}function mu(i,t,e,n){let s={...hu,...n,docks:n.docks||e},r=Ix(i,t),a=pu(r,s,0),o=Bl(r,{...hu,docks:e}),l=Bl(r,s),c=[];for(let u=Math.max(1,e-2);u<=e+6;u++){let f=Bl(r,{...s,docks:u});c.push({docks:u,wait:f.wait,share:f.trucks?f.waited/f.trucks:0,use:f.use})}let h=c.find(u=>u.share<=.05);return{p:s,data:r,replay:a,now:o,then:l,sweep:c,enough:h?h.docks:null,measured:r.list.filter(u=>u.measured).length}}function gu(i,t,e,n){let s=[];for(let o of t){let l=o.job;o.wait>0&&s.push({...l,s:o.arrive,e:o.start,arrived:o.arrive,stay:o.wait,wait:0,noDock:!0,dock:0,no:null,open:!1,lost:!1,est:!1}),s.push({...l,s:o.start,e:o.end,arrived:o.start,stay:o.service,wait:o.wait,noDock:!1,dock:o.dock,no:String(o.dock+1),open:!1,lost:!1,est:!1})}s.sort((o,l)=>o.s-l.s||o.e-l.e);let r=s.filter(o=>!o.noDock),a=n(r);return{...i,docks:e.docks,rows:Array.from({length:e.docks},(o,l)=>String(l+1)),jobs:s,slots:a,peak:Math.max(0,...a),noEta:{}}}var Ox="CAI-G1";var hn=i=>i.reduce((t,e)=>t+e,0),Ko=i=>{if(!i.length)return null;i=[...i].sort((e,n)=>e-n);let t=i.length>>1;return i.length%2?i[t]:Math.round((i[t-1]+i[t])/2)},Sr=(i,t)=>{let e={};for(let n of i)(e[t(n)]=e[t(n)]||[]).push(n);return e};function zl(i,t,e){let n=i.hubs[Ox],s=n?n.jobs.filter(d=>d.arrived>=0&&d.arrived<1440):[],r=i.trips.filter(d=>!d.earlier),a=s.filter(d=>d.stay!==null&&!d.open&&!d.est),o=a.filter(d=>d.type==="load").map(d=>({j:d,dock:d.stay,over:Math.max(0,d.stay-t.load)})),l=r.filter(d=>!d.inside).map(d=>({t:d,f:e(d)})),c=l.filter(d=>["ok","late","missing"].includes(d.f.code)),h=c.filter(d=>d.f.code!=="ok"),u=l.filter(d=>d.t.arrReal!==null&&d.t.eta!==null).map(d=>({t:d.t,over:Math.max(0,d.t.arrReal-d.t.eta)})),f=r.filter(d=>d.fill),p=n?n.slots:Array(48).fill(0),x=n?n.docks:8,y=d=>f.filter(S=>S.band===d).length,g=Math.max(0,...p);return{trips:r.length,jobs:s,loads:o,road:l,judged:c,late:h,drives:u,rated:f,slots:p,docks:x,peak:g,peakAt:p.indexOf(g)*30,overSlots:p.filter(d=>d>x).length,missing:h.filter(d=>d.f.code==="missing").length,lateShare:c.length?h.length/c.length:null,load:Ko(o.map(d=>d.dock)),overLoads:o.filter(d=>d.over>0).length,low:y("low"),good:y("good"),over:y("over"),fill:f.length?hn(f.map(d=>d.pk))/hn(f.map(d=>d.cap)):null,packages:hn(f.map(d=>d.pk)),empty:hn(f.map(d=>Math.max(0,d.cap-d.pk))),extra:hn(f.map(d=>Math.max(0,d.pk-d.cap))),lost:{gate:hn(a.map(d=>d.wait)),load:hn(o.map(d=>d.over)),road:hn(u.map(d=>d.over))},notClosed:s.filter(d=>d.lost).length,unknown:l.filter(d=>d.f.code==="check").length,noNumber:s.filter(d=>!d.no).length}}function kx(i){let t=[];for(let e of Object.values(Sr(i,n=>n.lane))){e.sort((s,r)=>s.dep-r.dep);let n=new Set;e.forEach((s,r)=>{if(n.has(s))return;let a=e.slice(r+1).find(o=>!n.has(o)&&o.dep-s.dep<=90&&s.pk+o.pk<=Math.max(s.cap,o.cap));a&&(n.add(s),n.add(a),t.push({lane:s.lane,a:s,b:a,pk:s.pk+a.pk,cap:Math.max(s.cap,a.cap)}))})}return t.sort((e,n)=>n.b.dep-n.a.dep-(e.b.dep-e.a.dep)).reverse()}function vu(i){let t=Object.entries(Sr(i.rated,r=>r.lane)).map(([r,a])=>({name:r,n:a.length,pk:hn(a.map(o=>o.pk)),cap:hn(a.map(o=>o.cap)),empty:hn(a.map(o=>Math.max(0,o.cap-o.pk))),low:a.filter(o=>o.band==="low").length,over:a.filter(o=>o.band==="over").length})).map(r=>({...r,fill:r.pk/r.cap})).sort((r,a)=>a.empty-r.empty),e=Object.entries(Sr(i.loads,r=>r.j.trip.d)).map(([r,a])=>({name:r,n:a.length,typical:Ko(a.map(o=>o.dock)),over:hn(a.map(o=>o.over)),slow:a.filter(o=>o.over>0).length})).sort((r,a)=>a.over-r.over),n=Object.entries(Sr(i.judged,r=>r.t.vendor)).map(([r,a])=>{let o=a.filter(l=>l.t.fill);return{name:r,n:a.length,late:a.filter(l=>l.f.code!=="ok").length,fill:o.length?hn(o.map(l=>l.t.pk))/hn(o.map(l=>l.t.cap)):null}}).sort((r,a)=>a.late/a.n-r.late/r.n||a.n-r.n),s=Array.from({length:12},(r,a)=>{let o=i.loads.filter(l=>Math.floor(l.j.arrived/120)===a);return{from:a*120,n:o.length,typical:Ko(o.map(l=>l.dock))}});return{lanes:t,dest:e,vendors:n,hours:s}}function _u(i,t){return Object.entries(Sr(i.flatMap(e=>e.drives),e=>e.t.lane)).map(([e,n])=>({name:e,n:n.length,real:Ko(n.map(s=>s.t.arrReal-s.t.dep)),plan:n[0].t.dr.min})).filter(e=>e.n>=3&&e.real>e.plan+t).sort((e,n)=>(n.real-n.plan)*n.n-(e.real-e.plan)*e.n)}var Mr=i=>`${String(Math.floor(i/60)%24).padStart(2,"0")}:${String(Math.round(i)%60).padStart(2,"0")}`,Xi=i=>i.replace(/CAI-/g,""),ks=i=>Math.round(i*100)+"%",ii=(i,t,e)=>`${i.toLocaleString("en")} ${i===1?t:e}`,xu=i=>i<90?`${Math.round(i)} min`:`${(i/60).toFixed(i<600?1:0)} hours`;function yu(i,t,e,n){let s=[],r=(l,c,h,u,f)=>s.push({level:l,title:c,text:h,act:u,go:f});if(i.missing&&r(3,`${ii(i.missing,"truck is","trucks are")} late and not arrived`,i.late.filter(l=>l.f.code==="missing").slice(0,4).map(l=>`${Xi(l.t.lane)} (left ${Mr(l.t.dep)})`).join(", ")+".","Call the driver or the hub now.","page:arrivals"),i.peak>i.docks&&r(3,`Docks run out around ${Mr(i.peakAt)}`,`${i.peak} trucks needed a dock at once, and there are ${i.docks}. The limit was passed in ${ii(i.overSlots,"half-hour","half-hours")} of the day.`,"Move some arrivals out of this time. Test it on the Simulation page.","time:"+(i.peakAt+15)),i.over){let l=i.rated.filter(c=>c.band==="over").sort((c,h)=>h.fill-c.fill)[0];r(3,`${ii(i.over,"truck","trucks")} loaded over the maximum`,`${ii(i.extra,"shipment","shipments")} above the limit in total. Highest: ${Xi(l.lane)} at ${Mr(l.dep)}, ${l.pk.toLocaleString("en")} for a limit of ${l.cap.toLocaleString("en")}.`,"Use a Jumbo 6M or split the load on this lane.","fill:over")}if(i.loads.length>=5&&i.overLoads/i.loads.length>.25){let l=t.dest[0],c=i.lost.load;r(i.load>n.load?3:2,`${ks(i.overLoads/i.loads.length)} of loads take longer than ${n.load} min`,`${i.overLoads} of ${i.loads.length} loads, ${xu(c)} lost on the docks. Loads for ${Xi(l.name)} cause ${ks(l.over/c)} of it.`,`Check staging and staffing for ${Xi(l.name)} before the truck docks.`,"page:docks")}if(i.rated.length>=3&&i.low){let l=t.lanes.find(c=>c.low);r(i.low/i.rated.length>.4?3:2,`${ks(i.low/i.rated.length)} of trucks leave below ${n.fillMin}% full`,`${i.low} of ${i.rated.length} trips with a count. Empty space on all trips equals ${(i.empty/n.cap4).toFixed(1)} full Jumbo 4M loads.${l?` Most of it is on ${Xi(l.name)}.`:""}`,"Send a smaller truck, or join trips on the same lane.","fill:low")}let a=kx(i.rated);if(a.length&&r(2,`${ii(a.length,"trip","trips")} could have been avoided`,`Two trucks left within 90 min on the same lane and one could carry both loads. Example: ${Xi(a[0].lane)} at ${Mr(a[0].a.dep)} and ${Mr(a[0].b.dep)}, ${a[0].pk.toLocaleString("en")} together.`,"Check the cut-off times on these lanes.","lane:"+a[0].lane),e.length){let l=e[0];r(2,`${ii(e.length,"lane","lanes")} can rarely meet the plan`,`${Xi(l.name)} usually takes ${l.real} min for a plan of ${l.plan} (${l.n} trips). The plan assumes ${n.speed} km/h.`,"Set real drive times in Settings, so late flags mean a real delay.","lane:"+l.name)}if(i.judged.length>=8){let l=t.vendors.find(c=>c.n>=5&&c.late/c.n>i.lateShare+.15);l&&r(2,`${l.name} is late more often than the others`,`${l.late} of ${l.n} trips late (${ks(l.late/l.n)}). All vendors: ${ks(i.lateShare)}.`,"Review these trips with the vendor. Compare the same lanes first.","page:arrivals")}i.lost.gate>=60&&r(2,`Trucks waited ${xu(i.lost.gate)} between gate and dock`,"Added up over the day. This wait is part of the loading time.","Look at the rush hours: waiting grows when docks are full.","page:docks"),(i.notClosed||i.unknown)&&r(1,`${ii(i.notClosed+i.unknown,"record is","records are")} not closed in the portal`,[i.notClosed&&`${ii(i.notClosed,"visit has","visits have")} no dispatch`,i.unknown&&`${ii(i.unknown,"trip has","trips have")} no arrival`].filter(Boolean).join("; ")+".","Ask the hub to close them. Until then these trips are left out of the figures.",i.notClosed?"visits:lost":"page:arrivals");let o=i.trips?i.rated.length/i.trips:0;return i.trips&&o<.8&&r(1,i.rated.length?`Truck fill is known for ${ks(o)} of trips`:"Truck fill is not known yet",i.rated.length?`${i.rated.length} of ${i.trips} trips have a dispatch mail with a count and a truck size with a limit.`:"It needs the shipment counts from your dispatch mails.",i.rated.length?"Read the fill figures as a sample, not the whole day.":"Connect your mail in Settings.","page:setup"),s.sort((l,c)=>c.level-l.level)}var wr={cap4:1100,cap6:1400,fillMin:80},_i={low:"Below target",good:"On target",over:"Over the max"};function Qo(i,t){let e=t.capType&&t.capType[i];if(e)return e;let n=/(?:^|[^\d.])([46])\s*M/i.exec(i||"");return n?t[n[1]==="4"?"cap4":"cap6"]||wr[n[1]==="4"?"cap4":"cap6"]:null}var Fx=(i,t)=>i>1?"over":i*100>=(t.fillMin??wr.fillMin)?"good":"low";function Hl(i,t){return i.cap=Qo(i.type,t),i.fill=i.pk&&i.cap&&!i.mixed?i.pk/i.cap:null,i.band=i.fill?Fx(i.fill,t):null,i}function Mu(i,t,e,n){let s={};for(let[l,c]of Object.entries(t)){let[h,u]=l.split("|");(s[h]=s[h]||{})[u]=c.to}let r=l=>l?Object.values(l).reduce((c,h)=>c+h,0):0,a=(l,c)=>{let h=e[l]?.st||[],u=s[l]||{},f=new Set;for(let p=0;p<c;p++){f.clear();for(let x=p+1;x<=c;x++)f.add(h[x].h);if(Object.keys(u[h[p].h]||{}).some(x=>!f.has(x)&&h.slice(c+1).some(y=>y.h===x)))return!0}return!1},o={};for(let l of i.trips){let c=r(s[l.id]?.[l.o]),h=e[l.id]?.st||[],u=h.findIndex((f,p)=>f.h===l.o&&h[p+1]?.h===l.d);c&&(l.pk=c),l.mixed=u>0&&a(l.id,u),Hl(l,n),o[l.id+"|"+l.o+"|"+l.d]=l}for(let l of Object.values(i.hubs))for(let c of l.jobs){let h=c.trip,u=s[h.id];if(!u){Hl(h,n);continue}if(c.type==="unload"){let f=Object.values(u).reduce((x,y)=>x+(y[h.at]||0),0),p=o[h.id+"|"+h.o+"|"+h.at];f&&(h.pk=f),h.cap=Qo(h.type,n),h.fill=p?p.fill:null,h.band=p?p.band:null}else{let f=r(u[h.at]),p=(e[h.id]?.st||[]).findIndex(x=>x.h===h.at);f&&(h.pk=f),h.mixed=p>0&&a(h.id,p),Hl(h,n)}}for(let[l,c]of[[i.lanes,"lane"],[i.vehicles,"plate"]]){for(let h of Object.values(l))h.pk=h.capSum=h.known=0;for(let h of i.trips){let u=l[h[c]];u&&h.fill&&!h.earlier&&(u.pk+=h.pk,u.capSum+=h.cap,u.known++)}for(let h of Object.values(l))h.fill=h.capSum?h.pk/h.capSum:null}return i}var Yi=i=>i==null?"–":Math.round(i*100)+"%",qi=i=>Math.round(i).toLocaleString("en"),Gl=i=>i.replace(/CAI-/g,""),Fs=i=>`${String(Math.floor(i/60)%24).padStart(2,"0")}:${String(Math.round(i)%60).padStart(2,"0")}`,ta=i=>i<90?`${Math.round(i)} min`:`${(i/60).toFixed(1)} h`,Bx={3:["act","High"],2:["gap","Medium"],1:["data","Data"]};function Su(i){let{cfg:t,esc:e}=i,n=i.history[i.history.length-1].d,s=i.history.slice(0,-1).map(_=>_.d),r=vu(n),a=_u(i.history.map(_=>_.d),t.grace),o=yu(n,r,a,t);if(!n.trips&&!n.jobs.length)return`<header><div><h2>Analysis</h2><p>${e(i.date)}</p></div></header><p class="note">${i.empty}</p>`;let l=_=>{let P=s.map(_).filter(D=>D!=null);return P.length>=2?P.reduce((D,L)=>D+L,0)/P.length:null},c=(_,P,D,L,W,b,E)=>{let U=l(L),k=U===null||P===null?null:P-U,it=k===null||Math.abs(k)<(W==="%"?.02:1),R=k<0===b;return`<div class="stat"><span>${_}</span><b>${D}</b><small>${E}</small>${k===null?"":`<small class="${it?"":R?"g":"b"}">${it?"same as":`${k>0?"▲":"▼"} ${W==="%"?Math.abs(Math.round(k*100))+" pts":_==="Time lost"?ta(Math.abs(k)):qi(Math.abs(k))+W} vs`} the days before</small>`}</div>`},h=n.lost.load+n.lost.road,u=Math.max(1,n.lost.gate,n.lost.load,n.lost.road),f=[["Driving longer than planned",n.lost.road,`${n.drives.filter(_=>_.over>0).length} of ${n.drives.length} trips`],[`Loading over ${t.load} min`,n.lost.load,`${n.overLoads} of ${n.loads.length} loads`],["Waiting between gate and dock",n.lost.gate,"part of the loading time, not added to the total"]],p=1.4,x=_=>Math.min(_,p)/p*100,y=Object.entries(n.rated.reduce((_,P)=>((_[P.lane]=_[P.lane]||[]).push(P),_),{})).map(([_,P])=>({name:_,l:P,s:r.lanes.find(D=>D.name===_)})).sort((_,P)=>P.s.over-_.s.over||P.s.empty-_.s.empty),g=y.slice(0,10).map(_=>`<div class="srow"><label>${e(Gl(_.name))}<small>${_.l.length} ${_.l.length===1?"trip":"trips"}</small></label><div class="strip"><i class="zone" style="left:${x(t.fillMin/100)}%;width:${x(1)-x(t.fillMin/100)}%"></i><i class="max" style="left:${x(1)}%"></i>${_.l.map(P=>`<button class="pt f-${P.band}" data-go="leg:${i.legOf(P)}" style="left:${x(P.fill)}%" title="${e(`${P.lane}, left ${Fs(P.dep)}: ${qi(P.pk)} of ${qi(P.cap)} shipments, ${Yi(P.fill)}. ${_i[P.band]}`)}" aria-label="${e(`${P.lane} ${Fs(P.dep)} ${Yi(P.fill)} full`)}"></button>`).join("")}</div><b>${Yi(_.s.fill)}</b></div>`).join(""),d=(_,P,D,L)=>{let W=Math.max(P||0,..._.map(b=>b.v||0),1)*1.22;return`<div class="bars" style="--n:${_.length}">${P?`<hr style="bottom:${P/W*100}%">`:""}${_.map(b=>`<div ${b.t?`data-t="${b.t}"`:""} class="${b.on?"on":""}" title="${e(b.tip)}"><em style="bottom:${(b.v||0)/W*100}%">${b.v===null||b.v===0&&!b.zero?"":b.show}</em><i class="${b.hi?"hi":L||""}" style="height:${(b.v||0)/W*100}%"></i></div>`).join("")}</div><div class="barx" style="--n:${_.length}">${_.map(b=>`<span>${b.x}</span>`).join("")}</div>`},S=(_,P,D,L)=>`<div><h4>${_}</h4>${d(i.history.map((W,b)=>{let E=W.d.trips?P(W.d):null;return{v:E,zero:!0,show:E===null?"":D(E),x:`${+W.date.slice(8)}/${+W.date.slice(5,7)}`,on:b===i.history.length-1,tip:`${W.date}: ${E===null?"no figure":D(E)}`}}),L)}</div>`,v=[["low",n.low],["good",n.good],["over",n.over]];return`<header><div><h2>Analysis</h2><p>CAI-G1 with CAI-Z5 and CAI-L2, ${e(i.date)}${i.partial?", day still running":""}. ${n.trips} trips, ${n.loads.length} measured loads${n.packages?`, ${qi(n.packages)} shipments counted`:""}.</p></div><button class="btn noprint" data-report>Download report</button></header>
  <section class="stats">${c("Late trips",n.lateShare,Yi(n.lateShare),_=>_.lateShare,"%",!0,`${n.late.length} of ${n.judged.length} with a known arrival`)}${c("Typical loading",n.load,n.load===null?"–":n.load+" min",_=>_.load," min",!0,`target ${t.load} min`)}${c("Average truck fill",n.fill,Yi(n.fill),_=>_.fill,"%",!1,n.rated.length?`${n.rated.length} trips with a count`:"no mail counts yet")}${c("Docks at the peak",n.peak,`${n.peak} of ${n.docks}`,_=>_.peak,"",!0,n.peak?`at ${Fs(n.peakAt)}`:"")}${c("Time lost",h,ta(h),_=>_.lost.load+_.lost.road," min",!0,"over target, loading and road")}</section>
  <div class="two wide-left"><section><h3>What needs attention</h3>${o.length?o.map(_=>`<div class="find-row l${_.level}" data-go="${e(_.go)}" tabindex="0"><span class="lv">${Bx[_.level][1]}</span><div><b>${e(_.title)}</b><p>${e(_.text)}</p><p class="act">${e(_.act)}</p></div></div>`).join(""):'<p class="note">No gap found with today’s targets.</p>'}</section>
  <section><h3>Where the time goes</h3><p class="note">Minutes over target, all trucks added up.</p>${f.map(([_,P,D])=>`<div class="lost"><div><span>${_}</span><b>${ta(P)}</b></div><i style="width:${P/u*100}%"></i><small>${D}</small></div>`).join("")}
  <h3>Loading time by hour</h3><p class="note">Typical minutes from arrival to dispatch, by arrival time. Dashed line: ${t.load} min target.</p>${d(r.hours.map(_=>({v:_.typical,show:_.typical,hi:_.typical>t.load,x:String(_.from/60).padStart(2,"0"),t:_.n?_.from+60:0,tip:`${Fs(_.from)} to ${Fs(_.from+120)==="00:00"?"24:00":Fs(_.from+120)}: ${_.n?`${_.typical} min, ${_.n} loads`:"no loads"}`})),t.load)}
  <h3>Loading by destination</h3>${r.dest.length?`<table><thead><tr><th>To</th><th>Loads</th><th>Typical</th><th>Over target</th><th>Time lost</th></tr></thead><tbody>${r.dest.slice(0,8).map(_=>`<tr><td>${e(Gl(_.name))}</td><td>${_.n}</td><td><span class="${_.typical>t.load?"b":""}">${_.typical} min</span></td><td>${_.slow}</td><td>${ta(_.over)}</td></tr>`).join("")}</tbody></table>`:'<p class="note">No measured loads.</p>'}</section></div>
  <section><h3>Truck fill</h3>${n.rated.length?`<p class="note">Each mark is one truck. Limits: Jumbo 4M ${qi(t.cap4)}, Jumbo 6M ${qi(t.cap6)} shipments. The shaded zone is the target, ${t.fillMin}% to 100%.</p><div class="mix">${v.map(([_,P])=>P?`<div class="f-${_}" style="flex:${P}" title="${_i[_]}: ${P}"></div>`:"").join("")}</div><div class="keys">${v.map(([_,P])=>`<span><i class="f-${_}"></i>${_i[_]} <b>${P}</b></span>`).join("")}<span>Empty space <b>${qi(n.empty)}</b> shipments</span></div>
  <div class="srow axis2"><label></label><div class="strip">${[0,.25,.5,.75,1,1.25].map(_=>`<span style="left:${x(_)}%">${_*100}%${_===1?" max":""}</span>`).join("")}</div><b>Fill</b></div>${g}${y.length>10?`<p class="note">Showing 10 of ${y.length} lanes, those over the limit or with the most empty space first.</p>`:""}`:'<p class="note">No shipment counts for this day. Connect your dispatch mails in Settings.</p>'}</section>
  <section><h3>Last days</h3>${s.some(_=>_.trips)?`<div class="four">${S("Late trips",_=>_.lateShare===null?null:Math.round(_.lateShare*100),_=>_+"%")}${S("Typical loading (min)",_=>_.load,_=>_,t.load)}${S("Truck fill",_=>_.fill===null?null:Math.round(_.fill*100),_=>_+"%",t.fillMin)}${S("Docks at the peak",_=>_.peak,_=>_,n.docks)}</div><p class="note">Dashed line: target or limit. Days before the first read can be incomplete.</p>`:'<p class="note">Only this day is stored so far.</p>'}</section>
  <div class="two">
  <section><h3>Vendors</h3>${r.vendors.length?`<table><thead><tr><th>Vendor</th><th>Trips</th><th>Late</th><th>Late share</th><th>Fill</th></tr></thead><tbody>${r.vendors.slice(0,8).map(_=>`<tr><td>${e(_.name)}</td><td>${_.n}</td><td>${_.late}</td><td>${Yi(_.late/_.n)}</td><td>${Yi(_.fill)}</td></tr>`).join("")}</tbody></table>`:'<p class="note">No arrivals recorded yet.</p>'}
  </section><section>${a.length?`<h3>Lanes that rarely meet the plan</h3><table><thead><tr><th>Lane</th><th>Trips</th><th>Plan</th><th>Usual</th></tr></thead><tbody>${a.slice(0,6).map(_=>`<tr data-go="lane:${e(_.name)}" tabindex="0"><td>${e(Gl(_.name))}</td><td>${_.n}</td><td>${_.plan} min</td><td><span class="b">${_.real} min</span></td></tr>`).join("")}</tbody></table>`:""}</section></div>`}var Gt=i=>document.getElementById(i),de=i=>String(i??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),ye=i=>{let t=Math.floor(i/1440);return i=(Math.round(i)%1440+1440)%1440,String(i/60|0).padStart(2,"0")+":"+String(i%60).padStart(2,"0")+(t>0?" +"+t:t<0?" −"+-t:"")},yn=i=>Math.round(i*100)+"%",ea=i=>{if(!i.length)return null;i=[...i].sort((e,n)=>e-n);let t=i.length>>1;return i.length%2?i[t]:Math.round((i[t-1]+i[t])/2)},Er=(i,t=20)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg>`,Bs={docks:'<path d="M3 21V9l9-5 9 5v12"/><path d="M7 21v-8h10v8M7 17h10"/>',map:'<path d="M9 4 3 6.5v13L9 17l6 3 6-2.5v-13L15 7z"/><path d="M9 4v13M15 7v13"/>',arrivals:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',vehicles:'<path d="M2 6h12v10H2zM14 10h4l4 3v3h-8z"/><circle cx="6.5" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/>',lanes:'<circle cx="5" cy="18" r="2.4"/><circle cx="19" cy="6" r="2.4"/><path d="M7.4 18H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h7.6"/>',analysis:'<path d="M4 20V10M10 20V4M16 20v-8M21 20H3"/><path d="m14 7 3-3 4 3"/>',load:'<path d="M12 3 4 7v10l8 4 8-4V7z"/><path d="m4 7 8 4 8-4M12 11v10"/>',model:'<rect x="2" y="9" width="5" height="6" rx="1"/><rect x="17" y="9" width="5" height="6" rx="1"/><circle cx="12" cy="12" r="2.6"/><path d="M7 12h2.4M14.6 12H17M12 4v3M12 17v3"/>',portal:'<path d="M12 3v11M8 10l4 4 4-4"/><path d="M4 15v5h16v-5"/>',setup:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',home:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',front:'<rect x="4" y="6" width="16" height="12" rx="1"/><path d="M9 18v-7h6v7"/>',top:'<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 12h16M12 4v16"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',left:'<path d="M20 12a8 8 0 1 1-3-6.2"/><path d="M20 3v4h-4"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',play:'<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',pause:'<path d="M8.500 6v12M15.500 6v12" stroke-width="3.2"/>',side:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16"/>'},wu={docks:["Docks","dock"],map:["Map","map"],arrivals:["Arrivals","map"],vehicles:["Vehicles",null],lanes:["Lanes","map"],model:["Simulation","dock"],analysis:["Analysis",null],portal:["Portal",null],setup:["Settings",null]},yi="CAI-G1";function Eu(i){let t=i.cfg;for(let m in wr)t[m]??=wr[m];let e={trips:[],hubs:{},lanes:{},vehicles:{}},n=480,s=!1,r=!0,a="docks",o={},l=null,c=-1,h="flags",u=i.hasFill?"all":"slow",f="auto",p=null,x=[],y=["docks","analysis","map","arrivals","vehicles","lanes","model",...i.portalPage?["portal"]:[],"setup"];(i.root||document.body).innerHTML=`<div id="app"><nav aria-label="Sections"><div class="mark"><svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><rect width="30" height="30" rx="7" fill="#ffd84a"/><path d="M5 9h12v10H5zM17.5 12.5h4l3.500 3v3.500h-7.500z" fill="#1a1604"/><circle cx="10" cy="20.5" r="2.3" fill="#ffd84a" stroke="#1a1604" stroke-width="1.6"/><circle cx="20.5" cy="20.5" r="2.3" fill="#ffd84a" stroke="#1a1604" stroke-width="1.6"/></svg></div>${y.map(m=>`${m==="setup"?'<div class="sp"></div>':""}<button data-page="${m}">${Er(Bs[m])}<span>${wu[m][0]}</span></button>`).join("")}</nav>
  <header id="top"><h1>${de(i.title)}</h1><div class="day"><button class="btn" id="prev" aria-label="Day before">‹</button><input type="date" id="day" aria-label="Day"><button class="btn" id="next" aria-label="Day after">›</button></div><button class="btn" id="live" title="Follow the present time">Live</button>
  <div class="find"><input id="find" type="search" placeholder="Find trip, plate or hub" aria-label="Find trip, plate or hub" autocomplete="off"><div id="hits"></div></div><span id="status"></span><button class="btn" id="load">${de(i.readLabel)}</button><button class="btn" id="panelbtn" title="Show or hide the panel" aria-label="Show or hide the panel">${Er(Bs.side,18)}</button></header>
  <div id="view"><div id="kpis" class="over"></div><div id="cam" class="over">${[["home","Whole view"],["front","Front view"],["top","From above"],["plus","Zoom in"],["minus","Zoom out"],["left","Turn"],["load","Show or hide the load inside the trucks"],["sun","Always daylight, or light by the clock"]].map(([m,w])=>`<button data-cam="${m}" title="${w}" aria-label="${w}">${Er(Bs[m],18)}</button>`).join("")}</div><div id="hint" class="over"></div><div id="banner" class="over" role="status"></div><div id="card" class="over"></div></div>
  <div id="gantt"><div id="gin"></div></div>
  <div id="time"><button id="play" aria-label="Play or pause">${Er(Bs.play,18)}</button><span id="clock">00:00</span><input type="range" id="slider" min="0" max="1440" aria-label="Time of day"><select id="speed" aria-label="Speed"><option value="1">1 min / sec</option><option value="5" selected>5 min / sec</option><option value="15">15 min / sec</option><option value="60">1 hour / sec</option></select></div>
  <aside id="side"><div id="head"><h2 id="ptitle"></h2><p id="psub"></p></div><div id="body"></div></aside><main id="board"></main>
  <div class="grip gv" data-grip="side" role="separator" aria-orientation="vertical" aria-label="Panel width" tabindex="0" title="Drag to resize, double-click to reset"></div><div class="grip gh" data-grip="gantt" role="separator" aria-orientation="horizontal" aria-label="Timeline height" tabindex="0" title="Drag to resize, double-click to reset"></div></div>`;let g=()=>Core.cairoParts(new Date).day,d=()=>Core.cairoParts(new Date).min,S=()=>Gt("day").value===g(),v=m=>i.judge(m),_=m=>Math.max(0,Math.min(1440,m)),P=()=>e.hubs[yi]||{name:yi,members:new Set([yi]),kind:"MM",jobs:[],rows:[],docks:t.hubDocks[yi]||8,slots:Array(48).fill(0),peak:0,util:0},D=m=>{let w=m.rows.filter(T=>T!=="—");return w.length?w:Array.from({length:m.docks},(T,N)=>String(N+1))},L=m=>m.type==="load"?m.trip.d:m.trip.o,W=m=>m.at||m.trip.at||yi,b=(m,w)=>!!m&&!!w&&m.id===w.id&&m.o===w.o&&m.dep===w.dep;try{p=cu(Gt("view"),{pin:Core.pin,area:Core.area,site:Core.site,isLate:(m,w)=>m.eta!==null&&!m.inside&&w>m.eta+t.grace&&(m.arrReal!==null?w<m.arrReal:!!m.notArrived),dock:m=>{o={dock:m,job:p.jobAt(m)},p.select(o),p.focusDock(m),R(),Nt()},job:m=>{o={job:m},p.select(o),R(),Nt()},leg:m=>k(m),hub:m=>U(m),none:()=>E()})}catch(m){console.error(m),Gt("view").insertAdjacentHTML("beforeend",'<p style="padding:90px 20px;color:#123">3D is not available on this device. The lists still work.</p>')}function E(){if(!Object.keys(o).length)return;let m=o.hub;o={},p?.select(o),R(),m?O():Nt()}function U(m){e.hubs[m]&&(o={hub:m},ht("map",!0),p?.select(o),p?.focusHub(m),R(),Gt("body").scrollTop=0)}function k(m,w){if(m){if(o={leg:m},p&&p.view!=="map"&&(p.setView("map"),Mt()),w){jt(!1),r=!1;let T=m.arr??m.dep;(n<m.dep||n>T)&&Ot(m.dep+Math.max(1,(T-m.dep)*.4)),m.inside||p?.focusLeg(m)}p?.select(o),R(),Nt()}}function it(m){m&&(jt(!1),r=!1,a!=="docks"&&ht("docks",!0),Ot(m.s+Math.min(10,(m.e-m.s)/2)),o={dock:m.noDock?void 0:m.dock,job:m},p?.select(o),m.noDock||p?.focusDock(m.dock),R(),O())}function R(){let m=Gt("card"),w=o.job,T=o.leg,N=[],et="",xt=(Ht,ne)=>ne!=null&&ne!==""&&N.push(`<dt>${Ht}</dt><dd>${ne}</dd>`),mt="",Wt=Ht=>{Ht.pk&&xt("Shipments",Ht.pk.toLocaleString()+(Ht.fill&&!Ht.cap?` (${yn(Ht.fill)} full)`:"")),Ht.cap&&Ht.fill?mt=X(Ht):Ht.pk&&Ht.mixed?xt("Fill","not rated, load from an earlier stop on board"):Ht.pk&&Ht.cap===null&&xt("Fill","no limit set for this truck"),xt("Vehicle",de(Ht.type)),xt("Plate",de(Ht.plate)),xt("Vendor",de(Ht.vendor)),xt("Trip",de(Ht.id))};if(T){let Ht=v(T);et=`${de(T.o)} → ${de(T.d)}`,xt("Status",`<span class="badge ${Ht.code}">${de(Ht.text)}</span>`),xt("Left",ye(T.dep)),xt("Due",T.inside?null:T.eta===null?"no pin":ye(T.eta)),xt("Arrived",T.arrReal===null?"not recorded":ye(T.arrReal)),xt("Road",T.dr.km?T.dr.km+" km":null),Wt(T)}else if(w)et=w.noDock?"Waiting, no free dock":`Dock ${de(w.no||"?")}: ${w.type==="load"?"loading for":"from"} ${de(L(w))}`,xt("In",ye(w.arrived)),w.wait&&xt("At gate",w.wait+" min"),xt("Out",w.open?"still here":w.lost?'<span class="w">not recorded</span>':ye(w.e)),w.stay!==null&&xt("Time here",`<span class="${w.stay>t.load?"b":"g"}">${w.stay} min</span>${w.est?" (assumed)":""}`),xt("Hub",W(w)===yi?null:de(W(w))),Wt(w.trip);else if(o.dock!==void 0){et=`Dock ${de(D(P())[o.dock])}`,xt("Now","Free");let Ht=P().jobs.find(ne=>ne.dock===o.dock&&!ne.noDock&&ne.s>n);xt("Next truck",Ht?`${ye(Ht.s)}, ${de(L(Ht))}`:"none")}m.style.display=et?"block":"none",et&&(m.innerHTML=`<button class="x" data-x aria-label="Close">×</button><h3>${et}</h3>${mt}<dl>${N.join("")}</dl>`)}function X(m){let T=Math.min(1,m.fill)*150,N=m.pk-m.cap;return`<div class="gauge f-${m.band}"><svg viewBox="0 0 214 74" role="img" aria-label="${yn(m.fill)} full"><rect x="4" y="8" width="150" height="46" rx="3" class="gb"/><rect x="${154-T}" y="8" width="${T}" height="46" rx="3" class="gf"/>${m.fill>1?'<path d="M10 8l5-6h28l5 6zM58 8l5-6h28l5 6z" class="gf"/>':""}<path d="M${4+150*(1-t.fillMin/100)} 4v54" class="gt"/><path d="M160 20h24q5 0 7 5l9 14q3 4 3 8v11h-43z" class="gc"/><path d="M176 26h9l8 13h-17z" class="gw"/><circle cx="34" cy="60" r="9"/><circle cx="56" cy="60" r="9"/><circle cx="182" cy="60" r="9"/><text x="${4+150/2}" y="37">${yn(m.fill)}</text></svg><p><b>${_i[m.band]}</b><br>${N>0?`${N.toLocaleString()} over the ${m.cap.toLocaleString()} limit`:`room for ${(-N).toLocaleString()} more of ${m.cap.toLocaleString()}`}</p></div>`}let B=m=>m.pk?m.fill&&m.cap?`<span class="pk f-${m.band}" title="${yn(m.fill)} of ${m.cap.toLocaleString()}. ${_i[m.band]}">${m.pk.toLocaleString()}<i><u style="width:${Math.min(100,m.fill*100)}%"></u></i></span>`:m.pk.toLocaleString():"";function G(m,w,T){if(!w.length)return`<p class="note">${T||"Nothing to show for this day."}</p>`;let N=l!==null&&l<m.length?l:null;return N!==null&&(w=[...w].sort((et,xt)=>{let mt=et.v[N],Wt=xt.v[N];return(typeof mt=="number"&&typeof Wt=="number"?mt-Wt:String(mt).localeCompare(String(Wt)))*c})),`<table><thead><tr>${m.map((et,xt)=>`<th data-s="${xt}">${et}${N===xt?` <span class="ar">${c<0?"↓":"↑"}</span>`:""}</th>`).join("")}</tr></thead><tbody>${w.map(et=>`<tr ${et.go?`data-go="${de(et.go)}" tabindex="0"`:""}>${et.c.map(xt=>`<td>${xt}</td>`).join("")}</tr>`).join("")}</tbody></table>`}let K=m=>`<i class="dot" style="background:${zn[m]}"></i>`,$=(m,w,T="")=>`<div class="tile"><b class="${T}">${m}</b><span>${w}</span></div>`;function Q(m){let w=Math.max(m.docks,...m.slots)*1.08;return`<div class="rush">${m.slots.map((T,N)=>`<button data-t="${N*30+15}" class="${T>m.docks?"hi":""}" style="height:${T/w*100}%" title="${ye(N*30)}: ${T} trucks at once" aria-label="${ye(N*30)}: ${T} trucks at once"></button>`).join("")}<hr style="bottom:${m.docks/w*100}%"></div><div class="axis"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div>`}function Z(m,w,T){let N=m.name===yi;x=m.jobs;let et=m.jobs.some(mt=>mt.trip.pk),xt=(mt,Wt)=>et?[...mt,Wt]:mt;return G(xt(["Trip","In","Out","Min","Dock"],"Load"),w.map(mt=>({go:N?"job:"+m.jobs.indexOf(mt):"",v:xt([L(mt),mt.arrived,mt.e,mt.stay??-1,mt.no||""],mt.trip.pk||-1),c:[`${K(mt.trip.dir)}${mt.type==="load"?"To":"From"} ${de(L(mt))}${W(mt)!==m.name?` <small>${de(W(mt).replace("CAI-",""))}</small>`:""}`,ye(mt.arrived),mt.open?'<span class="g">here</span>':mt.lost?'<span class="w">not closed</span>':ye(mt.e),mt.stay===null?"?":mt.est?`<small>~${mt.stay}</small>`:`<span class="${mt.stay>t.load?"b":""}">${mt.stay}</span>`,mt.noDock?'<span class="b">none</span>':de(mt.no||"?"),...et?[B(mt.trip)]:[]]})),T)}function ut(m,w){let T=e.trips.some(et=>et.pk),N=(et,xt)=>T?[...et,xt]:et;return G(N(["Trip","Left","Due","Arrived","Status"],"Load"),m.map(et=>{let xt=v(et);return{go:"leg:"+e.trips.indexOf(et),v:N([et.o+et.d,et.dep,et.eta??9e9,et.arrReal??9e9,xt.rank],et.pk||-1),c:[`${K(et.dir)}${de(et.o.replace("CAI-",""))} → ${de(et.d.replace("CAI-",""))}`,ye(et.dep),et.eta===null?"–":ye(et.eta),et.arrReal===null?"–":ye(et.arrReal),`<span class="badge ${xt.code}">${de(xt.text)}</span>`,...T?[B(et)]:[]]}}),w)}function J(){let m=e.trips.filter(N=>N.fill&&N.cap&&!N.earlier);if(!m.length)return"";let w=N=>m.filter(et=>et.band===N).length,T=["low","good","over"];return`<h4>Truck fill, ${m.length} trips with a count</h4><div class="mix">${T.map(N=>w(N)?`<div class="f-${N}" style="flex:${w(N)}"></div>`:"").join("")}</div><div class="keys">${T.map(N=>`<button data-fill="${N}"><i class="f-${N}"></i>${_i[N]} <b>${w(N)}</b></button>`).join("")}</div>`}let st=m=>{let w=Object.entries(m.noEta||{});return w.length?`<p class="note w">${w.reduce((T,N)=>T+N[1],0)} inbound trips are not on the docks because their hub has no pin: ${w.map(([T,N])=>`${de(T)} (${N})`).join(", ")}. Enter their drive time in Settings to include them.</p>`:""},q=(m,w,T)=>`<div class="seg">${T.map(([N,et])=>`<button data-${m}="${N}" class="${w===N?"on":""}">${et}</button>`).join("")}</div>`,_t={docks(){let m=P();if(!m.jobs.length)return["CAI-G1 docks","With CAI-Z5 and CAI-L2",`<p class="note">${i.empty}</p>`];let w=m.jobs.filter(Yt=>Yt.stay!==null&&!Yt.open&&!Yt.est),T=w.filter(Yt=>Yt.type==="load").map(Yt=>Yt.stay),N=w.filter(Yt=>Yt.type!=="load").map(Yt=>Yt.stay),et=m.jobs.filter(Yt=>!Yt.est&&Yt.stay>t.load).sort((Yt,Ee)=>Ee.stay-Yt.stay),xt=Math.max(...m.slots),mt=m.slots.indexOf(xt),Wt=m.jobs.filter(Yt=>n>=Yt.arrived&&(n<Yt.e||Yt.open)),Ht=m.jobs.filter(Yt=>Yt.lost),ne=T.filter(Yt=>Yt>t.load).length;return["CAI-G1 docks","With CAI-Z5 and CAI-L2",`<div class="tiles">${$(`${xt} of ${m.docks}`,`docks needed at ${ye(mt*30)}, the peak`,xt>m.docks?"b":"")}${$(T.length?ea(T)+" min":"–",`typical loading, target ${t.load}${T.length&&T.length<5?` (only ${T.length} measured)`:""}`)}${$(T.length?`${ne} of ${T.length}`:"–",`loads over ${t.load} min`,ne?"w":"")}${$(N.length?ea(N)+" min":"–","typical unloading")}</div>
        <h4>Trucks at once. Dashed line: ${m.docks} docks</h4>${Q(m)}
        ${J()}<h4>Truck visits</h4>${q("visits",u,[["slow",`Over ${t.load} min (${et.length})`],["now",`At ${ye(n)} (${Wt.length})`],["all",`All (${m.jobs.length})`],...Ht.length?[["lost",`Not closed (${Ht.length})`]]:[]])}${u==="lost"&&Ht.length?'<p class="note">The portal has an arrival but no dispatch for these trucks, and they look gone: more than 6 hours old, or the plate or dock was used again since. They are not counted as being here now.</p>':""}${Z(m,{slow:et,now:Wt,all:m.jobs,lost:Ht}[u],"No trucks in this group.")}
        <p class="note">${i.dockNote(m,m.rows.filter(Yt=>Yt!=="?"&&Yt!=="—"),w)}</p>${st(m)}`]},map(){let m=o.hub&&e.hubs[o.hub];return m?[m.name,[Core.area(m.name),m.kind==="MM"?"Middle mile":"Last mile",m.members.size>1?"with "+[...m.members].filter(w=>w!==m.name).join(", "):""].filter(Boolean).join(" · "),`<p><button class="btn" data-x>‹ All hubs</button></p><div class="tiles">${$(m.outT,"trips out")}${$(m.inT,"trips in")}</div><h4>Trips</h4>${ut(e.trips.filter(w=>Core.site(w.o)===m.name||Core.site(w.d)===m.name))}<h4>Trucks at once</h4>${Q(m)}<h4>Truck visits</h4>${Z(m,m.jobs)}${i.hubNote?`<p class="note">${i.hubNote}</p>`:""}`]:["Hubs","Click a hub here or on the map",G(["Hub","Area","Out","In","Peak"],Object.values(e.hubs).sort((w,T)=>T.outT+T.inT-w.outT-w.inT).map(w=>({go:"hub:"+w.name,v:[w.name,Core.area(w.name),w.outT,w.inT,w.peak],c:[`<b>${de(w.name)}</b>`,`<small>${de(Core.area(w.name)||"no pin")}</small>`,w.outT,w.inT,w.peak]})))]},arrivals(){let m=e.trips.filter(N=>!N.inside).map(N=>({t:N,f:v(N)})),w={flags:N=>N.f.rank<2||N.f.code==="check",road:N=>N.f.code==="road",ok:N=>N.f.code==="ok",low:N=>N.t.band==="low",good:N=>N.t.band==="good",over:N=>N.t.band==="over",all:()=>!0},T=N=>m.filter(w[N]).length;return["Arrivals",`Due = road distance at ${t.speed} km/h. Flagged ${t.grace} min after that.`,`${q("filter",h,[["flags",`Flagged (${T("flags")})`],["road",`On road (${T("road")})`],["ok",`On time (${T("ok")})`],["all",`All (${T("all")})`]])}${m.some(N=>N.t.band)?q("filter",h,[["low",`Below target (${T("low")})`],["good",`On target (${T("good")})`],["over",`Over max (${T("over")})`]]):""}${ut(m.filter(w[h]).sort((N,et)=>N.f.rank-et.f.rank||et.t.dep-N.t.dep).map(N=>N.t),"No trips in this group.")}${i.arrivalNote?i.arrivalNote(e):""}${i.csv?'<p><button class="btn" data-csv>Export this day to CSV</button></p>':""}`]},vehicles(){let m=Object.values(e.vehicles),w=i.hasFill||m.some(T=>T.fill);return["Vehicles","How full, and how much of the day each truck was working",G(["Plate","Trips",...w?["Fill"]:[],"Time use"],m.sort((T,N)=>N.util-T.util).map(T=>({go:"find:"+T.name,v:[T.name,T.n,...w?[T.fill||0]:[],T.util],c:[`<b>${de(T.name)}</b><br><small>${de(T.type)}, ${de(T.vendor)}</small>`,T.n,...w?[T.fill?`<span class="${T.fill>1?"b":T.fill*100<t.fillMin?"w":"g"}">${yn(T.fill)}</span>`:"–"]:[],`${T.unknown?"≥ ":""}${yn(T.util)}<div class="use"><i style="width:${Math.min(100,T.util*100)}%"></i></div>`]})))+`<p class="note">${i.vehicleNote}</p>`]},lanes(){let m=Object.values(e.lanes),w=m.some(N=>N.real!=null),T=!w||m.some(N=>N.fill);return["Lanes","Hub to hub, with planned drive time",G(["Lane","Trips","Km","Plan",...w?["Real"]:[],...T?["Fill"]:[]],m.sort((N,et)=>et.n-N.n).map(N=>({go:"lane:"+N.name,v:[N.name,N.n,N.dr.km??-1,N.dr.min??-1,...w?[N.real??-1]:[],...T?[N.fill??-1]:[]],c:[K(N.dir)+de(N.name),N.n,N.dr.km??"–",N.inside?"<small>same site</small>":N.dr.min===null?"<small>no pin</small>":N.dr.min+" m",...w?[N.real==null?"–":`<span class="${N.dr.min!==null&&!N.inside&&N.real>N.dr.min+t.grace?"b":""}">${N.real} m</span>`]:[],...T?[N.fill?`<span class="${N.fill>1?"b":N.fill*100<t.fillMin?"w":"g"}">${yn(N.fill)}</span>`:"–"]:[]]})))+(w?`<p class="note">Red: the usual drive is more than ${t.grace} min longer than the plan, so most trips there get flagged.</p>`:"")]},portal(){return i.portalPage()},model(){let m=$t;if(!m)return["Simulation","CAI-G1 dock model",`<p class="note">${i.empty}</p><p class="note">The model needs one day with truck visits. Pick a full past day above.</p>`];let w=m.p,T=(Wt,Ht=0)=>Wt.toFixed(Ht),N=(Wt,Ht,ne,Yt,Ee,un=!0)=>{let bn=+T(Ht,Yt),xe=+T(ne,Yt);return`<tr><td>${Wt}</td><td>${bn}${Ee}</td><td><span class="${bn===xe?"":xe<bn===un?"g":"b"}">${xe}${Ee}</span></td></tr>`},et=(Wt,Ht,ne,Yt)=>`<input type="number" data-m="${Wt}" value="${Ht}" min="${ne}" max="${Yt}">`,xt=Array.from({length:48},(Wt,Ht)=>{let ne=0;for(let Yt=Ht*30;Yt<Ht*30+30;Yt+=5)ne=Math.max(ne,m.replay.filter(Ee=>Ee.arrive<=Yt&&Ee.start>Yt).length);return ne}),mt=Math.max(1,...xt);return["Simulation",`CAI-G1 what-if, built from ${Gt("day").value}`,`<div class="flow" id="flow"></div><p class="note">Press play below to watch the scenario on the 3D docks.</p>
        <h4>Change the scenario</h4><table><tbody>
        <tr><td>Docks</td><td>${et("docks",w.docks,1,30)}</td></tr><tr><td>Volume change (%)</td><td>${et("volume",w.volume,-80,200)}</td></tr>
        <tr><td>Loading time</td><td><select data-m="mode">${[["actual","As measured"],["cap","No longer than"],["fixed","Always"]].map(([Wt,Ht])=>`<option value="${Wt}" ${w.mode===Wt?"selected":""}>${Ht}</option>`).join("")}</select> ${w.mode==="actual"?"":et("minutes",w.minutes,5,240)+" min"}</td></tr>
        <tr><td>Move arrivals up to (min)</td><td>${et("spread",w.spread,0,180)}</td></tr><tr><td>Gap between trucks on a dock (min)</td><td>${et("changeover",w.changeover,0,60)}</td></tr></tbody></table>
        <p><button class="btn" data-reset>Reset</button></p>
        <h4>Result, average of 100 runs</h4><table><thead><tr><th></th><th>As is</th><th>Scenario</th></tr></thead><tbody>
        <tr><td>Trucks</td><td>${Math.round(m.now.trucks)}</td><td>${Math.round(m.then.trucks)}</td></tr>${N("Average wait for a dock",m.now.wait,m.then.wait,0," min")}${N("Trucks waiting over 15 min",m.now.waited,m.then.waited,0,"")}${N("Longest queue",m.now.queue,m.then.queue,0,"")}${N("Longest wait",m.now.worst,m.then.worst,0," min")}
        <tr><td>Dock use</td><td>${yn(m.now.use)}</td><td>${yn(m.then.use)}</td></tr></tbody></table>
        <h4>Queue through the day (one replay)</h4><div class="rush">${xt.map((Wt,Ht)=>`<button data-t="${Ht*30+15}" class="${Wt>2?"hi":""}" style="height:${Wt/mt*100}%" title="${ye(Ht*30)}: ${Wt} waiting" aria-label="${ye(Ht*30)}: ${Wt} waiting"></button>`).join("")}</div><div class="axis"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div>
        <h4>How many docks?</h4><p class="note">${m.enough?`<b>${m.enough} docks</b> keep 95% of trucks waiting 15 min or less in this scenario.`:"Even the largest number tested leaves more than 5% of trucks waiting over 15 min."}</p>
        <table><thead><tr><th>Docks</th><th>Avg wait</th><th>Over 15 min</th><th>Dock use</th></tr></thead><tbody>${m.sweep.map(Wt=>`<tr class="${Wt.docks===w.docks?"sel":""}"><td>${Wt.docks}</td><td>${T(Wt.wait)} min</td><td>${yn(Wt.share)}</td><td>${yn(Wt.use)}</td></tr>`).join("")}</tbody></table>
        <p class="note">${m.measured} of ${m.data.list.length} truck visits have a measured dock time; the others use the day's typical time. "As is" means ${zt} docks with the times as measured.</p>`]},setup(){let m=(T,N,et=1)=>`<input type="number" min="${et}" ${T} value="${N??""}" ${N==null?'placeholder="no pin"':""}>`,w=(T,N)=>T.name.localeCompare(N.name);return["Settings","Changes apply at once",`<table><tbody>${[["load","Dock time target (min)",1],...i.settings||[],["speed","Speed (km/h)",1],["traffic","Extra time for traffic (%)",0],["grace","Flag after due time (min)",0],["docks","Docks at other hubs (guess)",1]].map(([T,N,et])=>`<tr><td>${N}</td><td>${m(`data-g="${T}"`,t[T],et)}</td></tr>`).join("")}</tbody></table><h4>Truck limits (shipments)</h4><table><tbody><tr><td>Jumbo 4M</td><td>${m('data-g="cap4"',t.cap4)}</td></tr><tr><td>Jumbo 6M</td><td>${m('data-g="cap6"',t.cap6)}</td></tr><tr><td>Target starts at (% full)</td><td>${m('data-g="fillMin"',t.fillMin)}</td></tr>${[...new Set(e.trips.map(T=>T.type))].filter(T=>T&&!Qo(T,{...t,capType:{}})).sort().map(T=>`<tr><td>${de(T)}</td><td><input type="number" min="1" data-cap="${de(T)}" value="${t.capType?.[T]??""}" placeholder="no limit"></td></tr>`).join("")}</tbody></table>${i.extraSettings?i.extraSettings(e,m):""}
        <h4>Hubs</h4><table><thead><tr><th>Hub</th><th>Network</th><th>Docks</th></tr></thead><tbody>${Object.values(e.hubs).sort(w).map(T=>`<tr><td>${de(T.name)}${T.members.size>1?` <small>+ ${[...T.members].filter(N=>N!==T.name).map(N=>de(N.replace("CAI-",""))).join(", ")}</small>`:""}</td><td><select data-kind="${de(T.name)}"><option ${T.kind==="MM"?"selected":""}>MM</option><option ${T.kind==="LM"?"selected":""}>LM</option></select></td><td>${m(`data-dock="${de(T.name)}"`,T.docks)}</td></tr>`).join("")}</tbody></table>
        <h4>Planned drive time per lane (min)</h4><p class="note">From road distance. Type your own to replace it; clear it to go back.</p><table><tbody>${Object.values(e.lanes).filter(T=>!T.inside).sort(w).map(T=>`<tr><td>${de(T.name)}</td><td>${m(`data-lane="${de(T.name)}"`,T.dr.min)}</td></tr>`).join("")}</tbody></table>`]}},bt=m=>{let w=m.indexOf(":");return[m.slice(0,w),m.slice(w+1)]};function Nt(){document.querySelectorAll("#body tr[data-go]").forEach(m=>{let[w,T]=bt(m.dataset.go);m.classList.toggle("sel",w==="leg"&&b(e.trips[+T],o.leg)||w==="job"&&!!o.job&&x[+T]===o.job)})}function Rt(){let m=Date.parse(Gt("day").value),w=[];for(let T=6;T>=0;T--){let N=new Date(m-T*864e5).toISOString().slice(0,10),et=zl(T?i.build(N):e,t,v);(!T||et.trips)&&w.push({date:N,d:et})}return w}function Ut(){let m=Gt("board").scrollTop;Gt("board").innerHTML=Su({sim:e,cfg:t,judge:v,date:Gt("day").value,history:i.hasFill?[{date:Gt("day").value,d:zl(e,t,v)}]:Rt(),esc:de,legOf:w=>e.trips.indexOf(w),empty:i.empty,partial:S()}),Gt("board").scrollTop=m}function Kt(){let m=Gt("board").cloneNode(!0);m.querySelectorAll(".noprint").forEach(et=>et.remove()),m.querySelectorAll("[data-go],[data-t]").forEach(et=>{et.removeAttribute("data-go"),et.removeAttribute("data-t"),et.removeAttribute("tabindex")});let T=`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>CAI-G1 analysis ${Gt("day").value}</title><style>${i.css||""}
#ct-root{--bg:#fff;--panel:#fff;--card:#f3f5f8;--line:#dde3ea;--ink:#17202b;--dim:#5b6878;--acc:#8a6d00;position:static!important;height:auto!important;overflow:visible!important;background:#fff}#ct-root #board{display:block;max-width:1120px;margin:0 auto;overflow:visible}#ct-root .b,#ct-root .stat small.b{color:#b3262b}#ct-root .g,#ct-root .stat small.g{color:#1c7a45}#ct-root .w{color:#8a5a00}@media print{section,.find-row{break-inside:avoid}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}body{margin:0}</style></head><body><div id="ct-root">${m.outerHTML}</div></body></html>`,N=document.createElement("a");N.href=URL.createObjectURL(new Blob([T],{type:"text/html"})),N.download=`CAI-G1 analysis ${Gt("day").value}.html`,N.click(),setTimeout(()=>URL.revokeObjectURL(N.href),5e3)}function O(){if(a==="analysis")return Ut();let[m,w,T]=_t[a](),N=Gt("body").scrollTop;Gt("ptitle").textContent=m,Gt("psub").textContent=w,Gt("body").innerHTML=T,Gt("body").scrollTop=N,Nt(),M()}function Pt(){let m=P(),w=Math.max(...m.slots),T=m.slots.indexOf(w),N=e.trips.filter(xe=>!xe.earlier).map(v),et=xe=>N.filter(tn=>tn.code===xe).length,xt=m.jobs.filter(xe=>xe.type==="load"&&!xe.est&&!xe.open&&xe.stay!==null).map(xe=>xe.stay),mt=e.trips.filter(xe=>xe.fill).map(xe=>xe.fill),Wt=e.trips.filter(xe=>xe.fill&&xe.cap&&!xe.earlier),Ht=Wt.reduce((xe,tn)=>xe+tn.pk,0)/(Wt.reduce((xe,tn)=>xe+tn.cap,0)||1),ne=et("missing"),Yt=et("late"),Ee=et("check"),un=[["docks",w?`${w} / ${m.docks}`:"–",w?`docks at peak, ${ye(T*30)}`:"docks at peak",w>m.docks?"bad":""],["arrivals",ne,"late, not arrived",ne?"bad":""],["arrivals",Yt,"arrived late",Yt?"warn":""],...i.hasFill?[["arrivals",Ee,"overdue, to check",Ee?"warn":""],["vehicles",mt.length?yn(mt.reduce((xe,tn)=>xe+tn,0)/mt.length):"–","average fill",""]]:[["docks",xt.length?ea(xt)+" min":"–","typical loading",xt.length&&ea(xt)>t.load?"warn":""],...Wt.length?[["analysis",yn(Ht),"truck fill",Ht>1?"bad":Ht*100<t.fillMin?"warn":""]]:[]],["lanes",e.trips.filter(xe=>!xe.earlier).length,"trips",""]];Gt("kpis").innerHTML=un.map(([xe,tn,si,Zi])=>`<button class="kpi ${Zi}" data-page="${xe}"><b>${tn}</b><span>${si}</span></button>`).join("");let bn=document.querySelector("nav [data-page=arrivals]");bn.querySelector("em")?.remove(),ne&&bn.insertAdjacentHTML("beforeend",`<em>${ne}</em>`)}function ft(){let m=P(),w=D(m),T=mt=>mt.e>0&&mt.s<1440,N=[],et=mt=>mt>m.docks?"background:#c93439;color:#fff":mt>=m.docks*.75?"background:var(--warn);color:#221a00":mt?"background:#26384a;color:#cfe3f3":"color:#3b4757",xt=mt=>{let Wt=Math.max(0,mt.s),Ht=Math.min(1440,mt.e);return`<i data-j="${m.jobs.indexOf(mt)}" class="${mt.est?"est":mt.stay>t.load?"slow":""}" style="left:${Wt/14.4}%;width:${(Ht-Wt)/14.4}%;background:${zn[mt.trip.dir]}" title="${de(`${mt.trip.o} → ${mt.trip.d}, ${ye(mt.arrived)} to ${mt.open?"now":mt.lost?"not recorded":ye(mt.e)}${mt.stay===null?"":`, ${mt.stay} min`}`)}"></i>`};for(let mt of m.jobs.filter(Wt=>Wt.noDock&&T(Wt))){let Wt=N.find(Ht=>Ht[Ht.length-1].e<=mt.s);Wt||N.push(Wt=[]),Wt.push(mt)}Gt("gin").innerHTML=`<div class="gr hours"><label></label><div class="gt">${Array.from({length:12},(mt,Wt)=>`<span style="left:${Wt/12*100}%">${String(Wt*2).padStart(2,"0")}:00</span>`).join("")}</div></div><div class="gr hot"><label>Trucks</label><div class="gt">${m.slots.map((mt,Wt)=>`<b style="${et(mt)}" title="${ye(Wt*30)} to ${ye(Wt*30+30)}: ${mt} trucks at once">${mt||"·"}</b>`).join("")}</div></div>`+w.map((mt,Wt)=>`<div class="gr"><label>${mt==="?"?"No number":"Dock "+de(mt)}</label><div class="gt">${m.jobs.filter(Ht=>Ht.dock===Wt&&!Ht.noDock&&T(Ht)).map(xt).join("")}</div></div>`).join("")+N.map(mt=>`<div class="gr"><label class="b">No dock</label><div class="gt">${mt.map(xt).join("")}</div></div>`).join("")+'<div id="ph"></div>',wt()}function wt(){let m=t.layout||{},w=document.querySelectorAll("#gin .gr").length-1;Gt("gantt").style.setProperty("--rh",m.gantt?Math.max(16,Math.min(44,(Math.min(m.gantt,Gt("gantt").clientHeight||m.gantt)-30)/Math.max(1,w)))+"px":"16px")}function dt(){let m=t.layout||{},w=Gt("app").style,T=Gt("app").getBoundingClientRect();m.side?w.setProperty("--sidew",Math.max(280,Math.min(m.side,T.width-420))+"px"):w.removeProperty("--sidew"),m.gantt?w.setProperty("--gh",Math.max(70,Math.min(m.gantt,T.height-280))+"px"):w.removeProperty("--gh"),wt()}document.querySelectorAll("#app .grip").forEach(m=>{let w=m.dataset.grip,T=xt=>{t.layout={...t.layout,[w]:Math.round(xt)},dt()},N=()=>Gt(w).getBoundingClientRect()[w==="side"?"width":"height"],et=null;m.onpointerdown=xt=>{et={p:w==="side"?xt.clientX:xt.clientY,v:N()},m.setPointerCapture(xt.pointerId),m.classList.add("on"),xt.preventDefault()},m.onpointermove=xt=>{et&&T(et.v+et.p-(w==="side"?xt.clientX:xt.clientY))},m.onpointerup=m.onpointercancel=()=>{et&&(et=null,m.classList.remove("on"),t.layout={...t.layout,[w]:N()},i.save())},m.ondblclick=()=>{t.layout={...t.layout,[w]:0},dt(),i.save()},m.onkeydown=xt=>{let mt={ArrowLeft:24,ArrowUp:24,ArrowRight:-24,ArrowDown:-24}[xt.key];mt&&(xt.preventDefault(),xt.stopPropagation(),T(N()+mt),i.save())}}),addEventListener("resize",()=>dt());let $t=null,zt=8,A=!0;function M(){let m=Gt("flow");if(!m||!$t)return;let w=$t.replay,T=n;m.innerHTML=[["Still to come",w.filter(N=>N.arrive>T).length],["Queue",w.filter(N=>N.arrive<=T&&N.start>T).length],["On a dock",w.filter(N=>N.start<=T&&N.end>T).length],["Left",w.filter(N=>N.end<=T).length]].map(([N,et],xt)=>`${xt?"<i>→</i>":""}<div class="${N==="Queue"&&et?"q":""}"><b>${et}</b><span>${N}</span></div>`).join("")}function tt(){if($t=null,a!=="model")return;let m=P();zt=m.docks,m.jobs.some(w=>w.arrived>=0&&w.arrived<1440)&&($t=mu(m.jobs,t,zt,t.model||{}),e={...e,hubs:{...e.hubs,[yi]:gu(m,$t.replay,$t.p,Core.slots)}})}function vt(m){e=i.build(Gt("day").value),tt(),o.leg&&(o={leg:e.trips.find(N=>b(N,o.leg))}),o.job&&(o.job=P().jobs.find(N=>N.trip.id===o.job.trip.id&&N.type===o.job.type)),o.hub&&!e.hubs[o.hub]&&(o={}),!o.leg&&!o.job&&!o.hub&&o.dock===void 0&&(o={}),p?.data(e,{g1:P(),rows:D(P()),target:t.load,live:r&&S()&&a!=="model"}),p?.select(o),ft(),Pt(),Ot(n),R();let w=document.activeElement,T=w&&w.closest("#body")&&/INPUT|SELECT|TEXTAREA/.test(w.tagName);(m||!T)&&O()}function Mt(){let m=p?p.view:"dock",w=(T,N)=>`<span><i style="background:${T}"></i>${N}</span>`;Gt("gantt").style.display=document.querySelector(".gh").style.display=m==="dock"?"":"none",Gt("hint").innerHTML=w(zn.ML,"to last mile")+w(zn.LM,"to middle mile")+w(zn.X,"within middle mile")+(m==="map"?w("#e5484d","late"):e.trips.some(T=>T.band)?"<span>Load inside: growth while at the dock is estimated</span>":"")+`<span>${m==="map"?"Drag to move, right-drag to turn, scroll to zoom":"Drag to turn, right-drag to move, scroll to zoom"}</span>`,document.querySelector("[data-cam=sun]").style.display=document.querySelector("[data-cam=load]").style.display=m==="dock"?"":"none"}function ht(m,w){let T=a;a=m,l=null,w||(o={},p?.select(o),R());let N=wu[m][1];if(N&&p&&p.view!==N&&p.setView(N),Mt(),document.querySelectorAll("nav [data-page]").forEach(et=>{et.classList.toggle("on",et.dataset.page===m),et.setAttribute("aria-current",et.dataset.page===m?"page":"false")}),Gt("app").classList.remove("wide"),Gt("app").classList.toggle("board",m==="analysis"),Gt("board").scrollTop=0,Gt("body").scrollTop=0,m==="model"||T==="model"){if(o={},r=!1,vt(!0),m==="model"){let et=P().slots;Ot(et.indexOf(Math.max(...et))*30+15),Et()}}else O();!w&&N&&p?.home()}function Ot(m){n=_(m),Gt("slider").value=n,Gt("clock").textContent=n>=1440?"24:00":ye(Math.floor(n)),M(),Gt("live").classList.toggle("on",r&&S());let w=Gt("ph");if(w&&(w.style.left=`calc(66px + (100% - 76px) * ${n/1440})`),p?.time(n,r&&S()),o.dock!==void 0){let T=p?.jobAt(o.dock)||null;T!==o.job&&(o.job=T,R())}}let Et=()=>{let m=Gt("gantt");m.scrollWidth>m.clientWidth&&(m.scrollLeft=66+n/1440*(m.scrollWidth-76)-m.clientWidth/2)},It=0,Lt=m=>{r=!1,Ot(m),Et(),clearTimeout(It),It=setTimeout(()=>a==="docks"&&O(),150)};function jt(m){m!==s&&(s=m,Gt("play").innerHTML=Er(m?Bs.pause:Bs.play,18),m?(r=!1,n>=1440&&Ot(0)):a==="docks"&&O())}function St(){jt(!1),r=!0,S()||(Gt("day").value=g(),i.day?.(g())),vt(!0),Ot(d()),Et()}function re(){let m=P().slots,w=Math.max(...m);Ot(r&&S()?d():w?m.indexOf(w)*30+15:720),Et(),a==="docks"&&O()}function F(m){jt(!1),Gt("day").value=m,r=m===g(),o={},R(),i.day?.(m),vt(!0),re()}function yt(m){let[w,T]=bt(m);if(a==="analysis"&&/^(leg|lane|find)$/.test(w)&&ht("map",!0),w==="page")ht(T);else if(w==="time")ht("docks"),jt(!1),Lt(+T);else if(w==="fill")h=T,ht("arrivals");else if(w==="visits")u=T,ht("docks");else if(w==="hub")U(T);else if(w==="leg")k(e.trips[+T],!0);else if(w==="job")it(x[+T]);else if(w==="lane"){let N=e.trips.filter(et=>et.lane===T);k(N.find(et=>n>=et.dep&&n<=(et.arr??et.dep))||N[0],!0)}else w==="find"&&(Gt("find").value=T,Gt("find").focus(),Tt())}document.addEventListener("click",m=>{let w=Yt=>m.target.closest(Yt),T=w("[data-page]");if(!w(".find")&&!w("tr[data-go^=find]")&&(Gt("hits").style.display="none"),T)return T.classList.contains("kpi")&&T.dataset.page==="arrivals"&&(h="flags"),ht(T.dataset.page);if(w("[data-x]"))return E();let N=w("[data-cam]");if(N){let Yt=N.dataset.cam;if(!p)return;Yt==="plus"?p.zoom(.68):Yt==="minus"?p.zoom(1.45):Yt==="left"?p.turn(Math.PI/6):Yt==="sun"?(f=f==="auto"?"day":"auto",p.light(f)):Yt==="load"?(A=!A,N.classList.toggle("off",!A),p.loads(A)):p.home(Yt==="home"?"overview":Yt);return}let et=w("[data-go]");if(et)return yt(et.dataset.go);let xt=w("[data-t]");if(xt)return jt(!1),a==="analysis"?yt("time:"+xt.dataset.t):Lt(+xt.dataset.t);let mt=w("[data-visits]");if(mt)return u=mt.dataset.visits,O();let Wt=w("[data-filter]");if(Wt)return h=Wt.dataset.filter,O();if(w("[data-report]"))return Kt();let Ht=w("[data-fill]");if(Ht)return yt("fill:"+Ht.dataset.fill);if(w("[data-reset]"))return delete t.model,i.save(),vt(!0);if(w("[data-csv]"))return i.csv(Gt("day").value,e,v);let ne=w("th[data-s]");if(ne){let Yt=+ne.dataset.s;return c=l===Yt?-c:-1,l=Yt,O()}w("#body")&&i.click?.(m,Ft)});let kt=[];function Tt(){let m=Gt("find").value.trim().toLowerCase(),w=Gt("hits");if(m.length<2){kt=[],w.style.display="none";return}kt=Object.values(e.hubs).filter(T=>[...T.members,T.name].some(N=>N.toLowerCase().includes(m))||Core.area(T.name).toLowerCase().includes(m)).slice(0,4).map(T=>["hub:"+T.name,T.name,Core.area(T.name)||"hub"]).concat(e.trips.map((T,N)=>[T,N]).filter(([T])=>(T.id+" "+T.plate).toLowerCase().includes(m)).slice(0,12).map(([T,N])=>["leg:"+N,T.lane,`${ye(T.dep)} · ${T.plate}`])),w.innerHTML=kt.length?kt.map(([,T,N],et)=>`<button data-hit="${et}" class="${et?"":"on"}"><b>${de(T)}</b><span>${de(N)}</span></button>`).join(""):'<p class="note" style="padding:0 9px">Nothing found on this day.</p>',w.style.display="block"}let Zt=m=>{if(!kt[m])return;let w=kt[m][0];Gt("hits").style.display="none",Gt("find").blur(),yt(w)};Gt("find").oninput=Tt,Gt("find").onfocus=Tt,Gt("find").onkeydown=m=>{m.key==="Enter"&&Zt(0),m.key==="Escape"&&(Gt("hits").style.display="none",Gt("find").blur())},Gt("hits").onclick=m=>{let w=m.target.closest("[data-hit]");w&&(m.stopPropagation(),Zt(+w.dataset.hit))},Gt("gin").onclick=m=>{let w=m.target.closest("[data-j]");if(w)return it(P().jobs[+w.dataset.j]);let T=Gt("gin").getBoundingClientRect();jt(!1),Lt((m.clientX-T.left-66)/(T.width-76)*1440)},Gt("slider").oninput=m=>{jt(!1),Lt(+m.target.value)},Gt("play").onclick=()=>jt(!s),Gt("live").onclick=St,Gt("load").onclick=()=>i.read();let oe=m=>F(new Date(Date.parse(Gt("day").value)+m*864e5).toISOString().slice(0,10));Gt("prev").onclick=()=>oe(-1),Gt("next").onclick=()=>oe(1),Gt("day").onchange=()=>Gt("day").value&&F(Gt("day").value),Gt("panelbtn").onclick=()=>Gt("app").classList.toggle("wide"),Gt("body").oninput=m=>i.input?.(m),Gt("body").onchange=async m=>{let w=m.target.dataset,T=m.target.value;if(!(i.change&&await i.change(m,Ft))&&Object.keys(w).length){if(w.m){let N=m.target,et=w.m==="mode"?T:Math.min(+N.max,Math.max(+N.min,Math.round(+T||0)));return t.model={...t.model,[w.m]:et},i.save(),vt(!0)}if(w.cap)t.capType={...t.capType},+T>0?t.capType[w.cap]=Math.round(+T):delete t.capType[w.cap];else if(w.kind)t.kind={...t.kind,[w.kind]:T};else if(w.lane&&T==="")t.transit={...t.transit},delete t.transit[w.lane];else{let N=Math.round(+T);if(!(N>=(w.g==="traffic"||w.g==="grace"?0:1)))return O();if(w.g)t[w.g]=w.g==="docks"?Math.min(N,60):N;else if(w.dock)t.hubDocks={...t.hubDocks,[w.dock]:Math.min(N,60)};else if(w.lane)t.transit={...t.transit,[w.lane]:N};else return}i.save(),vt(!0)}},addEventListener("keydown",m=>{if(i.active&&!i.active()||/INPUT|SELECT|TEXTAREA/.test(m.target.tagName)||m.ctrlKey||m.metaKey||m.altKey)return;let w=m.key;w==="Enter"&&m.target.dataset?.go?yt(m.target.dataset.go):w===" "&&m.target.tagName!=="BUTTON"?(m.preventDefault(),jt(!s)):w==="ArrowRight"?Lt(n+(m.shiftKey?60:5)):w==="ArrowLeft"?Lt(n-(m.shiftKey?60:5)):w==="Escape"?E():/^[1-9]$/.test(w)&&y[w-1]?ht(y[w-1]):w==="l"||w==="L"?St():w==="/"&&(m.preventDefault(),Gt("find").focus())});let pe=performance.now();function le(m){let w=Math.max(0,Math.min(.1,(m-pe)/1e3));pe=m,s&&(Ot(n+w*+Gt("speed").value),n>=1440&&jt(!1)),p?.frame(m),requestAnimationFrame(le)}setInterval(()=>{if(!(!r||document.hidden)){if(!S())return St();vt(),Ot(d())}},6e4);let Ft={refresh:vt,panel:O,best:re,openDay:F,go:ht,esc:de,status:m=>{Gt("status").textContent=m},banner:m=>{Gt("banner").style.display=m?"block":"none",Gt("banner").textContent=m||""},busy:m=>{Gt("load").disabled=m},get day(){return Gt("day").value},get live(){return r&&S()},get sim(){return e},state:()=>({day:Gt("day").value,page:a})};return Gt("day").value=i.startDay||g(),r=S(),y.includes(i.startPage)&&(a=i.startPage),dt(),p?.setView("dock",!0),vt(!0),ht(a),re(),requestAnimationFrame(le),Ft}function Au(i,t,e){let n=a=>`"${String(a??"").replace(/"/g,'""')}"`,s=[["Trip code","From","To","Vehicle","Plate","Vendor","Dispatched","Due","Arrived","Road km","Status","Shipments","Truck limit","Fill %"].map(n).join(",")];for(let a of t.trips)s.push([a.id,a.o,a.d,a.type,a.plate,a.vendor,ye(a.dep),a.eta===null?"":ye(a.eta),a.arrReal===null?"":ye(a.arrReal),a.dr.km??"",e(a).text,a.pk??"",a.cap??"",a.fill?Math.round(a.fill*100):""].map(n).join(","));s.push("",["Trip code","Hub","Dock","From","To","Arrived","Dispatched","Minutes","Packages"].map(n).join(","));for(let a of t.hubs["CAI-G1"]?.jobs||[])s.push([a.trip.id,a.trip.at,a.no||"",a.trip.o,a.trip.d,ye(a.arrived),a.open||a.lost?"":ye(a.e),a.stay??"",a.trip.pk??""].map(n).join(","));let r=document.createElement("a");r.href=URL.createObjectURL(new Blob(["\uFEFF"+s.join(`\r
`)],{type:"text/csv"})),r.download=`CAI-G1 trips ${i}.csv`,r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),5e3)}var Vl=`#ct-root {
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  overflow: auto;
  text-align: left;
  letter-spacing: normal;
  text-transform: none;
}
#ct-root button,
#ct-root input,
#ct-root select,
#ct-root label,
#ct-root h1,
#ct-root h2,
#ct-root h3,
#ct-root h4 {
  text-transform: none;
  letter-spacing: normal;
  margin: 0;
}
#ct-root button {
  padding: 0;
  min-width: 0;
  box-shadow: none;
}
#ct-root table {
  color: inherit;
  font: inherit;
}
#ct-root {
  --bg:#0f141b;
  --rail:#0b0f15;
  --panel:#151b24;
  --card:#1c2430;
  --line:#28313e;
  --ink:#eaf0f6;
  --dim:#97a4b4;
  --acc:#ffd84a;
  --ml:#e8833a;
  --lm:#2f9fd8;
  --mm:#8b7bd8;
  --ok:#3ecf7a;
  --warn:#f0b429;
  --bad:#f2585b;
  --r:9px;
}
#ct-root * {
  box-sizing: border-box;
}
#ct-root {
  margin: 0;
  height: 100%;
  background: var(--bg);
  color: var(--ink);
  font:
    13px/1.45 "Segoe UI",
    system-ui,
    -apple-system,
    sans-serif;
}
#ct-root button,
#ct-root input,
#ct-root select,
#ct-root textarea {
  font: inherit;
  color: inherit;
}
#ct-root button {
  cursor: pointer;
  background: none;
  border: 0;
}
#ct-root :focus-visible {
  outline: 2px solid var(--acc);
  outline-offset: 2px;
}
#ct-root .btn,
#ct-root input,
#ct-root select {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 7px;
  padding: 5px 10px;
  min-height: 32px;
}
#ct-root .btn {
  white-space: nowrap;
}
#ct-root .btn:hover {
  border-color: #46546a;
}
#ct-root .btn:disabled {
  opacity: .5;
}
#ct-root input[type=date] {
  color-scheme: dark;
}
#ct-root #app {
  --side:var(--sidew,410px);
  display: grid;
  height: 100%;
  grid-template: 54px 1fr auto auto/76px minmax(0, 1fr) var(--side);
  grid-template-areas: "nav top top" "nav view side" "nav gantt side" "nav time side";
}
#ct-root #app.wide {
  --side:0px;
}
#ct-root #app.wide #side {
  display: none;
}
#ct-root nav {
  grid-area: nav;
  background: var(--rail);
  border-right: 1px solid var(--line);
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px 6px;
}
#ct-root nav .mark {
  height: 36px;
  display: grid;
  place-items: center;
  margin-bottom: 8px;
}
#ct-root nav button {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  padding: 8px 2px;
  border-radius: 9px;
  color: var(--dim);
  font-size: 11px;
}
#ct-root nav button:hover {
  background: #151c26;
  color: var(--ink);
}
#ct-root nav button.on {
  background: #1f2835;
  color: var(--ink);
}
#ct-root nav button.on svg {
  color: var(--acc);
}
#ct-root nav button em {
  position: absolute;
  top: 3px;
  right: 10px;
  font-style: normal;
  font-size: 10px;
  font-weight: 700;
  background: #d0393d;
  color: #fff;
  border-radius: 9px;
  padding: 0 5px;
  min-width: 17px;
  text-align: center;
}
#ct-root nav .sp {
  flex: 1;
}
#ct-root #top {
  grid-area: top;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 14px;
  border-bottom: 1px solid var(--line);
  background: var(--panel);
  min-width: 0;
}
#ct-root h1 {
  font-size: 15px;
  margin: 0;
  white-space: nowrap;
  font-weight: 650;
}
#ct-root #status {
  color: var(--dim);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
  min-width: 40px;
  text-align: right;
}
#ct-root .day {
  display: flex;
}
#ct-root .day .btn {
  padding: 5px 10px;
}
#ct-root .day > :first-child {
  border-radius: 7px 0 0 7px;
}
#ct-root .day > :last-child {
  border-radius: 0 7px 7px 0;
}
#ct-root .day input {
  border-radius: 0;
  border-left: 0;
  border-right: 0;
  width: 134px;
}
#ct-root .find {
  position: relative;
  width: 230px;
}
#ct-root .find input {
  width: 100%;
}
#ct-root #hits {
  position: absolute;
  z-index: 30;
  top: 36px;
  left: 0;
  width: 320px;
  max-width: 90vw;
  background: var(--card);
  border: 1px solid #3a475a;
  border-radius: 9px;
  box-shadow: 0 14px 34px #0009;
  padding: 4px;
  display: none;
  max-height: 340px;
  overflow: auto;
}
#ct-root #hits button {
  display: flex;
  width: 100%;
  justify-content: space-between;
  gap: 10px;
  padding: 7px 9px;
  border-radius: 6px;
  text-align: left;
}
#ct-root #hits button:hover,
#ct-root #hits button.on {
  background: #2a3545;
}
#ct-root #hits span {
  color: var(--dim);
}
#ct-root #view {
  grid-area: view;
  position: relative;
  min-height: 0;
  overflow: hidden;
  background: #cfdbe6;
}
#ct-root #view canvas {
  display: block;
  touch-action: none;
}
#ct-root #side {
  grid-area: side;
  border-left: 1px solid var(--line);
  background: var(--panel);
  display: flex;
  flex-direction: column;
  min-height: 0;
}
#ct-root #head {
  padding: 14px 16px 8px;
}
#ct-root #head h2 {
  font-size: 17px;
  margin: 0;
  font-weight: 650;
}
#ct-root #head p {
  margin: 2px 0 0;
  color: var(--dim);
}
#ct-root #body {
  overflow: auto;
  padding: 0 16px 24px;
  flex: 1;
  min-height: 0;
  scrollbar-color: #3a475a transparent;
}
#ct-root #gantt {
  grid-area: gantt;
  overflow-x: auto;
  border-top: 1px solid var(--line);
  background: var(--panel);
  scrollbar-color: #3a475a transparent;
}
#ct-root #gin {
  position: relative;
  min-width: 860px;
  padding: 5px 10px 7px 0;
  cursor: pointer;
}
#ct-root .gr {
  display: flex;
  height: var(--rh,16px);
}
#ct-root .gr > label {
  width: 66px;
  flex: none;
  font-size: 10.5px;
  color: var(--dim);
  padding-left: 12px;
  line-height: var(--rh,16px);
  pointer-events: none;
  white-space: nowrap;
}
#ct-root .gt {
  position: relative;
  flex: 1;
  border-bottom: 1px solid #1f2733;
  background:
    repeating-linear-gradient(
      90deg,
      #232c39 0 1px,
      transparent 1px calc(100%/24));
}
#ct-root .gt i {
  position: absolute;
  top: 2px;
  bottom: 2px;
  border-radius: 3px;
  min-width: 2px;
}
#ct-root .gt i.est {
  opacity: .55;
}
#ct-root .gt i.slow {
  box-shadow: inset 0 -3px var(--bad);
}
#ct-root .gt i:hover {
  filter: brightness(1.3);
}
#ct-root .hours {
  height: 14px;
}
#ct-root .hot {
  height: 16px;
}
#ct-root .hot label,
#ct-root .hours label {
  line-height: 16px;
}
#ct-root .hours .gt {
  background: none;
  border: 0;
}
#ct-root .hours span {
  position: absolute;
  font-size: 10px;
  color: var(--dim);
}
#ct-root .hot .gt {
  background: none;
  display: flex;
  border: 0;
}
#ct-root .hot b {
  flex: 1;
  font-size: 10px;
  text-align: center;
  line-height: 15px;
  height: 15px;
  margin-left: 1px;
  border-radius: 2px;
  font-weight: 600;
}
#ct-root #ph {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 2px;
  background: var(--acc);
  pointer-events: none;
}
#ct-root #time {
  grid-area: time;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 14px;
  border-top: 1px solid var(--line);
  background: var(--panel);
}
#ct-root #play {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--acc);
  color: #1a1604;
  display: grid;
  place-items: center;
  flex: none;
}
#ct-root #clock {
  font-weight: 650;
  font-size: 20px;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  width: 60px;
}
#ct-root #slider {
  flex: 1;
  min-width: 60px;
  accent-color: var(--acc);
  background: none;
  border: 0;
  padding: 0;
}
#ct-root #live.on {
  background: #1d3a2a;
  border-color: #2f7a50;
  color: #7cf0ae;
}
#ct-root #live.on::before {
  content: "";
  display: inline-block;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--ok);
  margin-right: 6px;
}
#ct-root .over {
  position: absolute;
  z-index: 5;
}
#ct-root #kpis {
  left: 12px;
  top: 12px;
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  right: 64px;
  pointer-events: none;
}
#ct-root .kpi {
  pointer-events: auto;
  background: #10161eea;
  border: 1px solid #2b3543;
  border-radius: var(--r);
  padding: 6px 12px 7px;
  text-align: left;
  min-width: 88px;
}
#ct-root .kpi:hover {
  border-color: #51617a;
}
#ct-root .kpi b {
  display: block;
  font-size: 18px;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
}
#ct-root .kpi span {
  color: var(--dim);
  font-size: 11px;
  white-space: nowrap;
}
#ct-root .kpi.bad b {
  color: #ff8d8f;
}
#ct-root .kpi.warn b {
  color: #ffcf66;
}
#ct-root #cam {
  right: 12px;
  top: 12px;
  display: flex;
  flex-direction: column;
  background: #10161eea;
  border: 1px solid #2b3543;
  border-radius: var(--r);
  overflow: hidden;
}
#ct-root #cam button {
  width: 38px;
  height: 36px;
  display: grid;
  place-items: center;
  color: #cfd9e4;
}
#ct-root #cam button:hover {
  background: #26303f;
  color: #fff;
}
#ct-root #cam button + button {
  border-top: 1px solid #232c39;
}
#ct-root #hint {
  left: 12px;
  bottom: 10px;
  color: #e9eff5;
  background: #10161ed0;
  border-radius: 6px;
  padding: 3px 9px;
  font-size: 11px;
  pointer-events: none;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
#ct-root #hint i {
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 2px;
  margin-right: 5px;
}
#ct-root #banner {
  left: 50%;
  transform: translateX(-50%);
  bottom: 44px;
  width: max-content;
  max-width: min(560px, 90%);
  display: none;
  background: #33290d;
  border: 1px solid var(--warn);
  padding: 8px 12px;
  border-radius: 8px;
  z-index: 8;
}
#ct-root #card {
  right: 12px;
  bottom: 12px;
  width: 290px;
  background: #121922f5;
  border: 1px solid #3a475a;
  border-radius: 11px;
  padding: 12px 14px;
  display: none;
  box-shadow: 0 12px 34px #0007;
  z-index: 9;
}
#ct-root #card h3 {
  margin: 0 24px 2px 0;
  font-size: 15px;
}
#ct-root #card .x {
  position: absolute;
  right: 6px;
  top: 6px;
  width: 28px;
  height: 28px;
  color: var(--dim);
  font-size: 18px;
}
#ct-root #card dl {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 3px 12px;
  margin: 8px 0 0;
}
#ct-root #card dt {
  color: var(--dim);
}
#ct-root #card dd {
  margin: 0;
  text-align: right;
}
#ct-root .labels {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 2;
}
#ct-root .labels > button {
  position: absolute;
  left: 0;
  top: 0;
  pointer-events: auto;
  white-space: nowrap;
  line-height: 1.2;
}
#ct-root .chip {
  background: #131a23f2;
  border: 1px solid #3b4759;
  border-radius: 7px;
  padding: 4px 7px 7px;
  color: #fff;
  font-size: 11.5px;
  text-align: center;
  min-width: 56px;
  overflow: hidden;
}
#ct-root .chip b {
  display: block;
  font-weight: 650;
}
#ct-root .chip span {
  color: #b9c6d4;
  font-size: 11px;
}
#ct-root .chip i {
  position: absolute;
  left: 0;
  bottom: 0;
  height: 3px;
  background: var(--ok);
}
#ct-root .chip.busy {
  border-color: #46a071;
}
#ct-root .chip.over {
  position: absolute;
  border-color: var(--bad);
  background: #3a1719f2;
}
#ct-root .chip.over i {
  background: var(--bad);
}
#ct-root .chip.over span {
  color: #ffb4b5;
}
#ct-root .chip.free {
  padding: 2px 8px;
  min-width: 0;
  background: #131a23a8;
  border-color: transparent;
}
#ct-root .chip.sel {
  outline: 2px solid var(--acc);
}
#ct-root .chip.wait {
  border-color: var(--warn);
}
#ct-root .chip.wait span {
  color: #ffd98a;
}
#ct-root .tight .chip {
  font-size: 10px;
  padding: 3px 4px 5px;
  min-width: 42px;
}
#ct-root .tight .chip span {
  font-size: 9.5px;
}
#ct-root .tiny .chip {
  font-size: 9px;
  min-width: 30px;
  padding: 2px 2px 4px;
}
#ct-root .tiny .chip.free {
  display: none;
}
#ct-root .tag {
  background: #ffffffee;
  color: #1b2430;
  border-radius: 6px;
  padding: 2px 7px 3px;
  font-size: 11.5px;
  box-shadow: 0 1px 5px #0005;
  border-bottom: 3px solid var(--ml);
}
#ct-root .tag b {
  font-weight: 700;
}
#ct-root .tag span {
  display: block;
  font-size: 10.5px;
  color: #5a6675;
}
#ct-root .tag.mm {
  border-bottom-color: #6d5fc4;
}
#ct-root .tag.loose {
  opacity: .88;
  border-bottom-color: #9aa3ad;
  font-size: 10.5px;
}
#ct-root .far .tag span {
  display: none;
}
#ct-root .tag.sel {
  background: var(--acc);
}
#ct-root .tag:hover {
  background: #fff6cf;
}
#ct-root .truck {
  background: #10161eee;
  color: #fff;
  border-radius: 5px;
  padding: 2px 6px;
  font-size: 10.5px;
  border: 1px solid #51617a;
}
#ct-root .truck.late {
  background: #c93439;
  border-color: #fff;
}
#ct-root .truck.sel {
  outline: 2px solid var(--acc);
}
#ct-root h4 {
  font-size: 12px;
  margin: 20px 0 8px;
  color: var(--dim);
  font-weight: 600;
}
#ct-root h4:first-child {
  margin-top: 4px;
}
#ct-root .note {
  color: var(--dim);
  font-size: 12px;
  margin: 8px 0;
}
#ct-root .tiles {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
#ct-root .tile {
  background: var(--card);
  border-radius: var(--r);
  padding: 10px 12px;
}
#ct-root .tile b {
  font-size: 20px;
  display: block;
  line-height: 1.25;
}
#ct-root .tile span {
  color: var(--dim);
  font-size: 11.5px;
}
#ct-root .seg {
  display: flex;
  background: var(--bg);
  border-radius: 8px;
  padding: 3px;
  margin: 2px 0 10px;
  gap: 2px;
}
#ct-root .seg button {
  flex: 1;
  padding: 6px 4px;
  border-radius: 6px;
  color: var(--dim);
  font-size: 12px;
}
#ct-root .seg button.on {
  background: #2a3545;
  color: var(--ink);
  font-weight: 600;
}
#ct-root table {
  border-collapse: collapse;
  width: 100%;
  font-size: 12.5px;
  font-variant-numeric: tabular-nums;
}
#ct-root th,
#ct-root td {
  padding: 7px 6px;
  border-bottom: 1px solid var(--line);
  text-align: right;
  white-space: nowrap;
}
#ct-root th:first-child,
#ct-root td:first-child {
  text-align: left;
  padding-left: 2px;
}
#ct-root th {
  color: var(--dim);
  font-weight: 500;
  font-size: 11.5px;
  position: sticky;
  top: 0;
  background: var(--panel);
  z-index: 1;
}
#ct-root th[data-s] {
  cursor: pointer;
}
#ct-root th[data-s]:hover {
  color: var(--ink);
}
#ct-root th .ar {
  color: var(--acc);
}
#ct-root [data-go] {
  cursor: pointer;
}
#ct-root tr[data-go]:hover td {
  background: #1d2633;
}
#ct-root tr.sel td,
#ct-root tr.sel:hover td {
  background: #3a3a1c;
}
#ct-root td small {
  color: var(--dim);
}
#ct-root .dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-right: 6px;
}
#ct-root .use {
  height: 3px;
  background: #283240;
  border-radius: 2px;
  margin-top: 3px;
}
#ct-root .use i {
  display: block;
  height: 3px;
  border-radius: 2px;
  background: var(--lm);
}
#ct-root .badge {
  border-radius: 5px;
  padding: 2px 7px;
  font-size: 11px;
  font-weight: 600;
}
#ct-root .late,
#ct-root .missing {
  background: #4a1c1f;
  color: #ff9b9d;
}
#ct-root .check {
  background: #43350f;
  color: #ffd573;
}
#ct-root .badge.ok {
  background: #173826;
  color: #7ce3a6;
}
#ct-root .road {
  background: #17324a;
  color: #8ccdf3;
}
#ct-root .nopin {
  background: #242d39;
  color: var(--dim);
}
#ct-root .rush {
  display: flex;
  align-items: flex-end;
  gap: 2px;
  height: 84px;
  position: relative;
  margin-top: 6px;
}
#ct-root .rush button {
  flex: 1;
  background: #3b76a8;
  border-radius: 2px 2px 0 0;
  min-height: 2px;
  padding: 0;
}
#ct-root .rush button.hi {
  background: var(--bad);
}
#ct-root .rush button:hover {
  filter: brightness(1.3);
}
#ct-root .rush hr {
  position: absolute;
  left: 0;
  right: 0;
  border: 0;
  border-top: 1px dashed var(--acc);
  margin: 0;
  pointer-events: none;
}
#ct-root .axis {
  display: flex;
  justify-content: space-between;
  color: var(--dim);
  font-size: 10.5px;
  margin-top: 3px;
}
#ct-root .b {
  color: #ff8d8f;
}
#ct-root .g {
  color: #7ce3a6;
}
#ct-root .w {
  color: #ffcf66;
}
#ct-root td input,
#ct-root td select {
  width: 84px;
  padding: 3px 6px;
  min-height: 28px;
}
#ct-root textarea {
  width: 100%;
  height: 120px;
  font:
    11.5px ui-monospace,
    Consolas,
    monospace;
  background: var(--bg);
  border: 1px solid var(--line);
  border-radius: 7px;
  padding: 8px;
}
@media (max-width: 1180px) {
  #ct-root #app {
    --side:var(--sidew,350px);
  }
  #ct-root .find {
    width: 150px;
  }
}
@media (max-width: 820px) {
  #ct-root {
    height: auto;
  }
  #ct-root #app,
  #ct-root #app.wide {
    display: flex;
    flex-direction: column;
    min-height: 100dvh;
    padding-bottom: 60px;
  }
  #ct-root #top {
    flex-wrap: wrap;
    padding: 8px 10px;
    gap: 6px;
  }
  #ct-root #top h1 {
    flex: 1 0 50%;
  }
  #ct-root #status {
    flex: 1 0 100%;
    order: 9;
    text-align: left;
  }
  #ct-root .find {
    flex: 1 0 100%;
    order: 5;
  }
  #ct-root #panelbtn {
    display: none;
  }
  #ct-root nav {
    position: fixed;
    z-index: 40;
    left: 0;
    right: 0;
    bottom: 0;
    flex-direction: row;
    border: 0;
    border-top: 1px solid var(--line);
    padding: 3px;
    overflow-x: auto;
  }
  #ct-root nav .mark,
  #ct-root nav .sp {
    display: none;
  }
  #ct-root nav button {
    flex: 1;
    min-width: 52px;
    padding: 6px 0;
    font-size: 10px;
  }
  #ct-root #view {
    height: 54vh;
    min-height: 330px;
    flex: none;
  }
  #ct-root #side,
  #ct-root #app.wide #side {
    border-left: 0;
    order: 5;
    display: flex;
  }
  #ct-root #body {
    overflow-x: auto;
  }
  #ct-root #kpis {
    flex-wrap: nowrap;
    overflow-x: auto;
    right: 60px;
    pointer-events: auto;
  }
  #ct-root .kpi {
    min-width: 0;
    padding: 4px 9px;
    flex: none;
  }
  #ct-root .kpi b {
    font-size: 15px;
  }
  #ct-root #hint {
    display: none;
  }
  #ct-root #card {
    left: 10px;
    right: 10px;
    width: auto;
  }
  #ct-root #time {
    order: 2;
    flex-wrap: wrap;
  }
  #ct-root #gantt {
    order: 3;
  }
}
@media (prefers-reduced-motion: reduce) {
  #ct-root * {
    animation: none !important;
    transition: none !important;
  }
}
#ct-root .grip {
  z-index: 12;
  touch-action: none;
  position: relative;
}
#ct-root .grip::after {
  content: "";
  position: absolute;
  border-radius: 3px;
  background: #8a9bb0;
  transition: background .15s;
}
#ct-root .grip:hover::after,
#ct-root .grip.on::after,
#ct-root .grip:focus-visible::after {
  background: var(--acc);
}
#ct-root .gv {
  grid-area: side;
  width: 10px;
  margin-left: -5px;
  cursor: col-resize;
}
#ct-root .gv::after {
  left: 3px;
  width: 4px;
  height: 44px;
  top: calc(50% - 22px);
}
#ct-root .gh {
  grid-area: gantt;
  height: 10px;
  margin-top: -5px;
  cursor: row-resize;
  align-self: start;
}
#ct-root .gh::after {
  top: 3px;
  height: 4px;
  width: 44px;
  left: calc(50% - 22px);
}
#ct-root #app.wide .gv,
#ct-root #app.board .grip {
  display: none;
}
#ct-root #cam button.off {
  color: #6b7888;
}
#ct-root .f-low {
  --f:#f0b429;
}
#ct-root .f-good {
  --f:#3ecf7a;
}
#ct-root .f-over {
  --f:#f2585b;
}
#ct-root .chip em {
  font-style: normal;
  display: block;
  font-size: 10.5px;
  font-weight: 600;
  color: var(--f);
}
#ct-root .tiny .chip em {
  display: none;
}
#ct-root .pk {
  display: inline-block;
  min-width: 44px;
}
#ct-root .pk i {
  display: block;
  height: 4px;
  border-radius: 2px;
  background: #2b3644;
  margin-top: 3px;
  overflow: hidden;
}
#ct-root .pk u {
  display: block;
  height: 4px;
  background: var(--f);
}
#ct-root .gauge {
  display: flex;
  gap: 12px;
  align-items: center;
  margin: 8px 0 2px;
}
#ct-root .gauge svg {
  width: 138px;
  flex: none;
}
#ct-root .gauge p {
  margin: 0;
  font-size: 12px;
  color: var(--dim);
}
#ct-root .gauge p b {
  color: var(--ink);
}
#ct-root .gauge .gb {
  fill: #26303d;
  stroke: #7b8a9c;
}
#ct-root .gauge .gf {
  fill: var(--f);
}
#ct-root .gauge .gt {
  stroke: #fff;
  stroke-dasharray: 3 3;
  opacity: .8;
}
#ct-root .gauge .gc {
  fill: #dfe5eb;
}
#ct-root .gauge .gw {
  fill: #24313f;
}
#ct-root .gauge circle {
  fill: #0b0f15;
  stroke: #8d97a3;
  stroke-width: 3;
}
#ct-root .gauge text {
  fill: #fff;
  font-weight: 700;
  font-size: 19px;
  text-anchor: middle;
  paint-order: stroke;
  stroke: #0b0f15;
  stroke-width: 4px;
}
#ct-root .mix {
  display: flex;
  gap: 2px;
  height: 14px;
  margin: 6px 0 8px;
}
#ct-root .mix div {
  background: var(--f);
  border-radius: 3px;
  min-width: 4px;
}
#ct-root .keys {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 16px;
  font-size: 12px;
  color: var(--dim);
}
#ct-root .keys b {
  color: var(--ink);
}
#ct-root .keys i {
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--f);
  margin-right: 6px;
}
#ct-root .keys i.f-low,
#ct-root .keys i.f-over {
  border-radius: 2px;
}
#ct-root .keys i.f-over {
  transform: rotate(45deg) scale(.9);
}
#ct-root .keys + .srow {
  margin-top: 14px;
}
#ct-root .keys button:hover {
  color: var(--ink);
}
#ct-root #board {
  display: none;
  grid-row: 2/-1;
  grid-column: 2/-1;
  overflow: auto;
  padding: 20px 26px 40px;
  background: var(--bg);
  scrollbar-color: #3a475a transparent;
  min-height: 0;
}
#ct-root #app.board #board {
  display: block;
}
#ct-root #app.board #view,
#ct-root #app.board #side,
#ct-root #app.board #gantt,
#ct-root #app.board #time {
  display: none !important;
}
#ct-root #app.board #panelbtn {
  display: none;
}
#ct-root #board > * {
  max-width: 1320px;
  margin-left: auto;
  margin-right: auto;
}
#ct-root #board header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 16px;
}
#ct-root #board header > div {
  flex: 1 1 220px;
  min-width: 0;
}
#ct-root #board h2 {
  font-size: 22px;
  margin: 0;
  font-weight: 650;
}
#ct-root #board header p {
  margin: 3px 0 0;
  color: var(--dim);
}
#ct-root #board h3 {
  font-size: 15px;
  margin: 0 0 10px;
  font-weight: 650;
}
#ct-root #board h3:not(:first-child) {
  margin-top: 26px;
}
#ct-root #board h3 + .note {
  margin-top: -6px;
}
#ct-root #board section {
  margin-bottom: 28px;
  min-width: 0;
}
#ct-root .stats {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 0;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}
#ct-root .stat {
  padding: 12px 16px;
}
#ct-root .stat + .stat {
  border-left: 1px solid var(--line);
}
#ct-root .stat:first-child {
  padding-left: 0;
}
#ct-root .stat span,
#ct-root .stat small {
  display: block;
  color: var(--dim);
  font-size: 12px;
}
#ct-root .stat b {
  display: block;
  font-size: 26px;
  line-height: 1.25;
  font-weight: 650;
}
#ct-root .stat small.g {
  color: #7ce3a6;
}
#ct-root .stat small.b {
  color: #ff8d8f;
}
#ct-root .two {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 36px;
}
#ct-root .two.wide-left {
  grid-template-columns: 1.45fr 1fr;
}
#ct-root .find-row {
  display: flex;
  gap: 14px;
  padding: 12px 0;
  border-top: 1px solid var(--line);
}
#ct-root .find-row:hover b {
  text-decoration: underline;
}
#ct-root .find-row b {
  font-size: 14px;
}
#ct-root .find-row p {
  margin: 3px 0 0;
  color: var(--dim);
}
#ct-root .find-row .act {
  color: var(--ink);
}
#ct-root .lv {
  flex: none;
  width: 62px;
  height: 21px;
  border-radius: 5px;
  font-size: 11px;
  font-weight: 650;
  text-align: center;
  line-height: 21px;
  background: #2a3545;
  color: #c3cfdb;
}
#ct-root .l3 .lv {
  background: #d0393d;
  color: #fff;
}
#ct-root .l2 .lv {
  background: #f0b429;
  color: #221a00;
}
#ct-root .lost {
  margin: 12px 0;
}
#ct-root .lost div {
  display: flex;
  justify-content: space-between;
}
#ct-root .lost i {
  display: block;
  height: 10px;
  background: #4b8fc4;
  border-radius: 0 4px 4px 0;
  margin: 4px 0 3px;
  min-width: 2px;
}
#ct-root .lost small {
  color: var(--dim);
}
#ct-root .srow {
  display: grid;
  grid-template-columns: 120px 1fr 44px;
  gap: 12px;
  align-items: center;
  height: 32px;
}
#ct-root .srow label {
  line-height: 1.2;
}
#ct-root .srow label small {
  display: block;
  color: var(--dim);
  font-size: 11px;
}
#ct-root .srow > b {
  text-align: right;
}
#ct-root .strip {
  position: relative;
  height: 100%;
  border-bottom: 1px solid var(--line);
}
#ct-root .strip .zone {
  position: absolute;
  top: 0;
  bottom: 0;
  background: #3ecf7a1f;
}
#ct-root .strip .max {
  position: absolute;
  top: 0;
  bottom: 0;
  border-left: 2px solid var(--f,#f2585b);
}
#ct-root .pt {
  position: absolute;
  top: 50%;
  width: 12px;
  height: 12px;
  margin: -6px 0 0 -6px;
  border-radius: 50%;
  background: var(--f);
  box-shadow: 0 0 0 2px var(--bg);
}
#ct-root .pt:hover {
  transform: scale(1.35);
  z-index: 2;
}
#ct-root .pt.f-low {
  border-radius: 2px;
}
#ct-root .pt.f-over {
  border-radius: 2px;
  transform: rotate(45deg);
}
#ct-root .axis2 {
  height: 22px;
  color: var(--dim);
  font-size: 11px;
}
#ct-root .axis2 .strip {
  border: 0;
}
#ct-root .axis2 .strip span {
  position: absolute;
  transform: translateX(-50%);
  white-space: nowrap;
}
#ct-root .axis2 .strip span:first-child {
  transform: none;
}
#ct-root .axis2 > b {
  font-weight: 500;
}
#ct-root .bars {
  display: grid;
  grid-template-columns: repeat(var(--n), 1fr);
  gap: 3px;
  height: 120px;
  position: relative;
  border-bottom: 1px solid #46546a;
}
#ct-root .bars > div {
  position: relative;
}
#ct-root .bars > div[data-t] {
  cursor: pointer;
}
#ct-root .bars i {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  margin: auto;
  max-width: 34px;
  background: #4b8fc4;
  border-radius: 4px 4px 0 0;
}
#ct-root .bars i.hi {
  background: #f2585b;
}
#ct-root .bars em {
  position: absolute;
  left: 0;
  right: 0;
  text-align: center;
  font-style: normal;
  font-size: 11px;
  margin-bottom: 3px;
  z-index: 2;
  width: fit-content;
  margin-left: auto;
  margin-right: auto;
  background: var(--bg);
  padding: 0 3px;
  line-height: 1.2;
}
#ct-root .bars hr {
  position: absolute;
  left: 0;
  right: 0;
  margin: 0;
  border: 0;
  border-top: 1px dashed var(--ink);
  opacity: .6;
  z-index: 1;
}
#ct-root .four .bars i {
  background: #3c5670;
}
#ct-root .four .bars .on i {
  background: #4b8fc4;
}
#ct-root .barx {
  display: grid;
  grid-template-columns: repeat(var(--n), 1fr);
  gap: 3px;
  color: var(--dim);
  font-size: 10.5px;
  text-align: center;
  margin-top: 3px;
}
#ct-root .four {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 28px;
}
#ct-root .four h4 {
  margin: 0 0 6px;
}
@media (max-width: 1000px) {
  #ct-root .two,
  #ct-root .two.wide-left {
    grid-template-columns: 1fr;
    gap: 0;
  }
  #ct-root .four {
    grid-template-columns: 1fr 1fr;
  }
  #ct-root .stats {
    grid-template-columns: 1fr 1fr;
  }
  #ct-root .stat,
  #ct-root .stat:first-child {
    padding: 10px 8px;
  }
  #ct-root .stat + .stat {
    border-left: 0;
  }
}
@media (max-width: 820px) {
  #ct-root .grip {
    display: none;
  }
  #ct-root #board {
    order: 4;
    padding: 14px 12px 30px;
    overflow: visible;
  }
  #ct-root #gantt {
    height: auto;
    max-height: 34vh;
  }
  #ct-root .srow {
    grid-template-columns: 84px 1fr 38px;
    gap: 8px;
  }
}
#ct-root .flow {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 6px;
}
#ct-root .flow div {
  flex: 1;
  text-align: center;
  border: 1px solid #33465a;
  border-radius: 8px;
  padding: 6px 2px;
}
#ct-root .flow div.q {
  border-color: var(--warn);
}
#ct-root .flow b {
  display: block;
  font-size: 20px;
}
#ct-root .flow span {
  font-size: 11px;
  opacity: .75;
}
#ct-root .flow i {
  font-style: normal;
  opacity: .6;
}
#ct-root tr.sel td {
  font-weight: 700;
}
#ct-root #gantt {
  height: var(--gh,auto);
  max-height: var(--gh,34vh);
  overflow: auto;
}
#ct-root .gr > label {
  position: sticky;
  left: 0;
  z-index: 2;
  background: var(--panel);
}
#ct-root #board th {
  position: static;
  background: none;
}
`;var Hx="/_svc/sc-express-api-middlemile/portal/",Gx=["CAI-G1","CAI-Z5","CAI-L2"],Vx=600,Wx=100,Tu=10*6e4,Ru="https://script.google.com/a/macros/noon.com/s/AKfycbzhZFKlP29JJLCzSmWJ1U4GypqqvYiO6gvkQkgS28Tpq7mFZTs3SSsTt19zYa-3ZOTs/exec",Cu=5,Pu=2e3,$x=3*1440,Xx=14*1440,Iu=i=>new Promise(t=>setTimeout(t,i)),Ar=()=>Math.round(Date.now()/6e4),bi=i=>{if(!i)return null;let t=Date.parse(/Z|[+-]\d\d:?\d\d$/.test(i)?i:i+"Z");return isNaN(t)?null:Math.round(t/6e4)},Mi=null,Yx=()=>!!Mi&&Mi.style.display!=="none";function Du(i){if(!Mi){if(!i)return;Mi=document.createElement("div"),Mi.id="ct-root",document.body.appendChild(Mi),GM_addStyle(Vl),Kx()}Mi.style.display=i?"":"none",i&&dispatchEvent(new Event("resize"))}function qx(){let i=document.createElement("button");i.id="ct-open",i.textContent="🚚 CT Connections",Object.assign(i.style,{textTransform:"none",position:"fixed",right:"18px",bottom:"18px",zIndex:2147482e3,background:"#ffd84a",color:"#1a1604",border:"0",borderRadius:"22px",padding:"11px 18px",font:"600 14px sans-serif",cursor:"pointer",boxShadow:"0 4px 14px rgba(0,0,0,.3)"}),i.onclick=()=>Du(!0),document.body.appendChild(i)}async function Lu(i,t,e){let n;try{n=await fetch(location.origin+Hx+i,{method:e?"POST":"GET",body:e?JSON.stringify(e):void 0,credentials:"same-origin",headers:{Accept:"application/json",...e?{"Content-Type":"application/json"}:{},"X-Platform":"web","X-Scope":"hub","X-Scope-Item":t}})}catch{return{ok:!1,why:"network"}}if(n.status===429)return{ok:!1,why:"slow"};if(n.status===401||n.status===403||n.redirected&&/auth|login/.test(n.url))return{ok:!1,why:"login"};let s;try{s=await n.json()}catch{return{ok:!1,why:n.ok?"login":"error "+n.status}}return s&&s.success?{ok:!0,data:s.response_data}:{ok:!1,why:"error "+n.status}}var Zx=i=>(i.trips||[]).map(t=>({c:t.code,s:t.status,at:bi(t.starting_at),ev:bi(t.latest_event_timestamp)}));function jx(i){return{c:i.code,s:i.status,vt:i.vehicle_type_name||i.vehicle_type||"Unknown",p:i.vehicle_plate_nr||"",v:i.vendor_name||i.vendor||"Unknown",at:bi(i.starting_at),st:(i.stops||[]).map(t=>{let e=t.stop_events||[],n=a=>{let o=e.find(l=>l.event_code===a);return o?bi(o.timestamp):null},s=e.map(a=>/Dock\s*#?\s*([\w-]+)/i.exec(a.event_name||"")).filter(Boolean).pop(),r=Object.values(t.loaded_items_by_destination||{}).reduce((a,o)=>a+(Array.isArray(o)?o.length:0),0);return{h:t.code,pa:bi(t.arriving_at),pd:bi(t.dispatching_at),a:bi(t.arrived_at),d:bi(t.dispatched_at),k:n("arrival_pictures_uploaded"),n:s?s[1]:null,l:n("loading"),u:n("unloading"),g:r}})}}var Jx={filter:{vendor:"",stops:[],starting_with:"",vehicle_type:"",routes:[],start_planned_date:"",end_planned_date:"",trip_code:"",pending_toll_only:!1}};function Kx(){let i=(W,b)=>GM_getValue(W,b),t=(W,b)=>GM_setValue(W,b),e=Object.assign({...Model.DEFAULTS},i("cfg",{})),n=i("trips",{}),s=i("paused",!1),r=!1,a=0,o=0,l=!1,c=0,h=i("mails",{}),u=i("mailLink","")||Ru,f="",p=!1,x=i("calls",[]).filter(W=>Date.now()-W<Tu),y=()=>Date.now()>i("slowUntil",0)&&x.length<Wx?Vx:Pu,g=Eu({root:Mi,active:Yx,css:Vl,title:"CT Connections",readLabel:"Read now",cfg:e,hasFill:!1,build:W=>Mu(Model.build(n,e,W,Ar()),h,n,e),judge:W=>{let b=Core.verdict(W,e,Model.cairo(Ar()));return b.code==="check"?{...b,text:"Not recorded"}:b},save:()=>t("cfg",e),read:()=>{D(!0),P()},empty:"No truck visits stored for this day yet. Stay signed in to the portal and press Read now.",dockNote:(W,b)=>`${b.length} dock numbers were used on this day${b.length?` (${b.join(", ")})`:""}. The limit is set to ${W.docks} in Settings.`,hubNote:"Only trips that touch CAI-G1, CAI-Z5 or CAI-L2 are read, so other traffic at this hub is not here.",vehicleNote:"On a dock or driving, for trips that touch CAI-G1, CAI-Z5 or CAI-L2.",extraSettings:()=>`<h4>Shipment counts from your mail</h4><p class="note">Read from the "Trip dispatched from" mails in your own Gmail. No mail, no count.</p><p style="display:flex;gap:8px"><input id="maillink" type="url" style="flex:1;text-align:left" placeholder="https://script.google.com/…/exec" value="${u.replace(/["<>&]/g,"")}"><button class="btn" data-mail>Connect</button></p><p class="note">${f} ${Object.keys(h).length?`${Object.keys(h).length} dispatch mails read.`:""} ${u?`<a style="color:var(--acc)" target="_blank" href="${u.replace(/["<>&]/g,"")}">Open the link to allow it</a>`:""}</p><p style="display:flex;gap:8px;margin-top:14px"><button class="btn" data-pause>${s?"Resume":"Pause"} automatic reading</button><button class="btn" data-wipe>Delete stored trips</button></p><p class="note">Version ${GM_info.script.version}</p>`,click(W,b){if(W.target.closest("[data-mail]")){let E=document.getElementById("maillink").value.trim()||Ru;E&&!/^https:\/\/script\.google\.com\/.+\/exec$/.test(E)?f="That is not a web app link. It ends with /exec.":(u=E,t("mailLink",E),t("mailAt",0),h={},t("mails",h),f=E?"Reading your mail…":"Mail counts are off.",P()),b.refresh(!0);return}W.target.closest("[data-pause]")&&(s=!s,t("paused",s),b.panel()),W.target.closest("[data-wipe]")&&(n={},o=0,l=!1,t("trips",n),b.refresh())},csv:Au}),d=()=>{let W=Ar()-Xx;for(let U of Object.keys(n))n[U].at!==null&&n[U].at<W&&delete n[U];t("trips",n);let b=Model.overdue(n,e,Ar()).length,E=document.getElementById("ct-open");E&&(E.textContent="🚚 CT Connections"+(b?` (${b} late)`:""))};function S(W){W==="slow"&&(c=Date.now()+12e4,l=!0,t("slowUntil",Date.now()+30*6e4));let b={login:["Sign in to the portal","The portal is signed out. Open the portal in another tab, sign in, then press Read now."],slow:["Portal asked to slow down","The portal asked to slow down. Reading continues by itself in about two minutes."],network:["No connection to the portal","The portal did not answer. It will be tried again."]}[W]||["Could not read the portal",W];g.status(b[0]),g.banner(b[1])}async function v(){let W=new Map,b=Ar()-$x;for(let it of Gx){g.status("Checking the trip list…");let R=await Lu("trip/list",it,Jx);if(!R.ok)return S(R.why);for(let X of Zx(R.data))X.at!==null&&X.at>=b&&["completed","inprogress"].includes(X.s)&&!W.has(X.c)&&W.set(X.c,{...X,hub:it});await Iu(Pu)}let E=[...W.values()].filter(it=>!n[it.c]||n[it.c].ev!==it.ev||n[it.c].s!==it.s).sort((it,R)=>(R.s==="inprogress")-(it.s==="inprogress")||R.at-it.at),U=0,k=0;for(let it of E){x=x.filter(B=>Date.now()-B<Tu);let R=y();x.push(Date.now()),t("calls",x);let X=await Lu("trip/detail/"+encodeURIComponent(it.c),it.hub);if(X.ok)n[it.c]={...jx(X.data),ev:it.ev,s:it.s},U++;else{if(["slow","login","network"].includes(X.why))return d(),g.refresh(),S(X.why);k++}g.status(`Reading trips ${U+k} of ${E.length}`),g.banner(E.length>30?"First read: newest trips come first. Keep this tab open until it ends.":""),U%8===0&&(d(),g.refresh()),await Iu(R)}d(),g.refresh(),o=Date.now(),l=!1,g.banner(""),g.status(`Updated ${ye(Core.cairoParts(new Date).min)}${k?`, ${k} trips could not be read`:""}`)}let _=W=>new Promise(b=>GM_xmlhttpRequest({method:"GET",url:W,timeout:9e4,onload:E=>{try{b(JSON.parse(E.responseText))}catch{b(null)}},onerror:()=>b(null),ontimeout:()=>b(null)}));async function P(){if(!u||p)return;p=!0;let W=Math.floor(Date.now()/1e3),b=u,E=i("mailAt",0)?i("mailAt",0)-7200:W-4*86400,U="",k=!1;try{for(let it=0;it<40;it++){let R=await _(`${b}?since=${E}${U?"&page="+encodeURIComponent(U):""}`);if(!R||!R.ok||b!==u)break;for(let[X,B]of Object.entries(R.trips))h[X]={to:B,at:W};if(t("mails",h),g.refresh(),!R.next){k=!0;break}U=R.next}if(k){for(let it of Object.keys(h))h[it].at<W-14*86400&&delete h[it];t("mails",h),t("mailAt",W),f=`Mail read at ${ye(Core.cairoParts(new Date).min)}.`}else f="Your mail could not be read. Open the link below once and press Allow.";g.refresh()}finally{p=!1}}async function D(W){if(!(r||s&&!W||Date.now()<c)&&!(!W&&!l&&Date.now()-o<Cu*6e4-5e3)){r=!0;try{await navigator.locks.request("ct-connections-read",{ifAvailable:!0},async b=>{b?await v():(n=i("trips",{}),g.refresh(),g.status("Another tab is reading"))})}catch(b){console.error(b),g.status("Could not read the portal"),g.banner(String(b&&b.message||b).slice(0,120))}finally{r=!1}}}let L=document.createElement("button");L.className="btn",L.textContent="Back to portal",L.onclick=()=>Du(!1),document.getElementById("top").appendChild(L),D(!0),P(),setInterval(()=>D(!1),6e4),setInterval(P,Cu*6e4)}qx();})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
