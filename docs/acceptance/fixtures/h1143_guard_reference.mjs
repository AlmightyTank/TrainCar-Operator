// Candidate viability guard and emergency loan counterexample.
function guard(){
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,ceil=(a,b)=>(a+b-1n)/b,tests=[];const ck=(name,ok)=>tests.push({name,ok:Boolean(ok)});
// Candidate policy: reject voluntary mutations that destroy steady-state recoverability,
// allow existing damaged/fuel-depleted assets via repair/refuel; preserve viable stock after selling.
function viable(e,c){if(e<1n||c<1n)return false;let R=20n*(80000n*e+60000n*c)/1000n,v=min(20000n,500000000n*e/R)*min(10000n,100000n*e*10000n/R)/10000n;return v>=10000n&&511n*c*3600n*(v*10000n/20000n)/10000n-e*36101n-c*21n>0n;}
let x={e:1n,c:1n,cash:100000n,issued:40000n,revision:0n};
function mutation(e,c,cost,rev,addedLength){if(rev!==x.revision||cost>x.cash||!viable(e,c))return false;x.e=e;x.c=c;x.cash-=cost;x.issued+=addedLength;x.revision++;return true;}
ck("reject last cargo sale",!mutation(1n,0n,0n,0n,0n)&&x.c===1n);
ck("reject last engine sale",!mutation(0n,1n,0n,0n,0n)&&x.e===1n);
ck("reject excessive engines",!mutation(1000000n,1n,0n,0n,0n));
ck("reject overload",!mutation(1n,1000000n,0n,0n,0n));
ck("accept viable addition",mutation(1n,2n,25000n,0n,20000n)&&x.issued===60000n);
ck("stale revision",!mutation(1n,3n,25000n,0n,20000n));
// Quarantine legacy pathological stock: no fresh permanent acquisition funded by external subsidy.
// Actual depot net pays recovery costs; loan-only episode can finance exactly one C01, once per save,
// but this does not guarantee recovery from a second no-cargo legacy state.
let s={loanUsed:false,loan:false,restricted:0n,cash:0n,owned:0n,issued:20000n,seen:new Set(),parked:999999n};
function start(){if(s.loanUsed||s.loan)return false;s.loan=true;s.loanUsed=true;return true;}
function credit(id,net,target){if(!s.loan||s.seen.has(id))return false;s.seen.add(id);s.restricted=min(target,s.restricted+max(0n,net));return true;}
const quote=175000n; // illustrative fixed snapshot only; not actual length schedule
ck("one lifetime emergency loan",start()&&!start());
ck("credit cap and replay",credit("1",1000000n,quote)&&!credit("1",1000000n,quote)&&s.restricted===quote);
ck("no loan length or cash",s.issued===20000n&&s.cash===0n&&s.owned===0n);
s.restricted-=quote;s.owned++;s.issued+=20000n;s.loan=false;
ck("full priced rescue fixture",s.owned===1n&&s.issued===40000n&&s.restricted===0n&&s.cash===0n);
ck("no repeated loan",!start());
ck("detect repeated legacy no-cargo deadlock",s.loanUsed&&!start());
// Alternative durable emergency depot contract: never award permanent stock, charge normal net operating
// expenses and withhold actual assistance, permit only repairs and reactivation, zero spendable net.
// This can guarantee minimum service but cannot prove full reactivation without paid complement.
const complement=[
{e:1n,c:1000000n,addE:99999n,addC:0n},
{e:1000000n,c:0n,addE:0n,addC:10000000n},
{e:1n,c:10n**20n,addE:10n**19n-1n,addC:0n},
{e:10n**20n,c:1n,addE:0n,addC:10n**21n-1n}
].map(z=>{let E=z.e+z.addE,C=z.c+z.addC;ck("constructive complement "+z.e+"/"+z.c,viable(E,C));return Object.fromEntries(Object.entries(z).map(([k,v])=>[k,String(v)]));});
return{tests,passed:tests.filter(t=>t.ok).length,total:tests.length,complement,blocker:"Guard rejects tested voluntary nonviable compositions; one-time loan cannot safely guarantee repeated legacy zero-cargo recovery; paid complement remains potentially impractical."};
}
console.log(JSON.stringify(guard(),null,2));
