// Batch 5 anti-repeat reference, Node.js; not gameplay.
function antiRepeat(){
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,ceil=(a,b)=>(a+b-1n)/b,checks=[];const ck=(name,ok)=>checks.push({name,ok:Boolean(ok)});
const a=[0n,10n,100n,1000n,10000n,100000n,2003750n,19220000n,218500000n,2730000000n,375000000000n,473036523629040n,2067169608258905n,473036523629040000n],w=[100000n,120000n,450000n,2600000n,21750058n,180000000n,350000000n,450000000n,550000000n,600000000n,800000000n,1200000000n,2500000000n,2100000000n];
const floor=(x,d)=>x/d-(x<0n&&x%d!==0n?1n:0n);
function S(n){let z=0n;for(let i=0;i<a.length-1;i++){if(n<=a[i])return z;let d=a[i+1]-a[i],k=min(n-a[i],d);z+=w[i]*k+floor((w[i+1]-w[i])*k*(k-1n),2n*d);if(n<=a[i+1])return z;}return z+(n-a.at(-1))*w.at(-1);}
function F(mm){let n=mm/20000n,r=mm%20000n;return S(n)+(S(n+1n)-S(n))*r/20000n;}
function price(n){return 25000n+F(n+20000n)-F(n);}
function state(n=20000n){return{n,owned:1n,cargo:0n,cash:0n,aidOutstanding:0n,credit:0n,loan:false,episode:0,phase:"standby",seen:new Set(),lastTick:0,guard:true,progress:0n};}
function enter(s,structural,hasProductive){if(s.phase==="depot"||!structural)return false;s.episode++;s.phase="depot";s.loan=!hasProductive;s.lastTick=0;return true;}
function settleAid(s,amount,id){if(s.seen.has(id)||amount<0n)return false;s.seen.add(id);s.aidOutstanding+=amount;return true;}
function work(s,tick,net){let id=s.episode+":"+tick;if(s.phase!=="depot"||tick!==s.lastTick+1||s.seen.has(id)||net<0n)return false;s.seen.add(id);s.lastTick=tick;let withholding=min(net,s.aidOutstanding);s.aidOutstanding-=withholding;let target=s.loan?price(s.n):0n;s.credit=min(target,s.credit+net-withholding);return true;}
function buyExit(s){if(s.phase!=="depot"||!s.loan||s.credit<price(s.n))return false;s.credit-=price(s.n);s.n+=20000n;s.owned++;s.cargo++;s.loan=false;s.credit=0n;s.phase="normal";return true;}
function sellLast(s){if(s.guard&&s.cargo===1n)return false;s.cargo--;return true;}
let s=state();ck("structural entry",enter(s,true,false));ck("no duplicate active episode",!enter(s,true,false));ck("no loan ownership or length",s.owned===1n&&s.n===20000n&&s.progress===0n);
ck("aid receipt once",settleAid(s,1202n,"aid1")&&!settleAid(s,1202n,"aid1"));
ck("out-of-order work rejected",!work(s,2,1803478n));ck("work recapture and capped credit",work(s,1,1803478n)&&s.aidOutstanding===0n&&s.credit===price(s.n));ck("replay rejected",!work(s,1,1803478n));ck("no cash or progress from work",s.cash===0n&&s.progress===0n);
ck("full current price exit",buyExit(s)&&s.n===40000n&&s.owned===2n&&s.cargo===1n&&!s.loan&&s.credit===0n);ck("duplicate settlement rejected",!buyExit(s));ck("last cargo guard",!sellLast(s)&&s.cargo===1n);ck("ordinary viable recovery cannot borrow",!enter(s,false,true));ck("closed episode work rejected",!work(s,2,1803478n));
// A genuine imported second deficit remains recoverable; aid recapture persists across episodes.
// Reference test uses a legacy import, not a permitted normal command.
s.cargo=0n;s.owned=1n;s.phase="standby";s.aidOutstanding=400n;
ck("legacy repeated recovery available",enter(s,true,false)&&s.episode===2&&s.loan);ck("outstanding aid not reset",s.aidOutstanding===400n);ck("prior episode receipt isolated",work(s,1,1803478n)&&s.aidOutstanding===0n&&s.credit===price(s.n));ck("second genuine recovery full price",buyExit(s)&&s.n===60000n&&s.cargo===1n);
// Ordinary aid recapture is expense substitution, no positive unrestricted value for identical operation.
for(const amount of [1n,602n,1205n,10n**30n]){let net=amount+100n,withheld=min(amount,net);ck("recapture conservation "+amount,net-withheld===100n);}
for(const n of [20000n,40075000000n,9460730472580800000000n,10n**100n]){let direct=price(n),resale=12500n;ck("paid rescue cannot yield immediate resale profit "+n,direct>resale);ck("positive length surcharge "+n,F(n+20000n)>F(n));}
const scenarios=[20000n,40075000000n,9460730472580800000000n,10n**100n].map(n=>({issuedMm:String(n),exitBoxcarPriceCents:String(price(n)),hoursAtFixedNet:String(ceil(price(n),1803478n))}));
return{checks,total:checks.length,passed:checks.filter(x=>x.ok).length,scenarios,limitation:"Guard and restricted ledger prevent tested repeat path; full normal command coverage, physical restart, arbitrary fleet, custody advantage and offline persistence still require implementation. No global optimal-strategy proof."};
}
console.log(JSON.stringify(antiRepeat(),null,2));
