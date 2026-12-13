// H.1.1 pricing-only reference; no dependencies.
function reference(prices){
const anchors=[0n,10n,100n,1000n,10000n,100000n,2003750n,19220000n,218500000n,2730000000n,375000000000n,473036523629040n,2067169608258905n,473036523629040000n],weights=[500n,500n,550n,3000n,32000n,210000n,650000n,600000n,1000000n,900000n,1200000n,1800000n,3500000n,3000000n];
const floor=(a,b)=>a/b-(a<0n&&a%b!==0n?1n:0n);
function S(n){if(n<0n)throw Error("negative");let z=0n;for(let i=0;i<anchors.length-1;i++){let a=anchors[i],b=anchors[i+1];if(n<=a)return z;let k=n-a<b-a?n-a:b-a;z+=weights[i]*k+floor((weights[i+1]-weights[i])*k*(k-1n),2n*(b-a));if(n<=b)return z;}return z+(n-anchors.at(-1))*weights.at(-1);}
function Q(id,n,q){if(q<0n||!(id in prices))throw Error("bad quote");let B=BigInt(prices[id]);return B*S(n+q)/100n-B*S(n)/100n;}
function mixed(n,lines){let z=0n;for(const [id,q] of Object.entries(lines).sort(([a],[b])=>a<b?-1:a>b?1:0)){z+=Q(id,n,q);n+=q;}return z;}
const tests=[];const check=(name,ok)=>tests.push({name,ok:Boolean(ok)});
let count=0,kitcount=0;for(const id of Object.keys(prices))for(const n of [...anchors,10n**20n]){let q=12345n;check("split "+id+" @"+n,Q(id,n,q)===Q(id,n,345n)+Q(id,n+345n,q-345n));count++;let kit=(3n*BigInt(prices[id])*S(n+1n)+499n)/500n-(3n*BigInt(prices[id])*S(n)+499n)/500n;check("kit exceeds base resale "+id+" @"+n,kit>BigInt(prices[id])/2n);kitcount++;}
const s0={cash:100000n,issued:2n,engines:1n,cars:1n,coal:6000n,revision:0n,eligible:true,basis:0n,receipts:new Map()};
function intro(s,id,rev){let digest="intro:"+rev;if(s.receipts.has(id))return s.receipts.get(id)===digest?"replay":"conflict";if(rev!==s.revision||!s.eligible||s.cash<25000n)return "reject";s.cash-=25000n;s.issued++;s.cars++;s.basis+=25000n;s.eligible=false;s.revision++;s.receipts.set(id,digest);return "ok";}
check("intro affordable at genesis",intro(s0,"A",0n)==="ok"&&s0.cash===75000n&&s0.issued===3n&&s0.cars===2n&&s0.coal===6000n&&s0.basis===25000n);
check("duplicate intro",intro(s0,"A",0n)==="replay"&&s0.cash===75000n);check("conflicting ID",intro(s0,"A",1n)==="conflict");check("second intro blocked",intro(s0,"B",1n)==="reject");check("stale revision",intro(s0,"C",0n)==="reject");
let n=1000n;let grouped=mixed(n,{C01:20n,L01:2n}),split=mixed(n,{C01:10n,L01:1n})+mixed(n+11n,{C01:10n,L01:1n});
check("canonical input order",grouped===mixed(n,{L01:2n,C01:20n}));
check("mixed split discrepancy detected",grouped!==split);
let budget=100000000n,lo=0n,hi=budget/25000n+1n;while(hi-lo>1n){let q=(lo+hi)/2n;if(Q("C01",n,q)<=budget)lo=q;else hi=q;}check("max affordable homogeneous",Q("C01",n,lo)<=budget&&Q("C01",n,lo+1n)>budget);
// Order-neutral alternative: family-specific permanent count plus common nondecreasing global progression weight held constant per economic epoch would still be timing-dependent. No untested replacement activated.
let maxdiff=0n;const discrepancies=[];for(const at of anchors){let one=mixed(at,{C01:1000n,L01:100n}),many=0n;for(let j=0n;j<100n;j++)many+=mixed(at+11n*j,{C01:10n,L01:1n});let diff=one-many;if(diff<0n? -diff>maxdiff:diff>maxdiff)maxdiff=diff<0n?-diff:diff;discrepancies.push({position:String(at),one:String(one),split:String(many),difference:String(diff)});}
let allocated=100n,available=100000000n,reserved=0n;const old=allocated,k=Q("C01",allocated,2n)*3n/5n;available-=k;reserved+=k;allocated+=2n;check("reserve advances positions",allocated===102n&&available+reserved===100000000n);available+=reserved;reserved=0n;check("cancel returns cash not positions",allocated===102n&&allocated>old&&available===100000000n&&reserved===0n);let before=allocated;let resale=25000n*10000n/20000n;check("resale no position reset",resale===12500n&&allocated===before);let conversion=Q("L02",allocated,1n);allocated++;check("conversion consumes new position",conversion>=BigInt(prices.L02)&&allocated===before+1n);
return {catalogCount:Object.keys(prices).length,homogeneousChecks:count,kitChecks:kitcount,total:tests.length,passed:tests.filter(t=>t.ok).length,tests,example:{position:String(n),grouped:String(grouped),split:String(split),difference:String(grouped-split),maxAffordable:String(lo)},discrepancies,maxAbsDifference:String(maxdiff)};
}
const prices={"L01":"500000","L02":"2500000","L03":"10000000","L04":"50000000","L05":"250000000","L06":"1000000000","L07":"10000000000","L08":"100000000000","L09":"1000000000000","C01":"25000","C02":"45000","C03":"80000","C04":"100000","C05":"180000","C06":"300000","C07":"150000","C08":"500000","C09":"250000","C10":"600000","C11":"1500000","C12":"5000000"};
console.log(JSON.stringify(reference(prices),null,2));
