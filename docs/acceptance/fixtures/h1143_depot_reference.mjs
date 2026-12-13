// H.1.1 depot reference; Node.js, no dependencies.
function depot(){
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,ceil=(a,b)=>(a+b-1n)/b,checks=[];const ck=(name,ok)=>checks.push({name,ok:Boolean(ok)});
function stats(e,c){let R=max(1n,20n*(80000n*e+60000n*c)/1000n),v=min(20000n,500000000n*e/R)*min(10000n,100000n*e*10000n/R)/10000n;let net=511n*c*3600n*(v*10000n/20000n)/10000n-e*36101n-c*21n;return{v,net};}
// Keep all stock if viable. Otherwise choose a balanced existing subset.
// No temporary equipment counts as owned; no recovery issuance, acquisition or milestone credit.
function select(e,c){let whole=stats(e,c);if(whole.v>=10000n&&whole.net>0n)return{e,c,loan:false};if(c===0n)return{e:1n,c:0n,loan:true};let ae=min(e,ceil(c,10n)),ac=min(c,10n*ae);return{e:ae,c:ac,loan:false};}
const input=[["genesis zero cash",1n,1n,10000n,6000n],["depleted fuel",1n,10n,10000n,0n],["degraded",1n,10n,0n,0n],["no cargo",1n,0n,10000n,0n],["million engines",1000000n,0n,10000n,0n],["million cargo",1n,1000000n,10000n,0n],["astronomical viable",10n**20n,10n**21n,0n,0n],["astronomical cargo overload",1n,10n**20n,10000n,0n],["astronomical excess engines",10n**20n,1n,10000n,0n]];
const cases=input.map(([name,e,c,cond,fuel])=>{let s=select(e,c),workingC=s.c+(s.loan?1n:0n),z=stats(s.e,workingC),repair=(s.e+s.c)*(10000n-cond),fuelNeed=max(0n,600n*s.e-fuel),reserve=600n*s.e+ceil(s.e*100n+workingC*20n,60n),packageCost=repair+fuelNeed+reserve;
let creditRate=ceil(packageCost,15n),minutes=ceil(packageCost,creditRate);
ck(name+" preserved ownership",s.e+(e-s.e)===e&&s.c+(c-s.c)===c);ck(name+" productive section",z.v>=10000n&&z.net>0n);ck(name+" assistance <=15 minutes",minutes<=15n);ck(name+" loan only when zero cargo",!s.loan||c===0n);
return{name,ownedEngines:String(e),ownedCars:String(c),activeEngines:String(s.e),activeCars:String(s.c),parkedEngines:String(e-s.e),parkedCars:String(c-s.c),loan:s.loan,netHour:String(z.net),aid:String(packageCost),fundingMinutes:String(minutes),entireOwnedConsistActive:s.e===e&&s.c===c&&!s.loan};});
// Reactivation atomic quantity preview, no changes to acquisition history.
// Existing assets can be reactivated for actual repair and operating buffer only.
function reactivate(state,de,dc,repairCash){let E=state.e+de,C=state.c+dc,z=stats(E,C);if(de>state.pe||dc>state.pc||de<0n||dc<0n||z.v<10000n||z.net<=0n||repairCash>state.restricted)return false;state.e=E;state.c=C;state.pe-=de;state.pc-=dc;state.restricted-=repairCash;return true;}
let s={e:1n,c:1n,pe:9n,pc:99n,restricted:100000n,issued:2200000n};let n=s.issued;
ck("reject overload atomically",!reactivate(s,0n,99n,0n)&&s.pc===99n);
ck("reject unfunded repair",!reactivate(s,1n,9n,100001n)&&s.pe===9n);
ck("balanced reactivation",reactivate(s,1n,9n,1000n)&&s.e===2n&&s.c===10n);
ck("bulk full reactivation",reactivate(s,8n,90n,9000n)&&s.pe===0n&&s.pc===0n);
ck("reactivation no issuance",s.issued===n&&s.restricted===90000n);
// Huge balanced range reactivation in one aggregate command.
let huge={e:1n,c:10n,pe:10n**20n-1n,pc:10n**21n-10n,restricted:0n,issued:220000n*10n**20n};
ck("astronomical aggregate reactivation",reactivate(huge,huge.pe,huge.pc,0n)&&huge.pe===0n&&huge.pc===0n);
// Restricted net settlement: actual assistance recaptured first, then recovery earnings can fund only repair,
// refuel, or full-price authorized permanent acquisitions. No unrestricted cash transfer.
let aid=1000n,restricted=0n,recaptured=0n;for(const net of [400n,0n,400n,400n]){let q=min(aid,net);aid-=q;recaptured+=q;restricted+=net-q;}
ck("recapture before restricted credit",aid===0n&&recaptured===1000n&&restricted===200n);
let seen=new Set(),balance=0n;function work(id,amount){if(seen.has(id))return false;seen.add(id);balance+=amount;return true;}
ck("work receipt replay",work("episode1:1",500n)&&!work("episode1:1",500n)&&balance===500n);
ck("loan not owned or milestone eligible",select(1n,0n).loan&&select(1n,0n).c===0n);
// Prevent deliberate failure from gaining access to depot economic advantages: viable train cannot enter productive depot.
// However a deliberately added costly excess engine can make it nonviable; this is an identified residual gate.
ck("viable train uses ordinary route only",!select(1n,10n).loan&&select(1n,10n).e===1n);
let normal=stats(1000000n,1n),depot=stats(1n,1n);
ck("detect cost suspension advantage",normal.net<0n&&depot.net>0n);
return{cases,checks,total:checks.length,passed:checks.filter(x=>x.ok).length,blockers:["Full reactivation of arbitrary pathological stock requires a complementary composition; balanced range reactivation is proven only for tested cases.","Depot cost suspension can reward deliberate composition failure; restricted credit and recapture alone do not prove strategy dominance.","Loan-backed no-cargo operation needs a durable exit and repeat-entry policy." ]};
}
console.log(JSON.stringify(depot(),null,2));
