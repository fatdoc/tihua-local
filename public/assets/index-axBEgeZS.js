var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,n)=>{let r={};for(var i in e)t(r,i,{get:e[i],enumerable:!0});return n||t(r,Symbol.toStringTag,{value:`Module`}),r},c=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},l=(n,r,o)=>(o=n==null?{}:e(i(n)),c(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var u={temp:{min:18,max:26,unit:`°C`,label:`温度`},humidity:{min:50,max:70,unit:`%`,label:`湿度`},nh3:{min:0,max:15,unit:`ppm`,label:`氨气`},co2:{min:0,max:2500,unit:`ppm`,label:`二氧化碳`}};function d(e){return Math.round(e*10)/10}function f(e,t,n){return Math.min(n,Math.max(t,e))}function p(e,t){let n=u[e],r=Number(t);if(!n||!Number.isFinite(r))return{ok:!0,chip:`正常`};let i=r>=n.min&&r<=n.max;return{ok:i,chip:i?`正常`:`偏高`}}function m(e=new Date){let t=new Intl.DateTimeFormat(`en-GB`,{timeZone:`Asia/Shanghai`,hour:`2-digit`,minute:`2-digit`,hour12:!1}).formatToParts(e),n=e=>Number(t.find(t=>t.type===e)?.value||0);return{hour:n(`hour`),minute:n(`minute`)}}function h(e){let t=String(e||``).match(/\b(\d{1,2}):(\d{2})/);return t?{hour:Number(t[1]),minute:Number(t[2])}:null}function g(e){let t=2166136261,n=String(e);for(let e=0;e<n.length;e+=1)t^=n.charCodeAt(e),t=Math.imul(t,16777619);let r=t>>>0;return()=>{r=r+1831565813>>>0;let e=r;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function _(e){let t=f(e,0,1);return t*t*(3-2*t)}function v(e=`2026-08-11`,t=``){let n=g(`${e}|${t}`),r=Math.floor(n()*2),i=.2+n()*.1,a=.72+n()*.16,o=48+n()*14,s=0,c=0,l=n()*.06,u=n()*4,p=[];for(let t=0;t<23;t+=1){let m=t*30,h=8+Math.floor(m/60),g=m%60,v=m/60,y=t/22,b=t>0&&(t-r)%4==0,x=t>0&&(t-1-r)%4==0,S=v<=5?22.6+2.5*_(v/5):25.1+-2*_((v-5)/6),C=v<=5?65+-9*_(v/5):56+7*_((v-5)/6);s=s*.72+(n()-.5)*.08,c=c*.7+(n()-.5)*.35;let ee=b?i:x?i*.4:0;b?(l=Math.max(0,l-a),u=Math.max(0,u-o)):(l+=.24+n()*.08,u+=16+n()*6);let te=d(f(S+s+(n()-.5)*.3-ee,18,26)),ne=d(f(C+c+(n()-.5)*1.6+ee*2.2,50,70)),re=d(f(6.6+(9.2-6.6)*y+l+(n()-.5)*.16,0,11.8)),w=Math.round(f(1080+240*y+u+(n()-.5)*14,0,2500));p.push({at:`${e} ${String(h).padStart(2,`0`)}:${String(g).padStart(2,`0`)}`,temp:te,humidity:ne,nh3:re,co2:w})}let m=p.find(e=>{let t=h(e.at);return t&&t.hour===12&&t.minute===0})||p[8];return{temp:m.temp,humidity:m.humidity,nh3:m.nh3,co2:m.co2,series:p}}function y(e,t,n){let r=t*60+n,i;for(let t of e){let e=h(t.at);e&&e.hour*60+e.minute<=r&&(i=t)}return i}function b(e,t){if(!Array.isArray(e)||!e.length)return[];let n=h(t?.at);if(!n)return e;let r=n.hour*60+n.minute;return e.filter(e=>{let t=h(e.at);return t&&t.hour*60+t.minute<=r})}function x(e,t={},n=new Date){if(!Array.isArray(e)||!e.length)return;if(t.listed)return e.find(e=>{let t=h(e.at);return t&&t.hour===12&&t.minute===0})||y(e,12,0)||e[0];let r=m(n),i=r.hour,a=Number.isFinite(r.minute)?r.minute:0;Number.isFinite(r.minute)?a<15?a=0:a<45?a=30:(i=(i+1)%24,a=0):a=0;let o=e.find(e=>{let t=h(e.at);return t&&t.hour===i&&t.minute===a});if(o)return o;let s=r.hour*60+(Number.isFinite(r.minute)?r.minute:0);return s<480||s>1140?e[e.length-1]:y(e,r.hour,r.minute||0)||e[e.length-1]}function S(e,t=new Date,n={}){let r=e&&typeof e==`object`?e:{},i=Array.isArray(r.series)?r.series:[];if(!i.length)return{temp:r.temp??``,humidity:r.humidity??``,nh3:r.nh3??``,co2:r.co2??``,series:i};let a=x(i,{listed:!!n.listed},t)||i[0];return{temp:a.temp,humidity:a.humidity,nh3:a.nh3,co2:a.co2,series:i}}function C(e,t=new Date,n={}){let r=S(e,t,n);return[`temp`,`humidity`,`nh3`,`co2`].map(e=>{let t=u[e],n=p(e,r[e]);return{key:e,label:t.label,unit:t.unit,value:r[e],chip:n.chip,ok:n.ok}})}var ee={batchId:`蓟划-2026-0812`,productName:`替抗蓟划 减抗鸡肉`,brand:`替抗蓟划`,platform:`减抗鸡肉全链条质控与溯源平台`,team:`「替抗蓟划」食品安全创新团队`,farm:{name:`某某基地（基地-A07）`,partners:`合作单位-01、合作单位-02`,location:`场区-03`,house:`3 号密闭鸡舍`,flockId:`FL-2026-0812-A`,breed:`白羽肉鸡（AA+）`,hatchDate:`2026-06-22`,stockDate:`2026-06-22`,plannedSlaughter:`2026-08-12`,count:8e3,density:`10 只/m²`,feedBrand:`替抗蓟划定制日粮`,additive:`大蓟粗提物`,dose:`5000 mg/kg 饲料（0.5%）`,doseStartDay:1,feedNote:`常规添加 5000 mg/kg（0.5%），应激添加 10000 mg/kg（1%），替代饲用抗生素；疫苗免疫按规程执行。`,fcr:1.58,fcrControl:1.65,mortality:2.1,mortalityControl:4.4,medLog:[{date:`2026-06-22`,item:`大蓟粗提物`,dose:`常规 5000 mg/kg（0.5%） / 应激 10000 mg/kg（1%）`,purpose:`替抗提质、抗炎抑菌`,result:`全程执行`},{date:`2026-06-23`,item:`新城疫 / 法氏囊疫苗`,dose:`按日龄规程`,purpose:`基础免疫`,result:`已执行`},{date:`2026-07-05`,item:`球虫疫苗`,dose:`按规程`,purpose:`球虫防控（非抗菌药）`,result:`已执行`},{date:`2026-07-18`,item:`饲用抗生素`,dose:`—`,purpose:`—`,result:`未使用`}],houseEnv:v(`2026-08-11`,`蓟划-2026-0812`)},screen:{sampleId:`DJ-0812`,sampleDate:`2026-08-11 09:20`,samplePart:`胸肌 / 肝脏混样`,method:`磁性分散固相萃取（MDSPE）+ 胶体金`,mdspeMin:40,goldMin:5,target:`氟苯尼考`,qualitative:`阴性`,result:`未检出`,lodNote:`胶体金筛查限与方法检出限对齐：50 μg/kg`,operator:`2 号 安全检测工程师`,qcLine:`质控线显色正常，检测线深于质控线（T深于C）`,notes:`大蓟组汇总为阴性。市售对照阳性，用于证明市售鸡肉存在氟苯尼考滥用；大蓟组全阴性。`,samples:[{id:`QC-0812-01`,group:`质控组`,tLine:`T≥C`,qualitative:`阴性`,result:`未检出`,note:`质控线与检测线均显色，T≥C`},{id:`QC-0812-02`,group:`质控组`,tLine:`T≥C`,qualitative:`阴性`,result:`未检出`,note:`质控有效`},{id:`MKT-0812-01`,group:`市售对照`,tLine:`T浅于C`,qualitative:`阳性`,result:`氟苯尼考超标`,note:`市售鸡肉检出氟苯尼考`},{id:`MKT-0812-02`,group:`市售对照`,tLine:`不显色`,qualitative:`阳性`,result:`氟苯尼考超标`,note:`检测线未显色`},{id:`DJ-0812-01`,group:`大蓟鸡肉`,tLine:`T深于C`,qualitative:`阴性`,result:`未检出`,note:`大蓟组阴性`},{id:`DJ-0812-02`,group:`大蓟鸡肉`,tLine:`T深于C`,qualitative:`阴性`,result:`未检出`,note:`大蓟组阴性`}],extra:{otherResidues:`恩诺沙星、磺胺类、四环素类：未检出`,heavyMetals:`铅、镉、砷、汞：未超标`,protein:`22.4 g/100g`,aminoAcids:`必需氨基酸组成正常`,sensory:`色泽正常，无异味，组织致密`},instrument:`HPLC`,curveR:.9992,lod:50,valueText:`未检出（<50）`,valueNum:``,unit:`μg/kg`,hplcDate:`2026-08-11 14:40`,hplcOperator:`3 号 分析测试工程师`},eval:{IL1b:18.4,IL1bCtrl:46.2,IL6:22.1,IL6Ctrl:58.7,TNFa:15.8,TNFaCtrl:41.3,CRP:1.2,CRPCtrl:4.6,shannon:3.42,shannonCtrl:2.71,lactoChange:28,ecoliChange:-41,moisture:73.8,tenderness:24.6,pH:5.78,waterHolding:79.2,protein:`22.4`,fat:`2.6`,minerals:`1.1`,vitamins:`B6 0.54 mg/100g`,aminoAcids:`必需氨基酸 8.9 g/100g`,fattyAcids:`不饱和脂肪酸 67.2%`,peptides:`活性肽 1.8 g/100g`},report:{generated:!0,generatedAt:`2026-08-11 16:00`,no:`THJH-20260812-001`},trace:{generated:!0,generatedAt:`2026-08-11 16:20`,verifyId:`TR-8F2C-0812`},review:{sampleAccept:!0,dataReview:!0,reportIssue:!0,reviewed:!0,reviewer:`数据溯源工程师`,reviewedAt:`2026-08-11 16:10`},program:{birds:`≥10 万羽`,fcrDrop:`≥0.05`,mortDrop:`≥2 个百分点`,markets:12,charityTests:`3000+`}};function te(){return structuredClone(ee)}var ne=[{id:`farm`,label:`智慧养殖`,who:`1 号 智慧养殖专员`,hash:`#/farm`,hint:`档案 · 大蓟添加 · 用药`},{id:`screen`,label:`安全检测`,who:`2 号 安全检测工程师`,hash:`#/screen`,hint:`胶体金 · HPLC`},{id:`eval`,label:`质量评价`,who:`3 号 分析测试工程师`,hash:`#/eval`,hint:`炎症因子对照`},{id:`trace`,label:`数据溯源`,who:`4 号 数据溯源工程师`,hash:`#/qr`,hint:`报告 · 出码 · 客户端`}];function re(e){return e!==``&&e!=null}function w(e){return/未检出|未发现/.test(String(e||``).trim())}function T(e){let t=String(e||``).trim();return!t||w(t)?!1:/检出|超标|阳性/.test(t)}function E(e){let t=String(e?.qualitative||``).trim(),n=String(e?.result||``).trim();return!t&&!n?`pending`:t===`阳性`||t===`无效`||T(n)?`fail`:t===`阴性`&&w(n)?`clear`:`pending`}function ie(e){let t=String(e?.group||``),n=String(e?.id||``);return/大蓟/.test(t)||/^DJ-/i.test(n)}function D(e){let t=e.screen?.samples;if(Array.isArray(t)&&t.length){let e=t.filter(ie);if(e.length){let t=e.map(E);return t.includes(`fail`)?`fail`:t.every(e=>e===`clear`)?`clear`:`pending`}}let n=e.screen?.qualitative;return E({qualitative:n,result:String(e.screen?.result||``).trim()})}function O(e){return D(e)===`clear`}function k(e){let t=e.screen||{},n=e.eval||{},r=(e,t)=>e!==``&&e!=null?e:t;return{instrument:t.instrument||n.instrument||``,curveR:r(t.curveR,n.curveR),lod:r(t.lod,n.lod),valueText:t.valueText||n.valueText||``,valueNum:r(t.valueNum,n.valueNum),unit:t.unit||n.unit||`μg/kg`,hplcDate:t.hplcDate||n.testDate||``,hplcOperator:t.hplcOperator||n.operator||``}}function ae(e){let t=k(e),n=String(t.valueText||``).trim(),r=t.valueNum!==``&&t.valueNum!=null;if(!n&&!r)return`pending`;let i=Number(t.lod),a=Number.isFinite(i)&&i>0;if(T(n))return`fail`;if(w(n))return a?`clear`:`pending`;if(r&&a){let e=Number(t.valueNum);return!Number.isFinite(e)||e<0?`fail`:e<i?`clear`:`fail`}return`fail`}function oe(e){return ae(e)===`clear`}function se(e){let t=ce(e);return le(t)?t.every(([e,t])=>Number(e)<Number(t)*.7):!1}function ce(e){let t=e.eval||{};return[[t.IL1b,t.IL1bCtrl],[t.IL6,t.IL6Ctrl],[t.TNFa,t.TNFaCtrl],[t.CRP,t.CRPCtrl]]}function le(e){return e.every(([e,t])=>{if(!re(e)||!re(t))return!1;let n=Number(e),r=Number(t);return Number.isFinite(n)&&Number.isFinite(r)&&n>=0&&r>0})}function A(e){return le(ce(e))?se(e)?`clear`:`fail`:`pending`}function ue(e){return/蓟/.test(e.farm?.additive||``)}function de(e){let t=(e.farm?.medLog||[]).filter(e=>/抗生素/.test(e.item||``));return t.length?t.every(e=>/^(未使用|未添加|无使用记录)$/.test(String(e.result||``).trim())):!1}function fe(e){let t=(e.farm?.medLog||[]).some(e=>/抗生素/.test(e.item||``));return!String(e.farm?.additive||``).trim()||!t||D(e)===`pending`||ae(e)===`pending`||A(e)===`pending`}function pe(e){let t=e?.seal;return!t||t.okChain!==!1&&t.okLive!==!1}function me(e){let t=D(e),n=ae(e),r=A(e),i=t===`clear`&&n===`clear`,a=r===`clear`,o=ue(e),s=de(e),c=i?`低残`:t===`pending`||n===`pending`?`待检`:`残留关注`,l=a?`低炎症`:r===`pending`?`待评价`:`炎症偏高`,u=o&&s&&t===`clear`&&n===`clear`&&r===`clear`&&pe(e),d=u?`高品质`:`待复核`,f=`待复核`;return u&&e.report?.generated?f=`检验检测专用章`:(u||fe(e))&&(f=`待出证`),{residue:c,inflam:l,quality:d,pass:u,label:`${c} + ${l} + ${d}`,stamp:f}}function he(e,t){return t&&!pe(t)?`证据封存待核验`:t&&fe(t)?`检测尚未完成`:e.pass?t?.report?.generated?t?.trace?.generated?`合格准予上市`:`已出证，待出码`:`检测合格，待出证`:`尚未达到出证条件`}function ge(e,t){if(!pe(e))return`证据封存链或当前记录未通过一致性核验，暂不放行。`;if(t.pass)return`本批次未使用饲用抗生素，氟苯尼考未检出。`;let n=D(e),r=ae(e),i=A(e),a=[];return ue(e)||a.push(`日粮尚未明确记录大蓟`),de(e)||a.push(`饲用抗生素缺少明确的未使用记录或已有使用记录`),n===`pending`||r===`pending`?a.push(`安全检测尚未完成`):n===`fail`?a.push(`兽药筛查未过关`):r===`fail`&&n===`clear`&&a.push(`实验室定量未过关`),i===`pending`?a.push(`炎症评价尚未完成`):n===`clear`&&r===`clear`&&de(e)&&i===`fail`&&a.push(`炎症因子未达标，须复核后再出证`),a.length?`${a.join(`；`)}。`:`尚有指标未过关，暂不出证。`}function _e(e){let t=ue(e),n=de(e),r=D(e),i=A(e);return[{ok:t,text:t?`饲喂大蓟粗提物`:`日粮尚未记录大蓟`},{ok:n,text:n?`饲用抗生素未使用`:`饲用抗生素未清零`},{ok:r===`clear`,wait:r===`pending`,text:r===`clear`?`氟苯尼考未检出`:r===`pending`?`氟苯尼考待检`:`氟苯尼考需复核`},{ok:i===`clear`,wait:i===`pending`,text:i===`clear`?`炎症因子达标`:i===`pending`?`炎症待评价`:`炎症因子未达标`}]}function ve(e){let t=e.screen?.qualitative,n=String(e.screen?.result||``).trim();if(!t&&!n)return`尚未筛查`;let r=Number(e.screen.mdspeMin)+Number(e.screen.goldMin),i=Number.isFinite(r)?`${r} 分钟`:``;return t===`无效`?i?`${i}筛查无效，试纸不能用，须重做。`:`筛查无效，试纸不能用，须重做。`:O(e)&&t===`阴性`?i?`${i}筛完：大蓟组未检出兽药。`:`大蓟组未检出兽药。`:t===`阳性`||D(e)===`fail`?i?`${i}筛查未通过，本批次暂不出证。`:`筛查未通过，本批次暂不出证。`:i?`${i}筛查结果：${e.screen.result}。`:`筛查结果：${e.screen.result}。`}function ye(e,t){let n=A(e);if(n===`pending`)return`炎症评价尚未完成。`;let r=n===`clear`;return r&&t.pass?`炎症因子优于常规对照。`:r&&!t.pass?`炎症已过关，仍有指标未达出证条件。`:`炎症因子尚未达标，须复核后再出证。`}function be(e){return e.ok?`ok`:e.wait?`wait`:`bad`}async function xe(e,t={}){let{method:n=`GET`,body:r,silent:i,signal:a,headers:o={}}=t,s={...o};r!=null&&(s[`Content-Type`]=`application/json`);let c=await fetch(e,{method:n,credentials:`same-origin`,headers:s,body:r==null?void 0:JSON.stringify(r),signal:a}),l=await c.text(),u;try{u=l?JSON.parse(l):null}catch{u={message:l||c.statusText}}if(!c.ok){let t=Error(u?.message||`请求失败`);throw t.status=c.status,t.payload=u,i||console.warn(`api`,n,e,c.status),t}return u}var j=(e,t)=>xe(e,{...t,method:`GET`}),M=(e,t,n)=>xe(e,{...n,method:`POST`,body:t}),Se=(e,t,n)=>xe(e,{...n,method:`PATCH`,body:t}),Ce=0;function we(){document.documentElement.classList.toggle(`is-busy`,Ce>0)}function Te(){Ce+=1,we()}function Ee(){Ce=Math.max(0,Ce-1),we()}async function N(e){Te();try{return await e()}finally{Ee()}}function De(e,t){e&&e.addEventListener(`click`,async()=>{if(e.classList.contains(`is-busy`))return;e.classList.add(`is-busy`),e.setAttribute(`aria-busy`,`true`);let n=e.hasAttribute(`disabled`);`disabled`in e&&(e.disabled=!0);try{await t()}finally{e.classList.remove(`is-busy`),e.removeAttribute(`aria-busy`),`disabled`in e&&!n&&(e.disabled=!1)}})}var Oe={farm:new Set([`farm`,`meta`]),screen:new Set([`screen`]),eval:new Set([`eval`]),trace:new Set([`farm`,`meta`,`screen`,`eval`,`report`,`trace`,`reset`,`audit`,`create`]),admin:new Set([`farm`,`meta`,`screen`,`eval`,`report`,`trace`,`reset`,`audit`,`create`])};function ke(e,t){return e?Oe[e]?.has(t)===!0:!1}var P=null;function Ae(){return P}async function je(){return N(async()=>{try{P=(await j(`/api/auth/me`)).user||null}catch{P=null}return P})}async function Me(e,t){return N(async()=>(P=(await M(`/api/auth/login`,{username:e,password:t})).user,P))}async function Ne(){try{await M(`/api/auth/logout`,{})}catch{}P=null}function F(e){return ke(P?.role,e)}function Pe(e){return{farm:`智慧养殖`,screen:`安全检测`,eval:`质量评价`,trace:`数据溯源`,admin:`管理员`}[e]||e||``}var Fe=new Set,Ie=ee.batchId,Le=`tihua-batch`,I=te(),Re=Ie,ze=structuredClone(I),L=new Set,Be=0,Ve=``;function R(){return I}function He(){return Ve}function Ue(e){Ve=e||``,z()}function We(){return me(I)}function Ge(){return Re||I.batchId||Ke()||Ie}function Ke(){try{return sessionStorage.getItem(Le)||``}catch{return``}}function qe(e){try{e?sessionStorage.setItem(Le,e):sessionStorage.removeItem(Le)}catch{}}function Je(e,t){let n=e.split(`.`),r=structuredClone(I),i=r;for(let e=0;e<n.length-1;e++)(i[n[e]]==null||typeof i[n[e]]!=`object`)&&(i[n[e]]={}),i=i[n[e]];let a=n[n.length-1],o=i[a];i[a]=typeof o==`number`&&t!==``&&!Number.isNaN(Number(t))?Number(t):t,I=r,ct(n[0]),lt()}function Ye(e,t,n){let r=structuredClone(I);r.farm.medLog[e][t]=n,I=r,L.add(`farm`),lt()}function Xe(e,t,n){let r=structuredClone(I);Array.isArray(r.screen.samples)&&r.screen.samples[e]&&(r.screen.samples[e][t]=n,I=r,L.add(`screen`),lt())}function Ze(){let e=structuredClone(I);e.farm.medLog.push({date:``,item:``,dose:``,purpose:``,result:``}),I=e,L.add(`farm`),ut(),z()}async function Qe(){try{dt(await M(`/api/batches/${ft(Ge())}/reset`,{})),Ve=`已恢复预填批次。`,z()}catch(e){Ve=e.message||`恢复失败。`,z()}}async function $e(e){let t=e||Ke();if(!t){let e=Error(`尚未选择批次`);throw e.code=`no-batch`,e}return N(async()=>(dt(await j(`/api/batches/${ft(t)}`)),qe(I.batchId),z(),I))}async function et(){return N(async()=>(await j(`/api/batches`)).items||[])}async function tt(){return N(async()=>(dt(await M(`/api/batches`,{})),qe(I.batchId),z(),I))}async function nt(e=Ie){return N(async()=>(I=rt(await j(`/api/public/trace/${ft(e)}`)),Re=I.batchId,ze=structuredClone(I),L.clear(),z(),I))}function rt(e={}){return{batchId:e.batchId||``,productName:e.productName||``,brand:e.brand||``,platform:e.platform||``,team:e.team||``,program:{...e.program||{}},farm:{name:``,partners:``,location:``,house:``,flockId:``,breed:``,stockDate:``,count:``,additive:``,dose:``,plannedSlaughter:``,...e.farm||{},medLog:Array.isArray(e.farm?.medLog)?e.farm.medLog:[]},screen:{qualitative:``,result:``,target:``,mdspeMin:``,goldMin:``,instrument:``,curveR:``,lod:``,valueText:``,valueNum:``,unit:``,hplcDate:``,hplcOperator:``,...e.screen||{},samples:Array.isArray(e.screen?.samples)?e.screen.samples:[],extra:e.screen?.extra&&typeof e.screen.extra==`object`?e.screen.extra:{}},eval:{valueText:``,valueNum:``,lod:``,unit:``,IL1b:``,IL1bCtrl:``,IL6:``,IL6Ctrl:``,TNFa:``,TNFaCtrl:``,CRP:``,CRPCtrl:``,moisture:``,tenderness:``,pH:``,waterHolding:``,protein:``,fat:``,minerals:``,vitamins:``,aminoAcids:``,fattyAcids:``,peptides:``,...e.eval||{}},report:{generated:!1,no:``,generatedAt:``,...e.report||{}},trace:{generated:!1,verifyId:``,generatedAt:``,...e.trace||{}},review:{sampleAccept:!1,dataReview:!1,reportIssue:!1,reviewed:!1,reviewer:``,reviewedAt:``,...e.review||{}},seal:e.seal||null}}async function it(e=!1){return N(async()=>(dt(await M(`/api/batches/${ft(Ge())}/report`,{force:e})),z(),I))}async function at(e=!1){return N(async()=>(dt(await M(`/api/batches/${ft(Ge())}/trace`,{force:e})),z(),I))}async function ot(e){return j(`/api/public/seal/${ft(e||Ge())}`)}function st(e){return Fe.add(e),()=>Fe.delete(e)}function ct(e){e===`farm`||e===`screen`||e===`eval`||e===`report`||e===`trace`||e===`review`?L.add(e):L.add(`meta`)}function lt(){Ae()&&(clearTimeout(Be),Be=window.setTimeout(()=>{ut()},400))}async function ut(){if(clearTimeout(Be),!Ae()||L.size===0)return;let e={};L.has(`farm`)&&(e.farm=I.farm),L.has(`screen`)&&(e.screen=I.screen),L.has(`eval`)&&(e.eval=I.eval),L.has(`review`)&&(e.review=I.review),L.has(`meta`)&&(e.batchId=I.batchId,e.productName=I.productName,e.brand=I.brand,e.platform=I.platform,e.team=I.team,e.program=I.program),L.clear();try{dt(await Se(`/api/batches/${ft(Re)}`,e,{silent:!0})),Ve&&(Ve=``,z())}catch(e){I=structuredClone(ze),Ve=e.message||`没有权限保存。`,z()}}function dt(e){I=e,I.screen||(I.screen={}),Array.isArray(I.screen.samples)||(I.screen.samples=[]),(!I.screen.extra||typeof I.screen.extra!=`object`)&&(I.screen.extra={}),I.review||(I.review={sampleAccept:!1,dataReview:!1,reportIssue:!1,reviewed:!1,reviewer:``,reviewedAt:``}),Re=e.batchId,ze=structuredClone(I),L.clear()}function z(){Fe.forEach(e=>e(I))}function ft(e){return encodeURIComponent(e)}typeof window<`u`&&window.addEventListener(`beforeunload`,()=>{L.size&&ut()});var pt=[{href:`#/dashboard`,id:`dashboard`,label:`产品信息`},{href:`#/farm`,id:`farm`,label:`养殖过程`},{id:`product`,label:`产品端`,children:[{href:`#/screen`,id:`screen`,label:`安全检测`},{href:`#/eval`,id:`eval`,label:`健康评价`}]},{href:`#/customs`,id:`customs`,label:`海关公开数据`},{href:`#/report`,id:`report`,label:`检测报告`},{href:`#/qr`,id:`qr`,label:`追溯码`},{href:`#/consumer`,id:`consumer`,label:`客户端显示`}],mt=[`screen`,`eval`],ht=[{id:`pick`,label:`选择批次`,pages:[`batches`],href:`#/batches`},{id:`batch`,label:`产品信息`,pages:[`dashboard`],href:`#/dashboard`},{id:`farm`,label:`养殖过程`,pages:[`farm`],href:`#/farm`},{id:`test`,label:`安全检测`,pages:[`screen`],href:`#/screen`},{id:`eval`,label:`健康评价`,pages:[`eval`],href:`#/eval`},{id:`proof`,label:`出证溯源`,pages:[`report`,`qr`],href:`#/report`},{id:`buyer`,label:`客户端显示`,pages:[`consumer`],href:`#/consumer`}],gt={dashboard:{title:`产品信息`,brief:{what:`本批次减抗鸡肉的来源、安全结论与出证状态。`,why:`先看结论，再按路径查看养殖与检测记录。`,next:`查看养殖过程，或直接生成检测报告。`},next:{href:`#/farm`,label:`下一步：查看养殖过程`},secondary:{action:`jump-report`,label:`生成检测报告`}},farm:{title:`养殖过程`,brief:{what:`本批次饲喂记录与是否使用饲用抗生素。`,why:`安全从饲料开始。未使用饲用抗生素，后续检测才有意义。`,next:`查看出栏前安全检测结果。`},next:{href:`#/screen`,label:`下一步：查看安全检测`}},screen:{title:`安全检测`,brief:{what:`出栏前抽检：胶体金快筛 + HPLC 定量确认有没有药。`,why:`未检出可继续。筛到或试纸无效，暂不出证。`,next:`查看健康评价（炎症）。`},next:{href:`#/eval`,label:`下一步：查看健康评价`}},eval:{title:`健康评价`,brief:{what:`血清炎症因子对照。`,why:`炎症低于对照才可出证。`,next:`汇总为检测报告。`},next:{action:`next-report`,href:`#/report`,label:`下一步：生成检测报告`}},report:{title:`检测报告`,brief:{what:`给监管和企业看的正式证明，版式为 A4。`,why:`前面各页录入的数据都会写入报告。`,next:`生成本批次追溯码。`},next:{href:`#/qr`,label:`下一步：生成追溯码`}},reportEmpty:{title:`检测报告`,brief:{what:`给监管和企业看的正式证明，版式为 A4。`,why:`尚未生成。按当前数据出一份即可。`,next:`生成报告后，再出追溯码。`},next:{action:`gen-report`,label:`生成检测报告`}},qr:{title:`追溯码`,brief:{what:`本批次追溯码。扫开即客户端显示页。`,why:`码指向本机批次溯源页。`,next:`查看客户端显示。`},next:{href:`#/consumer`,label:`下一步：查看客户端显示`}},qrEmpty:{title:`追溯码`,brief:{what:`本批次追溯码。扫开即客户端显示页。`,why:`尚未出码。建议先有报告，再出码。`,next:`生成追溯码，再查看客户端显示。`},next:{action:`gen-qr`,label:`生成追溯码`}},consumer:{title:`客户端显示`,brief:{what:`扫码后在客户端看到的内容。`,why:`从养殖到检测都能被普通人看懂。`,next:`可返回产品信息，或恢复预填数据。`},next:{href:`#/dashboard`,label:`返回产品信息`}},batches:{title:`选择批次`,brief:{what:`选择或输入要打开的批次。`,why:`登录后先选定批次，再进入产品信息。`,next:`确认后打开产品信息。`},next:{href:`#/dashboard`,label:`打开产品信息`}}};function _t(e){return gt[e]||gt.dashboard}var vt=`<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle cx="32" cy="32" r="29" stroke="#e8d5a8" stroke-width="1.6"/>
  <path d="M32 12c3 10 11 15 11 24-4-2.4-7.5-3.6-11-3.6S25 33.6 21 36c0-9 8-14 11-24z" fill="#7a9e86"/>
  <path d="M22 40c4 2 7 6 10 12 3-6 6-10 10-12-4 1.2-7 1.8-10 1.8S26 41.2 22 40z" fill="#4f7a61"/>
  <circle cx="32" cy="16.5" r="4.2" fill="#c86b8a"/>
</svg>`;function B(e){return`<svg class="ico" viewBox="0 0 24 24" fill="none" aria-hidden="true">${e}</svg>`}var yt=B(`
  <path d="M5 15.2c.2-3 3.2-5 6.6-4.2 1-3.2 4.2-4.8 7.2-3.2.3 1.7-.8 3.1-2.3 3.7 1.4 1.2 2 3.4.4 5.2-2 2.1-7.4 2.4-9.8.4C5.8 16.3 5 15.8 5 15.2z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M18.6 8.6 21 9.1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
  <circle cx="16.4" cy="9.1" r=".7" fill="currentColor"/>
  <path d="M9.2 18.6v2M13.2 18.6v2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
`),bt=B(`
  <path d="M4 12.2 12 5.4l8 6.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M6.4 10.8V19h11.2v-8.2" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M10.2 19v-4.6h3.6V19" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M12 5.4V3.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
  <circle cx="12" cy="2.8" r="1.1" fill="currentColor"/>
`),xt=B(`
  <rect x="5.2" y="6.4" width="13.6" height="12.2" rx="2" stroke="currentColor" stroke-width="1.6"/>
  <path d="M5.2 10.2h13.6" stroke="currentColor" stroke-width="1.6"/>
  <path d="M9.4 6.4V5.2A2.6 2.6 0 0 1 12 2.6 2.6 2.6 0 0 1 14.6 5.2V6.4" stroke="currentColor" stroke-width="1.6"/>
`),St=B(`
  <path d="M9 3.2h6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M10.2 3.2v6.4L7.4 18a2.8 2.8 0 0 0 2.5 3.8h4.2A2.8 2.8 0 0 0 16.6 18l-2.8-8.4V3.2" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M8.6 14.8h6.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
`),Ct=B(`
  <path d="M12 19.6S5.2 15.2 5.2 10.8A3.8 3.8 0 0 1 12 8.2a3.8 3.8 0 0 1 6.8 2.6c0 4.4-6.8 8.8-6.8 8.8z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M8.4 12h2l1.1-1.8 1.5 3 1-1.2h1.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
`),wt=B(`
  <path d="M7.2 4.2h7.2L18 8v12.2H7.2z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M14.4 4.2V8H18" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M9.6 11.4h4.8M9.6 14.2h4.8M9.6 17h3.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
`),Tt=B(`
  <path d="M4.5 4.5h6v6h-6zM13.5 4.5h6v6h-6zM4.5 13.5h6v6h-6z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M6.4 6.4h2.2v2.2H6.4zM15.4 6.4h2.2v2.2h-2.2zM6.4 15.4h2.2v2.2H6.4z" fill="currentColor" stroke="none"/>
  <path d="M13.5 13.5h3v3h-3zM18.5 13.5v3M13.5 18.5h3M18.5 18.5v.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
`),Et=B(`
  <rect x="7.2" y="3.2" width="9.6" height="17.6" rx="2.2" stroke="currentColor" stroke-width="1.6"/>
  <path d="M10.2 5.6h3.6M11 18.6h2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
`),Dt=B(`
  <path d="M12 6.5v11M6.5 12h11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
`),Ot=B(`
  <path d="M9 6.5 15 12 9 17.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
`),kt=B(`
  <path d="M7.2 4.2h7.2L18 8v12.2H7.2z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M14.4 4.2V8H18" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M9.4 12.2 11 13.8l3.2-3.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M9.6 17h4.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
`),At={dashboard:yt,farm:bt,product:xt,screen:St,eval:Ct,customs:B(`
  <path d="M4.5 19.2h15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M6.2 19.2V9.4l5.8-4.6 5.8 4.6v9.8" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M9.2 19.2v-4.2h5.6v4.2" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M9.6 11.2h1.6M12.8 11.2h1.6M9.6 14h1.6M12.8 14h1.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
`),report:wt,qr:Tt,consumer:Et,audit:kt};function jt(e){let t=encodeURIComponent(e||`蓟划-2026-0812`);return`${location.origin}${location.pathname||`/`}#/stage/${t}`}function Mt(e){window.open(jt(e),`tihua-stage`)}async function Nt(e,t=!1){try{if(e.report.generated&&!t)return;await it(t)}catch(e){Ue(e.message||`不能生成报告。`)}}async function Pt(e,t=!1){try{await at(t)}catch(e){Ue(e.message||`不能出追溯码。`)}}async function Ft(e){await Nt(e),R().report.generated&&(location.hash=`#/report`)}function It(e){let t=ht.find(t=>t.pages.includes(e)),n=t?ht.indexOf(t):-1;return`
    <ol class="stepper" aria-label="产品路径">
      ${ht.map((e,t)=>`<li class="${n<0?``:t<n?`done`:t===n?`now`:``}"${t===n?` aria-current="step"`:``}><a href="${e.href}">${e.label}</a></li>`).join(``)}
    </ol>
  `}var Lt=new Set([`jump-report`,`gen-report`,`next-report`]);function Rt(e){return!e||!e.action||!Lt.has(e.action)||F(`report`)?e:e.href?{href:e.href,label:String(e.label||``).replace(`生成检测报告`,`查看检测报告`)}:null}function V(e,t=``){let n=_t(e),r=Rt(n.next),i=Rt(n.secondary);return`
    <div class="next-bar">
      ${r?r.action?`<button type="button" class="btn gold" data-action="${r.action}">${r.label}${Ot}</button>`:`<a class="btn gold" href="${r.href}">${r.label}${Ot}</a>`:``}
      ${i?i.action?`<button type="button" class="text-link" data-action="${i.action}">${i.label}</button>`:`<a class="text-link" href="${i.href}">${i.label}</a>`:``}
      ${t}
    </div>
  `}function zt(e,t){De(e.querySelector(`[data-action="jump-report"]`),()=>Ft(t)),De(e.querySelector(`[data-action="next-report"]`),()=>Ft(t)),De(e.querySelector(`[data-action="gen-report"]`),()=>Nt(t)),De(e.querySelector(`[data-action="gen-qr"]`),()=>Pt(t))}var Bt=`tihua-nav-product`;function Vt(e){return mt.includes(e)?!0:sessionStorage.getItem(Bt)!==`0`}function Ht(e,t,n=``){let r=[n,!e.external&&t===e.id?`active`:``].filter(Boolean).join(` `),i=e.external?` target="_blank" rel="noopener noreferrer"`:``;return`
    <a href="${e.href}" data-nav="${e.id}" class="${r}"${i}>
      ${At[e.id]||``}
      <span>${e.label}</span>
    </a>
  `}function Ut(e){return pt.map(t=>{if(!t.children)return Ht(t,e);let n=Vt(e),r=t.children.some(t=>t.id===e);return`
      <div class="nav-group${n?` is-open`:``}${r?` has-active`:``}" data-nav-group="${t.id}">
        <button type="button" class="nav-parent" data-nav-parent="${t.id}" aria-expanded="${n?`true`:`false`}">
          ${At[t.id]||``}
          <span>${t.label}</span>
          <i class="nav-caret" aria-hidden="true"></i>
        </button>
        <div class="nav-sub" ${n?``:`hidden`}>
          ${t.children.map(t=>Ht(t,e,`nav-child`)).join(``)}
        </div>
      </div>
    `}).join(``)}function Wt(e,t,n){let r=Ae(),i=r?.role||t.role||`farm`,a=He();return`
    <div class="app-shell">
      <aside class="rail">
        <div class="brand">
          <div class="brand-mark">${vt}</div>
          <div>
            <h1>替抗蓟划</h1>
            <p>减抗鸡肉 · 全链条质控</p>
          </div>
        </div>
        <nav class="nav" aria-label="产品信息">
          <span class="nav-indicator" aria-hidden="true"></span>
          ${Ut(t.id)}
        </nav>
        <div class="rail-foot">
          ${r?`
            <div class="who">
              <b>${Zt(r.displayName)}</b>
              <span>${Zt(r.username)} · ${Zt(Pe(r.role))}</span>
              <button type="button" class="ghost" data-action="logout">退出</button>
            </div>
          `:``}
          <details class="roles-fold">
            <summary>岗位说明</summary>
            <div class="role-list" role="list">
              ${ne.map(e=>`
                <div class="role ${i===e.id?`active`:``}" role="listitem">
                  <b>${e.label}</b>
                  <span>${e.who}</span>
                </div>
              `).join(``)}
            </div>
          </details>
          <p class="product-note">现场完成检测。本系统用于录入、出报告、出追溯码。各岗可查看全部页面，仅能改本岗数据。</p>
          <button type="button" class="ghost" data-action="open-stage">打开数据大屏</button>
          ${F(`reset`)?`<button type="button" class="ghost" data-action="reset">恢复基准数据</button>`:``}
        </div>
      </aside>
      <div class="main">
        <header class="topbar">
          <div class="top-context">
            <span class="local-badge"><i></i>全过程数据可追溯</span>
            <div class="crumb">替抗蓟划 / <b data-crumb-title>${t.title}</b></div>
          </div>
          <div class="top-actions">
            <button type="button" class="batch-pill" data-batch-pill title="更换批次">${Zt(e.batchId||`选择批次`)}</button>
          </div>
        </header>
        <div class="stepper-wrap no-print">${It(t.id)}</div>
        ${a?`<div class="flash" role="status">${Zt(a)}</div>`:``}
        <div class="content" id="page">${n}</div>
      </div>
    </div>
  `}function Gt(e){return`
    <div class="public-shell">
      <header class="public-bar">
        <div class="brand-mark">${vt}</div>
        <div>
          <strong>替抗蓟划</strong>
          <span>扫码可查 · 不用登录</span>
        </div>
      </header>
      <div class="content" id="page">${e}</div>
    </div>
  `}function Kt(){return`
    <div class="skel-page" aria-hidden="true">
      <div class="skel skel-hero"></div>
      <div class="skel skel-btn"></div>
    </div>
  `}function qt(e,t,n){e.querySelectorAll(`[data-nav]`).forEach(e=>{e.classList.toggle(`active`,e.dataset.nav===n.id)});let r=e.querySelector(`[data-crumb-title]`);r&&(r.textContent=n.title);let i=e.querySelector(`[data-batch-pill]`);i&&(i.textContent=n.id===`batches`?`选择批次`:t.batchId||`选择批次`);let a=e.querySelector(`.stepper-wrap`);a&&(a.innerHTML=It(n.id));let o=e.querySelector(`.flash`),s=He();s?(o||(o=document.createElement(`div`),o.className=`flash`,o.setAttribute(`role`,`status`),e.querySelector(`#page`)?.before(o)),o.textContent=s):o&&o.remove();let c=Ae()?.role||n.role||`farm`;e.querySelectorAll(`.role-list .role`).forEach((e,t)=>{e.classList.toggle(`active`,ne[t]?.id===c)}),Jt(e,n.id),Yt(e,n.id)}function Jt(e,t){let n=e.querySelector(`[data-nav-group="product"]`);if(!n)return;let r=mt.includes(t),i=Vt(t);n.classList.toggle(`is-open`,i),n.classList.toggle(`has-active`,r);let a=n.querySelector(`[data-nav-parent]`);a&&a.setAttribute(`aria-expanded`,i?`true`:`false`);let o=n.querySelector(`.nav-sub`);o&&(i?o.removeAttribute(`hidden`):o.setAttribute(`hidden`,``))}function Yt(e,t){let n=e.querySelector(`.nav`),r=e.querySelector(`.nav-indicator`),i=n?.querySelector(`[data-nav="${t}"]`);if(!n||!r)return;if(!i){r.style.opacity=`0`,r.style.height=`0px`,n.classList.remove(`has-indicator`);return}let a=n.getBoundingClientRect(),o=i.getBoundingClientRect(),s=o.top-a.top+n.scrollTop;r.style.opacity=`1`,r.style.transform=`translateY(${s}px)`,r.style.height=`${o.height}px`,n.classList.add(`has-indicator`)}function Xt(e,t){let n=e.querySelector(`[data-action="reset"]`);n&&n.addEventListener(`click`,()=>{confirm(`恢复为预填批次「蓟划-2026-0812」？当前改动会清除。`)&&Qe()});let r=e.querySelector(`[data-action="open-stage"]`);r&&r.addEventListener(`click`,()=>Mt(R().batchId));let i=e.querySelector(`[data-batch-pill]`);i&&i.addEventListener(`click`,()=>{location.hash=`#/batches`});let a=e.querySelector(`[data-action="logout"]`);a&&a.addEventListener(`click`,async()=>{await Ne(),t?.()}),e.querySelectorAll(`[data-nav-parent]`).forEach(t=>{t.addEventListener(`click`,()=>{let n=t.closest(`[data-nav-group]`);if(!n)return;let r=!n.classList.contains(`is-open`);sessionStorage.setItem(Bt,r?`1`:`0`),n.classList.toggle(`is-open`,r),t.setAttribute(`aria-expanded`,r?`true`:`false`);let i=n.querySelector(`.nav-sub`);i&&(r?i.removeAttribute(`hidden`):i.setAttribute(`hidden`,``)),requestAnimationFrame(()=>Yt(e,e.querySelector(`.nav a.active`)?.dataset.nav||``))})})}function Zt(e){return e==null?``:String(e).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`"`,`&quot;`)}var Qt=o(((e,t)=>{t.exports=function(){return typeof Promise==`function`&&Promise.prototype&&Promise.prototype.then}})),$t=o((e=>{var t,n=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];e.getSymbolSize=function(e){if(!e)throw Error(`"version" cannot be null or undefined`);if(e<1||e>40)throw Error(`"version" should be in range from 1 to 40`);return e*4+17},e.getSymbolTotalCodewords=function(e){return n[e]},e.getBCHDigit=function(e){let t=0;for(;e!==0;)t++,e>>>=1;return t},e.setToSJISFunction=function(e){if(typeof e!=`function`)throw Error(`"toSJISFunc" is not a valid function.`);t=e},e.isKanjiModeEnabled=function(){return t!==void 0},e.toSJIS=function(e){return t(e)}})),en=o((e=>{e.L={bit:1},e.M={bit:0},e.Q={bit:3},e.H={bit:2};function t(t){if(typeof t!=`string`)throw Error(`Param is not a string`);switch(t.toLowerCase()){case`l`:case`low`:return e.L;case`m`:case`medium`:return e.M;case`q`:case`quartile`:return e.Q;case`h`:case`high`:return e.H;default:throw Error(`Unknown EC Level: `+t)}}e.isValid=function(e){return e&&e.bit!==void 0&&e.bit>=0&&e.bit<4},e.from=function(n,r){if(e.isValid(n))return n;try{return t(n)}catch{return r}}})),tn=o(((e,t)=>{function n(){this.buffer=[],this.length=0}n.prototype={get:function(e){let t=Math.floor(e/8);return(this.buffer[t]>>>7-e%8&1)==1},put:function(e,t){for(let n=0;n<t;n++)this.putBit((e>>>t-n-1&1)==1)},getLengthInBits:function(){return this.length},putBit:function(e){let t=Math.floor(this.length/8);this.buffer.length<=t&&this.buffer.push(0),e&&(this.buffer[t]|=128>>>this.length%8),this.length++}},t.exports=n})),nn=o(((e,t)=>{function n(e){if(!e||e<1)throw Error(`BitMatrix size must be defined and greater than 0`);this.size=e,this.data=new Uint8Array(e*e),this.reservedBit=new Uint8Array(e*e)}n.prototype.set=function(e,t,n,r){let i=e*this.size+t;this.data[i]=n,r&&(this.reservedBit[i]=!0)},n.prototype.get=function(e,t){return this.data[e*this.size+t]},n.prototype.xor=function(e,t,n){this.data[e*this.size+t]^=n},n.prototype.isReserved=function(e,t){return this.reservedBit[e*this.size+t]},t.exports=n})),rn=o((e=>{var t=$t().getSymbolSize;e.getRowColCoords=function(e){if(e===1)return[];let n=Math.floor(e/7)+2,r=t(e),i=r===145?26:Math.ceil((r-13)/(2*n-2))*2,a=[r-7];for(let e=1;e<n-1;e++)a[e]=a[e-1]-i;return a.push(6),a.reverse()},e.getPositions=function(t){let n=[],r=e.getRowColCoords(t),i=r.length;for(let e=0;e<i;e++)for(let t=0;t<i;t++)e===0&&t===0||e===0&&t===i-1||e===i-1&&t===0||n.push([r[e],r[t]]);return n}})),an=o((e=>{var t=$t().getSymbolSize,n=7;e.getPositions=function(e){let r=t(e);return[[0,0],[r-n,0],[0,r-n]]}})),on=o((e=>{e.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};var t={N1:3,N2:3,N3:40,N4:10};e.isValid=function(e){return e!=null&&e!==``&&!isNaN(e)&&e>=0&&e<=7},e.from=function(t){return e.isValid(t)?parseInt(t,10):void 0},e.getPenaltyN1=function(e){let n=e.size,r=0,i=0,a=0,o=null,s=null;for(let c=0;c<n;c++){i=a=0,o=s=null;for(let l=0;l<n;l++){let n=e.get(c,l);n===o?i++:(i>=5&&(r+=t.N1+(i-5)),o=n,i=1),n=e.get(l,c),n===s?a++:(a>=5&&(r+=t.N1+(a-5)),s=n,a=1)}i>=5&&(r+=t.N1+(i-5)),a>=5&&(r+=t.N1+(a-5))}return r},e.getPenaltyN2=function(e){let n=e.size,r=0;for(let t=0;t<n-1;t++)for(let i=0;i<n-1;i++){let n=e.get(t,i)+e.get(t,i+1)+e.get(t+1,i)+e.get(t+1,i+1);(n===4||n===0)&&r++}return r*t.N2},e.getPenaltyN3=function(e){let n=e.size,r=0,i=0,a=0;for(let t=0;t<n;t++){i=a=0;for(let o=0;o<n;o++)i=i<<1&2047|e.get(t,o),o>=10&&(i===1488||i===93)&&r++,a=a<<1&2047|e.get(o,t),o>=10&&(a===1488||a===93)&&r++}return r*t.N3},e.getPenaltyN4=function(e){let n=0,r=e.data.length;for(let t=0;t<r;t++)n+=e.data[t];return Math.abs(Math.ceil(n*100/r/5)-10)*t.N4};function n(t,n,r){switch(t){case e.Patterns.PATTERN000:return(n+r)%2==0;case e.Patterns.PATTERN001:return n%2==0;case e.Patterns.PATTERN010:return r%3==0;case e.Patterns.PATTERN011:return(n+r)%3==0;case e.Patterns.PATTERN100:return(Math.floor(n/2)+Math.floor(r/3))%2==0;case e.Patterns.PATTERN101:return n*r%2+n*r%3==0;case e.Patterns.PATTERN110:return(n*r%2+n*r%3)%2==0;case e.Patterns.PATTERN111:return(n*r%3+(n+r)%2)%2==0;default:throw Error(`bad maskPattern:`+t)}}e.applyMask=function(e,t){let r=t.size;for(let i=0;i<r;i++)for(let a=0;a<r;a++)t.isReserved(a,i)||t.xor(a,i,n(e,a,i))},e.getBestMask=function(t,n){let r=Object.keys(e.Patterns).length,i=0,a=1/0;for(let o=0;o<r;o++){n(o),e.applyMask(o,t);let r=e.getPenaltyN1(t)+e.getPenaltyN2(t)+e.getPenaltyN3(t)+e.getPenaltyN4(t);e.applyMask(o,t),r<a&&(a=r,i=o)}return i}})),sn=o((e=>{var t=en(),n=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],r=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];e.getBlocksCount=function(e,r){switch(r){case t.L:return n[(e-1)*4+0];case t.M:return n[(e-1)*4+1];case t.Q:return n[(e-1)*4+2];case t.H:return n[(e-1)*4+3];default:return}},e.getTotalCodewordsCount=function(e,n){switch(n){case t.L:return r[(e-1)*4+0];case t.M:return r[(e-1)*4+1];case t.Q:return r[(e-1)*4+2];case t.H:return r[(e-1)*4+3];default:return}}})),cn=o((e=>{var t=new Uint8Array(512),n=new Uint8Array(256);(function(){let e=1;for(let r=0;r<255;r++)t[r]=e,n[e]=r,e<<=1,e&256&&(e^=285);for(let e=255;e<512;e++)t[e]=t[e-255]})(),e.log=function(e){if(e<1)throw Error(`log(`+e+`)`);return n[e]},e.exp=function(e){return t[e]},e.mul=function(e,r){return e===0||r===0?0:t[n[e]+n[r]]}})),ln=o((e=>{var t=cn();e.mul=function(e,n){let r=new Uint8Array(e.length+n.length-1);for(let i=0;i<e.length;i++)for(let a=0;a<n.length;a++)r[i+a]^=t.mul(e[i],n[a]);return r},e.mod=function(e,n){let r=new Uint8Array(e);for(;r.length-n.length>=0;){let e=r[0];for(let i=0;i<n.length;i++)r[i]^=t.mul(n[i],e);let i=0;for(;i<r.length&&r[i]===0;)i++;r=r.slice(i)}return r},e.generateECPolynomial=function(n){let r=new Uint8Array([1]);for(let i=0;i<n;i++)r=e.mul(r,new Uint8Array([1,t.exp(i)]));return r}})),un=o(((e,t)=>{var n=ln();function r(e){this.genPoly=void 0,this.degree=e,this.degree&&this.initialize(this.degree)}r.prototype.initialize=function(e){this.degree=e,this.genPoly=n.generateECPolynomial(this.degree)},r.prototype.encode=function(e){if(!this.genPoly)throw Error(`Encoder not initialized`);let t=new Uint8Array(e.length+this.degree);t.set(e);let r=n.mod(t,this.genPoly),i=this.degree-r.length;if(i>0){let e=new Uint8Array(this.degree);return e.set(r,i),e}return r},t.exports=r})),dn=o((e=>{e.isValid=function(e){return!isNaN(e)&&e>=1&&e<=40}})),fn=o((e=>{var t=`[0-9]+`,n=`[A-Z $%*+\\-./:]+`,r=`(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+`;r=r.replace(/u/g,`\\u`);var i=`(?:(?![A-Z0-9 $%*+\\-./:]|`+r+`)(?:.|[\r
]))+`;e.KANJI=new RegExp(r,`g`),e.BYTE_KANJI=RegExp(`[^A-Z0-9 $%*+\\-./:]+`,`g`),e.BYTE=new RegExp(i,`g`),e.NUMERIC=new RegExp(t,`g`),e.ALPHANUMERIC=new RegExp(n,`g`);var a=RegExp(`^`+r+`$`),o=RegExp(`^[0-9]+$`),s=RegExp(`^[A-Z0-9 $%*+\\-./:]+$`);e.testKanji=function(e){return a.test(e)},e.testNumeric=function(e){return o.test(e)},e.testAlphanumeric=function(e){return s.test(e)}})),pn=o((e=>{var t=dn(),n=fn();e.NUMERIC={id:`Numeric`,bit:1,ccBits:[10,12,14]},e.ALPHANUMERIC={id:`Alphanumeric`,bit:2,ccBits:[9,11,13]},e.BYTE={id:`Byte`,bit:4,ccBits:[8,16,16]},e.KANJI={id:`Kanji`,bit:8,ccBits:[8,10,12]},e.MIXED={bit:-1},e.getCharCountIndicator=function(e,n){if(!e.ccBits)throw Error(`Invalid mode: `+e);if(!t.isValid(n))throw Error(`Invalid version: `+n);return n>=1&&n<10?e.ccBits[0]:n<27?e.ccBits[1]:e.ccBits[2]},e.getBestModeForData=function(t){return n.testNumeric(t)?e.NUMERIC:n.testAlphanumeric(t)?e.ALPHANUMERIC:n.testKanji(t)?e.KANJI:e.BYTE},e.toString=function(e){if(e&&e.id)return e.id;throw Error(`Invalid mode`)},e.isValid=function(e){return e&&e.bit&&e.ccBits};function r(t){if(typeof t!=`string`)throw Error(`Param is not a string`);switch(t.toLowerCase()){case`numeric`:return e.NUMERIC;case`alphanumeric`:return e.ALPHANUMERIC;case`kanji`:return e.KANJI;case`byte`:return e.BYTE;default:throw Error(`Unknown mode: `+t)}}e.from=function(t,n){if(e.isValid(t))return t;try{return r(t)}catch{return n}}})),mn=o((e=>{var t=$t(),n=sn(),r=en(),i=pn(),a=dn(),o=7973,s=t.getBCHDigit(o);function c(t,n,r){for(let i=1;i<=40;i++)if(n<=e.getCapacity(i,r,t))return i}function l(e,t){return i.getCharCountIndicator(e,t)+4}function u(e,t){let n=0;return e.forEach(function(e){let r=l(e.mode,t);n+=r+e.getBitsLength()}),n}function d(t,n){for(let r=1;r<=40;r++)if(u(t,r)<=e.getCapacity(r,n,i.MIXED))return r}e.from=function(e,t){return a.isValid(e)?parseInt(e,10):t},e.getCapacity=function(e,r,o){if(!a.isValid(e))throw Error(`Invalid QR Code version`);o===void 0&&(o=i.BYTE);let s=(t.getSymbolTotalCodewords(e)-n.getTotalCodewordsCount(e,r))*8;if(o===i.MIXED)return s;let c=s-l(o,e);switch(o){case i.NUMERIC:return Math.floor(c/10*3);case i.ALPHANUMERIC:return Math.floor(c/11*2);case i.KANJI:return Math.floor(c/13);case i.BYTE:default:return Math.floor(c/8)}},e.getBestVersionForData=function(e,t){let n,i=r.from(t,r.M);if(Array.isArray(e)){if(e.length>1)return d(e,i);if(e.length===0)return 1;n=e[0]}else n=e;return c(n.mode,n.getLength(),i)},e.getEncodedBits=function(e){if(!a.isValid(e)||e<7)throw Error(`Invalid QR Code version`);let n=e<<12;for(;t.getBCHDigit(n)-s>=0;)n^=o<<t.getBCHDigit(n)-s;return e<<12|n}})),hn=o((e=>{var t=$t(),n=1335,r=21522,i=t.getBCHDigit(n);e.getEncodedBits=function(e,a){let o=e.bit<<3|a,s=o<<10;for(;t.getBCHDigit(s)-i>=0;)s^=n<<t.getBCHDigit(s)-i;return(o<<10|s)^r}})),gn=o(((e,t)=>{var n=pn();function r(e){this.mode=n.NUMERIC,this.data=e.toString()}r.getBitsLength=function(e){return 10*Math.floor(e/3)+(e%3?e%3*3+1:0)},r.prototype.getLength=function(){return this.data.length},r.prototype.getBitsLength=function(){return r.getBitsLength(this.data.length)},r.prototype.write=function(e){let t,n,r;for(t=0;t+3<=this.data.length;t+=3)n=this.data.substr(t,3),r=parseInt(n,10),e.put(r,10);let i=this.data.length-t;i>0&&(n=this.data.substr(t),r=parseInt(n,10),e.put(r,i*3+1))},t.exports=r})),_n=o(((e,t)=>{var n=pn(),r=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`.split(``);function i(e){this.mode=n.ALPHANUMERIC,this.data=e}i.getBitsLength=function(e){return 11*Math.floor(e/2)+e%2*6},i.prototype.getLength=function(){return this.data.length},i.prototype.getBitsLength=function(){return i.getBitsLength(this.data.length)},i.prototype.write=function(e){let t=0;for(;t+2<=this.data.length;t+=2){let n=r.indexOf(this.data[t])*45;n+=r.indexOf(this.data[t+1]),e.put(n,11)}this.data.length%2&&e.put(r.indexOf(this.data[t]),6)},t.exports=i})),vn=o(((e,t)=>{var n=pn();function r(e){this.mode=n.BYTE,this.data=typeof e==`string`?new TextEncoder().encode(e):new Uint8Array(e)}r.getBitsLength=function(e){return e*8},r.prototype.getLength=function(){return this.data.length},r.prototype.getBitsLength=function(){return r.getBitsLength(this.data.length)},r.prototype.write=function(e){for(let t=0,n=this.data.length;t<n;t++)e.put(this.data[t],8)},t.exports=r})),yn=o(((e,t)=>{var n=pn(),r=$t();function i(e){this.mode=n.KANJI,this.data=e}i.getBitsLength=function(e){return e*13},i.prototype.getLength=function(){return this.data.length},i.prototype.getBitsLength=function(){return i.getBitsLength(this.data.length)},i.prototype.write=function(e){let t=0;for(;t<this.data.length;t++){let n=r.toSJIS(this.data[t]);if(n>=33088&&n<=40956)n-=33088;else if(n>=57408&&n<=60351)n-=49472;else throw Error(`Invalid SJIS character: `+this.data[t]+`
Make sure your charset is UTF-8`);n=(n>>>8&255)*192+(n&255),e.put(n,13)}},t.exports=i})),bn=o(((e,t)=>{var n={single_source_shortest_paths:function(e,t,r){var i={},a={};a[t]=0;var o=n.PriorityQueue.make();o.push(t,0);for(var s,c,l,u,d,f,p,m,h;!o.empty();)for(l in s=o.pop(),c=s.value,u=s.cost,d=e[c]||{},d)d.hasOwnProperty(l)&&(f=d[l],p=u+f,m=a[l],h=a[l]===void 0,(h||m>p)&&(a[l]=p,o.push(l,p),i[l]=c));if(r!==void 0&&a[r]===void 0){var g=[`Could not find a path from `,t,` to `,r,`.`].join(``);throw Error(g)}return i},extract_shortest_path_from_predecessor_list:function(e,t){for(var n=[],r=t;r;)n.push(r),e[r],r=e[r];return n.reverse(),n},find_path:function(e,t,r){var i=n.single_source_shortest_paths(e,t,r);return n.extract_shortest_path_from_predecessor_list(i,r)},PriorityQueue:{make:function(e){var t=n.PriorityQueue,r={},i;for(i in e||={},t)t.hasOwnProperty(i)&&(r[i]=t[i]);return r.queue=[],r.sorter=e.sorter||t.default_sorter,r},default_sorter:function(e,t){return e.cost-t.cost},push:function(e,t){var n={value:e,cost:t};this.queue.push(n),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};t!==void 0&&(t.exports=n)})),xn=o((e=>{var t=pn(),n=gn(),r=_n(),i=vn(),a=yn(),o=fn(),s=$t(),c=bn();function l(e){return unescape(encodeURIComponent(e)).length}function u(e,t,n){let r=[],i;for(;(i=e.exec(n))!==null;)r.push({data:i[0],index:i.index,mode:t,length:i[0].length});return r}function d(e){let n=u(o.NUMERIC,t.NUMERIC,e),r=u(o.ALPHANUMERIC,t.ALPHANUMERIC,e),i,a;return s.isKanjiModeEnabled()?(i=u(o.BYTE,t.BYTE,e),a=u(o.KANJI,t.KANJI,e)):(i=u(o.BYTE_KANJI,t.BYTE,e),a=[]),n.concat(r,i,a).sort(function(e,t){return e.index-t.index}).map(function(e){return{data:e.data,mode:e.mode,length:e.length}})}function f(e,o){switch(o){case t.NUMERIC:return n.getBitsLength(e);case t.ALPHANUMERIC:return r.getBitsLength(e);case t.KANJI:return a.getBitsLength(e);case t.BYTE:return i.getBitsLength(e)}}function p(e){return e.reduce(function(e,t){let n=e.length-1>=0?e[e.length-1]:null;return n&&n.mode===t.mode?(e[e.length-1].data+=t.data,e):(e.push(t),e)},[])}function m(e){let n=[];for(let r=0;r<e.length;r++){let i=e[r];switch(i.mode){case t.NUMERIC:n.push([i,{data:i.data,mode:t.ALPHANUMERIC,length:i.length},{data:i.data,mode:t.BYTE,length:i.length}]);break;case t.ALPHANUMERIC:n.push([i,{data:i.data,mode:t.BYTE,length:i.length}]);break;case t.KANJI:n.push([i,{data:i.data,mode:t.BYTE,length:l(i.data)}]);break;case t.BYTE:n.push([{data:i.data,mode:t.BYTE,length:l(i.data)}])}}return n}function h(e,n){let r={},i={start:{}},a=[`start`];for(let o=0;o<e.length;o++){let s=e[o],c=[];for(let e=0;e<s.length;e++){let l=s[e],u=``+o+e;c.push(u),r[u]={node:l,lastCount:0},i[u]={};for(let e=0;e<a.length;e++){let o=a[e];r[o]&&r[o].node.mode===l.mode?(i[o][u]=f(r[o].lastCount+l.length,l.mode)-f(r[o].lastCount,l.mode),r[o].lastCount+=l.length):(r[o]&&(r[o].lastCount=l.length),i[o][u]=f(l.length,l.mode)+4+t.getCharCountIndicator(l.mode,n))}}a=c}for(let e=0;e<a.length;e++)i[a[e]].end=0;return{map:i,table:r}}function g(e,o){let c,l=t.getBestModeForData(e);if(c=t.from(o,l),c!==t.BYTE&&c.bit<l.bit)throw Error(`"`+e+`" cannot be encoded with mode `+t.toString(c)+`.
 Suggested mode is: `+t.toString(l));switch(c===t.KANJI&&!s.isKanjiModeEnabled()&&(c=t.BYTE),c){case t.NUMERIC:return new n(e);case t.ALPHANUMERIC:return new r(e);case t.KANJI:return new a(e);case t.BYTE:return new i(e)}}e.fromArray=function(e){return e.reduce(function(e,t){return typeof t==`string`?e.push(g(t,null)):t.data&&e.push(g(t.data,t.mode)),e},[])},e.fromString=function(t,n){let r=h(m(d(t,s.isKanjiModeEnabled())),n),i=c.find_path(r.map,`start`,`end`),a=[];for(let e=1;e<i.length-1;e++)a.push(r.table[i[e]].node);return e.fromArray(p(a))},e.rawSplit=function(t){return e.fromArray(d(t,s.isKanjiModeEnabled()))}})),Sn=o((e=>{var t=$t(),n=en(),r=tn(),i=nn(),a=rn(),o=an(),s=on(),c=sn(),l=un(),u=mn(),d=hn(),f=pn(),p=xn();function m(e,t){let n=e.size,r=o.getPositions(t);for(let t=0;t<r.length;t++){let i=r[t][0],a=r[t][1];for(let t=-1;t<=7;t++)if(!(i+t<=-1||n<=i+t))for(let r=-1;r<=7;r++)a+r<=-1||n<=a+r||(t>=0&&t<=6&&(r===0||r===6)||r>=0&&r<=6&&(t===0||t===6)||t>=2&&t<=4&&r>=2&&r<=4?e.set(i+t,a+r,!0,!0):e.set(i+t,a+r,!1,!0))}}function h(e){let t=e.size;for(let n=8;n<t-8;n++){let t=n%2==0;e.set(n,6,t,!0),e.set(6,n,t,!0)}}function g(e,t){let n=a.getPositions(t);for(let t=0;t<n.length;t++){let r=n[t][0],i=n[t][1];for(let t=-2;t<=2;t++)for(let n=-2;n<=2;n++)t===-2||t===2||n===-2||n===2||t===0&&n===0?e.set(r+t,i+n,!0,!0):e.set(r+t,i+n,!1,!0)}}function _(e,t){let n=e.size,r=u.getEncodedBits(t),i,a,o;for(let t=0;t<18;t++)i=Math.floor(t/3),a=t%3+n-8-3,o=(r>>t&1)==1,e.set(i,a,o,!0),e.set(a,i,o,!0)}function v(e,t,n){let r=e.size,i=d.getEncodedBits(t,n),a,o;for(a=0;a<15;a++)o=(i>>a&1)==1,a<6?e.set(a,8,o,!0):a<8?e.set(a+1,8,o,!0):e.set(r-15+a,8,o,!0),a<8?e.set(8,r-a-1,o,!0):a<9?e.set(8,15-a-1+1,o,!0):e.set(8,15-a-1,o,!0);e.set(r-8,8,1,!0)}function y(e,t){let n=e.size,r=-1,i=n-1,a=7,o=0;for(let s=n-1;s>0;s-=2)for(s===6&&s--;;){for(let n=0;n<2;n++)if(!e.isReserved(i,s-n)){let r=!1;o<t.length&&(r=(t[o]>>>a&1)==1),e.set(i,s-n,r),a--,a===-1&&(o++,a=7)}if(i+=r,i<0||n<=i){i-=r,r=-r;break}}}function b(e,n,i){let a=new r;i.forEach(function(t){a.put(t.mode.bit,4),a.put(t.getLength(),f.getCharCountIndicator(t.mode,e)),t.write(a)});let o=(t.getSymbolTotalCodewords(e)-c.getTotalCodewordsCount(e,n))*8;for(a.getLengthInBits()+4<=o&&a.put(0,4);a.getLengthInBits()%8!=0;)a.putBit(0);let s=(o-a.getLengthInBits())/8;for(let e=0;e<s;e++)a.put(e%2?17:236,8);return x(a,e,n)}function x(e,n,r){let i=t.getSymbolTotalCodewords(n),a=i-c.getTotalCodewordsCount(n,r),o=c.getBlocksCount(n,r),s=o-i%o,u=Math.floor(i/o),d=Math.floor(a/o),f=d+1,p=u-d,m=new l(p),h=0,g=Array(o),_=Array(o),v=0,y=new Uint8Array(e.buffer);for(let e=0;e<o;e++){let t=e<s?d:f;g[e]=y.slice(h,h+t),_[e]=m.encode(g[e]),h+=t,v=Math.max(v,t)}let b=new Uint8Array(i),x=0,S,C;for(S=0;S<v;S++)for(C=0;C<o;C++)S<g[C].length&&(b[x++]=g[C][S]);for(S=0;S<p;S++)for(C=0;C<o;C++)b[x++]=_[C][S];return b}function S(e,n,r,a){let o;if(Array.isArray(e))o=p.fromArray(e);else if(typeof e==`string`){let t=n;if(!t){let n=p.rawSplit(e);t=u.getBestVersionForData(n,r)}o=p.fromString(e,t||40)}else throw Error(`Invalid data`);let c=u.getBestVersionForData(o,r);if(!c)throw Error(`The amount of data is too big to be stored in a QR Code`);if(!n)n=c;else if(n<c)throw Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+c+`.
`);let l=b(n,r,o),d=new i(t.getSymbolSize(n));return m(d,n),h(d),g(d,n),v(d,r,0),n>=7&&_(d,n),y(d,l),isNaN(a)&&(a=s.getBestMask(d,v.bind(null,d,r))),s.applyMask(a,d),v(d,r,a),{modules:d,version:n,errorCorrectionLevel:r,maskPattern:a,segments:o}}e.create=function(e,r){if(e===void 0||e===``)throw Error(`No input text`);let i=n.M,a,o;return r!==void 0&&(i=n.from(r.errorCorrectionLevel,n.M),a=u.from(r.version),o=s.from(r.maskPattern),r.toSJISFunc&&t.setToSJISFunction(r.toSJISFunc)),S(e,a,i,o)}})),Cn=o((e=>{function t(e){if(typeof e==`number`&&(e=e.toString()),typeof e!=`string`)throw Error(`Color should be defined as hex string`);let t=e.slice().replace(`#`,``).split(``);if(t.length<3||t.length===5||t.length>8)throw Error(`Invalid hex color: `+e);(t.length===3||t.length===4)&&(t=Array.prototype.concat.apply([],t.map(function(e){return[e,e]}))),t.length===6&&t.push(`F`,`F`);let n=parseInt(t.join(``),16);return{r:n>>24&255,g:n>>16&255,b:n>>8&255,a:n&255,hex:`#`+t.slice(0,6).join(``)}}e.getOptions=function(e){e||={},e.color||(e.color={});let n=e.margin===void 0||e.margin===null||e.margin<0?4:e.margin,r=e.width&&e.width>=21?e.width:void 0,i=e.scale||4;return{width:r,scale:r?4:i,margin:n,color:{dark:t(e.color.dark||`#000000ff`),light:t(e.color.light||`#ffffffff`)},type:e.type,rendererOpts:e.rendererOpts||{}}},e.getScale=function(e,t){return t.width&&t.width>=e+t.margin*2?t.width/(e+t.margin*2):t.scale},e.getImageWidth=function(t,n){let r=e.getScale(t,n);return Math.floor((t+n.margin*2)*r)},e.qrToImageData=function(t,n,r){let i=n.modules.size,a=n.modules.data,o=e.getScale(i,r),s=Math.floor((i+r.margin*2)*o),c=r.margin*o,l=[r.color.light,r.color.dark];for(let e=0;e<s;e++)for(let n=0;n<s;n++){let u=(e*s+n)*4,d=r.color.light;if(e>=c&&n>=c&&e<s-c&&n<s-c){let t=Math.floor((e-c)/o),r=Math.floor((n-c)/o);d=l[+!!a[t*i+r]]}t[u++]=d.r,t[u++]=d.g,t[u++]=d.b,t[u]=d.a}}})),wn=o((e=>{var t=Cn();function n(e,t,n){e.clearRect(0,0,t.width,t.height),t.style||={},t.height=n,t.width=n,t.style.height=n+`px`,t.style.width=n+`px`}function r(){try{return document.createElement(`canvas`)}catch{throw Error(`You need to specify a canvas element`)}}e.render=function(e,i,a){let o=a,s=i;o===void 0&&(!i||!i.getContext)&&(o=i,i=void 0),i||(s=r()),o=t.getOptions(o);let c=t.getImageWidth(e.modules.size,o),l=s.getContext(`2d`),u=l.createImageData(c,c);return t.qrToImageData(u.data,e,o),n(l,s,c),l.putImageData(u,0,0),s},e.renderToDataURL=function(t,n,r){let i=r;i===void 0&&(!n||!n.getContext)&&(i=n,n=void 0),i||={};let a=e.render(t,n,i),o=i.type||`image/png`,s=i.rendererOpts||{};return a.toDataURL(o,s.quality)}})),Tn=o((e=>{var t=Cn();function n(e,t){let n=e.a/255,r=t+`="`+e.hex+`"`;return n<1?r+` `+t+`-opacity="`+n.toFixed(2).slice(1)+`"`:r}function r(e,t,n){let r=e+t;return n!==void 0&&(r+=` `+n),r}function i(e,t,n){let i=``,a=0,o=!1,s=0;for(let c=0;c<e.length;c++){let l=Math.floor(c%t),u=Math.floor(c/t);!l&&!o&&(o=!0),e[c]?(s++,c>0&&l>0&&e[c-1]||(i+=o?r(`M`,l+n,.5+u+n):r(`m`,a,0),a=0,o=!1),l+1<t&&e[c+1]||(i+=r(`h`,s),s=0)):a++}return i}e.render=function(e,r,a){let o=t.getOptions(r),s=e.modules.size,c=e.modules.data,l=s+o.margin*2,u=o.color.light.a?`<path `+n(o.color.light,`fill`)+` d="M0 0h`+l+`v`+l+`H0z"/>`:``,d=`<path `+n(o.color.dark,`stroke`)+` d="`+i(c,s,o.margin)+`"/>`,f=`viewBox="0 0 `+l+` `+l+`"`,p=`<svg xmlns="http://www.w3.org/2000/svg" `+(o.width?`width="`+o.width+`" height="`+o.width+`" `:``)+f+` shape-rendering="crispEdges">`+u+d+`</svg>
`;return typeof a==`function`&&a(null,p),p}})),En=l(o((e=>{var t=Qt(),n=Sn(),r=wn(),i=Tn();function a(e,r,i,a,o){let s=[].slice.call(arguments,1),c=s.length,l=typeof s[c-1]==`function`;if(!l&&!t())throw Error(`Callback required as last argument`);if(l){if(c<2)throw Error(`Too few arguments provided`);c===2?(o=i,i=r,r=a=void 0):c===3&&(r.getContext&&o===void 0?(o=a,a=void 0):(o=a,a=i,i=r,r=void 0))}else{if(c<1)throw Error(`Too few arguments provided`);return c===1?(i=r,r=a=void 0):c===2&&!r.getContext&&(a=i,i=r,r=void 0),new Promise(function(t,o){try{t(e(n.create(i,a),r,a))}catch(e){o(e)}})}try{let t=n.create(i,a);o(null,e(t,r,a))}catch(e){o(e)}}e.create=n.create,e.toCanvas=a.bind(null,r.render),e.toDataURL=a.bind(null,r.renderToDataURL),e.toString=a.bind(null,function(e,t,n){return i.render(e,n)})}))(),1);function Dn(e){let t=We(),n=_e(e),r=he(t,e);return`
    <div class="verdict-strip ${t.pass?`pass`:`hold`}" role="status">
      <p class="verdict-strip-hl">${r}</p>
      <ul class="verdict-strip-facts">
        ${n.map(e=>`<li class="${be(e)}">${e.text}</li>`).join(``)}
      </ul>
    </div>
  `}function On(e){return e?e===`farm`||e.startsWith(`farm.`)||e===`med`?`farm`:e===`screen`||e.startsWith(`screen.`)?`screen`:e===`eval`||e.startsWith(`eval.`)?`eval`:e===`batchId`||e===`productName`||e===`brand`||e===`platform`||e===`team`||e===`program`||e.startsWith(`program.`)?`meta`:null:null}function kn(e){return!!e&&F(e)}function An(e){e.querySelectorAll(`[data-field]`).forEach(e=>{if(!kn(On(e.dataset.field||``))){e.disabled=!0,e.setAttribute(`readonly`,``);return}e.addEventListener(`change`,()=>Je(e.dataset.field,e.value)),e.addEventListener(`blur`,()=>Je(e.dataset.field,e.value))}),e.querySelectorAll(`[data-med]`).forEach(e=>{if(!kn(`farm`)){e.disabled=!0,e.setAttribute(`readonly`,``);return}e.addEventListener(`change`,()=>Ye(Number(e.dataset.med),e.dataset.key,e.value)),e.addEventListener(`blur`,()=>Ye(Number(e.dataset.med),e.dataset.key,e.value))}),e.querySelectorAll(`[data-sample]`).forEach(e=>{if(!kn(`screen`)){e.disabled=!0,e.setAttribute(`readonly`,``);return}e.addEventListener(`change`,()=>Xe(Number(e.dataset.sample),e.dataset.key,e.value)),e.addEventListener(`blur`,()=>Xe(Number(e.dataset.sample),e.dataset.key,e.value))});let t=e.querySelector(`[data-action="add-med"]`);t&&(kn(`farm`)?t.addEventListener(`click`,Ze):t.disabled=!0)}function H(e){return e==null?``:String(e).replaceAll(`&`,`&amp;`).replaceAll(`"`,`&quot;`).replaceAll(`<`,`&lt;`)}var jn=`写下就盖章，改了扫码对不上`,Mn=`写下就盖章，扫码能验，改了就对不上`,Nn=`这份和出证时一致`,Pn=`对不上，有人改过`,Fn=`链完整`,In=`链对不上`,Ln=`与当前数据一致`,Rn=`与当前数据不一致`,zn=s({bind:()=>Gn,meta:()=>Bn,render:()=>Hn,traceUrl:()=>Vn}),Bn={id:`qr`,title:`追溯码`};function Vn(e){let t=`#/trace/${encodeURIComponent(e)}`;return`${location.origin}${location.pathname}${t}`}function Hn(e){let t=We();return e.trace.generated?`
    <div class="page-head">
      <h2>追溯码</h2>
    </div>
    ${V(`qr`,`
      <button type="button" class="btn line" data-action="copy">复制批次号</button>
      <button type="button" class="btn line" data-action="dl">下载二维码</button>
      <button type="button" class="btn line" data-action="regen">重出</button>
    `)}
    <div class="card qr-hero">
      <div class="qr-box"><canvas id="qr-canvas" width="240" height="240"></canvas></div>
      <div>
        <p class="qr-kicker">批次溯源页</p>
        <p class="qr-batch">${H(e.batchId)}</p>
        <p class="qr-meta">核验号 ${H(e.trace.verifyId)} · ${H(e.trace.generatedAt)}<br>判定 ${he(t,e)} · 报告 ${H(e.report.no||`将随出码补齐`)}</p>
        <p class="sub qr-url">扫码打开<br><code>批次溯源页 · ${H(e.batchId)}</code></p>
      </div>
    </div>
    ${Un()}
  `:`
      <div class="page-head">
        <h2>追溯码</h2>
      </div>
      ${V(`qrEmpty`)}
      <div class="card empty">尚未出码。点上面即可生成。建议先有报告，没有也会一并补上。</div>
    `}function Un(){return`
    <div class="card mt-14" data-seal-card>
      <h3>封存验真</h3>
      <div data-seal-body>
        <p class="sub">正在读取…</p>
      </div>
    </div>
  `}function Wn(e){let t=String(e||``);return t.length>=16?t.slice(0,16).replace(`T`,` `):t||`—`}async function Gn(e,t){zt(e,t),De(e.querySelector(`[data-action="regen"]`),()=>Pt(t,!0));let n=e.querySelector(`[data-action="copy"]`);n&&n.addEventListener(`click`,async()=>{try{await navigator.clipboard.writeText(t.batchId),n.textContent=`已复制`}catch{n.textContent=t.batchId}});let r=e.querySelector(`#qr-canvas`);if(r){await En.toCanvas(r,Vn(t.batchId),{width:240,margin:1,color:{dark:`#12261c`,light:`#fffdf8`}});let n=e.querySelector(`[data-action="dl"]`);n&&n.addEventListener(`click`,()=>{let e=document.createElement(`a`);e.href=r.toDataURL(`image/png`),e.download=`${t.batchId}-追溯码.png`,e.click()})}await Kn(e,t)}async function Kn(e,t){let n=t.batchId||R().batchId,r=e.querySelector(`[data-seal-body]`);async function i(e){if(!r)return;if(!e){r.innerHTML=`<p class="sub">没有封存记录。</p>`;return}let t=!!e.okChain,n=!!e.okLive,i=(e.events||[]).slice(-12);r.innerHTML=`
      <p class="seal-audit-hl ${n&&t?`ok`:`bad`}">${H(e.headline||`封存完整`)}</p>
      <p class="sub">指纹 ${H(e.fingerprint||`—`)}</p>
      <p class="sub">${t?Fn:In} · ${n?Ln:Rn}</p>
      <ul class="seal-events">
        ${i.map(e=>`<li><span>${H(Wn(e.at))}</span><b>${H(e.post)}</b>${H(e.summary)}</li>`).join(``)||`<li class="sub">暂无事件</li>`}
      </ul>
    `}try{await i(await ot(n))}catch(e){r&&(r.innerHTML=`<p class="sub">${H(e.message||`读取失败`)}</p>`)}}var qn=0,Jn=`./stamp-qualified.png`;function Yn(e){return e===`official`?{lines:[`检验检测`,`专用章`],ink:`#c01712`}:e===`hold`?{lines:[`待复核`],ink:`#8a5a12`}:{lines:[`合格`,`准予上市`],ink:`#c01712`}}function Xn(e){return`
    <path d="M60.8 9.2C81.6 7.6 103.8 21.4 111.4 42.6C119.6 65.2 112.8 91.8 94.6 105.2C76.2 118.8 49.4 118.4 32.6 105.4C14.2 91.8 7.4 66.2 14.2 44.8C20.4 25.2 41.2 10.8 60.8 9.2Z"
      fill="${e}" fill-opacity=".07" stroke="${e}" stroke-width="4.6" stroke-linejoin="round"/>
    <path d="M60.2 17.4C77.2 16 95.8 27.2 102 44.6C108.6 63.2 102.8 85.2 87.8 95.8C72.6 106.8 50.8 106.4 37.2 95.2C22.4 83.2 17.2 62.2 22.8 45.2C28 29.4 43.6 18.8 60.2 17.4Z"
      fill="none" stroke="${e}" stroke-width="1.55"/>
    <ellipse cx="27.4" cy="37.2" rx="3.6" ry="1.5" fill="${e}" opacity=".28" transform="rotate(-26 27.4 37.2)"/>
    <ellipse cx="95.2" cy="80.4" rx="2.8" ry="1.2" fill="${e}" opacity=".24" transform="rotate(16 95.2 80.4)"/>
    <path d="M21.6 74.2c2.6 1.1 3.4 2.8 1.7 3.5c-1.8.6-3.8-.9-3.3-2.3c.2-.7 1-.12 1.6-1.2z" fill="${e}" opacity=".28"/>
  `}function Zn(e){return`<path d="M60 42.8l3.2 6.5 7.2.88-5.3 5 1.42 7.1L60 58.8l-6.52 3.38 1.42-7.1-5.3-5 7.2-.88z" fill="${e}"/>`}function Qn(e={}){let t=e.variant||`pass`;if(t===`pass`||t===`official`)return`<img class="ink-stamp ink-stamp-png" src="${Jn}" alt="" aria-hidden="true" draggable="false" />`;let n=Yn(t),r=e.lines&&e.lines.length?e.lines:n.lines,i=n.ink,a=`inkn${++qn}`,o=r.length>1?`<text x="60" y="70" text-anchor="middle" fill="${i}" font-size="18" font-weight="700" font-family="STKaiti, KaiTi, 'KaiTi_GB2312', 'Songti SC', serif" letter-spacing="2.4">${er(r[0])}</text>
       <text x="60.5" y="90" text-anchor="middle" fill="${i}" font-size="12.5" font-weight="600" font-family="STKaiti, KaiTi, 'KaiTi_GB2312', 'Songti SC', serif" letter-spacing="1">${er(r[1])}</text>`:`<text x="60.4" y="73" text-anchor="middle" fill="${i}" font-size="22" font-weight="700" font-family="STKaiti, KaiTi, 'KaiTi_GB2312', 'Songti SC', serif" letter-spacing="3.2">${er(r[0])}</text>`;return`
    <svg class="ink-stamp" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <filter id="${a}" x="-12%" y="-12%" width="124%" height="124%">
          <feTurbulence type="fractalNoise" baseFrequency="0.92" numOctaves="2" seed="${qn+3}" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="0.85" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
      </defs>
      <g filter="url(#${a})">
        ${Xn(i)}
        ${t===`official`?Zn(i):``}
        ${o}
      </g>
    </svg>
  `}function $n(e){return e===`检验检测专用章`?`official`:!e||e===`待复核`||e===`待出证`?`hold`:`pass`}function er(e){return e==null?``:String(e).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`)}var tr=s({bind:()=>sr,meta:()=>nr,render:()=>or}),nr={id:`dashboard`,title:`产品信息`};function rr(e,t){let n=Number(e),r=Number(t),i=Math.max(n,r,1)*1.15;return`<div class="bar"><em style="--bar-w:${r/i*100}%"></em><i style="--bar-w:${n/i*100}%"></i></div>`}function ir(e){let t=H(e.farm.house)||`密闭鸡舍`,n=H(e.farm.additive)||`大蓟粗提物`,r=H(e.screen.target)||`氟苯尼考`;return[{id:`house`,src:`./evidence/house.jpg`,cap:`${t}现场`,alt:`密闭鸡舍现场`,short:t},{id:`flock`,src:`./evidence/flock.jpg`,cap:`本群肉鸡`,alt:`肉鸡群`,short:`肉鸡群`},{id:`thistle`,src:`./evidence/thistle.jpg`,cap:`${n}入日粮`,alt:`大蓟粗提物`,short:`大蓟入粮`},{id:`lab`,src:`./evidence/lab.jpg`,cap:`现场${r}筛查`,alt:`现场安全检测`,short:`安全检测`}]}function ar(e){return`<div class="dash-stamp ${e===`检验检测专用章`?``:`hold`}" aria-hidden="true">${Qn({variant:$n(e)})}</div>`}function or(e){let t=We(),n=_e(e),r=ge(e,t),i=ir(e),a=i[0],o=e.farm,s=e.screen,c=e.eval,l=O(e),u=se(e),d=`${H(s.target)} ${H(s.result)}`,f=e.report.generated&&e.report.no?H(e.report.no):`尚未生成`,p=e.trace.generated&&e.trace.verifyId?H(e.trace.verifyId):`尚未生成`,m=[[`IL-1β`,c.IL1b,c.IL1bCtrl],[`IL-6`,c.IL6,c.IL6Ctrl],[`TNF-α`,c.TNFa,c.TNFaCtrl],[`CRP`,c.CRP,c.CRPCtrl]],h=H(k(e).lod)||H(c.lod);return`
    <div class="dash-page">
      ${Dn(e)}
      <section class="dash-hero" aria-label="现场与合规证明">
        <div class="dash-gallery">
          <figure class="dash-gallery-main">
            <img data-gallery-main src="${a.src}" alt="${a.alt}" width="880" height="560">
            <figcaption data-gallery-cap>${a.cap}</figcaption>
          </figure>
          <div class="dash-thumbs" role="group" aria-label="现场图像选择">
            ${i.map((e,t)=>`
              <button type="button" data-thumb data-src="${e.src}" data-cap="${e.cap}" data-alt="${e.alt}" aria-current="${t===0?`true`:`false`}">
                <img src="${e.src}" alt="" width="160" height="100">
                <span>${e.short}</span>
              </button>
            `).join(``)}
          </div>
        </div>
        <article class="dash-cert ${t.pass?`pass`:`hold`}">
          <p class="dash-cert-kicker">${H(e.productName)}</p>
          <h2 class="dash-cert-headline">食用农产品合规证明</h2>
          <p class="dash-cert-why">${r}</p>
          <ul class="dash-pledges">
            ${n.map(e=>`<li class="${be(e)}">${e.text}</li>`).join(``)}
          </ul>
          <dl class="dash-cert-fields">
            <div><dt>产品名称</dt><dd>${H(e.productName)}</dd></div>
            <div><dt>批次</dt><dd>${H(e.batchId)}</dd></div>
            <div><dt>产地主体</dt><dd>${H(o.name)}</dd></div>
            <div><dt>出栏日期</dt><dd>${H(o.plannedSlaughter)}</dd></div>
            <div><dt>质检结果</dt><dd>${d}</dd></div>
            <div><dt>出栏数量</dt><dd>${H(o.count)} 羽</dd></div>
          </dl>
          ${ar(t.stamp)}
        </article>
      </section>

      <section class="dash-cols" aria-label="从哪来、安不安全、健康、合规验证依据">
        <article class="dash-card">
          <h3>从哪来</h3>
          <p class="dash-card-lead">产地为${H(o.location)} ${H(o.house)}。</p>
          <div class="dash-map">
            <img src="./evidence/site-map.svg" alt="场区示意，针位在场区-03" width="880" height="520">
          </div>
          <p class="dash-addr"><b>${H(o.name)}</b>${H(o.location)}<br>${H(o.house)} · ${H(o.breed)} · ${H(o.count)} 羽</p>
        </article>
        <article class="dash-card">
          <h3>安不安全</h3>
          <p class="dash-card-lead">${D(e)===`pending`?`安全检测尚未完成。`:l?`现场与实验室均未检出氟苯尼考。`:`残留筛查或定量未过关，暂不出证。`}</p>
          <div class="dash-lab-photo">
            <img src="./evidence/lab.jpg" alt="现场安全检测" width="640" height="360">
          </div>
          <div class="dash-result ${l?`ok`:`bad`}">
            <b>${d}</b>
            <span>检出限 ${h} μg/kg · 样品 ${H(s.sampleId)}</span>
          </div>
          <a class="text-link" href="#/screen">查看安全检测</a>
        </article>
        <article class="dash-card">
          <h3>健康</h3>
          <p class="dash-card-lead">${A(e)===`pending`?`尚未评价`:u?`血清炎症因子优于同期常规对照。`:`炎症因子尚未达标，须复核。`}</p>
          ${A(e)===`pending`?`<p class="dash-bar-hint">炎症评价尚未录入。</p>`:`
          <div class="bars dash-mini-bars">
            ${m.map(([e,t,n])=>`
              <div class="bar-row"><span>${e}</span>${rr(t,n)}<span>${H(t)}</span></div>
            `).join(``)}
          </div>
          <p class="dash-bar-hint">浅色为队内对照测定（同期常规日粮组），深色为本批次。深色更短表示炎症更低。</p>`}
          <a class="text-link" href="#/eval">查看健康评价</a>
        </article>
        <article class="dash-card">
          <h3>合规验证依据</h3>
          <p class="dash-card-lead">报告编号、核验号与操作人可核对，方可出证。</p>
          <dl class="dash-trust">
            <div><dt>报告编号</dt><dd>${f}</dd></div>
            <div><dt>核验号</dt><dd>${p}</dd></div>
            <div><dt>操作人</dt><dd>${H(s.operator)}</dd></div>
          </dl>
          <div class="dash-qr ${e.trace.generated?``:`is-empty`}">
            ${e.trace.generated?`<canvas id="dash-qr" width="96" height="96" aria-label="本批追溯码预览"></canvas><span>已出码 · 批次溯源页</span>`:`<div class="dash-qr-ph" aria-hidden="true"></div><span>出码后这里会显示追溯码</span>`}
          </div>
        </article>
      </section>

      ${V(`dashboard`,`<button type="button" class="text-link" data-action="open-stage">打开数据大屏</button>`)}
      <p class="quiet-batch">${H(e.batchId)} · ${H(o.name)} · ${H(o.count)} 羽 · ${H(o.plannedSlaughter)} 出栏</p>
    </div>
  `}function sr(e,t){zt(e,t),e.querySelector(`[data-action="open-stage"]`)?.addEventListener(`click`,()=>{Mt(t.batchId)});let n=e.querySelector(`[data-gallery-main]`),r=e.querySelector(`[data-gallery-cap]`);e.querySelectorAll(`[data-thumb]`).forEach(t=>{t.addEventListener(`click`,()=>{n&&(e.querySelectorAll(`[data-thumb]`).forEach(e=>e.setAttribute(`aria-current`,`false`)),t.setAttribute(`aria-current`,`true`),n.style.opacity=`0`,window.setTimeout(()=>{n.src=t.dataset.src||n.src,n.alt=t.dataset.alt||``,r&&(r.textContent=t.dataset.cap||``),n.style.opacity=`1`},140))})});let i=e.querySelector(`#dash-qr`);i&&t.trace.generated&&En.toCanvas(i,Vn(t.batchId),{width:96,margin:0,color:{dark:`#12261c`,light:`#fffdf8`}})}function cr(e,t){return`tihua-edit-${e}-${t||Ge()||``}`}function lr(e,t){try{return sessionStorage.getItem(cr(e,t))===`1`}catch{return!1}}function ur(e,t,n){try{t?sessionStorage.setItem(cr(e,n),`1`):sessionStorage.removeItem(cr(e,n))}catch{}}function dr(e,t,n){if(!F(t))return``;let r=lr(e,n);return`<button type="button" class="btn line" data-edit-toggle aria-pressed="${r?`true`:`false`}">${r?`看证据`:`改记录`}</button>`}function fr(e,t,n,r){let i=e.querySelector(`[data-edit-toggle]`),a=e.querySelector(`[data-evidence-page]`);i&&a&&F(n)&&i.addEventListener(`click`,()=>{let e=!lr(t,r);ur(t,e,r),a.classList.toggle(`is-editing`,e),i.textContent=e?`看证据`:`改记录`,i.setAttribute(`aria-pressed`,e?`true`:`false`),e||requestAnimationFrame(()=>{requestAnimationFrame(()=>{window.dispatchEvent(new Event(`resize`))})})})}var pr=`modulepreload`,mr=function(e,t){return new URL(e,t).href},hr={},gr=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=mr(t,n),t=s(t),t in hr)return;hr[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:pr,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},_r=s({bind:()=>Fr,meta:()=>vr,render:()=>Dr,unbind:()=>Ir}),vr={id:`farm`,title:`养殖过程`},yr={temp:`#b8893a`,humidity:`#2b6b4c`,nh3:`#8c3d5c`,co2:`#163528`},br=[`temp`,`humidity`,`nh3`,`co2`],xr=null,Sr=[],Cr=null;function wr(e,t){let n=C(e,new Date,{listed:t});return`
    <div class="card mt-14 farm-env">
      <div class="card-head">
        <div>
          <h3>鸡舍实况</h3>
          <p class="sub">本地采集数据 · 外部物联网尚未接入</p>
        </div>
      </div>
      <div class="env-tiles">${n.map(e=>`
    <div class="env-tile ${e.ok?`ok`:`warn`}">
      <span class="env-k">${e.label}</span>
      <b>${e.value===``||e.value==null?`—`:e.value}<small>${e.unit}</small></b>
      <em class="chip ${e.ok?`ok`:`warn`}">${e.chip}</em>
    </div>`).join(``)}</div>
      <div class="env-charts">${n.map(e=>`
    <figure class="env-mini">
      <figcaption>${e.label} ${e.unit}</figcaption>
      <div data-env-chart="${e.key}"></div>
    </figure>`).join(``)}</div>
      <p class="sub mt-10">出栏前 8–19 时 · 半小时一条 · 实时检测，只显示已测点</p>
    </div>
  `}function Tr(e){return String(e||``).slice(0,10)}function Er(e){return Tr((e.farm.medLog||[]).find(e=>/蓟/.test(e.item||``))?.date||e.farm.stockDate)}function U(e){let t=H(e);return t===``?`—`:t}function Dr(e){let t=e.farm,n=e.screen,r=e.eval,i=ue(e),a=de(e),o=F(`farm`)&&lr(`farm`,e.batchId),s=[{src:`./evidence/flock.jpg`,title:`进苗`,date:Tr(t.stockDate),note:`${H(t.breed)} 入舍`},{src:`./evidence/thistle.jpg`,title:`喂大蓟`,date:Er(e),note:`${H(t.additive)} ${H(t.dose)}`},{src:`./evidence/meat.jpg`,title:`出栏`,date:Tr(t.plannedSlaughter),note:`${H(t.count)} 羽计划出栏`},{src:`./evidence/lab.jpg`,title:`安全检测`,date:Tr(n.sampleDate||n.hplcDate),note:`${H(n.target)} ${H(n.result||n.valueText)}`},{src:`./evidence/lab.jpg`,title:`健康评价`,date:``,note:r.IL6!==``&&r.IL6!=null?`IL-6 ${H(r.IL6)} / 对照 ${H(r.IL6Ctrl)}`:`待评价`}],c=t.medLog||[];return`
    <div class="page-head">
      <h2>养殖过程</h2>
      ${dr(`farm`,`farm`,e.batchId)}
    </div>
    ${Dn(e)}
    ${V(`farm`)}
    <div class="evidence-page${o?` is-editing`:``}" data-evidence-page>
      <div data-evidence-view>
        <div class="card story-lead">
          ${i?`本批次日粮添加 <strong>大蓟粗提物</strong>（${H(t.additive)} ${H(t.dose)}）。`:`日粮尚未记录大蓟。`}
          ${a?`用药记录：<strong>饲用抗生素未使用</strong>。`:`用药记录中饲用抗生素尚未清零。`}
          疫苗按规程执行，不属于饲用抗生素。
        </div>
        <section class="dash-story" aria-label="本批次日程">
          <h3>本批次日程</h3>
          <ol>
            ${s.map(e=>`
              <li>
                <img src="${e.src}" alt="" width="72" height="72">
                <b>${e.title}</b>
                <time>${e.date}</time>
                <span>${e.note}</span>
              </li>
            `).join(``)}
          </ol>
        </section>
        <div class="grid g-12 mt-14">
          <div class="card fact-block">
            <h3>批次与基地</h3>
            <dl class="fact-grid">
              <div><dt>批次号</dt><dd>${U(e.batchId)}</dd></div>
              <div><dt>鸡群编号</dt><dd>${U(t.flockId)}</dd></div>
              <div><dt>养殖基地</dt><dd>${U(t.name)}</dd></div>
              <div><dt>共建单位</dt><dd>${U(t.partners)}</dd></div>
              <div><dt>地址</dt><dd>${U(t.location)}</dd></div>
              <div><dt>鸡舍</dt><dd>${U(t.house)}</dd></div>
              <div><dt>品种</dt><dd>${U(t.breed)}</dd></div>
              <div><dt>入孵</dt><dd>${U(t.hatchDate)}</dd></div>
              <div><dt>进苗</dt><dd>${U(t.stockDate)}</dd></div>
              <div><dt>计划出栏</dt><dd>${U(t.plannedSlaughter)}</dd></div>
              <div><dt>本群羽数</dt><dd>${U(t.count)} 羽</dd></div>
              <div><dt>密度</dt><dd>${U(t.density)}</dd></div>
            </dl>
          </div>
          <article class="card diet-card">
            <h3>日粮证据</h3>
            <p class="diet-lead">${i?`添加物 <strong>${U(t.additive)}</strong>，剂量 ${U(t.dose)}。`:`日粮尚未记录大蓟。`}</p>
            <dl class="fact-grid">
              <div><dt>添加物</dt><dd>${U(t.additive)}</dd></div>
              <div><dt>剂量</dt><dd>${U(t.dose)}</dd></div>
              <div><dt>日粮</dt><dd>${U(t.feedBrand)}</dd></div>
              <div><dt>起始日龄</dt><dd>${U(t.doseStartDay)}</dd></div>
              <div><dt>料肉比</dt><dd>${U(t.fcr)} · 对照 ${U(t.fcrControl)}</dd></div>
              <div><dt>死淘率</dt><dd>${U(t.mortality)}% · 对照 ${U(t.mortalityControl)}%</dd></div>
            </dl>
            <p class="diet-note">${U(t.feedNote)}</p>
            <span class="chip ${a?`ok`:`bad`}">${a?`饲用抗生素未使用`:`饲用抗生素未清零`}</span>
          </article>
        </div>
        ${wr(t.houseEnv,!!(e.report?.generated&&e.trace?.generated))}
        <div class="card mt-14 farm-cam">
          <h3>合作鸡场监控</h3>
          <div class="cam-crossfade" aria-label="合作鸡场监控（待接入实时流）">
            <img src="./evidence/house.jpg" alt="合作鸡场鸡舍" width="880" height="360">
            <img src="./evidence/flock.jpg" alt="合作鸡场鸡群" width="880" height="360">
          </div>
          <p class="sub mt-10">合作鸡场监控（待接入实时流）</p>
        </div>
        <div class="card mt-14 med-list">
          <h3>用药与添加记录</h3>
          <ol class="med-timeline">
            ${c.map(e=>`
              <li>
                <time>${Tr(e.date)}</time>
                <div>
                  <b>${U(e.item)}</b>
                  <span class="med-meta">${U(e.dose)} · ${U(e.purpose)}</span>
                </div>
                <em class="med-result">${U(e.result)}</em>
              </li>`).join(``)||`<li><span>尚无记录</span></li>`}
          </ol>
        </div>
      </div>
      <div data-edit-view>
        <div class="grid g-12">
          <div class="card">
            <h3>批次与基地</h3>
            <div class="form two">
              <div class="field"><label>批次号</label><input data-field="batchId" value="${H(e.batchId)}"></div>
              <div class="field"><label>鸡群编号</label><input data-field="farm.flockId" value="${H(t.flockId)}"></div>
              <div class="field span2"><label>养殖基地</label><input data-field="farm.name" value="${H(t.name)}"></div>
              <div class="field span2"><label>共建单位</label><input data-field="farm.partners" value="${H(t.partners)}"></div>
              <div class="field span2"><label>地址</label><input data-field="farm.location" value="${H(t.location)}"></div>
              <div class="field"><label>鸡舍</label><input data-field="farm.house" value="${H(t.house)}"></div>
              <div class="field"><label>品种</label><input data-field="farm.breed" value="${H(t.breed)}"></div>
              <div class="field"><label>入孵</label><input data-field="farm.hatchDate" value="${H(t.hatchDate)}"></div>
              <div class="field"><label>进苗</label><input data-field="farm.stockDate" value="${H(t.stockDate)}"></div>
              <div class="field"><label>计划出栏</label><input data-field="farm.plannedSlaughter" value="${H(t.plannedSlaughter)}"></div>
              <div class="field"><label>本群羽数</label><input data-field="farm.count" value="${H(t.count)}"></div>
              <div class="field"><label>密度</label><input data-field="farm.density" value="${H(t.density)}"></div>
            </div>
          </div>
          <div class="card">
            <h3>喂了什么</h3>
            <div class="form">
              <div class="field"><label>日粮</label><input data-field="farm.feedBrand" value="${H(t.feedBrand)}"></div>
              <div class="field"><label>添加物</label><input data-field="farm.additive" value="${H(t.additive)}"></div>
              <div class="field"><label>添加量</label><input data-field="farm.dose" value="${H(t.dose)}"></div>
              <div class="field"><label>起始日龄</label><input data-field="farm.doseStartDay" value="${H(t.doseStartDay)}"></div>
              <div class="field"><label>料肉比</label><input data-field="farm.fcr" value="${H(t.fcr)}"></div>
              <div class="field"><label>死淘率 %</label><input data-field="farm.mortality" value="${H(t.mortality)}"></div>
              <div class="field"><label>备注</label><textarea data-field="farm.feedNote">${H(t.feedNote)}</textarea></div>
            </div>
            <p class="sub mt-10">对照料肉比 ${H(t.fcrControl)} · 对照死淘 ${H(t.mortalityControl)}% · 队内对照测定（同期常规日粮组）</p>
          </div>
        </div>
        <div class="card mt-14">
          <div class="card-head">
            <h3>用药与添加记录</h3>
            <button type="button" class="btn line" data-action="add-med">${Dt}<span>增一行</span></button>
          </div>
          <div class="table-wrap">
          <table class="table">
            <thead><tr><th>日期</th><th>项目</th><th class="num">剂量</th><th>目的</th><th>结果</th></tr></thead>
            <tbody>
              ${c.map((e,t)=>`
                <tr>
                  <td><input data-med="${t}" data-key="date" value="${H(e.date)}"></td>
                  <td><input data-med="${t}" data-key="item" value="${H(e.item)}"></td>
                  <td class="num"><input data-med="${t}" data-key="dose" value="${H(e.dose)}"></td>
                  <td><input data-med="${t}" data-key="purpose" value="${H(e.purpose)}"></td>
                  <td><input data-med="${t}" data-key="result" value="${H(e.result)}"></td>
                </tr>`).join(``)}
            </tbody>
          </table>
          </div>
        </div>
      </div>
    </div>
  `}function Or(e,t){let n=e.replace(`#`,``);return`rgba(${parseInt(n.slice(0,2),16)},${parseInt(n.slice(2,4),16)},${parseInt(n.slice(4,6),16)},${t})`}function kr(e){let t=String(e||``).match(/\b(\d{1,2}):(\d{2})/);return t?`${t[1].padStart(2,`0`)}:${t[2]}`:String(e||``)}function Ar(e,t,n=new Date){return x(e,{listed:t},n)||e[e.length-1]}function jr(e,t){let n=u[e],r=t.filter(e=>Number.isFinite(e));if(!r.length)return{min:n.min,max:n.max};let i=Math.min(...r),a=Math.max(...r),o=Math.max(a-i,2**-52)*.16,s=i-o,c=a+o,l=o*2;return n.min>=i-l&&n.min<=a+l&&(s=Math.min(s,n.min)),n.max>=i-l&&n.max<=a+l&&(c=Math.max(c,n.max)),{min:s,max:c}}function Mr(e,t){let n=Number(t);return Number.isFinite(n)?e===`co2`?String(Math.round(n)):(Math.round(n*10)/10).toFixed(1):String(t??``)}function Nr(e,t,n,r){let i=u[e],a=yr[e],o=b(t,n),s=o.map(e=>kr(e.at)),c=o.map(t=>Number(t[e])),{min:l,max:d}=jr(e,c),f=kr(n?.at),p=Number(n?.[e]),m=Math.max(i.min,l),h=Math.min(i.max,d),g=[];i.min>=l&&i.min<=d&&g.push({yAxis:i.min}),i.max>=l&&i.max<=d&&g.push({yAxis:i.max});let _=Number.isFinite(p)?`${Mr(e,p)}${i.unit}`:``;return{animationDuration:r?0:500,animationDurationUpdate:r?0:500,tooltip:{trigger:`axis`,axisPointer:{type:`line`,lineStyle:{color:`#163528`,width:1,opacity:.45}},backgroundColor:`#fffdf8`,borderColor:`#d4c9ae`,borderWidth:1,padding:[6,10],textStyle:{color:`#163528`,fontSize:12,fontWeight:600},extraCssText:`box-shadow: 0 8px 20px rgba(18,38,28,.08); border-radius: 8px;`,formatter:t=>{let n=Array.isArray(t)?t[0]:t;return n==null||n.value==null||n.value===``?``:`${n.axisValue}  ${i.label} ${Mr(e,n.value)}${i.unit}`}},grid:{left:40,right:12,top:22,bottom:24},xAxis:{type:`category`,data:s,boundaryGap:!1,axisPointer:{show:!0,type:`line`,lineStyle:{color:`#163528`,opacity:.35}},axisLabel:{interval:(e,t)=>/^(08|10|12|14|16|18):00$/.test(String(t)),formatter:e=>String(e).slice(0,2),fontSize:10,color:`#5c7266`,hideOverlap:!0},axisTick:{show:!1},axisLine:{lineStyle:{color:`#d4c9ae`}}},yAxis:{type:`value`,name:i.unit,min:l,max:d,nameGap:6,nameTextStyle:{fontSize:10,color:`#5c7266`},splitNumber:4,axisLabel:{fontSize:10,color:`#5c7266`,formatter:t=>String(e===`co2`?Math.round(t):Math.round(t*10)/10)},splitLine:{lineStyle:{color:`#e6dcc6`,type:`dashed`}},axisLine:{show:!1},axisTick:{show:!1}},series:[{type:`line`,data:c,smooth:.25,showSymbol:!1,symbol:`circle`,symbolSize:7,lineStyle:{width:2,color:a},itemStyle:{color:a},areaStyle:{color:{type:`linear`,x:0,y:0,x2:0,y2:1,colorStops:[{offset:0,color:Or(a,.22)},{offset:1,color:Or(a,.02)}]}},markArea:m<h?{silent:!0,itemStyle:{color:`rgba(28,107,69,.07)`},label:{show:!0,formatter:`内控`,color:`rgba(28,107,69,.55)`,fontSize:9,position:`insideTopLeft`},data:[[{yAxis:m},{yAxis:h}]]}:void 0,markLine:g.length?{silent:!0,symbol:`none`,label:{show:!1},lineStyle:{type:`dashed`,color:`rgba(28,107,69,.42)`,width:1},data:g}:void 0,markPoint:Number.isFinite(p)?{silent:!0,symbol:`circle`,symbolSize:9,itemStyle:{color:a,borderColor:`#fffdf8`,borderWidth:2},label:{show:!0,formatter:_,position:`top`,fontSize:10,color:a,fontWeight:650,textBorderColor:`#fffdf8`,textBorderWidth:3},data:[{coord:[f,p]}]}:void 0}]}}function Pr(e,t,n){if(!xr||!e)return;let r=S(t,new Date,{listed:n}).series;if(!r.length)return;let i=Ar(r,n),a=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;br.forEach(t=>{let n=e.querySelector(`[data-env-chart="${t}"]`);if(!n)return;let o=xr.init(n,null,{renderer:`canvas`});o.setOption(Nr(t,r,i,a)),Sr.push(o)}),requestAnimationFrame(()=>{Sr.forEach(e=>e.resize())}),Cr=()=>{Sr.forEach(e=>e.resize())},window.addEventListener(`resize`,Cr)}async function Fr(e,t){An(e),fr(e,`farm`,`farm`,t?.batchId),e.querySelector(`[data-edit-toggle]`)?.addEventListener(`click`,()=>{lr(`farm`,t?.batchId)||requestAnimationFrame(()=>{Sr.forEach(e=>e.resize())})}),t?.farm&&(xr||=await gr(()=>import(`./echarts-cmU3K_TN.js`),[],import.meta.url),e.isConnected&&(Ir(),Pr(e,t.farm.houseEnv,!!(t.report?.generated&&t.trace?.generated))))}function Ir(){Cr&&=(window.removeEventListener(`resize`,Cr),null),Sr.forEach(e=>e.dispose()),Sr=[]}var Lr=[{key:`person`,label:`检测员已考核`,short:`检测员`,ok:!0},{key:`machine`,label:`仪器在线`,short:`仪器`,ok:!0,pulse:!0},{key:`material`,label:`试剂齐备`,short:`试剂`,ok:!0},{key:`method`,label:`方法 MDSPE+胶体金`,short:`方法`,ok:!0},{key:`env`,label:`环境达标`,short:`环境`,ok:!0},{key:`qc`,label:`读数有效，T深于C`,short:`读数`,ok:!0,pulse:!0}];function Rr(e=``){let t=/\bdock\b/.test(e)||e.includes(`lab-5m-dock`);return`
    <ul class="lab-5m ${e}">
      ${Lr.map(e=>`
        <li class="${e.ok?`ok`:`bad`}${e.pulse&&t?` is-pulse`:``}" title="${e.label}">
          <i></i>
          <span>${t?e.short:e.label}</span>
        </li>
      `).join(``)}
    </ul>
  `}var zr={risk:{title:`检测前风险预警`,body:`市售鸡肉存在氟苯尼考滥用风险。出栏前须完成筛查，阳性批次不得出证。`},trigger:{title:`触发检测`,body:`出栏前抽检。`},fix:{title:`失误整改`,body:`质控线未显色，已换试纸`,status:`已整改`},now:{post:`安全检测`,sample:`DJ-0812-02`,sampleState:`读数中`,group:`大蓟组`},assay:[{id:`draw`,label:`抽检`,hint:`出栏前抽样`,state:`done`},{id:`prep`,label:`前处理`,hint:`把肉样处理好`,state:`done`},{id:`read`,label:`读卡`,hint:`仪器正在读这张卡`,state:`on`},{id:`call`,label:`判定`,hint:`出未检出或阳性`,state:`wait`}],handoff:[{post:`养殖`,line:`鸡已送来`,state:`done`},{post:`检测`,line:`正在读卡`,state:`on`},{post:`评价`,line:`炎症已出`,state:`done`},{post:`溯源`,line:`可扫码`,state:`done`}],log:[{at:`08:40`,post:`养殖岗`,line:`提交出栏计划 8000 羽`},{at:`09:05`,post:`检测岗`,line:`质控线未显色，已更换试纸`},{at:`09:20`,post:`检测岗`,line:`接收并完成大蓟组筛查`},{at:`14:40`,post:`评价岗`,line:`HPLC 与炎症评价完成`},{at:`16:20`,post:`溯源岗`,line:`已出证、已出码、已上市`}]};function Br(e){let t=`class="lab-ci" viewBox="0 0 24 24" fill="none" aria-hidden="true"`;return e===`person`?`<svg ${t}><circle cx="12" cy="8" r="3.2" stroke="currentColor" stroke-width="1.6"/><path d="M6 19c.8-3.2 2.8-5 6-5s5.2 1.8 6 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`:e===`machine`?`<svg ${t}><rect x="4" y="5" width="16" height="14" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M8 9h8M8 12h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`:e===`material`?`<svg ${t}><path d="M9 4h6M10 4v3l-3.5 9.5A2.4 2.4 0 0 0 8.8 20h6.4a2.4 2.4 0 0 0 2.3-3.5L14 7V4" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`:e===`method`?`<svg ${t}><path d="M7 4h8l3 3v13H7V4z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M15 4v3h3M9 12h6M9 15h4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`:e===`env`?`<svg ${t}><path d="M10 13.5V7.2a2 2 0 1 1 4 0v6.3a3.2 3.2 0 1 1-4 0z" stroke="currentColor" stroke-width="1.6"/><path d="M12 8.5v5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`:`<svg ${t}><path d="M5 16l3.2-3.2 2.4 2.2L15 9l4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 19h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`}function Vr(e={}){let t=String(e.sampleId||``).trim()||`待抽检`,n=String(e.qualitative||``).trim(),r=String(e.result||``).trim(),i=n===`阴性`||n===`阳性`||n===`无效`||!!r,a=!i&&t!==`待抽检`,o=[{id:`draw`,label:`抽检`,hint:`出栏前抽样`,state:t!==`待抽检`||i?`done`:`wait`},{id:`prep`,label:`前处理`,hint:`把肉样处理好`,state:i||a?`done`:`wait`},{id:`read`,label:`读卡`,hint:`仪器正在读这张卡`,state:i?`done`:a?`on`:`wait`},{id:`call`,label:`判定`,hint:`出未检出或阳性`,state:i?`done`:`wait`}],s=!!e.evalDone,c=!!e.reportGenerated,l=!!e.traceGenerated,u=[{post:`养殖`,line:`鸡已送来`,state:`done`},{post:`检测`,line:i?r||n:a?`正在读卡`:`待检`,state:i?`done`:a?`on`:`wait`},{post:`评价`,line:s?`炎症已出`:`待评价`,state:s?`done`:`wait`},{post:`溯源`,line:l?`可扫码`:c?`已出证`:`待出证`,state:l||c?`done`:`wait`}],d=`待读`,f=``;return n===`阴性`||String(r).includes(`未检出`)?(d=n||`阴性`,f=r||`未检出`):n===`阳性`||n===`无效`||r?(d=n||`阳性`,f=r):a&&(d=`读数中`,f=e.qcLine?String(e.qcLine).slice(0,12):`T深于C`),{sample:t,group:e.group||`大蓟组`,sampleState:i?r||n:a?`读数中`:`待抽检`,callLabel:i?`判定`:`读数`,callValue:d,callNote:f,assay:o,handoff:u,reading:a,headline:i?`本张卡已判定`:a?`正在读这张卡`:`等待抽检`}}function Hr(e={}){let t=Vr(e),n=t.assay.map(e=>`
    <li class="lab-step is-${e.state}" title="${e.hint||``}">
      <i></i>
      <span>${e.label}</span>
    </li>
  `).join(``),r=Lr.map(e=>`
    <li class="${e.ok?`ok`:`bad`}${e.pulse?` is-pulse`:``}" title="${e.label}">
      ${Br(e.key)}
      <span>${e.short}</span>
    </li>
  `).join(``),i=t.handoff.map(e=>`
    <li class="is-${e.state}">
      <b>${e.post}</b>
      <span>${e.line}</span>
    </li>
  `).join(``),a=e.showFix?zr.fix.body:zr.risk.title;return`
    <div class="lab-dock" data-lab-dock>
      <div class="lab-bay">
        <div class="lab-specimen">
          <span class="lab-well" aria-hidden="true"><i></i></span>
          <div class="lab-spec-copy">
            <em>${t.headline}</em>
            <b class="dig">${t.sample}</b>
            <span>${t.group} · ${t.sampleState}</span>
          </div>
        </div>
        <ol class="lab-assay">${n}</ol>
        <div class="lab-call">
          <em>${t.callLabel}</em>
          <b>${t.callValue}</b>
          <span>${t.callNote}</span>
        </div>
      </div>
      <div class="lab-bay-2">
        <ul class="lab-conds">${r}</ul>
        <ol class="lab-handoff">${i}</ol>
        <span class="lab-fix-pill" title="${zr.risk.body}">${a}</span>
      </div>
    </div>
  `}var Ur=s({bind:()=>ii,meta:()=>Wr,render:()=>ri}),Wr={id:`screen`,title:`安全检测`};function W(e){let t=H(e);return t===``?`—`:t}function Gr(e){let t=H(e);return t?/T深于C|T≥C|T>=C/.test(t)?`检测线深过对照线`:t:`—`}function Kr(e){let t=String(e||``);return/市售/.test(t)?`market`:/大蓟/.test(t)?`thistle`:`qc`}function qr(e){let t=String(e||``);return!t||/不显色/.test(t)?`none`:/浅于/.test(t)?`faint`:/深于|≥|>=/.test(t)?`strong`:`equal`}function Jr(e){return e.qualitative?e.qualitative:String(e.result||``).includes(`未检出`)?`未检出`:e.result||`待测`}function Yr(e){return e===`阴性`||e===`未检出`?`ok`:e===`阳性`?`bad`:e===`无效`?`warn`:`muted`}function Xr(e,t){return t===`待测`||!H(e.qualitative)&&!H(e.result)}function Zr(e,t,n){return n?``:t===`无效`?H(e.note)||`试纸坏了`:t===`阴性`||t===`未检出`?`检测线深过对照线`:t===`阳性`?`检测线浅或不显`:H(e.note)||``}function Qr(e,t){return t||e===`待测`?`还没测`:e===`阴性`||e===`未检出`?`没检出`:e===`阳性`?`检出药`:e===`无效`?`试纸坏了`:e||`还没测`}function $r(e,t,n){let r=`#5c7266`,i=2.5,a=e===`strong`?28:e===`faint`?12:22,o=e===`strong`?`#6e1616`:e===`faint`?`#d4a098`:`#a33a32`,s=e===`faint`?`0.7`:`1`,c=!t&&e!==`none`,l=!t&&!n;return`<svg class="lfa-svg" viewBox="0 0 240 86" width="100%" height="86" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="228" height="52" rx="10" fill="#f3e8cd" stroke="#d4c9ae" stroke-width="1"/>
    <circle cx="26" cy="32" r="10" fill="#efe4cc" stroke="#c9b48a" stroke-width="1.2"/>
    <circle cx="26" cy="32" r="7" fill="#2a2218"/>
    <rect x="50" y="14" width="176" height="36" rx="4" fill="#ead6a4" stroke="#c9b48a" stroke-width="1"/>
    ${c?`<rect x="${109-i/2}" y="${32-a/2}" width="${i}" height="${a}" rx="1" fill="${o}" opacity="${s}"/>`:``}${l?`<rect x="${167-i/2}" y="21" width="${i}" height="22" rx="1" fill="#a33a32"/>`:``}${t?`<text x="138" y="36" text-anchor="middle" font-size="12" fill="${r}">还没测</text>`:``}
    <text x="26" y="78" text-anchor="middle" font-size="9" fill="${r}">加样</text>
    ${t?``:`<text x="109" y="78" text-anchor="middle" font-size="9" fill="${r}">检测</text>
    <text x="167" y="78" text-anchor="middle" font-size="9" fill="${r}">对照</text>`}
  </svg>`}function ei(e){let t=e||{};return[`otherResidues`,`heavyMetals`,`protein`,`aminoAcids`,`sensory`].every(e=>!H(t[e]))}function ti(e,t){if(!e)return`
      <article class="cassette is-empty ${t.kind}">
        <p class="cassette-empty">尚未备样</p>
      </article>`;let n=Kr(e.group),r=qr(e.tLine),i=Jr(e),a=Xr(e,i),o=i===`无效`,s=Qr(i,a);return`
    <article class="cassette ${[n,a?`is-wait`:``,o?`is-void`:``].filter(Boolean).join(` `)}">
      <div class="cassette-head">
        <span class="cassette-group">${H(e.group)||t.title}</span>
        <span class="cassette-id">${H(e.id)}</span>
      </div>
      ${$r(r,a,o)}
      <p class="cassette-word ${Yr(a?`待测`:i)}">${s}</p>
      ${a?``:`<p class="cassette-note">${Zr(e,i,a)}</p>`}
    </article>`}function ni(e){let t=[{kind:`thistle`,title:`大蓟鸡肉`,sub:`出证看这两份`,test:e=>/大蓟/.test(e)},{kind:`market`,title:`市售对照`,sub:`对照，不出证`,test:e=>/市售/.test(e)},{kind:`qc`,title:`质控`,sub:`看试纸有没有坏`,test:e=>/质控/.test(e)}],n=t.map(t=>e.filter(e=>t.test(e.group||``)));return`
    <div class="cassette-board">
      ${t.map(e=>`
    <div class="cassette-board-head ${e.kind}">
      <h3>${e.title}</h3>
      <p>${e.sub}</p>
    </div>`).join(``)}
      ${[0,1].flatMap(e=>t.map((t,r)=>ti(n[r][e],t))).join(``)}
    </div>
  `}function ri(e){let t=e.screen,n=t.extra||{},r=Array.isArray(t.samples)?t.samples:[],i=k(e),a=oe(e),o=F(`screen`)&&lr(`screen`,e.batchId),s=!H(t.sampleId)&&!H(t.qualitative)&&!H(t.result),c=!H(i.valueText),l=ei(n);return`
    <div class="page-head">
      <h2>安全检测</h2>
      ${dr(`screen`,`screen`,e.batchId)}
    </div>
    ${Dn(e)}
    ${V(`screen`)}
    <div class="evidence-page${o?` is-editing`:``}" data-evidence-page>
      <div data-evidence-view>
        <div class="card story-lead">
          <strong>${ve(e)}</strong>
          <p>出证只看大蓟组两份。市售对照用来证明市面上有人用药，不计入本批。</p>
          <p class="cassette-legend">两条线都有、检测线更深 = 没检出。只有对照线 = 检出药。</p>
        </div>
        <div class="card lab-cond-card">
          <h3>检测过程</h3>
          ${Rr(`dock`)}
        </div>
        <div class="card mt-14">
          <h3>六份样品</h3>
          ${ni(r)}
        </div>
        <div class="grid g-2 mt-14">
          <div class="card fact-block">
            <h3>大蓟组汇总</h3>
            ${s?`<p class="fact-empty">尚未采样。读卡后这里写编号、时间和结果。</p>`:`
            <dl class="fact-grid">
              <div><dt>样品编号</dt><dd>${W(t.sampleId)}</dd></div>
              <div><dt>采样时间</dt><dd>${W(t.sampleDate)}</dd></div>
              <div><dt>方法</dt><dd>${W(t.method)}</dd></div>
              <div><dt>取样部位</dt><dd>${W(t.samplePart)}</dd></div>
              <div><dt>操作人</dt><dd>${W(t.operator)}</dd></div>
              <div><dt>查的哪种药</dt><dd>${W(t.target)}</dd></div>
            </dl>`}
          </div>
          <div class="card fact-block">
            <h3>筛查结果</h3>
            ${s?`<p class="fact-empty">尚未采样。读卡后这里写编号、时间和结果。</p>`:`
            <dl class="fact-grid">
              <div><dt>定性</dt><dd>${W(t.qualitative)}</dd></div>
              <div><dt>结果</dt><dd>${W(t.result)}</dd></div>
              <div><dt>质控线</dt><dd>${Gr(t.qcLine)}</dd></div>
              <div><dt>检出限说明</dt><dd>${W(t.lodNote)}</dd></div>
            </dl>`}
          </div>
        </div>
        <div class="card mt-14 result-plaque ${c?`quiet`:a?`ok`:`hold`}">
          <h3>${c?`实验室定量`:`实验室定量（氟苯尼考）`}</h3>
          ${c?`<p class="plaque-empty">尚未做高效液相。</p>`:`
          <p class="plaque-value">${W(i.valueText)}</p>
          <dl class="fact-grid">
            <div><dt>仪器</dt><dd>${W(i.instrument)}</dd></div>
            <div><dt>结果表述</dt><dd>${W(i.valueText)}</dd></div>
            <div><dt>检出限</dt><dd>${W(i.lod)} μg/kg</dd></div>
            <div><dt>标准曲线 R²</dt><dd>${W(i.curveR)}</dd></div>
            <div><dt>检测日期</dt><dd>${W(i.hplcDate)}</dd></div>
            <div><dt>操作人</dt><dd>${W(i.hplcOperator)}</dd></div>
          </dl>`}
        </div>
        ${l?`
        <div class="card mt-14 fact-block">
          <h3>其它指标</h3>
          <p class="fact-empty">尚未填写</p>
        </div>`:`
        <div class="card mt-14 fact-block">
          <h3>其它指标</h3>
          <dl class="fact-grid">
            <div><dt>其它兽药残留</dt><dd>${W(n.otherResidues)}</dd></div>
            <div><dt>重金属</dt><dd>${W(n.heavyMetals)}</dd></div>
            <div><dt>蛋白质</dt><dd>${W(n.protein)}</dd></div>
            <div><dt>氨基酸</dt><dd>${W(n.aminoAcids)}</dd></div>
            <div><dt>感官</dt><dd>${W(n.sensory)}</dd></div>
          </dl>
        </div>`}
      </div>
      <div data-edit-view>
        <div class="card">
          <h3>检测条件</h3>
          ${Rr()}
        </div>
        <div class="card mt-14">
          <h3>六份样品（质控 / 市售对照 / 大蓟鸡肉）</h3>
          <p class="sub">1–2 质控组阴性；3–4 市售对照阳性（氟苯尼考超标）；5–6 大蓟鸡肉全阴性。出证只看大蓟组。</p>
          <div class="table-wrap mt-10">
            <table class="table">
              <thead>
                <tr><th>编号</th><th>组别</th><th>T/C</th><th>定性</th><th>结果</th><th>说明</th></tr>
              </thead>
              <tbody>
                ${r.map((e,t)=>`
                  <tr class="${/市售/.test(e.group||``)?`is-ctrl`:``} ${/大蓟/.test(e.group||``)?`is-thistle`:``}">
                    <td><input data-sample="${t}" data-key="id" value="${H(e.id)}"></td>
                    <td><input data-sample="${t}" data-key="group" value="${H(e.group)}"></td>
                    <td><input data-sample="${t}" data-key="tLine" value="${H(e.tLine)}"></td>
                    <td><input data-sample="${t}" data-key="qualitative" value="${H(e.qualitative)}"></td>
                    <td><input data-sample="${t}" data-key="result" value="${H(e.result)}"></td>
                    <td><input data-sample="${t}" data-key="note" value="${H(e.note)}"></td>
                  </tr>`).join(``)}
              </tbody>
            </table>
          </div>
        </div>
        <div class="grid g-2 mt-14">
          <div class="card">
            <h3>大蓟组汇总</h3>
            <div class="form two">
              <div class="field"><label>样品编号</label><input data-field="screen.sampleId" value="${H(t.sampleId)}"></div>
              <div class="field"><label>采样时间</label><input data-field="screen.sampleDate" value="${H(t.sampleDate)}"></div>
              <div class="field span2"><label>取样部位</label><input data-field="screen.samplePart" value="${H(t.samplePart)}"></div>
              <div class="field span2"><label>方法</label><input data-field="screen.method" value="${H(t.method)}"></div>
              <div class="field"><label>前处理（分钟）</label><input data-field="screen.mdspeMin" value="${H(t.mdspeMin)}"></div>
              <div class="field"><label>出结果（分钟）</label><input data-field="screen.goldMin" value="${H(t.goldMin)}"></div>
              <div class="field"><label>查的哪种药</label><input data-field="screen.target" value="${H(t.target)}"></div>
              <div class="field"><label>操作人</label><input data-field="screen.operator" value="${H(t.operator)}"></div>
            </div>
          </div>
          <div class="card">
            <h3>筛查结果（大蓟组汇总）</h3>
            <div class="form">
              <div class="field"><label>定性</label>
                <select data-field="screen.qualitative">
                  <option ${t.qualitative===`阴性`?`selected`:``}>阴性</option>
                  <option ${t.qualitative===`阳性`?`selected`:``}>阳性</option>
                  <option ${t.qualitative===`无效`?`selected`:``}>无效</option>
                </select>
              </div>
              <div class="field"><label>结果表述</label><input data-field="screen.result" value="${H(t.result)}"></div>
              <div class="field"><label>质控线</label><input data-field="screen.qcLine" value="${H(t.qcLine)}"></div>
              <div class="field"><label>检出限说明</label><input data-field="screen.lodNote" value="${H(t.lodNote)}"></div>
              <div class="field"><label>备注</label><textarea data-field="screen.notes">${H(t.notes)}</textarea></div>
            </div>
          </div>
        </div>
        <div class="card mt-14">
          <h3>实验室定量（氟苯尼考）</h3>
          <div class="form two">
            <div class="field"><label>检测日期</label><input data-field="screen.hplcDate" value="${H(i.hplcDate)}"></div>
            <div class="field"><label>仪器</label><input data-field="screen.instrument" value="${H(i.instrument)}"></div>
            <div class="field"><label>标准曲线 R²</label><input data-field="screen.curveR" value="${H(i.curveR)}"></div>
            <div class="field"><label>检出限 μg/kg</label><input data-field="screen.lod" value="${H(i.lod)}"></div>
            <div class="field"><label>结果表述</label><input data-field="screen.valueText" value="${H(i.valueText)}"></div>
            <div class="field"><label>定量值（可空）</label><input data-field="screen.valueNum" value="${H(i.valueNum)}" placeholder="未检出则留空"></div>
            <div class="field span2"><label>操作人</label><input data-field="screen.hplcOperator" value="${H(i.hplcOperator)}"></div>
          </div>
          <p class="sub mt-10">方法要求 R² ≥ 0.998，检出限 ${H(i.lod)} μg/kg。当前 R² = ${H(i.curveR)}</p>
        </div>
        <div class="card mt-14">
          <h3>其它指标</h3>
          <div class="form two">
            <div class="field"><label>其它兽药残留</label><input data-field="screen.extra.otherResidues" value="${H(n.otherResidues)}"></div>
            <div class="field"><label>重金属</label><input data-field="screen.extra.heavyMetals" value="${H(n.heavyMetals)}"></div>
            <div class="field"><label>蛋白质</label><input data-field="screen.extra.protein" value="${H(n.protein)}"></div>
            <div class="field"><label>氨基酸</label><input data-field="screen.extra.aminoAcids" value="${H(n.aminoAcids)}"></div>
            <div class="field span2"><label>感官</label><input data-field="screen.extra.sensory" value="${H(n.sensory)}"></div>
          </div>
        </div>
      </div>
    </div>
  `}function ii(e,t){An(e),fr(e,`screen`,`screen`,t?.batchId)}function ai(e,t,n=16e3){let r=e instanceof Float32Array?e:Float32Array.from(e||[]);if(!r.length)return new Float32Array;if(t===n)return r.slice();let i=t/n,a=Math.max(1,Math.round(r.length/i)),o=new Float32Array(a);for(let e=0;e<a;e+=1){let t=e*i,n=Math.floor(t),a=Math.min(r.length-1,n+1),s=t-n;o[e]=r[n]*(1-s)+r[a]*s}return o}function oi(e){let t=e instanceof Float32Array?e:Float32Array.from(e||[]),n=new ArrayBuffer(t.length*2),r=new DataView(n);for(let e=0;e<t.length;e+=1){let n=Math.max(-1,Math.min(1,Number(t[e])||0));r.setInt16(e*2,Math.round(n<0?n*32768:n*32767),!0)}return n}function si(){return typeof window<`u`&&typeof window.__DJTK_OFFLINE_RECORDER__==`function`||typeof navigator<`u`&&!!navigator.mediaDevices?.getUserMedia&&typeof window<`u`&&!!(window.AudioContext||window.webkitAudioContext)}function ci(e,t){let n=new Float32Array(t),r=0;for(let t of e)n.set(t,r),r+=t.length;return n}async function li(e={}){if(!si())throw Error(`当前设备无法读取麦克风。`);if(typeof window<`u`&&typeof window.__DJTK_OFFLINE_RECORDER__==`function`)return window.__DJTK_OFFLINE_RECORDER__(e);let t=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0},video:!1}),n=new(window.AudioContext||window.webkitAudioContext),r=n.createMediaStreamSource(t),i=n.createScriptProcessor(4096,1,1),a=n.createGain();a.gain.value=0;let o=[],s=0,c=!1,l=!1,u=!1,d=performance.now(),f=performance.now(),p=Number(e.threshold||.018),m=Number(e.silenceMs||900);i.onaudioprocess=t=>{if(c)return;let n=t.inputBuffer.getChannelData(0).slice();o.push(n),s+=n.length;let r=0;for(let e=0;e<n.length;e+=1)r+=n[e]*n[e];let i=Math.sqrt(r/Math.max(1,n.length));e.onLevel?.(Math.min(1,i/.16));let a=performance.now();i>=p?(l=!0,d=a):l&&!u&&a-d>=m&&a-f>=700&&(u=!0,e.onAutoStop?.())},r.connect(i),i.connect(a),a.connect(n.destination);let h=window.setTimeout(()=>{!c&&!u&&(u=!0,e.onAutoStop?.())},Number(e.maxDurationMs||12e3)),g=async()=>{if(!c){c=!0,window.clearTimeout(h),i.onaudioprocess=null;try{r.disconnect()}catch{}try{i.disconnect()}catch{}try{a.disconnect()}catch{}t.getTracks().forEach(e=>e.stop());try{await n.close()}catch{}}};return{sampleRate:16e3,async stop(){await g();let e=ai(ci(o,s),n.sampleRate,16e3);return{pcm:oi(e),durationMs:e.length/16,heardSpeech:l}},async cancel(){await g()}}}var ui=[{label:`出口风险排查`,ask:`请结合海关中心政务公开数据平台，对近期我国出口鸡肉安全进行风险排查。`,primary:!0},{label:`样品结果判定`,ask:`质检结果已出，请DJTK智控助手结合实时数据进行样品结果判定。`},{label:`安全使命收束`,ask:`大蓟替抗 高品质鸡肉解决方案 技能展示完成`},{label:`上市判定依据`,ask:`请说明当前焦点批次能否上市，以及判定依据。`}],di=`请结合海关中心政务公开数据平台，对近期我国出口鸡肉安全进行风险排查。`,fi=`djtk_stage_token`,pi=.021,mi=.012,hi=`屏幕之外可能是素未谋面的陌生人，也可能是我们的家人；感谢替抗蓟划团队，以技能筑牢安全防线，护航中国高品质鸡肉走向世界餐桌。`,gi=`屏幕之外可能是素未谋面的陌生人`,_i=`护航中国高品质鸡肉走向世界餐桌`,vi=null,yi=null,bi=null,xi=typeof WeakMap<`u`?new WeakMap:null,Si=null,Ci=null,wi=null;function Ti(e){return e==null?``:String(e).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`)}function Ei(){try{if(typeof window<`u`&&window.__DJTK_STAGE_TOKEN__)return String(window.__DJTK_STAGE_TOKEN__).trim();let e=sessionStorage.getItem(fi);if(e)return String(e).trim()}catch{}return``}function Di(){let e=Ei();return e?{"x-stage-token":e}:{}}function Oi(){let e=Ei();return e?{stageToken:e}:{}}var ki=!1;async function Ai(e=!1){if(ki&&!e)return!0;try{return await M(`/api/djtk/stage-session`,{},{silent:!0}),ki=!0,!0}catch{return!1}}function ji(){if(typeof window>`u`)return null;let e=window.AudioContext||window.webkitAudioContext;return e?((!bi||bi.state===`closed`)&&(bi=new e),bi):null}function Mi(){document.querySelectorAll(`.djtk-human, .djtk-cabin`).forEach(e=>{e.classList.remove(`is-mouth-open`)})}function Ni(e){document.querySelectorAll(`.djtk-human, .djtk-cabin`).forEach(t=>{t.classList.toggle(`is-mouth-open`,!!e)})}function Pi(){Si!=null&&(cancelAnimationFrame(Si),Si=null),Ci!=null&&(clearTimeout(Ci),Ci=null),Mi()}function Fi(e,t){Pi();let n=new Uint8Array(e.fftSize),r=0,i=!1,a=()=>{if(!t()){Mi(),Si=null;return}e.getByteTimeDomainData(n);let o=0;for(let e=0;e<n.length;e+=1){let t=(n[e]-128)/128;o+=t*t}let s=Math.sqrt(o/n.length);r=r*.72+s*.28,!i&&r>pi&&(i=!0),i&&r<mi&&(i=!1),Ni(i),Si=requestAnimationFrame(a)};Si=requestAnimationFrame(a)}function Ii(e){Pi();let t=[{open:!0,duration:120},{open:!1,duration:72},{open:!0,duration:156},{open:!1,duration:104},{open:!0,duration:92},{open:!1,duration:208}],n=0,r=()=>{if(!e()){Pi();return}let i=t[n];Ni(i.open),n=(n+1)%t.length,Ci=setTimeout(r,i.duration)};r()}function Li(){Pi();try{vi?.pause()}catch{}vi=null;let e=yi;yi=null;try{e?.(!1)}catch{}try{window.speechSynthesis?.cancel()}catch{}}function Ri(){return typeof window<`u`&&`speechSynthesis`in window&&`SpeechSynthesisUtterance`in window}var zi=/(?:female|woman|girl|xiaoxiao|xiaoyi|xiaohan|xiaomeng|xiaomo|xiaoqiu|xiaorui|xiaoshuang|xiaoxuan|xiaoyan|xiaoyou|xiaozhen|yunxia|huihui|yaoyao|hanhan|ting[- ]?ting|mei[- ]?jia|sin[- ]?ji|晓晓|晓伊|晓涵|晓梦|晓墨|晓秋|晓睿|晓双|晓萱|晓颜|晓悠|晓甄|云霞|慧慧|瑶瑶|涵涵|婷婷|美佳|善怡|女声)/i,Bi=/google.*(?:普通话|中文|mandarin|chinese)/i;function Vi(e=[]){let t=Array.from(e).filter(e=>/^zh(?:[-_]|$)/i.test(String(e?.lang||``)));return t.find(e=>zi.test(String(e?.name||``)))||t.find(e=>Bi.test(String(e?.name||``)))||t[0]||null}function Hi(){return typeof window>`u`?null:window.SpeechRecognition||window.webkitSpeechRecognition||null}function Ui({recognitionAvailable:e,recorderAvailable:t,serverAsrReady:n}){return t&&n!==!1?`recorder`:e?`browser`:t?`recorder`:`none`}async function Wi(e,t,n){let r=await fetch(`/api/djtk/transcribe`,{method:`POST`,credentials:`same-origin`,headers:{"content-type":`application/octet-stream`,"x-sample-rate":String(t||16e3),...Di()},body:e,signal:n}),i=await r.json().catch(()=>({}));if(!r.ok){let e=Error(i?.message||`语音识别未完成，请再试一次。`);throw e.status=r.status,e}return i}function Gi(e,t=`audio/wav`,n={}){return new Promise(r=>{if(Li(),!e){n.onEnd?.(),r(!1);return}let i=`data:${t};base64,${e}`,a=new Audio(i);vi=a;let o=!1,s=!1,c=()=>!o&&vi===a,l=e=>{o||(o=!0,s=!1,Pi(),vi===a&&(vi=null),yi===l&&(yi=null),n.onEnd?.(),r(e))};yi=l,a.onended=()=>l(!0),a.onerror=()=>l(!1),(async()=>{try{let e=ji();if(!e)return null;if(e.state===`suspended`)try{await e.resume()}catch{}if(!c())return null;let t;xi?.has(a)?t=xi.get(a):(t=e.createMediaElementSource(a),xi?.set(a,t));let n=e.createAnalyser();return n.fftSize=256,n.smoothingTimeConstant=.55,t.connect(n),n.connect(e.destination),n}catch{return null}})().then(e=>{if(!c())return;let t=()=>{!s&&c()&&(s=!0,n.onStart?.(),e?Fi(e,()=>c()&&s):Ii(()=>c()&&s))};a.onplaying=t,a.play().then(t).catch(()=>l(!1))})})}function Ki(e,t={}){return new Promise(n=>{if(!Ri()||!String(e||``).trim()){t.onEnd?.(),n(!1);return}try{window.speechSynthesis.cancel()}catch{}Pi();let r=new SpeechSynthesisUtterance(String(e).trim());r.lang=`zh-CN`,r.rate=.92,r.pitch=1;let i=Vi(window.speechSynthesis.getVoices?.()||[]);i&&(r.voice=i);let a=!0,o=0,s=e=>{a=!1,o&&clearTimeout(o),Pi(),t.onEnd?.(),n(e)},c=!1,l=()=>{!c&&a&&(c=!0,o&&clearTimeout(o),t.onStart?.(),Ii(()=>a))};r.onstart=l,r.onend=()=>s(!0),r.onerror=()=>s(!1);try{window.speechSynthesis.speak(r),o=window.setTimeout(l,180)}catch{s(!1)}})}function qi(e,t=120){let n=String(e||``).trim(),r=n.match(/DJTK\s*智能助手\s*[:：]\s*([\s\S]*)/i),i=(r?r[1]:n).replace(/(?:^|\n)\s*4\s*号\s*[:：][^\n]*(?:\n|$)/g,`
`).trim(),a=i.indexOf(gi),o=a>=0?i.indexOf(_i,a):-1;if(a>=0&&o>=a)return hi;if(i.length<=t)return i;let s=i.slice(0,t),c=s.match(/^[\s\S]*[。！？]/);return c&&c[0].trim()?c[0].trim():s}async function Ji(e,t={}){let n=qi(String(e||``).trim(),600);if(!n)return t.onEnd?.(),{ok:!1,via:`none`};try{let e=await M(`/api/djtk/tts`,{text:n.slice(0,600),...Oi()},{silent:!0,signal:t.signal,headers:Di()});if(e?.audioBase64)return{ok:await Gi(e.audioBase64,e.mime||`audio/wav`,t),via:`mimo`}}catch(e){if(e?.name===`AbortError`)return t.onEnd?.(),{ok:!1,via:`none`}}t.onFallback?.();let r=await Ki(n,t);return{ok:r,via:r?`browser`:`none`}}function Yi(e=`panel`){return`
    <span class="djtk-face djtk-face-photo" data-djtk-face data-djtk-face-ctx="${e}" aria-hidden="true">
      <img class="djtk-face-img is-closed" src="/djtk-avatar-closed.png" alt="" decoding="async" />
      <img class="djtk-face-img is-open" src="/djtk-avatar-speak-v2.png" alt="" decoding="async" />
      <i class="djtk-face-glow" aria-hidden="true"></i>
      <span class="djtk-face-wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
    </span>
  `}function Xi(){return ui.map(e=>{let t=e.primary?` data-primary-query`:``;return`<button type="button" class="djtk-chip${e.primary?` is-primary`:``}" data-djtk-chip${t} data-djtk-ask="${Ti(e.ask)}">${Ti(e.label)}</button>`}).join(``)}function Zi(){return`
    <input type="text" name="q" data-djtk-input maxlength="200" placeholder="输入问题，例如：这批鸡从哪来？" autocomplete="off" />
    <button type="button" class="djtk-mic" data-djtk-mic title="语音输入" aria-label="语音输入" aria-pressed="false">语音</button>
    <button type="submit" class="djtk-send" data-djtk-send>发送</button>
    <button type="button" class="djtk-stop" data-djtk-stop hidden>停止</button>
  `}function Qi(){return`
    <input type="text" name="q" data-djtk-input maxlength="200" placeholder="输入问题，例如：当前焦点批次风险？" autocomplete="off" />
    <button type="button" class="djtk-mic" data-djtk-mic title="语音输入" aria-label="语音输入" aria-pressed="false">语音</button>
    <button type="submit" class="djtk-send" data-djtk-send>发送</button>
    <button type="button" class="djtk-stop" data-djtk-stop hidden>停止</button>
  `}function $i(){return`
    <div class="djtk-cabin-hud" role="dialog" aria-modal="true" aria-label="DJTK 全屏指挥舱">
      <div class="djtk-cabin-glow" aria-hidden="true"></div>
      <header class="djtk-cabin-top">
        <div class="djtk-cabin-brand">
          <b>DJTK · 食品安全研判舱</b>
          <span>从养殖记录到检测结论，全程有据可查</span>
        </div>
        <p class="djtk-cabin-first"><span>批次来源</span><span>安全检测</span><span>健康评价</span>回答基于当前批次记录，不做用药处方。</p>
        <div class="djtk-cabin-top-actions">
          <button type="button" class="djtk-clear" data-djtk-clear>新建会话</button>
          <button type="button" class="djtk-cabin-exit" data-djtk-cabin-exit title="退出全屏指挥舱（Esc）">退出</button>
        </div>
      </header>
      <div class="djtk-cabin-main">
        <section class="djtk-cabin-hero">
          <div class="djtk-cabin-avatar" data-djtk-avatar>${Yi(`cabin`)}</div>
          <p class="djtk-cabin-hero-name">DJTK 智控助手</p>
          <p class="djtk-cabin-hero-sub" data-djtk-cabin-speak-hint>当前批次已载入</p>
        </section>
        <section class="djtk-cabin-chat">
          <div class="djtk-cabin-chip-block">
            <p class="djtk-cabin-sec-label">常用研判</p>
            <div class="djtk-chips djtk-cabin-chips">${Xi()}</div>
          </div>
          <div class="djtk-cabin-log-wrap">
            <div class="djtk-log" data-djtk-log aria-live="polite">
              <p class="djtk-cabin-empty" data-djtk-empty><strong>开始批次研判</strong><span>选择上方问题，或直接询问来源、安全状态与上市依据。</span><small>回答只引用平台内可核验记录</small></p>
            </div>
            <form class="djtk-form djtk-cabin-form" data-djtk-form>
              ${Qi()}
            </form>
            <p class="djtk-status" data-djtk-status hidden></p>
          </div>
        </section>
        <aside class="djtk-cabin-side">
          <article class="djtk-cabin-card">
            <h3>焦点批次摘要</h3>
            <p class="djtk-cabin-batch" data-djtk-cabin-batch>—</p>
            <p class="djtk-cabin-card-hint">以页面焦点档案与检测记录为准，<br>助手不臆造合格结论。</p>
          </article>
          <article class="djtk-cabin-card">
            <h3>风险 / 下一步</h3>
            <nav class="djtk-cabin-links">
              <a href="#/screen" class="djtk-cabin-link-card"><span class="djtk-cabin-link-title">安全检测</span><span class="djtk-cabin-link-go">打开 →</span></a>
              <a href="#/eval" class="djtk-cabin-link-card"><span class="djtk-cabin-link-title">健康评价</span><span class="djtk-cabin-link-go">打开 →</span></a>
              <a href="#/dashboard" class="djtk-cabin-link-card"><span class="djtk-cabin-link-title">总览看板</span><span class="djtk-cabin-link-go">打开 →</span></a>
              <a href="#/stage" class="djtk-cabin-link-card"><span class="djtk-cabin-link-title">指挥舱大屏</span><span class="djtk-cabin-link-go">打开 →</span></a>
            </nav>
          </article>
        </aside>
      </div>
    </div>
  `}function ea(e={}){let t=!!e.compact,n=!!e.embedded,r=Xi();return`
    <aside class="djtk-human ${t?`is-compact`:`is-stage`}${n?` is-embedded`:``}" data-djtk-human data-collapsed="${t||n?`0`:`1`}">
      ${t||n?``:`
      <button type="button" class="djtk-fab" data-djtk-toggle aria-expanded="false" title="打开 DJTK 智控助手" aria-label="打开 DJTK 智控助手">
        <span class="djtk-fab-face">${Yi(`fab`)}</span>
      </button>`}
      <div class="djtk-panel${t||n?` is-open`:``}" ${t||n?``:`hidden`} data-djtk-panel>
        <header class="djtk-hd">
          <div class="djtk-avatar" data-djtk-avatar>${Yi(`panel`)}</div>
          <div class="djtk-hd-copy">
            <b>DJTK智控助手</b>
            <span>${n?`您的食品安全 AI 搭档`:`替抗蓟划 · 质控溯源`}</span>
            ${n?`<em class="djtk-stage-state" data-djtk-stage-state>待命 · 当前批次已载入</em>`:``}
          </div>
          <div class="djtk-hd-actions">
            <button type="button" class="djtk-clear" data-djtk-clear>新建会话</button>
            <button type="button" class="djtk-cabin-open" data-djtk-cabin-open title="进入全屏 AI 研判舱">全屏研判</button>
            ${t||n?``:`<button type="button" class="djtk-close" data-djtk-close data-djtk-toggle aria-label="收起">收起</button>`}
          </div>
        </header>
        <section class="djtk-customs-monitor" aria-label="海关公开数据风险监测">
          <a class="djtk-customs-source" href="https://online.customs.gov.cn/" target="_blank" rel="noopener noreferrer" title="在新窗口访问海关官方平台">
            <span>海关中心政务公开数据平台</span>
            <em>访问官网 ↗</em>
          </a>
          <div class="djtk-customs-alert">
            <p><b>实验前风险预警</b>某海关中心拦截一批出口鸡肉，兽药残留氟苯尼考超标，请对我基地鸡肉进行风险排查。</p>
            <button type="button" data-customs-assess data-djtk-ask="${Ti(di)}">发起排查</button>
          </div>
        </section>
        ${n?``:`<p class="djtk-tip">${t?`围绕当前批次提问：来源、安全、健康、风险与下一步。回答仅引用本地平台记录，可进入全屏研判。`:`从来源、安全、健康、风险和下一步开始提问；回答只引用平台证据，不做用药处方。`}</p>`}
        ${n?`
          <div class="djtk-proof-list" aria-label="本次结论的主要依据">
            <a href="#/screen" aria-label="氟苯尼考检测报告，检测记录未检出" title="检测记录 · 未检出"><b>氟苯尼考报告</b></a>
            <a href="#/farm" aria-label="养殖过程记录，基地-A07全周期" title="基地-A07 · 全周期"><b>养殖记录</b></a>
            <a href="#/report" aria-label="产品合规证明，权威报告可核验" title="权威报告 · 可核验"><b>合规证明</b></a>
          </div>
        `:``}
        <div class="djtk-chips">${r}</div>
        <div class="djtk-log" data-djtk-log aria-live="polite">
          ${n?`<p class="djtk-embedded-empty" data-djtk-empty>可以直接问我：这批鸡从哪来、安不安全、能不能上市。</p>`:t?`<p class="djtk-compact-empty" data-djtk-empty><strong>等待研判问题</strong><span>选择左侧快捷问题，或在下方输入。</span></p>`:``}
        </div>
        <form class="djtk-form" data-djtk-form>
          ${Zi()}
        </form>
        <p class="djtk-status" data-djtk-status hidden></p>
      </div>
    </aside>
  `}function ta(){try{wi?.destroy()}catch{}wi=null}function na(e,t={}){ta();let n=e.querySelector(`[data-djtk-human]`);if(!n)return;n.dataset.bound=`1`,!t.compact&&!t.embedded&&n.parentElement!==document.body&&(n.classList.add(`is-body-float`),document.body.appendChild(n));let r=[],i=document.createElement(`div`);i.className=`djtk-cabin`,i.hidden=!0,i.setAttribute(`data-djtk-cabin`,``),i.innerHTML=$i(),document.body.appendChild(i);let a=()=>[...n.querySelectorAll(`[data-djtk-log]`)],o=()=>[...i.querySelectorAll(`[data-djtk-log]`)],s=()=>[...a(),...o()],c=()=>[...n.querySelectorAll(`[data-djtk-input]`)].map(e=>e),l=()=>[...i.querySelectorAll(`[data-djtk-input]`)].map(e=>e),u=()=>[...c(),...l()],d=()=>[...n.querySelectorAll(`[data-djtk-send]`),...i.querySelectorAll(`[data-djtk-send]`)],f=()=>[...n.querySelectorAll(`[data-djtk-stop]`),...i.querySelectorAll(`[data-djtk-stop]`)],p=()=>[...n.querySelectorAll(`[data-djtk-chip]`),...i.querySelectorAll(`[data-djtk-chip]`)],m=()=>[...n.querySelectorAll(`[data-djtk-status]`),...i.querySelectorAll(`[data-djtk-status]`)],h=()=>[...n.querySelectorAll(`[data-djtk-mic]`),...i.querySelectorAll(`[data-djtk-mic]`)],g=!1,_=0,v=null,y=!1,b=null,x=null,S=!1,C=null,ee=!1,te=()=>{try{let e=ji();e?.state===`suspended`&&e.resume()}catch{}};n.addEventListener(`pointerdown`,te,{once:!0}),i.addEventListener(`pointerdown`,te,{once:!0}),Ai(),fetch(`/api/djtk/status`,{credentials:`same-origin`}).then(e=>e.ok?e.json():null).then(e=>{C=typeof e?.asrReady==`boolean`?e.asrReady:null}).catch(()=>{C=null});let ne=()=>{try{let e=(location.hash||``).match(/#\/(?:stage|wall)\/([^/?#]+)/);if(e?.[1])return decodeURIComponent(e[1])}catch{}let e=String(t.batchId||``).trim();if(e)return e;try{return String(Ke()||R()?.batchId||``).trim()}catch{return``}},re=()=>{let e=i.querySelector(`[data-djtk-cabin-batch]`);e&&(e.textContent=ne()||`（当前页未绑定批次，问答将用平台默认焦点批）`)},w=e=>{ee=e,n.classList.toggle(`is-listening`,e),i.classList.toggle(`is-listening`,e),h().forEach(t=>{t.classList.toggle(`is-listening`,e),t.setAttribute(`aria-pressed`,e?`true`:`false`),t.title=e?`停止语音输入`:t.dataset.micOk===`0`?`当前浏览器不支持语音输入`:`语音输入`}),e?T(`聆听中 · 请说出问题`):g||T(`待命 · 当前批次已载入`)},T=e=>{n.querySelectorAll(`[data-djtk-stage-state]`).forEach(t=>{t.textContent=e})},E=()=>{try{b?.stop()}catch{}try{b?.abort()}catch{}b=null;let e=x;x=null;try{e?.cancel?.()}catch{}w(!1)},ie=e=>{g=e,d().forEach(t=>{t.disabled=e}),p().forEach(t=>{t.disabled=e}),u().forEach(t=>{t.disabled=e}),h().forEach(t=>{t.dataset.micOk!==`0`&&(t.disabled=e)}),e&&E()},D=e=>{n.classList.toggle(`is-thinking`,e),i.classList.toggle(`is-thinking`,e);let t=i.querySelector(`[data-djtk-cabin-speak-hint]`);t&&!i.classList.contains(`is-speaking`)&&(t.textContent=e||g?`等待中…`:`待命`),e?T(`等待中…`):!g&&!ee&&T(`待命 · 当前批次已载入`)},O=e=>{n.classList.toggle(`is-speaking`,e),i.classList.toggle(`is-speaking`,e),e?D(!1):Mi();let t=i.querySelector(`[data-djtk-cabin-speak-hint]`);t&&(t.textContent=e?`回答中…`:g?`等待中…`:`待命`),T(e?`正在回答`:g?`等待中…`:`待命 · 当前批次已载入`),f().forEach(t=>{t.hidden=!e&&!g,e&&(t.hidden=!1)})},k=e=>{m().forEach(t=>{if(!e){t.hidden=!0,t.textContent=``;return}t.hidden=!1,t.textContent=e})},ae=e=>{e.querySelectorAll(`[data-djtk-empty]`).forEach(e=>e.remove())},oe=(e,t)=>{s().forEach(n=>{ae(n);let r=document.createElement(`article`),i=e===`bot`&&String(t||``).startsWith(`【降级`);r.className=`djtk-bubble is-${e}${i?` is-degraded`:``}`;let a=e===`user`?`你`:`DJTK智控助手`,o=[];i&&o.push(`<span class="djtk-badge">降级</span>`),r.innerHTML=`<header>${a}${o.join(``)}</header><p></p>`,r.querySelector(`p`).textContent=t,n.appendChild(r),n.scrollTop=n.scrollHeight})},se=e=>{s().forEach(t=>{ae(t);let n=document.createElement(`p`);n.className=`djtk-log-tip`,n.textContent=e,t.appendChild(n),t.scrollTop=t.scrollHeight})},ce=e=>{s().forEach(t=>{ae(t);let n=t.querySelector(`[data-djtk-progress]`);n||(n=document.createElement(`article`),n.className=`djtk-bubble is-bot is-progress`,n.setAttribute(`data-djtk-progress`,``),n.setAttribute(`role`,`status`),n.innerHTML=`<header>DJTK智控助手<span class="djtk-thinking-dots" aria-hidden="true"><i></i><i></i><i></i></span></header><p></p>`,t.appendChild(n)),n.querySelector(`p`).textContent=e,t.scrollTop=t.scrollHeight})},le=()=>{s().forEach(e=>{e.querySelectorAll(`[data-djtk-progress]`).forEach(e=>e.remove())})},A=e=>{if(t.compact||t.embedded)return;let r=n.querySelector(`[data-djtk-panel]`),i=n.querySelector(`.djtk-fab`);n.dataset.collapsed=e?`1`:`0`,n.classList.toggle(`is-collapsed`,e),r&&(r.hidden=!!e,r.classList.toggle(`is-open`,!e),r.style.display=e?`none`:``),i&&i.setAttribute(`aria-expanded`,e?`false`:`true`),e&&!y?(v?.abort(),v=null,E(),Li(),le(),D(!1),O(!1),ie(!1),k(``)):e||c()[0]?.focus()},ue=()=>{v?.abort(),v=null,_+=1,E(),Li(),le(),ie(!1),D(!1),O(!1),k(`已停止`)},de=()=>{ue(),r.length=0,u().forEach(e=>{e.value=``}),a().forEach(e=>{e.innerHTML=t.embedded?`<p class="djtk-embedded-empty" data-djtk-empty>可以直接问我：这批鸡从哪来、安不安全、能不能上市。<span>答案只引用当前批次证据。</span></p>`:t.compact?`<p class="djtk-compact-empty" data-djtk-empty><strong>等待研判问题</strong><span>选择左侧快捷问题，或在下方输入。</span></p>`:``}),o().forEach(e=>{e.innerHTML=`<p class="djtk-cabin-empty" data-djtk-empty><strong>开始批次研判</strong><span>选择上方问题，或直接询问来源、安全状态与上市依据。</span><small>回答只引用平台内可核验记录</small></p>`}),k(``),T(`待命 · 当前批次已载入`)},fe=()=>{if(!y)return;y=!1,i.hidden=!0,document.documentElement.classList.remove(`djtk-cabin-open`);let e=i.querySelector(`[data-djtk-cabin-speak-hint]`);e&&!g&&(e.textContent=`待命`)},pe=()=>{y=!0,re(),i.hidden=!1,document.documentElement.classList.add(`djtk-cabin-open`),l()[0]?.focus()},me=async e=>{let t=String(e||``).trim().slice(0,200);if(!t||g)return;E(),oe(`user`,t),r.push({role:`user`,content:t}),k(`等待中…`),ce(`等待中…`),ie(!0),D(!0),O(!1),f().forEach(e=>{e.hidden=!1}),u().forEach(e=>{e.value=``});let n=++_;v=new AbortController;let i=v.signal,a=ne();ki||await Ai();let o,s=!1;try{let e=await M(`/api/djtk/ask`,{question:t,history:r.slice(0,-1).filter(e=>e.role===`user`),batchId:a||void 0,speak:!1,...Oi()},{silent:!0,signal:i,headers:Di()});if(n!==_)return;o=String(e?.answer||``).trim()||ra(t),k(`等待中…`),ce(`等待中…`)}catch(e){if(n!==_||e?.name===`AbortError`)return;e?.status===401?(s=!0,k(`请重新登录工作人员账号`),o=`请先登录工作人员账号后再提问。展台大屏若仍无会话，请刷新页面重试。`):(k(`当前请求未完成，请看左侧焦点档案与判定条`),o=ra(t))}if(n!==_)return;let c=!1,l=()=>{c||n!==_||(c=!0,le(),oe(`bot`,o),r.push({role:`assistant`,content:o}),r.length>12&&r.splice(0,r.length-12))};if(s){l(),D(!1),ie(!1),O(!1),f().forEach(e=>{e.hidden=!0}),v=null;return}k(`等待中…`),ce(`等待中…`);let d={onStart:()=>{n===_&&(l(),k(`正在回答…`),O(!0))},onEnd:()=>{n===_&&(D(!1),O(!1),ie(!1),f().forEach(e=>{e.hidden=!0}))},onFallback:()=>{n===_&&(k(`等待中…`),ce(`等待中…`))}};try{!(await Ji(o,{...d,signal:i})).ok&&n===_&&(l(),k(`当前设备语音不可用，已显示文字回答`))}catch{n===_&&(l(),k(`当前设备语音不可用，已显示文字回答`))}finally{n===_&&(l(),ie(!1),D(!1),O(!1),f().forEach(e=>{e.hidden=!0}),v=null)}},he=()=>{let e=Hi();if(!e)return;E(),te();let t=new e;b=t,t.lang=`zh-CN`,t.processLocally=!0,t.interimResults=!0,t.continuous=!1,t.onstart=()=>w(!0),t.onend=()=>w(!1),t.onerror=()=>w(!1),t.onresult=e=>{let t=``,n=``;for(let r=e.resultIndex;r<e.results.length;r+=1){let i=e.results[r],a=String(i?.[0]?.transcript||``).trim();a&&(i.isFinal?t+=a:n+=a)}let r=t||n;r&&u().forEach(e=>{e.value=r}),t&&(E(),g||me(t))};try{t.start(),w(!0)}catch{w(!1)}},ge=async()=>{if(!x||S)return;S=!0;let e=x;x=null,w(!1),k(`识别中…`);try{let t=await e.stop();if(!t.heardSpeech||t.durationMs<250){k(`没有听清，请靠近麦克风再说一遍`);return}let n=await Wi(t.pcm,e.sampleRate),r=String(n?.text||``).trim();if(!r){k(`没有听清，请重新说一遍`);return}u().forEach(e=>{e.value=r}),k(`识别完成`),g||await me(r)}catch(e){k(e?.message||`语音识别未完成，请再试一次`)}finally{S=!1}},_e=async()=>{E(),te(),Li(),k(`正在启用麦克风…`);try{x=await li({onAutoStop:()=>ge()}),w(!0),k(`聆听中，说完后会自动识别`)}catch(e){w(!1),k(e?.message||`麦克风不可用，请检查系统权限`)}},ve=()=>{let e=Ui({recognitionAvailable:!!Hi(),recorderAvailable:si(),serverAsrReady:C});e===`recorder`?_e():e===`browser`&&he()},ye=()=>{if(!g){if(ee){x?ge():E();return}ve()}};{let e=Ui({recognitionAvailable:!!Hi(),recorderAvailable:si(),serverAsrReady:C})!==`none`;h().forEach(t=>{e?t.dataset.micOk=`1`:(t.disabled=!0,t.dataset.micOk=`0`,t.title=`当前设备无法读取麦克风`)})}let be=(e,t)=>{let r=e.target,i=r.closest?.(`[data-djtk-cabin-open]`);if(i&&t.contains(i)){e.preventDefault(),pe();return}let a=r.closest?.(`[data-djtk-cabin-exit]`);if(a&&t.contains(a)){e.preventDefault(),fe();return}let o=r.closest?.(`[data-djtk-clear]`);if(o&&t.contains(o)){e.preventDefault(),de();return}let s=r.closest?.(`[data-djtk-mic]`);if(s&&t.contains(s)){if(e.preventDefault(),s.dataset.micOk===`0`)return;ye();return}let c=r.closest?.(`.djtk-close, [data-djtk-close]`);if(c&&t.contains(c)){e.preventDefault(),e.stopPropagation(),A(!0);return}let l=r.closest?.(`[data-djtk-toggle]`);if(l&&t.contains(l)){e.preventDefault();let t=n.dataset.collapsed!==`1`;A(t);return}let u=r.closest?.(`[data-djtk-chip]`);if(u&&t.contains(u)){if(e.preventDefault(),g)return;let t=u.getAttribute(`data-djtk-ask`)||u.textContent||``;me(t);return}let d=r.closest?.(`[data-customs-assess]`);if(d&&t.contains(d)){if(e.preventDefault(),g)return;me(d.getAttribute(`data-djtk-ask`)||di);return}let f=r.closest?.(`[data-djtk-stop]`);f&&t.contains(f)&&(e.preventDefault(),ue())},xe=e=>{if(e.preventDefault(),g)return;let t=e.currentTarget.querySelector(`[data-djtk-input]`),n=String(t?.value||``).trim();if(!n){se(`请先输入问题`);return}me(n)},j=e=>{e.key===`Escape`&&y&&(e.preventDefault(),fe())},Se=e=>{let t=e.target.closest?.(`a[href^="#/"]`);t&&i.contains(t)&&fe()};n.addEventListener(`click`,e=>be(e,n)),i.addEventListener(`click`,e=>{be(e,i),Se(e)}),n.querySelectorAll(`[data-djtk-form]`).forEach(e=>e.addEventListener(`submit`,xe)),i.querySelectorAll(`[data-djtk-form]`).forEach(e=>e.addEventListener(`submit`,xe)),window.addEventListener(`keydown`,j),t.compact||A(!0),wi={destroy:()=>{v?.abort(),v=null,_+=1,E(),b=null,Li(),window.removeEventListener(`keydown`,j),fe();try{(n.classList.contains(`is-body-float`)||n.parentElement===document.body)&&n.remove()}catch{}try{i.remove()}catch{}document.documentElement.classList.remove(`djtk-cabin-open`);try{n.dataset.bound=`0`}catch{}},exitCabin:fe}}function ra(e){let t=String(e||``);return/出口鸡肉安全/.test(t)&&/海关中心|政务公开数据平台|大数据平台/.test(t)&&/风险排查/.test(t)?`对近一个月出口鸡肉安全信息搜集分析，发现某海关中心查验多批次出口鸡肉氟苯尼考兽药残留超标问题，相关产品依法退市，造成约 10 万吨订单缺口。`:/海关|监管|法规|政务公开/.test(t)?`海关中心政务公开数据平台采用在线更新、本地保留的接入策略，最近一次核验快照可在网络不可用时继续使用。当前批次是否上市，仍以养殖、检测、评价、报告与追溯记录为准。`:/氟苯|兽药|用药|剂量|处方|能不能用|可以用|合规使用|休药/.test(t)?/筛查|结果|检出|残留|阴性|阳性/.test(t)&&!/怎么用|如何用|剂量|处方|合规使用|能不能用|可以用/.test(t)?`本助手不做用药处方。氟苯尼考筛查请打开安全检测页或焦点档案，核对筛查定性与结果字段。`:`本助手不做用药处方，也不回答氟苯尼考能否使用。请打开安全检测或焦点档案查看记录。`:/风险|待复核|复核/.test(t)?`请查看焦点档案判定条与报告印章是否为待复核；下一步可打开安全检测或健康评价核对记录。`:/哪|来|产地|基地|从/.test(t)?`请查看左侧焦点档案中的基地与批次字段。`:/安全|合格|残留|上桌|放心|检出/.test(t)?`安全结论需要对应批次证据。请查看焦点档案、判定条和安全检测页的筛查结果。`:/下一步|点哪|怎么|操作|去哪/.test(t)?`可先选择传送带上的检测或评价节点，或打开安全检测、健康评价页查看记录。`:`请先查看焦点档案与判定条，也可以继续询问批次来源、安全状态、下一步或待复核项。`}var ia=s({bind:()=>ma,meta:()=>aa,render:()=>pa,renderQualityBlock:()=>fa,unbind:()=>ha}),aa={id:`eval`,title:`健康评价`};function oa(e,t){let n=Math.max(e,t,1)*1.15;return`<div class="bar"><em style="--bar-w:${t/n*100}%"></em><i style="--bar-w:${e/n*100}%"></i></div>`}function sa(e){let t=H(e);return t===``?`—`:t}var ca=[{field:`moisture`,label:`水分`,unit:`%`,note:`水分含量`},{field:`tenderness`,label:`嫩度`,unit:`N`,note:`以剪切力表征，数值越低，肉质越嫩`},{field:`pH`,label:`pH 值`,unit:``,note:`宰后 24 h`},{field:`waterHolding`,label:`保水性`,unit:`%`,note:`以系水力表征，加压法测定`}],la=[{field:`protein`,label:`蛋白质`,unit:`g/100g`,note:`营养组成`},{field:`fat`,label:`脂肪`,unit:`g/100g`,note:`营养组成`},{field:`minerals`,label:`矿物质`,unit:`g/100g`,note:`灰分计`},{field:`vitamins`,label:`维生素`,unit:``,note:`主要维生素记录`},{field:`aminoAcids`,label:`氨基酸`,unit:``,note:`必需氨基酸组成`},{field:`fattyAcids`,label:`脂肪酸`,unit:``,note:`脂肪酸组成`},{field:`peptides`,label:`多肽`,unit:``,note:`活性肽检测`}],ua=[...ca,...la];function da(e,t){return e.map(e=>`
    <article class="quality-tile">
      <h4>${e.label}</h4>
      <p><b>${sa(t[e.field])}</b>${e.unit?`<small>${e.unit}</small>`:``}</p>
      <span>${e.note}</span>
    </article>
  `).join(``)}function fa(e={},{editing:t=!1}={}){return t?`
      <section class="health-block health-quality">
        <h3>肉质品质指标</h3>
        <p class="sub">录入肉质核心指标与营养组成检测结果。</p>
        <div class="form two">
          ${ua.map(t=>`
            <div class="field">
              <label>${t.label}${t.unit?`（${t.unit}）`:``}</label>
              <input ${ca.includes(t)?`type="number" step="any" inputmode="decimal"`:`type="text"`} data-field="eval.${t.field}" value="${H(e[t.field])}">
            </div>
          `).join(``)}
        </div>
      </section>
    `:`
    <section class="health-block health-quality">
      <h3>肉质品质指标</h3>
      ${ua.some(t=>e[t.field]!==``&&e[t.field]!=null)?`
      <h4 class="quality-group-title">肉质核心指标</h4>
      <div class="quality-grid">
        ${da(ca,e)}
      </div>
      <h4 class="quality-group-title is-nutrition">营养品质指标</h4>
      <div class="quality-grid quality-grid-nutrition">
        ${da(la,e)}
      </div>
      <p class="quality-note">以上为当前批次实测值，与炎症、菌群结果共同构成三维评价证据，不单独作为放行结论。</p>
      `:`<div class="card inflam-empty">
        <p>当前批次尚未录入品质检测结果。</p>
        <span class="sub">录入检测数据后，此处将显示对应指标与单位。</span>
      </div>`}
    </section>
  `}function pa(e){let t=e.eval,n=We(),r=F(`eval`)&&lr(`eval`,e.batchId),i=[[`IL-1β`,t.IL1b,t.IL1bCtrl,`pg/mL`,`IL1b`,`IL1bCtrl`],[`IL-6`,t.IL6,t.IL6Ctrl,`pg/mL`,`IL6`,`IL6Ctrl`],[`TNF-α`,t.TNFa,t.TNFaCtrl,`pg/mL`,`TNFa`,`TNFaCtrl`],[`CRP`,t.CRP,t.CRPCtrl,`mg/L`,`CRP`,`CRPCtrl`]],a=A(e)===`pending`;return`
    <div class="page-head">
      <h2>健康评价</h2>
      ${dr(`eval`,`eval`,e.batchId)}
    </div>
    ${ea({compact:!0})}
    ${Dn(e)}
    ${V(`eval`)}
    <div class="evidence-page${r?` is-editing`:``}" data-evidence-page>
      <div data-evidence-view>
        <div class="card story-lead">
          <strong>${ye(e,n)}</strong>
          左栏看炎症，右栏上看菌群，右栏下看肉质。浅色对照 / 深色本批次 / 深色更短=炎症更低。
        </div>
        <div class="health-board">
          <section class="health-col health-inflam">
            <h3>炎症对照</h3>
            ${a?`
            <div class="card inflam-empty">
              <p>尚未评价</p>
            </div>
            `:`
            <div class="inflam-grid">
              ${i.map(([e,t,n,r])=>`
                <article class="inflam-tile">
                  <h3>${e}</h3>
                  <div class="inflam-nums">
                    <b>${sa(t)}</b>
                    <span>本批次 ${r}</span>
                  </div>
                  <div class="inflam-nums">
                    <span>对照 ${sa(n)} ${r}</span>
                  </div>
                  ${oa(Number(t),Number(n))}
                </article>
              `).join(``)}
            </div>
            <p class="inflam-legend">浅色对照 / 深色本批次 / 深色更短=炎症更低</p>
            `}
          </section>
          <div class="health-col health-side">
            <section class="health-block health-flora">
              <h3>肠道菌群</h3>
              <div class="flora-grid">
                <article class="flora-tile">
                  <h3>Shannon</h3>
                  <p><b>${sa(t.shannon)}</b> 本批次</p>
                  <p>对照 ${sa(t.shannonCtrl)}</p>
                </article>
                <article class="flora-tile">
                  <h3>乳酸菌</h3>
                  <p><b>${sa(t.lactoChange)}</b>%</p>
                  <p>相对对照变化</p>
                </article>
                <article class="flora-tile">
                  <h3>大肠杆菌</h3>
                  <p><b>${sa(t.ecoliChange)}</b>%</p>
                  <p>相对对照变化</p>
                </article>
              </div>
            </section>
            ${fa(t)}
          </div>
        </div>
      </div>
      <div data-edit-view>
        <div class="health-board">
          <div class="card">
            <h3>炎症对照 本批次 vs 常规</h3>
            <div class="bars">
              ${i.map(([e,t,n])=>`
                <div class="bar-row"><span>${e}</span>${oa(Number(t),Number(n))}<span>${t}</span></div>
              `).join(``)}
            </div>
            <p class="sub mt-10">浅色 = 队内对照测定（同期常规日粮组），深色 = 本批次。</p>
            <div class="form two mt-14">
              ${i.map(([e,,,,n,r])=>`
                <div class="field"><label>${e} 本批次</label><input data-field="eval.${n}" value="${H(t[n])}"></div>
                <div class="field"><label>${e} 对照</label><input data-field="eval.${r}" value="${H(t[r])}"></div>
              `).join(``)}
            </div>
          </div>
          <div class="health-col">
            <div class="card">
              <h3>肠道菌群（第三维，可选）</h3>
              <div class="form two">
                <div class="field"><label>Shannon 本批次</label><input data-field="eval.shannon" value="${H(t.shannon)}"></div>
                <div class="field"><label>Shannon 对照</label><input data-field="eval.shannonCtrl" value="${H(t.shannonCtrl)}"></div>
                <div class="field"><label>乳酸菌变化 %</label><input data-field="eval.lactoChange" value="${H(t.lactoChange)}"></div>
                <div class="field"><label>大肠杆菌变化 %</label><input data-field="eval.ecoliChange" value="${H(t.ecoliChange)}"></div>
              </div>
            </div>
            ${fa(t,{editing:!0})}
          </div>
        </div>
      </div>
    </div>
  `}function ma(e,t){An(e),fr(e,`eval`,`eval`,t.batchId),zt(e,t),na(e,{compact:!0,batchId:t.batchId})}function ha(){ta()}var ga=s({bind:()=>ya,meta:()=>_a,render:()=>va}),_a={id:`report`,title:`检测报告`};function va(e){let t=We();if(!e.report.generated)return`
      <div class="page-head">
        <h2>检测报告</h2>
      </div>
      ${V(`reportEmpty`)}
      <div class="card empty">尚未生成正式报告。点上面即可按当前批次生成 A4 证明。</div>
    `;let n=e.farm,r=e.screen,i=e.eval,a=k(e),o=O(e)?`未检出 / 低于方法检出限`:`见定量结果`,s=se(e)?`血清促炎因子低于常规有抗对照，肠道菌群多样性优于对照。`:`血清促炎因子尚未低于对照阈值，炎症评价未过关。`,c=t.pass?`符合「替抗蓟划」减抗鸡肉内控要求，合格准予上市。本批次大蓟替抗鸡肉合规检验通过，准予出口放行。`:`尚未达到出证条件，请复核后再签发。`;return`
    <div class="page-head no-print">
      <h2>检测报告</h2>
    </div>
    ${V(`report`,`
      <button type="button" class="btn line" data-action="regen">按当前数据重出</button>
      <button type="button" class="btn line" data-action="print">打印 / 另存 PDF</button>
    `)}
    <div class="report-wrap">
      <article class="report-sheet">
        <div class="report-seal ${t.stamp===`检验检测专用章`?``:`hold`}">${Qn({variant:$n(t.stamp)})}</div>
        <header class="report-head">
          <div>
            <div class="report-org">「替抗蓟划」食品安全创新团队</div>
            <h2>替抗肉鸡产品质量检测报告</h2>
            <div class="report-sub">氟苯尼考残留 · 血清炎症因子评价 · 综合结论</div>
          </div>
          <div class="report-meta">
            编号 ${H(e.report.no)}<br>
            批次 ${H(e.batchId)}<br>
            签发 ${H(e.report.generatedAt)}
          </div>
        </header>
        <div class="report-block">
          <h3>一、样品信息</h3>
          <table class="report-table">
            <tr><th>产品</th><td>${H(e.productName)}</td><th>鸡群</th><td>${H(n.flockId)}</td></tr>
            <tr><th>基地</th><td colspan="3">${H(n.name)}（${H(n.partners)}）</td></tr>
            <tr><th>地址</th><td>${H(n.location)}</td><th>出栏计划</th><td>${H(n.plannedSlaughter)} · ${H(n.count)} 羽</td></tr>
            <tr><th>替抗添加</th><td>${H(n.additive)} ${H(n.dose)}</td><th>样品</th><td>${H(r.sampleId)} ${H(r.samplePart)}</td></tr>
          </table>
        </div>
        <div class="report-block">
          <h3>二、快速筛查（MDSPE + 胶体金）</h3>
          <table class="report-table">
            <tr><th>方法</th><td colspan="3">${H(r.method)}</td></tr>
            <tr><th>前处理</th><td>${H(r.mdspeMin)} 分钟</td><th>出结果</th><td>${H(r.goldMin)} 分钟</td></tr>
            <tr><th>靶标</th><td>${H(r.target)}</td><th>定性</th><td>${H(r.qualitative)} / ${H(r.result)}</td></tr>
            <tr><th>质控</th><td colspan="3">${H(r.qcLine)}。${H(r.lodNote)}</td></tr>
            <tr><th>操作</th><td colspan="3">${H(r.operator)} ${H(r.sampleDate)}</td></tr>
          </table>
        </div>
        <div class="report-block">
          <h3>三、HPLC定量氟苯尼考残留</h3>
          <table class="report-table">
            <tr><th>仪器</th><td>${H(a.instrument)}</td><th>标准曲线</th><td>R² = ${H(a.curveR)}（要求 ≥0.998）</td></tr>
            <tr><th>检出限</th><td>${H(a.lod)} μg/kg</td><th>定量结果</th><td>${H(a.valueText)}${a.valueNum!==``&&a.valueNum!=null?`（${a.valueNum} ${a.unit}）`:``}</td></tr>
            <tr><th>操作</th><td colspan="3">${H(a.hplcOperator)} ${H(a.hplcDate)}</td></tr>
          </table>
        </div>
        <div class="report-block">
          <h3>四、血清炎症因子评价</h3>
          <table class="report-table">
            <tr><th>IL-1β</th><td>${H(i.IL1b)} pg/mL（对照 ${H(i.IL1bCtrl)}）</td><th>IL-6</th><td>${H(i.IL6)} pg/mL（对照 ${H(i.IL6Ctrl)}）</td></tr>
            <tr><th>TNF-α</th><td>${H(i.TNFa)} pg/mL（对照 ${H(i.TNFaCtrl)}）</td><th>CRP</th><td>${H(i.CRP)} mg/L（对照 ${H(i.CRPCtrl)}）</td></tr>
            <tr><th>肠道菌群</th><td colspan="3">Shannon ${H(i.shannon)} / 对照 ${H(i.shannonCtrl)}；乳酸菌 ${i.lactoChange>0?`↑`:``}${H(i.lactoChange)}%，大肠杆菌 ${H(i.ecoliChange)}%</td></tr>
            <tr><th>对照说明</th><td colspan="3">队内对照测定（同期常规日粮组）</td></tr>
          </table>
        </div>
        <div class="report-block">
          <h3>五、综合结论</h3>
          <p class="report-conclusion">
            ${ge(e,t)}
            本批次鸡肉氟苯尼考${o}；${s}
            综合判定：<strong>${he(t,e)}</strong>（${t.label}）。
            ${c}
          </p>
        </div>
        <footer class="report-foot">
          <div>签发单位：${H(e.team)}<br>方法依据：企业标准（申报中）· 省级生物标志物定量检测工程技术中心</div>
          <div class="report-foot-right">本报告与批次档案、安全检测原始记录一并归档<br>打印请用 A4 ${new Date().getFullYear()}</div>
        </footer>
      </article>
    </div>
  `}function ya(e,t){zt(e,t),De(e.querySelector(`[data-action="regen"]`),()=>Nt(t,!0));let n=e.querySelector(`[data-action="print"]`);n&&n.addEventListener(`click`,()=>window.print())}var ba=s({meta:()=>xa,render:()=>Sa}),xa={id:`consumer`,title:`客户端显示`};function Sa(e,t={}){let n=We(),r=e.farm,i=e.screen,a=e.eval,o=_e(e),s=O(e),c=se(e),l=n.pass?`本批次饲用抗生素未使用，氟苯尼考未检出，炎症因子优于常规对照，合格准予上市。`:ge(e,n),u=[[`进苗`,`${H(r.breed)} · ${H(r.count)} 羽 · ${String(r.stockDate||``).slice(0,10)}`],[`饲喂`,`${H(r.additive)} ${H(r.dose)}`],[`安全检测`,D(e)===`pending`?`${H(i.target)} 待检`:s?`${H(i.target)} 未检出`:`${H(i.target)} 未过关`],[`健康评价`,A(e)===`pending`?`炎症待评价`:c?`IL-6 ${H(a.IL6)} / 对照 ${H(a.IL6Ctrl)}`:`炎症因子未达标`]],d=t.publicView?``:`
    <div class="page-head no-print">
      <h2>客户端显示</h2>
    </div>
    ${V(`consumer`)}
  `,f=e.seal||{},p=f.status===`对不上`||f.status===`链断裂`||f.okLive===!1,m=f.headline||(p?f.status===`链断裂`?`封存链断了`:`对不上，有人改过`:`封存完整`),h=p?Pn:Nn,g=f.fingerprint||``;return`
    ${d}
    <div class="phone-wrap">
      <div class="phone">
        <div class="phone-screen">
          <div class="phone-top">
            <div class="brand-mini">替抗蓟划 · 扫码可查</div>
            <h3>${he(n,e)}</h3>
            <p class="phone-batch">${H(e.batchId)}</p>
          </div>
          <div class="phone-body">
            <div class="phone-card">
              <h4>产地 / 品种 / 批次</h4>
              <p class="phone-place">${H(r.location)}<br>${H(r.breed)}<br>${H(e.batchId)}</p>
            </div>
            <div class="phone-card">
              <h4>本批次要点</h4>
              <ul class="plain-facts">
                ${o.map(e=>`<li class="${be(e)}">${e.text}</li>`).join(``)}
              </ul>
            </div>
            <div class="phone-card">
              <h4>综合结论</h4>
              <p class="sub">${l}</p>
            </div>
            <div class="phone-card">
              <h4>产品过程</h4>
              <div class="tl">
                ${u.map((e,t)=>`
                  <div class="tl-item"><i></i><div><b>${e[0]}</b><div class="sub">${e[1]}</div></div></div>
                  ${t<u.length-1?`<div class="tl-line"></div>`:``}
                `).join(``)}
              </div>
            </div>
            <div class="phone-card phone-seal ${p?`is-bad`:`is-ok`}">
              <h4>验真</h4>
              <p class="seal-hl">${m}</p>
              <p class="sub">${h}</p>
              <p class="sub">${g?`指纹 ${g}<br>`:``}报告号 ${H(e.report?.no||`尚未生成`)} · 核验号 ${H(e.trace?.verifyId||`待出码`)}</p>
              <p class="sub seal-visitor">${Mn}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `}var Ca=[{stage:`farming`,label:`养殖中`,short:`在养`,kpi:`inFarm`},{stage:`screening`,label:`检测中`,short:`检测`,kpi:`inLab`},{stage:`evaluating`,label:`评价中`,short:`评价`,kpi:`inLab`},{stage:`reporting`,label:`待出证`,short:`出证`,kpi:`certified`},{stage:`tracing`,label:`已出码`,short:`出码`,kpi:`certified`},{stage:`market`,label:`已上市`,short:`上市`,kpi:`onMarket`}],wa={stage:`alert`,label:`预警`,short:`预警`,kpi:`alerts`};function Ta(e){return e===`alert`?wa.label:Ca.find(t=>t.stage===e)?.label||e}var Ea=[{id:`feed`,label:`加了大蓟`},{id:`farm`,label:`养殖`},{id:`screen`,label:`安全检测`},{id:`eval`,label:`健康评价`},{id:`report`,label:`检测报告`},{id:`trace`,label:`追溯码`},{id:`market`,label:`上市`}],Da=s({bind:()=>oo,meta:()=>Oa,render:()=>ao,retarget:()=>so,unbind:()=>co}),Oa={id:`stage`,title:`指挥舱`},ka=1500,Aa=1920,ja=1080,Ma=`#27e0d0`,Na=`rgba(39, 224, 208, 0.88)`,Pa=`rgba(228, 197, 106, 0.78)`,Fa=`rgba(232, 90, 90, 0.82)`,Ia=`#7a9a96`,La=`rgba(39, 224, 208, 0.08)`,Ra=[{key:`inFarm`,label:`在养`,funnel:`farming`},{key:`inLab`,label:`在检`,funnel:[`screening`,`evaluating`]},{key:`certified`,label:`已出证`,funnel:[`reporting`,`tracing`]},{key:`onMarket`,label:`已上市`,funnel:`market`},{key:`alerts`,label:`预警`,funnel:`alert`,danger:!0}],za=0,Ba=0,Va=0,Ha=0,G=null,Ua=``,Wa=null,K={compare:null,rate:null,inflam:null,radar:null,trend:null},Ga={inFarm:0,inLab:0,certified:0,onMarket:0,alerts:0};function Ka(){return window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}function qa(){return new URLSearchParams(location.search).get(`view`)===`classic`}function Ja(e){let t=new URLSearchParams(location.search);e?t.set(`view`,`classic`):t.delete(`view`);let n=t.toString();return`${location.pathname}${n?`?${n}`:``}#/stage`}function q(e){return e==null?``:String(e).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`)}function J(e){return e===``||e==null?`—`:String(e)}function Y(e){let t=Number(e);return Number.isFinite(t)?t:0}function Ya(e=new Date){let t=new Intl.DateTimeFormat(`zh-CN`,{timeZone:`Asia/Shanghai`,year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`,second:`2-digit`,hour12:!1}).formatToParts(e),n=e=>t.find(t=>t.type===e)?.value||``;return`${n(`year`)}-${n(`month`)}-${n(`day`)} ${n(`hour`)}:${n(`minute`)}:${n(`second`)}`}function X(){return`<i class="dv-c dv-tl"></i><i class="dv-c dv-tr"></i><i class="dv-c dv-bl"></i><i class="dv-c dv-br"></i><i class="dv-c2 dv-tl"></i><i class="dv-c2 dv-tr"></i><i class="dv-c2 dv-bl"></i><i class="dv-c2 dv-br"></i>`}function Xa(e){let t=`class="st-ico" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"`;return e===`farming`?`<svg ${t}><path d="M3 11.5 12 4l9 7.5" stroke="currentColor" stroke-width="1.6"/><path d="M6 11v8h12v-8" stroke="currentColor" stroke-width="1.6"/><path d="M10 19v-5h4v5" stroke="currentColor" stroke-width="1.6"/></svg>`:e===`screening`?`<svg ${t}><path d="M8 3h8v4l-2.2 3.2A6 6 0 1 1 8.2 10.2L6 7V3z" stroke="currentColor" stroke-width="1.6"/><path d="M10 14.5h4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`:e===`evaluating`?`<svg ${t}><path d="M7 4h10M9 4v5.2L6.4 16A4.6 4.6 0 0 0 10.5 22h3a4.6 4.6 0 0 0 4.1-6L15 9.2V4" stroke="currentColor" stroke-width="1.6"/><path d="M9 13h6" stroke="currentColor" stroke-width="1.4"/></svg>`:e===`reporting`?`<svg ${t}><path d="M7 3.5h7l3 3V20.5H7z" stroke="currentColor" stroke-width="1.6"/><path d="M14 3.5V7h3M9.5 11h5M9.5 14.5h5" stroke="currentColor" stroke-width="1.4"/></svg>`:e===`tracing`?`<svg ${t}><path d="M5 5h6v6H5zM13 5h6v6h-6zM5 13h6v6H5z" stroke="currentColor" stroke-width="1.5"/><path d="M14 14h2v2h-2zM18 14h1v1h-1zM14 18h1v1h-1zM17 17h2v2h-2z" fill="currentColor"/></svg>`:`<svg ${t}><path d="M4 8h16l-1.2 11H5.2z" stroke="currentColor" stroke-width="1.6"/><path d="M8 8V6a4 4 0 0 1 8 0v2" stroke="currentColor" stroke-width="1.6"/><path d="M9 13.5 11 16l4-4" stroke="currentColor" stroke-width="1.6"/></svg>`}function Za(e){return e===`feed`?`<svg class="st-ico" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 21V11" stroke="currentColor" stroke-width="1.6"/><path d="M12 12C8 12 5 8.8 5 5c4 0 7 3.2 7 7z" stroke="currentColor" stroke-width="1.6"/><path d="M12 12c4 0 7-3.2 7-7-4 0-7 3.2-7 7z" stroke="currentColor" stroke-width="1.6"/></svg>`:Xa({farm:`farming`,screen:`screening`,eval:`evaluating`,report:`reporting`,trace:`tracing`,market:`market`}[e]||`market`)}function Qa(){return{axisLine:{lineStyle:{color:`rgba(39, 224, 208, 0.28)`}},axisTick:{show:!1},axisLabel:{color:Ia,fontSize:11},splitLine:{lineStyle:{color:La}}}}function $a({categories:e,a:t,b:n,aName:r,bName:i,yName:a}){return{animation:!Ka(),animationDuration:520,tooltip:{trigger:`axis`,backgroundColor:`rgba(4, 16, 22, 0.92)`,borderColor:`rgba(39, 224, 208, 0.35)`,textStyle:{color:`#d7ece8`,fontSize:12}},legend:{data:[r,i],top:0,right:4,itemWidth:10,itemHeight:8,textStyle:{color:Ia,fontSize:11}},grid:{left:40,right:10,top:38,bottom:34},xAxis:{type:`category`,data:e,...Qa()},yAxis:{type:`value`,name:a||``,nameTextStyle:{color:Ia,fontSize:10},...Qa()},series:[{name:r,type:`bar`,barWidth:16,data:t,itemStyle:{color:Na,borderRadius:[2,2,0,0]}},{name:i,type:`bar`,barWidth:16,data:n,itemStyle:{color:Pa,borderRadius:[2,2,0,0]}}]}}function eo(e){let t=(e||[]).map(e=>({name:e.name,max:100})),n=(e||[]).map(e=>Y(e.value));return{animation:!Ka(),radar:{indicator:t.length?t:[{name:`低残留`,max:100},{name:`低炎症`,max:100},{name:`高品质`,max:100},{name:`可追溯`,max:100}],center:[`50%`,`54%`],radius:`40%`,splitNumber:4,axisName:{color:Ia,fontSize:11,padding:[8,10],overflow:`break`},splitLine:{lineStyle:{color:`rgba(39, 224, 208, 0.18)`}},splitArea:{areaStyle:{color:[`rgba(39, 224, 208, 0.03)`,`rgba(39, 224, 208, 0.07)`]}},axisLine:{lineStyle:{color:`rgba(39, 224, 208, 0.22)`}}},series:[{type:`radar`,symbol:`circle`,symbolSize:5,data:[{value:n.length?n:[0,0,0,0],name:`焦点`,lineStyle:{color:Ma,width:2},itemStyle:{color:Ma},areaStyle:{color:`rgba(39, 224, 208, 0.22)`}}]}]}}function to(e){return{animation:!Ka(),series:[{type:`gauge`,startAngle:210,endAngle:-30,min:0,max:100,center:[`50%`,`52%`],radius:`86%`,pointer:{show:!1},progress:{show:!0,width:7,roundCap:!0,itemStyle:{color:Ma}},axisLine:{lineStyle:{width:7,color:[[1,`rgba(39, 224, 208, 0.12)`]]}},axisTick:{show:!1},splitLine:{show:!1},axisLabel:{show:!1},anchor:{show:!1},title:{show:!1},detail:{valueAnimation:!Ka(),offsetCenter:[0,`-8%`],fontSize:28,fontWeight:650,color:Ma,fontFamily:`SF Mono, Menlo, Consolas, monospace`,formatter:e=>`${Number(e).toFixed(e%1?1:0)}%`},data:[{value:Y(e)}]}]}}function no(e){let t=e?.days||[];return{animation:!Ka(),tooltip:{trigger:`axis`,backgroundColor:`rgba(4, 16, 22, 0.92)`,borderColor:`rgba(39, 224, 208, 0.35)`,textStyle:{color:`#d7ece8`,fontSize:12}},legend:{data:[`安全检测`,`未检出`,`预警`],bottom:0,left:`center`,itemWidth:8,itemHeight:6,itemGap:10,textStyle:{color:Ia,fontSize:9}},grid:{left:28,right:8,top:8,bottom:36},xAxis:{type:`category`,data:t.map(e=>e.date),...Qa()},yAxis:{type:`value`,minInterval:1,...Qa()},series:[{name:`安全检测`,type:`line`,smooth:!0,symbolSize:6,data:t.map(e=>e.screens),lineStyle:{color:Ma,width:2},itemStyle:{color:Ma}},{name:`未检出`,type:`line`,smooth:!0,symbolSize:6,data:t.map(e=>e.clears),lineStyle:{color:Pa,width:2},itemStyle:{color:Pa}},{name:`预警`,type:`line`,smooth:!0,symbolSize:6,data:t.map(e=>e.alerts),lineStyle:{color:Fa,width:2},itemStyle:{color:Fa}}]}}function ro(e){return String(e||``).replace(`蓟划-2026-`,`蓟划-`)}function io(e,t){let n=Array.isArray(t)?t:[t];return(e||[]).filter(e=>n.includes(e.stage)).reduce((e,t)=>e+Y(t.birds),0)}function ao(){let e=qa(),t=Ja(!e),n=Ra.map(e=>`
    <div class="kpi ${e.danger?`is-alert`:``}" data-kpi="${e.key}">
      <b class="dig" data-kpi-n="${e.key}">0</b>
      <span>${e.label}</span>
      <small data-kpi-sub="${e.key}"></small>
    </div>`).join(``),r=Ca.map(e=>`
    <li class="station" data-st="${e.stage}">
      <div class="st-head">
        ${Xa(e.stage)}
        <div class="st-copy">
          <b>${e.label}</b>
          <em class="dig" data-st-n="${e.stage}">0</em>
        </div>
      </div>
      <div class="st-pills" data-pills="${e.stage}"></div>
    </li>`).join(``),i=Ea.map(e=>`
    <li class="path-node" data-scene="${e.id}">
      <i class="path-ico">${Za(e.id)}</i>
      <span>${e.label}</span>
      <b class="path-metric dig" data-path-metric>—</b>
      <em data-path-st>待执行</em>
    </li>`).join(``);return`
    <div class="wall${e?` is-legacy`:``}" data-wall data-pass="" data-view="${e?`classic`:`current`}">
      <div class="wall-board" data-board>
        <div class="wall-scan" aria-hidden="true"></div>
        <div class="wall-grid" aria-hidden="true"></div>
        ${ea(e?{}:{embedded:!0})}
        ${e?`
        <header class="wall-hd">
          <div class="hd-wing hd-left">
            <span class="hd-live"><i></i>LIVE</span>
            <span class="hd-sys">FLEET QC / TRACE COMMAND</span>
          </div>
          <div class="hd-title">
            <p class="hd-kicker">FOOD SAFETY · LIVESTOCK TRACEABILITY</p>
            <h1>替抗蓟划 全链条质控与溯源指挥舱</h1>
          </div>
          <div class="hd-wing hd-right">
            <time class="hd-clock dig" data-clock></time>
            <div class="hd-meta">
              <span class="hd-stamp" data-stamp>体系</span>
              <a class="hd-view-switch" href="${q(t)}">新版指挥舱</a>
              <button type="button" class="hd-fs" data-fs title="进入全屏">全屏</button>
            </div>
          </div>
          <div class="hd-kpis">${n}</div>
        </header>
        `:`
        <header class="wall-hd">
          <div class="hd-brand">
            <img src="/evidence/thistle.jpg" alt="大蓟花">
            <div>
              <p>以东方草本 · 守护国人餐桌</p>
              <h1>替抗蓟划 <span>全链条质控与溯源指挥舱</span></h1>
            </div>
          </div>
          <div class="hd-trust" aria-label="系统运行状态">
            <span>数据安全</span>
            <span>隐私可控</span>
            <span>证据可核验</span>
          </div>
          <div class="hd-actions">
            <time class="hd-clock dig" data-clock></time>
            <span class="hd-stamp" data-stamp>体系</span>
            <a class="hd-view-switch" href="${q(t)}">经典可视化</a>
            <button type="button" class="hd-fs" data-fs title="进入全屏">全屏</button>
            <button type="button" class="hd-assess" data-assess>研判当前批次</button>
          </div>
          <div class="hd-kpis">${n}</div>
        </header>
        `}

        <aside class="wall-col wall-left">
          <div class="dv-box queue-box">
            ${X()}
            <div class="dv-hd"><i></i><h2>批次队列</h2><span>FLEET</span></div>
            <div class="queue-view">
              <ol class="queue" data-queue></ol>
            </div>
          </div>
          <div class="dv-box env-strip">
            ${X()}
            <div class="dv-hd"><i></i><h2>鸡舍实况</h2><span>HOUSE</span></div>
            <ol class="env-nums" data-house-env></ol>
            <div class="cam-bay" aria-label="鸡舍影像档案">
              <article class="cam">
                <div class="cam-view">
                  <img src="./evidence/house.jpg" alt="鸡舍监控">
                  <i class="cam-scan" aria-hidden="true"></i>
                  <span class="cam-rec"><i></i>REC</span>
                  <span class="cam-id">CAM-01 · 鸡舍</span>
                  <time class="cam-ts dig" data-cam-ts></time>
                </div>
              </article>
              <article class="cam">
                <div class="cam-view">
                  <img src="./evidence/flock.jpg" alt="鸡群监控">
                  <i class="cam-scan" aria-hidden="true"></i>
                  <span class="cam-rec"><i></i>REC</span>
                  <span class="cam-id">CAM-02 · 鸡群</span>
                  <time class="cam-ts dig" data-cam-ts></time>
                </div>
              </article>
            </div>
            <p class="cam-note">视频通道未接入 · 当前显示本地档案图像</p>
          </div>
          <div class="dv-box spot-box">
            ${X()}
            <div class="dv-hd"><i></i><h2>焦点档案</h2><span>SPOT</span></div>
            <div class="spot-card" data-spot-card></div>
          </div>
        </aside>

        <section class="wall-mid">
          <div class="dv-box conveyor-box">
            ${X()}
            <div class="dv-hd">
              <i></i><h2>全链条传送</h2>
              <span>CONVEYOR</span>
            </div>
            <div class="callout" data-callout></div>
            <div class="belt">
              <div class="belt-track" aria-hidden="true">
                <i class="belt-rail"></i>
                <i class="belt-flow"></i>
                <i class="belt-flow is-2"></i>
              </div>
              <ol class="stations">${r}</ol>
            </div>
          </div>
          ${e?`
          <div class="dv-box process-box" data-lab-layer>
            ${X()}
            <div class="dv-hd"><i></i><h2>检测过程</h2><span>PROCESS</span></div>
            ${Hr()}
          </div>
          `:``}
          <div class="dv-box path-box">
            ${X()}
            <div class="dv-hd"><i></i><h2>${e?`焦点路径`:`从源头到餐桌 · 七步全链条溯源`}</h2><span data-path-tag>从饲料到上市</span></div>
            <div class="path-flow">
              <div class="path-rail" aria-hidden="true"><i data-rail></i></div>
              <ol class="path-nodes">${i}</ol>
            </div>
          </div>
          ${e?``:`
          <div class="stage-evidence-grid">
            <article class="dv-box stage-farm-card">
              ${X()}
              <div class="dv-hd"><i></i><h2>养殖现场</h2><span>FARM</span></div>
              <img src="/evidence/flock.jpg" alt="焦点批次鸡群档案图像">
              <p data-stage-farm-summary>正在读取焦点批次档案</p>
              <dl>
                <div><dt>品种</dt><dd data-stage-breed>—</dd></div>
                <div><dt>饲喂</dt><dd data-stage-feed>—</dd></div>
              </dl>
            </article>
            <div class="dv-box process-box" data-lab-layer>
              ${X()}
              <div class="dv-hd"><i></i><h2>检测过程</h2><span>PROCESS</span></div>
              ${Hr()}
            </div>
            <article class="dv-box stage-evidence-card">
              ${X()}
              <div class="dv-hd"><i></i><h2>关键证据</h2><span>EVIDENCE</span></div>
              <nav aria-label="焦点批次关键证据">
                <a href="#/screen"><img src="/evidence/lab.jpg" alt=""><b>安全检测记录</b><span data-stage-screen-evidence>等待记录</span></a>
                <a href="#/farm"><img src="/evidence/flock.jpg" alt=""><b>养殖过程记录</b><span data-stage-farm-evidence>等待记录</span></a>
                <a href="#/report"><img src="/stamp-qualified.png" alt=""><b>产品合规证明</b><span data-stage-report-evidence>等待记录</span></a>
                <a href="#/qr"><img src="/evidence/thistle.jpg" alt=""><b>追溯码核验</b><span data-stage-trace-evidence>等待记录</span></a>
              </nav>
            </article>
          </div>
          `}
        </section>

        ${e?`<aside class="wall-col wall-right">
          <div class="dv-box rate-box">
            ${X()}
            <div class="dv-hd"><i></i><h2>氟苯尼考未检出率</h2><span>FLEET</span></div>
            <div class="rate-row">
              <div class="chart chart-rate" data-chart="rate"></div>
              <dl class="kv kv-rate" data-rate-kv></dl>
            </div>
          </div>
          <div class="dv-box chart-box">
            ${X()}
            <div class="dv-hd"><i></i><h2>焦点 vs 体系</h2><span>COMPARE</span></div>
            <p class="chart-cap">料肉比 / 死淘率</p>
            <div class="chart chart-compare" data-chart="compare"></div>
          </div>
          <div class="dv-box inflam-box">
            ${X()}
            <div class="dv-hd"><i></i><h2>炎症对照</h2><span>SPOT vs CTRL</span></div>
            <div class="chart chart-inflam" data-chart="inflam"></div>
          </div>
          <div class="right-split">
            <div class="dv-box">
              ${X()}
              <div class="dv-hd"><i></i><h2>四维</h2><span>RADAR</span></div>
              <div class="chart chart-radar" data-chart="radar"></div>
            </div>
            <div class="dv-box">
              ${X()}
              <div class="dv-hd"><i></i><h2>近 7 节点</h2><span data-trend-tag>近七日筛查</span></div>
              <div class="chart chart-trend" data-chart="trend"></div>
            </div>
          </div>
        </aside>`:``}

      </div>
    </div>
  `}async function oo(e){lo(),G=e,Ua=``,document.title=`替抗蓟划 全链条质控与溯源指挥舱`,fo(),qa()&&(Wa||=await gr(()=>import(`./echarts-cmU3K_TN.js`),[],import.meta.url),vo()),_o(),e.querySelector(`[data-fs]`)?.addEventListener(`click`,go),e.querySelector(`[data-assess]`)?.addEventListener(`click`,ho),na(e,{batchId:Ke(),embedded:!qa()}),window.addEventListener(`resize`,uo),Ba=window.setInterval(_o,1e3),await yo(),za=window.setInterval(yo,ka)}function so(){Ua=``,yo()}function co(){lo()}function lo(){ta(),po(),za&&=(clearInterval(za),0),Ba&&=(clearInterval(Ba),0),window.removeEventListener(`resize`,uo),Object.keys(K).forEach(e=>{K[e]?.dispose(),K[e]=null}),G=null,Ua=``}function uo(){fo(),Object.values(K).forEach(e=>e?.resize()),G&&So(G)}function fo(){let e=G?.querySelector(`[data-board]`);if(e){if(qa()){let t=Math.min(window.innerWidth/Aa,window.innerHeight/ja),n=(window.innerWidth-Aa*t)/2,r=(window.innerHeight-ja*t)/2;e.style.removeProperty(`--stage-height`),e.style.transform=`translate(${n}px, ${r}px) scale(${t})`;return}e.style.transform=``,e.style.setProperty(`--stage-height`,`${window.innerHeight}px`)}}function po(){Va&&=(clearInterval(Va),0),Ha=0}function mo(e,t){if(po(),e.style.transition=`none`,e.style.transform=`translate3d(0, 0, 0)`,Ka()||t<2)return;let n=e.querySelector(`.q-row`),r=e.parentElement;if(!n||!r)return;let i=n.offsetHeight;!i||t*i<=r.clientHeight+1||(Va=window.setInterval(()=>{if(!e.isConnected){po();return}let n=e.querySelector(`.q-row`)?.offsetHeight||i;Ha+=1,e.style.transition=`transform 420ms cubic-bezier(0.22, 1, 0.36, 1)`,e.style.transform=`translate3d(0, ${-Ha*n}px, 0)`,Ha>=t&&window.setTimeout(()=>{e.isConnected&&(e.style.transition=`none`,e.style.transform=`translate3d(0, 0, 0)`,Ha=0)},440)},2e3))}function ho(){(G?.querySelector(`.djtk-human.is-embedded [data-primary-query]`))?.click()}function go(){document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.()}function _o(){let e=Ya(),t=G?.querySelector(`[data-clock]`);t&&(t.textContent=e);let n=e.slice(-8);G?.querySelectorAll(`[data-cam-ts]`).forEach(e=>{e.textContent=n})}function vo(){G&&([`compare`,`rate`,`inflam`,`radar`,`trend`].forEach(e=>{let t=G.querySelector(`[data-chart="${e}"]`);t&&(K[e]?.dispose(),K[e]=Wa.init(t,null,{renderer:`canvas`}))}),requestAnimationFrame(()=>{Object.values(K).forEach(e=>e?.resize())}),K.compare?.setOption($a({categories:[`料肉比`,`死淘率`],a:[0,0],b:[0,0],aName:`焦点`,bName:`体系均值`})),K.rate?.setOption(to(0)),K.inflam?.setOption($a({categories:[`IL-1β`,`IL-6`,`TNF-α`,`CRP`],a:[0,0,0,0],b:[0,0,0,0],aName:`焦点`,bName:`对照`})),K.radar?.setOption(eo([])),K.trend?.setOption(no({days:[]})))}async function yo(){if(G)try{let e=await j(`/api/public/command`,{silent:!0});Co(G,e)}catch{let e=G.querySelector(`[data-callout]`);e&&!e.textContent&&(e.textContent=`指挥舱还没接到体系数据。`)}}function bo(e,t){let n=G?.querySelector(`[data-kpi-n="${e}"]`);if(!n)return;let r=Ga[e]||0;if(Ga[e]=t,r===t||Ka()){n.textContent=String(t);return}let i=performance.now(),a=e=>{if(!G)return;let o=Math.min(1,(e-i)/640),s=1-(1-o)**3;n.textContent=String(Math.round(r+(t-r)*s)),o<1&&requestAnimationFrame(a)};requestAnimationFrame(a)}function xo(e){let t=e?.nodes||[],n=t.length||7,r=t.findIndex(e=>e.active&&!e.done);if(r>=0)return(r+.5)/n;let i=t.reduce((e,t,n)=>t.done?n:e,-1);return i<0?0:i===n-1?1:(i+1)/n}function So(e){let t=e.querySelector?.(`[data-wall]`)||e,n=t.querySelector?.(`.path-rail`),r=t.querySelector?.(`[data-rail]`),i=[...t.querySelectorAll?.(`.path-node`)||[]];if(!n||!r||!i.length)return;let a=n.getBoundingClientRect(),o=a.width;if(!o)return;let s=i.find(e=>e.classList.contains(`is-on`)&&!e.classList.contains(`is-done`)),c=[...i].reverse().find(e=>e.classList.contains(`is-done`)),l=0;if(s){let e=s.getBoundingClientRect();l=e.left+e.width/2-a.left}else if(c){let e=c.getBoundingClientRect();l=c===i[i.length-1]?o:e.right-a.left}let u=Math.max(0,Math.min(1,l/o));r.style.transition=`none`,r.style.transform=`scaleX(${u})`,t.style?.setProperty(`--path-t`,String(u)),requestAnimationFrame(()=>{r.style.transition=``})}function Co(e,t){let n=e.querySelector(`[data-wall]`);if(!n)return;let r=[t.kpis?.inFarm,t.kpis?.inLab,t.kpis?.certified,t.kpis?.alerts,t.kpis?.onMarket,(t.batches||[]).map(e=>`${e.batchId}:${e.stage}:${e.result}`).join(`|`),t.spotlight?.verdict?.headline,t.spotlight?.report?.no,t.spotlight?.trace?.verifyId,t.spotlight?.seal?.status,t.spotlight?.seal?.fingerprint,t.seal?.status,t.seal?.fingerprint,t.detect?.sampleId,t.detect?.qualitative,t.detect?.result,t.houseEnv?.temp,t.houseEnv?.humidity,t.houseEnv?.nh3,t.houseEnv?.co2].join(`~`);if(r===Ua)return;Ua=r;let i=!!t.spotlight?.verdict?.pass;n.dataset.pass=i?`1`:`0`,n.style.setProperty(`--path-t`,String(xo(t.spotlight)));let a=n.querySelector(`[data-stamp]`);a&&(a.textContent=`${(t.batches||[]).length} 批在链`,a.classList.add(`is-ok`));let o=t.kpis||{};Ra.forEach(e=>{bo(e.key,Y(o[e.key]));let r=n.querySelector(`[data-kpi-sub="${e.key}"]`);if(!r)return;if(e.key===`alerts`){r.textContent=o.alertNote||``;return}if(e.key===`inLab`){r.textContent=o.inLabBirds?`${o.inLabBirds} 羽`:``;return}let i=io(t.funnel,e.funnel);r.textContent=i?`${i} 羽`:``});let s=n.querySelector(`[data-house-env]`);s&&(s.innerHTML=C(t.houseEnv||t.spotlight?.farm?.houseEnv,new Date,{listed:!!t.listed||!!(t.spotlight?.report?.generated&&t.spotlight?.trace?.generated)}).map(e=>`
      <li class="${e.ok?`ok`:`warn`}">
        <span>${q(e.label)}</span>
        <b class="dig">${q(J(e.value))}</b>
        <em>${q(e.unit)}</em>
      </li>`).join(``));let c=n.querySelector(`[data-lab-dock]`);if(c){let e=document.createElement(`div`);e.innerHTML=Hr(t.detect||{}).trim();let n=e.firstElementChild;n&&c.replaceWith(n)}let l=[...Ca.map(e=>e.stage),`alert`],u=[...t.batches||[]].sort((e,t)=>{if(e.spotlight!==t.spotlight)return e.spotlight?-1:1;let n=l.indexOf(e.stage),r=l.indexOf(t.stage);return n===r?e.batchId<t.batchId?1:-1:n-r}),d=n.querySelector(`[data-queue]`);if(d){let e=u.map(e=>`
      <li class="q-row is-${q(e.stage)} ${e.spotlight?`is-spot`:``} ${e.alert?`is-alert`:``}">
        <i class="q-dot"></i>
        <div class="q-main">
          <b>${q(e.batchId)}</b>
          <span>${q(e.count)}羽 · ${q(e.house||e.base)} · ${q(e.result)}</span>
        </div>
        <em>${q(Ta(e.stage))}</em>
      </li>`).join(``);if(qa()){let t=u.length>1?e+e:e;d.innerHTML!==t&&(d.innerHTML=t,mo(d,u.length))}else d.innerHTML!==e&&(d.innerHTML=e)}Ca.forEach(e=>{let t=n.querySelector(`[data-st-n="${e.stage}"]`),r=n.querySelector(`[data-pills="${e.stage}"]`),i=u.filter(t=>t.station===e.stage);t&&(t.textContent=String(i.length)),r&&(r.innerHTML=i.map(e=>`<article class="${[`pill`,`is-${e.stage}`,e.spotlight?`is-spot`:``,e.alert?`is-alert`:``].filter(Boolean).join(` `)}" title="${q(e.batchId)} ${q(e.result)}">
        <b>${q(ro(e.batchId))}</b>
        <em>${q(e.count)}羽</em>
      </article>`).join(``))});let f=t.spotlight||{},p=f.farm||{},m=_e({farm:{additive:p.additive,medLog:p.medLog||[]},screen:f.screen||{},eval:f.eval||{}}),h=n.querySelector(`[data-callout]`);if(h){let e=m.slice(-3);h.innerHTML=`
      <div class="co-summary">
        <p class="co-kicker">${q(f.batchId||t.spotlightId||`焦点批次`)}</p>
        <p class="co-base">${q(p.name||`基地记录待完善`)}</p>
        <dl class="co-meta">
          <div><dt>品种</dt><dd>${q(J(p.breed))}</dd></div>
          <div><dt>出栏日期</dt><dd>${q(J(p.plannedSlaughter))}</dd></div>
          <div><dt>出栏数量</dt><dd>${q(p.count!=null&&p.count!==``?`${p.count} 羽`:`—`)}</dd></div>
        </dl>
      </div>
      <div class="co-verdict">
        <h3>${q(f.verdict?.headline||`—`)}</h3>
        <p class="co-why">${q(f.verdict?.why||``)}</p>
      </div>
      <ul class="co-facts">${e.map(e=>`<li class="${e.wait?`wait`:e.ok?`ok`:`bad`}">${q(e.text)}</li>`).join(``)}</ul>`}let g=(e,t)=>{let r=n.querySelector(e);r&&(r.textContent=t)};g(`[data-stage-farm-summary]`,`${p.name||`基地记录待完善`} · ${p.count!=null&&p.count!==``?`${p.count} 羽`:`数量待录入`}`),g(`[data-stage-breed]`,J(p.breed)),g(`[data-stage-feed]`,J(p.dose||p.additive)),g(`[data-stage-screen-evidence]`,`${f.screen?.target||`安全检测`} · ${f.screen?.result||f.screen?.qualitative||`待检测`}`),g(`[data-stage-farm-evidence]`,`饲用抗生素 · ${p.feedAntibiotic||`记录待完善`}`),g(`[data-stage-report-evidence]`,f.report?.generated?f.report.no||`已出证`:`尚未出证`),g(`[data-stage-trace-evidence]`,f.trace?.generated?f.trace.verifyId||`已出码`:`尚未出码`);let _=n.querySelector(`[data-spot-card]`);if(_){let e=[[`批次`,f.batchId],[`基地`,p.name],[`鸡舍`,u.find(e=>e.spotlight)?.house],[`羽数`,p.count],[`日粮`,p.feedBrand],[`大蓟`,p.dose||p.additive],[`料肉比`,p.fcr],[`死淘 %`,p.mortality]],n=f.seal||t.seal||{},r=n.status===`对不上`||n.status===`链断裂`||n.okLive===!1,a=n.headline||(r?`对不上，有人改过`:`封存完整`),o=n.fingerprint||``;_.innerHTML=`
      ${i?`<i class="spot-seal" aria-hidden="true">${Qn({variant:`pass`})}</i>`:``}
      <span class="seal-chip ${r?`is-bad`:`is-ok`}" title="${q(jn)}">
        <b>${q(a)}</b>
        ${o?`<span>指纹 ${q(o)}</span>`:``}
      </span>
      <p class="spot-head ${i?`is-ok`:`is-hold`}">${q(f.verdict?.headline||``)}</p>
      <dl class="kv">${e.map(([e,t])=>`<div><dt>${q(e)}</dt><dd class="dig">${q(J(t))}</dd></div>`).join(``)}</dl>`}Ea.forEach(e=>{let t=n.querySelector(`[data-scene="${e.id}"]`);if(!t)return;let r=(f.nodes||[]).find(t=>t.id===e.id),i=r?r.done:!!f.scenes?.[e.id],a=r?r.active:f.active===e.id;t.classList.toggle(`is-done`,i),t.classList.toggle(`is-on`,a);let o=t.querySelector(`[data-path-st]`);o&&(o.textContent=r?.status||(i?`已完成`:a?`进行中`:`待执行`));let s=t.querySelector(`[data-path-metric]`);s&&(s.textContent=r?.metric||`—`)}),So(n),requestAnimationFrame(()=>So(n));let v=n.querySelector(`[data-rate-kv]`);if(v){let e=t.detect||{};v.innerHTML=[[`已筛`,e.screened],[`未检出`,e.cleared],[`阳性`,e.positive],[`在栏羽`,o.birdsLive]].map(([e,t])=>`<div><dt>${q(e)}</dt><dd class="dig">${q(J(t))}</dd></div>`).join(``)+`<p class="kv-note">还在场上的鸡（在养+在检）</p>`}let y=n.querySelector(`[data-path-tag]`);y&&(y.textContent=`${f.batchId||t.spotlightId||``} · 从饲料到上市`);let b=n.querySelector(`[data-trend-tag]`);b&&(b.textContent=t.trend?.label||`近七日筛查`);let x=t.compare||{};K.compare?.setOption($a({categories:[`料肉比`,`死淘率`],a:[Y(x.fcr?.spotlight),Y(x.mortality?.spotlight)],b:[Y(x.fcr?.program),Y(x.mortality?.program)],aName:`焦点`,bName:`体系均值`})),K.rate?.setOption(to(o.detectRate));let S=f.eval||{};K.inflam?.setOption($a({categories:[`IL-1β`,`IL-6`,`TNF-α`,`CRP`],a:[Y(S.IL1b),Y(S.IL6),Y(S.TNFa),Y(S.CRP)],b:[Y(S.IL1bCtrl),Y(S.IL6Ctrl),Y(S.TNFaCtrl),Y(S.CRPCtrl)],aName:`焦点`,bName:`对照`})),K.radar?.setOption(eo(f.rings||[])),K.trend?.setOption(no(t.trend)),requestAnimationFrame(()=>{Object.values(K).forEach(e=>e?.resize())})}var wo=s({bind:()=>Do,meta:()=>To,render:()=>Eo}),To={id:`batches`,title:`选择批次`};function Eo(){return`
    <div class="page-head">
      <h2>选择批次</h2>
      ${F(`create`)?`<button type="button" class="btn gold" data-action="new-batch">新建批次</button>`:``}
    </div>
    <div class="card story-lead">登录完成后先选定批次，再进入产品信息。可点列表或手工输入批次号。</div>
    <div class="card">
      <h3>在库批次</h3>
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>批次</th><th>产品</th><th>基地</th><th class="num">羽数</th><th></th></tr></thead>
          <tbody data-batch-list>
            <tr><td colspan="5" class="sub">正在读取…</td></tr>
          </tbody>
        </table>
      </div>
    </div>
    <div class="card mt-14">
      <h3>输入批次号</h3>
      <form class="form two" data-batch-form>
        <div class="field span2">
          <label for="batch-typed">批次号</label>
          <input id="batch-typed" name="batchId" value="${H(Ke())}" placeholder="例如 蓟划-2026-0812" required>
        </div>
        <div class="field">
          <button type="submit" class="btn gold">确认打开</button>
        </div>
        <p class="login-error" data-batch-error hidden></p>
      </form>
    </div>
  `}async function Do(e){let t=e.querySelector(`[data-batch-list]`),n=e.querySelector(`[data-batch-form]`),r=e.querySelector(`[data-batch-error]`),i=Ke();async function a(e){let t=String(e||``).trim();if(t){r&&(r.hidden=!0);try{await $e(t),location.hash=`#/dashboard`}catch(e){r&&(r.textContent=e.message||`没有这个批次。`,r.hidden=!1)}}}if(t){try{let e=await et();t.innerHTML=e.length?e.map(e=>`
          <tr class="${e.batchId===i?`is-current`:``}">
            <td><code>${H(e.batchId)}</code></td>
            <td>${H(e.productName||``)}</td>
            <td>${H(e.farmName||``)}</td>
            <td class="num">${e.count==null||e.count===``?`—`:H(e.count)}</td>
            <td><button type="button" class="btn line" data-open-batch="${H(e.batchId)}">打开</button></td>
          </tr>
        `).join(``):`<tr><td colspan="5" class="sub">库中暂无批次</td></tr>`}catch(e){t.innerHTML=`<tr><td colspan="5" class="sub">${H(e.message||`读取失败`)}</td></tr>`}t.querySelectorAll(`[data-open-batch]`).forEach(e=>{e.addEventListener(`click`,()=>a(e.dataset.openBatch))})}n&&n.addEventListener(`submit`,e=>{e.preventDefault();let t=new FormData(n);a(String(t.get(`batchId`)||``))});let o=e.querySelector(`[data-action="new-batch"]`);o&&F(`create`)&&o.addEventListener(`click`,async()=>{r&&(r.hidden=!0),o.classList.add(`is-busy`),o.disabled=!0;try{await $e((await tt()).batchId),location.hash=`#/dashboard`}catch(e){r&&(r.textContent=e.message||`不能新建批次。`,r.hidden=!1)}finally{o.classList.remove(`is-busy`),o.disabled=!1}})}var Oo=s({bind:()=>jo,meta:()=>ko,render:()=>Ao}),ko={id:`customs`,title:`海关中心政务公开数据平台`};function Ao(e={}){let t=de(e),n=D(e),r=A(e),i=!!(e.report?.generated&&e.report?.no),a=!!(e.trace?.generated&&e.trace?.verifyId),o=i&&a,s=[{href:`#/farm`,title:`养殖记录`,detail:t?`饲用抗生素未使用`:`用药记录待复核`,state:t?`已核验`:`待复核`,tone:t?`ok`:`hold`},{href:`#/screen`,title:`安全检测`,detail:n===`clear`?`氟苯尼考未检出`:n===`fail`?`检测结果异常，需复核`:`检测结果待录入`,state:n===`clear`?`已通过`:n===`fail`?`异常`:`待检测`,tone:n===`clear`?`ok`:n===`fail`?`bad`:`hold`},{href:`#/eval`,title:`健康评价`,detail:r===`clear`?`炎症指标低于对照`:r===`fail`?`炎症指标未达标`:`健康指标待录入`,state:r===`clear`?`已通过`:r===`fail`?`异常`:`待评价`,tone:r===`clear`?`ok`:r===`fail`?`bad`:`hold`},{href:o?`#/qr`:`#/report`,title:`报告与追溯`,detail:o?`${e.report.no} · ${e.trace.verifyId}`:i?`${e.report.no} · 追溯码待生成`:`检测报告与追溯码待生成`,state:o?`已出证`:i?`待出码`:`待出证`,tone:o?`ok`:`hold`}],c=s.filter(e=>e.tone===`ok`).length;return`
    <div class="page-head">
      <div>
        <p class="eyebrow">CUSTOMS PUBLIC DATA</p>
        <h2>海关中心政务公开数据平台</h2>
      </div>
      <div class="page-head-actions">
        <a class="btn" href="#/stage">返回指挥舱</a>
        <a class="btn gold" href="https://online.customs.gov.cn/" target="_blank" rel="noopener noreferrer">访问海关官方平台 ↗</a>
      </div>
    </div>
    ${V(`eval`)}
    <div class="card story-lead">
      <strong>公开风险信息驱动检测，批次原始证据形成结论</strong>
      联网时可访问 online.customs.gov.cn 核对公开信息，本地保留最近一次核验数据；网络波动不影响已载入风险排查与批次证据核验。
    </div>
    <div class="health-board mt-14 customs-risk-board">
      <section class="card customs-risk-card">
        <div class="customs-risk-head">
          <div>
            <p class="qr-kicker">实验前风险预警</p>
            <h3>出口鸡肉氟苯尼考残留风险</h3>
          </div>
          <span class="status-badge pending">已进入排查</span>
        </div>
        <p class="sub">某海关中心拦截一批出口鸡肉，兽药残留氟苯尼考超标，请对我基地鸡肉进行风险排查。</p>
        <dl class="customs-risk-facts">
          <div><dt>公开数据来源</dt><dd><a href="https://online.customs.gov.cn/" target="_blank" rel="noopener noreferrer">online.customs.gov.cn ↗</a></dd></div>
          <div><dt>风险对象</dt><dd>出口鸡肉</dd></div>
          <div><dt>重点指标</dt><dd>氟苯尼考兽药残留</dd></div>
          <div><dt>处置方式</dt><dd>联动焦点批次安全检测</dd></div>
        </dl>
      </section>
      <section class="card customs-strategy-card">
        <p class="qr-kicker">数据接入策略</p>
        <h3>在线更新，本地保留</h3>
        <p class="sub">比赛现场优先读取已审核的公开信息；联网条件具备时更新风险数据，网络不可用时继续使用最近一次本地核验记录。</p>
        <ul class="plain-facts">
          <li class="ok">不依赖现场网络完成风险排查</li>
          <li class="ok">不展示未经核验的实时信息</li>
          <li class="ok">不以风险信息替代批次检测结论</li>
        </ul>
      </section>
      <section class="card customs-evidence-card">
        <div class="customs-evidence-head">
          <div>
            <p class="qr-kicker">证据闭环</p>
            <h3>风险触发排查，批次证据决定放行</h3>
          </div>
          <span class="customs-evidence-summary is-${c===s.length?`ok`:`hold`}">${c}/4 已核验</span>
        </div>
        <p class="sub customs-evidence-intro">每项结论都能回到当前批次原始记录，点击节点可直接复核。</p>
        <ol class="customs-evidence-chain" aria-label="当前批次证据核验链路">
          ${s.map((e,t)=>`
            <li class="customs-evidence-step is-${e.tone}">
              <a href="${e.href}" aria-label="打开${e.title}：${Mo(e.detail)}">
                <span class="customs-evidence-index" aria-hidden="true">${String(t+1).padStart(2,`0`)}</span>
                <span class="customs-evidence-copy">
                  <b class="customs-evidence-step-title">${e.title}</b>
                  <small>${Mo(e.detail)}</small>
                </span>
                <span class="customs-evidence-state">${e.state}</span>
                <span class="customs-evidence-arrow" aria-hidden="true">→</span>
              </a>
            </li>
          `).join(``)}
        </ol>
      </section>
    </div>
  `}function jo(){}function Mo(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`)}var No={dashboard:tr,farm:_r,screen:Ur,eval:ia,report:ga,qr:zn,consumer:ba,trace:ba,stage:Da,wall:Da,batches:wo,customs:Oo,batch:tr,overview:tr,home:tr},Po={batch:`dashboard`,overview:`dashboard`,home:`dashboard`,trace:`consumer`,wall:`stage`},Fo={farm:`farm`,screen:`screen`,eval:`eval`,report:`trace`,qr:`trace`,consumer:`trace`,customs:`eval`};function Io(){let e=decodeURIComponent((location.hash||`#/dashboard`).replace(/^#/,``)).split(`/`).filter(Boolean),t=e[0]||`dashboard`,n=No[Po[t]||t]||No[t]||tr,r=Fo[n.meta.id],i=sessionStorage.getItem(`tihua-role`)||`farm`,a=r||i;return r&&sessionStorage.setItem(`tihua-role`,r),{id:n.meta.id,title:n.meta.title,role:a,batchFromUrl:t===`trace`||t===`stage`||t===`wall`?e.slice(1).join(`/`):``,page:n}}function Lo(){return`
    <div class="login-page">
      <div class="login-card">
        <div class="login-brand">
          <div class="brand-mark">${vt}</div>
          <div>
            <h1>替抗蓟划</h1>
            <p>减抗鸡肉 · 全链条质控</p>
          </div>
        </div>
        <p class="login-lead">工作人员登录后选择批次，查看并维护本岗数据。</p>
        <form class="login-form" data-login>
          <div class="field">
            <label for="login-user">用户名</label>
            <input id="login-user" name="username" autocomplete="username" required>
          </div>
          <div class="field">
            <label for="login-pass">密码</label>
            <input id="login-pass" name="password" type="password" autocomplete="current-password" required>
          </div>
          <p class="login-error" data-login-error hidden></p>
          <button type="submit" class="btn gold">进入</button>
        </form>
        <p class="login-hint">买家扫码不用登录。工作账号向管理员领取，默认口令须更换。</p>
      </div>
    </div>
  `}function Ro(e,t){let n=e.querySelector(`[data-login]`),r=e.querySelector(`[data-login-error]`),i=n?.querySelector(`button[type="submit"]`);n&&n.addEventListener(`submit`,async e=>{e.preventDefault();let a=new FormData(n),o=String(a.get(`username`)||``).trim(),s=String(a.get(`password`)||``);r.hidden=!0,n.querySelectorAll(`input`).forEach(e=>e.classList.remove(`is-error`)),i&&(i.classList.add(`is-busy`),i.disabled=!0);try{await Me(o,s),location.hash=`#/batches`,t?.()}catch(e){r.textContent=e.message||`登录失败。`,r.hidden=!1,n.querySelectorAll(`input`).forEach(e=>e.classList.add(`is-error`))}finally{i&&(i.classList.remove(`is-busy`),i.disabled=!1)}})}var Z=document.getElementById(`app`),zo=!1,Bo=!1,Vo=!1,Q=``,$=``,Ho=null;function Uo(){return window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}function Wo(e){return new Promise(t=>setTimeout(t,e))}function Go(e){let t=()=>e.classList.remove(`page-enter`,`page-leave`,`is-animating`);e.addEventListener(`animationend`,t,{once:!0}),setTimeout(t,400)}async function Ko(e,t){let n=Z.querySelector(`#page`);if(!n)return;let r=Uo();t&&!r&&$&&!Bo&&(n.classList.add(`page-leave`,`is-animating`),await Wo(120),n.classList.remove(`page-leave`)),n.innerHTML=e,t&&!r?(n.classList.add(`page-enter`,`is-animating`),Go(n)):t&&r&&(n.classList.add(`page-enter`),Go(n))}function qo(){Ho?.unbind?.(),Ho=null}function Jo(){qo(),Vo=!1,Q=``,$=``,qe(``),location.hash=`#/dashboard`,Xo()}async function Yo(e,t){Ho?.unbind?.(),Ho=e.page;let n=R(),r=e.page.render(n,{publicView:!1});if(Q!==`staff`){Z.innerHTML=Wt(n,e,r),Xt(Z,Jo),Q=`staff`,qt(Z,n,e);let i=Z.querySelector(`#page`);i&&t&&(i.classList.add(`page-enter`,`is-animating`),Go(i))}else qt(Z,n,e),await Ko(r,t);let i=Z.querySelector(`#page`);e.page.bind&&await e.page.bind(i,n),$=e.id}async function Xo(){if(zo){Bo=!0;return}zo=!0;try{do{Bo=!1;let e=Io(),t=e.id===`stage`,n=e.id===`batches`,r=e.id===`consumer`||!!e.batchFromUrl,i=Ae(),a=$===e.id&&Q!==``,o=Ke();if(Q===`stage`&&!t&&co(),t){qo(),Q===`stage`?so(e):(Z.innerHTML=ao(),await oo(Z,e),Q=`stage`),$=e.id;continue}if(!i&&!r){qo(),Vo=!1,Q!==`login`&&(Z.innerHTML=Lo(),Ro(Z,()=>{Vo=!1,Xo()}),Q=`login`,$=`login`);continue}if(!i&&r){qo();let t=e.batchFromUrl||R().batchId,n;try{await nt(t),n=e.page.render(R(),{publicView:!0})}catch(e){n=Zo(t,e)}if(Q!==`public`){Z.innerHTML=Gt(n),Q=`public`;let e=Z.querySelector(`#page`);e&&!a&&(e.classList.add(`page-enter`,`is-animating`),Go(e))}else await Ko(n,!a);$=e.id;continue}if(!(i&&!n&&!o&&(location.hash!==`#/batches`&&(location.hash=`#/batches`),!n))){if(!Vo&&!n){Q!==`staff`&&(Z.innerHTML=Wt(R(),e,Kt()),Xt(Z,Jo),Q=`staff`,qt(Z,R(),e));try{await $e(o),Vo=!0}catch{if(Vo=!1,location.hash!==`#/batches`){location.hash=`#/batches`;continue}}}if(n){await Yo(e,!a||Q!==`staff`);continue}Vo&&(new URLSearchParams(location.search).has(`ready`)&&(F(`report`)&&!R().report.generated&&await it(!1),F(`trace`)&&!R().trace.generated&&await at(!1)),await Yo(e,!a||Q!==`staff`))}}while(Bo)}finally{zo=!1}}function Zo(e,t){return`
    <div class="card empty" role="alert">
      <h2>${t?.status===404?`没有找到这个追溯批次`:`追溯信息暂时无法读取`}</h2>
      <p>批次 ${(e=>String(e||``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`))(e||`—`)}</p>
      <p class="sub">为避免误导，系统不会用预置内容替代查询结果。请检查批次号或本机服务后重试。</p>
    </div>
  `}window.addEventListener(`hashchange`,Xo),st(Xo),window.addEventListener(`resize`,()=>{Q===`staff`&&Yt(Z,$)}),je().then(()=>{location.hash?Xo():location.hash=`#/dashboard`});export{s as t};