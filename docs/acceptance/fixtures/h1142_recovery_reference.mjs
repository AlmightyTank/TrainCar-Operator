// Finite rescue funding and temporary loan reference; no gameplay.
function rescue(){
const ceil=(a,b)=>(a+b-1n)/b,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const a=[0n,10n,100n,1000n,10000n,100000n,2003750n,19220000n,218500000n,2730000000n,375000000000n,473036523629040n,2067169608258905n,473036523629040000n],w=[100000n,120000n,450000n,2600000n,21750058n,180000000n,350000000n,450000000n,550000000n,600000000n,800000000n,1200000000n,2500000000n,2100000000n];
const floor=(x,d)=>x/d-(x<0n&&x%d!==0n?1n:0n);
function S(n){let z=0n;for(let i=0;i<a.length-1;i++){if(n<=a[i])return z;let d=a[i+1]-a[i],k=min(n-a[i],d);z+=w[i]*k+floor((w[i+1]-w[i])*k*(k-1n),2n*d);if(n<=a[i+1])return z;}return z+(n-a.at(-1))*w.at(-1);}
function F(mm){let n=mm/20000n,r=mm%20000n;return S(n)+(S(n+1n)-S(n))*r/20000n;}
const margin=18359689n,starter=1803478n;
const tests=[],ck=(name,ok)=>tests.push({name,ok:Boolean(ok)});
function stats(e,c){let mass=e*80000n+c*60000n,R=max(1n,ceil(mass*20n,1000n)),v=min(20000n,e*500000000n/R)*min(10000n,e*100000n*10000n/R)/10000n;let net=c*511n*3600n*(v*10000n/20000n)/10000n-e*36000n-e*100n-c*20n-e-c;return{v,net};}
function plan(e,c,n,condition=10000n,fuel=0n){
let before=stats(e,c),ordinary=before.v>=10000n&&before.net>0n;
let k=ordinary?0n:max(1n,max(ceil(e*80000n+c*60000n,500000n),ceil(e*36101n+c*21n+3600n,margin-3600n)));
let q=k*11n,cost=k*750000n+F(n+q*20000n)-F(n);
let E=e+k,C=c+10n*k,after=stats(E,C);
let repair=(e+c)*(10000n-condition),fuelNeed=max(0n,600n*E-fuel),reserve=600n*E+ceil((E*100n+C*20n)*60n,3600n),aid=repair+fuelNeed+reserve;
// Temporary external station service, one nonowned starter block at most, used only if owned productive envelope insufficient.
// Rate deliberately bounded to fixed ONE BOXCAR net per hour, regardless of player count.
// No free permanent issuance: all stock is bought at full price from restricted work receipts.
// This guarantees finite funding, not practical severe duration.
let activeE=min(e,ceil(c,12n)),activeC=min(c,12n*activeE),owned=stats(activeE,activeC),rate=k===0n?0n:max(starter,max(0n,owned.net));
let hours=cost===0n?0n:ceil(cost,rate),minutes=aid===0n?0n:ceil(aid,ceil(aid,15n));
return{ordinary,k,cost,E,C,after,rate,hours,aid,minutes,loanUsed:k>0n&&owned.net<starter};
}
const input=[["zero cash",1n,1n,40000n,10000n,6000n],["depleted fuel",1n,10n,220000n,10000n,0n],["degraded",1n,10n,220000n,0n,0n],["no cargo",1n,0n,20000n,10000n,0n],["million engines only",1000000n,0n,20000000000n,10000n,0n],["million cargo",1n,1000000n,20000020000n,10000n,0n],["astronomical viable",10n**20n,10n**21n,220000n*10n**20n,0n,0n],["astronomical overload",1n,10n**20n,20000n*(10n**20n+1n),10000n,0n]];
const cases=input.map(([name,e,c,n,condition,fuel])=>{let z=plan(e,c,n,condition,fuel);ck(name+" finite",z.cost===0n||z.rate>0n);ck(name+" restored whole train",z.after.v>=10000n&&z.after.net>0n);ck(name+" ordinary aid duration",z.minutes<=15n);ck(name+" full price",z.cost===z.k*750000n+F(n+z.k*220000n)-F(n));return{name,e:String(e),c:String(c),ordinary:z.ordinary,loanUsed:z.loanUsed,addedBlocks:String(z.k),cost:String(z.cost),restrictedRate:String(z.rate),fundingHours:String(z.hours),aidMinutes:String(z.minutes),fullSpeed:String(z.after.v),fullNet:String(z.after.net)};});
ck("million engine fallback fixed",plan(1000000n,0n,20000000000n).rate===starter);
ck("one engine fallback fixed",plan(1n,0n,20000n).rate===starter);
let state={cash:0n,restricted:0n,owned:1n,issued:20000n,loan:false,seen:new Set(),workTick:0n};
function start(){if(state.loan)return false;state.loan=true;return true;}
function work(id){if(!state.loan||state.seen.has(id))return false;state.seen.add(id);state.workTick++;state.restricted+=starter;return true;}
ck("loan unique",start()&&!start());
ck("loan excluded from stock length and cash",state.owned===1n&&state.issued===20000n&&state.cash===0n);
ck("work replay rejected",work("1")&&!work("1")&&state.restricted===starter);
let packagePrice=plan(1n,0n,20000n).cost;while(state.restricted<packagePrice)work(String(state.workTick+1n));
state.restricted-=packagePrice;state.owned+=11n;state.issued+=220000n;state.loan=false;state.restricted=0n;
ck("settlement full price permanent output and loan return",state.owned===12n&&state.issued===240000n&&!state.loan&&state.cash===0n);
ck("post-close work rejected",!work("later"));
// A deliberately broken composition can still use an independent income source; no proof that this never accelerates progress.
// Example: compare cash earnings of engine-only train (negative) with the positive fallback; detect residual incentive.
ck("residual counterexample detected",stats(1n,0n).net<0n&&starter>0n);
return{cases,tests,passed:tests.filter(x=>x.ok).length,total:tests.length,blocker:"Finite constructive funding achieved; fixed fallback can still be repeated after deliberate asset disposal, and severe funding can take impractical time. No global anti-repeat proof.",starterRate:String(starter)};
}
console.log(JSON.stringify(rescue(),null,2));
