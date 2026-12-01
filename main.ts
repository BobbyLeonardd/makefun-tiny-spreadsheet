import{readFileSync as R,writeFileSync as W,mkdirSync as M,readdirSync as D}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E0={e:'#VALUE!'},D0={e:'#DIV/0!'},R0={e:'#REF!'},N0={e:'#NAME?'},A0={e:'#N/A'},U0={e:'#NUM!'},C0={e:'#CIRC!'},X=(v)=>v&&typeof v=='object'&&typeof v.e=='string',IR=(v)=>v&&typeof v=='object'&&v.e===undefined,F=(x)=>Number.isFinite(x)?x:U0;
const S=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function K(s){const a=[];let i=0;while(i<s.length){if(!s.slice(i).trim())break;S.lastIndex=i;const m=S.exec(s);i=S.lastIndex;if(m[1]!=null)a.push([0,+m[1]]);else if(m[2]!=null)a.push([1,m[2].slice(1,-1).replaceAll('""','"')]);else if(m[3]!=null)a.push([2,m[3].replaceAll('$','')]);else if(m[4]!=null)a.push([3,m[4].toUpperCase()]);else a.push([4,m[5]])}return a}
const P=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']],Q=(s)=>({c:s.charCodeAt(0)-64,r:+s.slice(1)}),sh=(v)=>X(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':String(v);
function V(t){
const g=[];
for(const ln of t.split('\n')){if(!ln)continue;const p=ln.indexOf('\t'),n=ln.slice(0,p),s=ln.slice(p+1),f=s[0]=='=',a=Q(n),c={n,c:a.c,r:a.r,f,t:f?K(s.slice(1)):0,v:f?void 0:s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(?:\.\d+)?$/.test(s)?+s:s};g[a.r*32+a.c]=c}
const fs=g.filter(x=>x.f),dp=new Map(),cy=new Set();
for(const f of fs){const d=[];for(const y of f.t)if(y[0]==2){const e=y[1].split(':').map(Q),a=e[0],b=e[1]||a,c1=Math.min(a.c,b.c),r1=Math.min(a.r,b.r),c2=Math.max(a.c,b.c),r2=Math.max(a.r,b.r);for(const h of fs)if(h.c>=c1&&h.c<=c2&&h.r>=r1&&h.r<=r2)d.push(h)}dp.set(f,d)}
for(const f of fs){const st=dp.get(f).slice(),se=new Set();while(st.length){const x=st.pop();if(x==f){cy.add(f);break}if(se.has(x))continue;se.add(x);st.push(...dp.get(x))}}
function DR(v){return IR(v)?v.z?E0:vl(v.c1,v.r1):v}
function vl(c,r){const x=g[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.v!==void 0)return x.v;if(cy.has(x))return C0;return x.v=DR(E(x.t))??0}
const NM=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const nu=(v)=>{if(typeof v=='number')return v;if(v===null)return 0;if(X(v))return v;if(typeof v=='boolean')return v?1:0;const m=NM.exec(v);return m?(m[2]?+m[1]/100:+m[1]):E0};
const tx=(v)=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?v?'TRUE':'FALSE':X(v)?v:String(Number(v.toPrecision(15)));
const bo=(v)=>{if(typeof v=='boolean')return v;if(X(v))return v;if(v===null)return!1;if(typeof v=='number')return v!=0;const u=v.toUpperCase();return u=='TRUE'?!0:u=='FALSE'?!1:E0};
const rk=(v)=>typeof v=='number'?0:typeof v=='string'?1:2;
const cm=(a,b)=>{if(a===null||b===null){if(a===null&&b===null)return 0;if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':!1;else b=typeof a=='number'?0:typeof a=='string'?'':!1}const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return a<b?-1:a>b?1:0};
const sm=(a,b)=>a!==null&&b!==null&&typeof a!='object'&&typeof b!='object'&&rk(a)==rk(b);
const cl=(q)=>{const a=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)a.push(vl(c,r));return a};
const ns=(a)=>{const o=[];for(const v of a){if(IR(v)){for(const w of cl(v)){if(X(w))return w;if(typeof w=='number')o.push(w)}}else{const w=nu(v);if(X(w))return w;o.push(w)}}return o};
const wl=(v)=>X(v)?v:Math.trunc(v),ct=(a,l,h)=>a.length>=l&&a.length<=h,Z=(x)=>x.reduce((p,v)=>p+v,0);
const fd=(v,a,t)=>{let k=-1;for(let j=0;j<a.length;j++){const x=a[j];if(!sm(x,v))continue;const o=cm(x,v);if(t==0){if(o==0)return j}else if(t==1?o<=0:o>=0)k=j;else break}return k};
const sd=(a,l)=>{if(!ct(a,1,2))return E0;const t=tx(DR(a[0]));if(X(t))return t;const n=a.length==2?wl(nu(DR(a[1]))):1;if(X(n))return n;if(n<0)return E0;return l?t.slice(0,n):n==0?'':t.slice(-n)};
const pt=(a,k)=>{if(a.length!=1)return E0;let n=nu(DR(a[0]));if(X(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U0;const d=new Date((n-25569)*864e5);return k==0?d.getUTCFullYear():k==1?d.getUTCMonth()+1:d.getUTCDate()};
const H={__proto__:null,
SUM:(a)=>{const x=ns(a);return X(x)?x:F(Z(x))},
AVERAGE:(a)=>{const x=ns(a);return X(x)?x:x.length?F(Z(x)/x.length):D0},
MIN:(a)=>{const x=ns(a);return X(x)?x:x.length?Math.min(...x):0},
MAX:(a)=>{const x=ns(a);return X(x)?x:x.length?Math.max(...x):0},
COUNT:(a)=>{let n=0;for(const v of a){if(IR(v)){for(const w of cl(v))if(typeof w=='number')n++}else if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!X(nu(v)))n++}return n},
IF:(a)=>{if(!ct(a,2,3))return E0;const c=bo(DR(a[0]));if(X(c))return c;return DR(c?a[1]:a.length==3?a[2]:!1)},
VLOOKUP:(a)=>{if(!ct(a,3,4))return E0;const v=DR(a[0]);if(X(v))return v;if(v===null)return A0;const q=a[1];if(!IR(q))return E0;const c=wl(nu(DR(a[2])));if(X(c))return c;const p=a.length==4?bo(DR(a[3])):!0;if(X(p))return p;if(c<1)return E0;if(c>q.c2-q.c1+1)return R0;const k=fd(v,cl({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2}),p?1:0);return k<0?A0:vl(q.c1+c-1,q.r1+k)},
INDEX:(a)=>{if(!ct(a,2,3))return E0;const q=a[0];if(!IR(q))return E0;let r=wl(nu(DR(a[1])));if(X(r))return r;let c=1;if(a.length==3){c=wl(nu(DR(a[2])));if(X(c))return c}else if(q.r1==q.r2&&q.c2>q.c1){c=r;r=1}if(r<1||c<1)return E0;if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return R0;return vl(q.c1+c-1,q.r1+r-1)},
MATCH:(a)=>{if(!ct(a,2,3))return E0;const v=DR(a[0]);if(X(v))return v;if(v===null)return A0;const q=a[1];if(!IR(q))return E0;let t=1;if(a.length==3){t=wl(nu(DR(a[2])));if(X(t))return t;t=Math.sign(t)}if(q.r1!=q.r2&&q.c1!=q.c2)return A0;const k=fd(v,cl(q),t);return k<0?A0:k+1},
CONCAT:(a)=>{let s='';for(const v of a){if(IR(v)){for(const w of cl(v)){const t=tx(w);if(X(t))return t;s+=t}}else{const t=tx(v);if(X(t))return t;s+=t}}return s},
LEFT:(a)=>sd(a,1),RIGHT:(a)=>sd(a,0),
LEN:(a)=>{if(a.length!=1)return E0;const t=tx(DR(a[0]));return X(t)?t:t.length},
DATE:(a)=>{if(a.length!=3)return E0;const p=[];for(const q of a){const v=wl(nu(DR(q)));if(X(v))return v;p.push(v)}const y=p[0];if(y<1900||y>9999)return U0;const d=new Date(0);d.setUTCFullYear(y,p[1]-1,p[2]);const s=d.getTime()/864e5+25569;return s>=61&&s<=2958465?s:U0},
YEAR:(a)=>pt(a,0),MONTH:(a)=>pt(a,1),DAY:(a)=>pt(a,2)};
function bn(o,a,b){if(o=='&'){const s=tx(DR(a));if(X(s))return s;const t=tx(DR(b));return X(t)?t:s+t}if(!'+-*/^'.includes(o)){a=DR(a);b=DR(b);if(X(a))return a;if(X(b))return b;const z=cm(a,b);return o=='='?z==0:o=='<>'?z!=0:o=='<'?z<0:o=='>'?z>0:o=='<='?z<=0:z>=0}const x=nu(DR(a));if(X(x))return x;const y=nu(DR(b));if(X(y))return y;if(o=='+')return F(x+y);if(o=='-')return F(x-y);if(o=='*')return F(x*y);if(o=='/')return y===0?D0:F(x/y);if(x===0&&y===0)return U0;if(x===0&&y<0)return D0;const p=Math.pow(x,y);return Number.isNaN(p)?U0:F(p)}
function E(tk){let i=0;
const is=(v)=>tk[i]?.[0]==4&&tk[i][1]==v,nd=(v)=>{if(!is(v))throw 0;i++};
const atom=()=>{const x=tk[i++];
if(x[0]<2)return x[1];
if(x[0]==2){const e=x[1].split(':').map(Q),a=e[0];if(e.length<2)return{c1:a.c,r1:a.r,c2:a.c,r2:a.r};const b=e[1];return{c1:Math.min(a.c,b.c),r1:Math.min(a.r,b.r),c2:Math.max(a.c,b.c),r2:Math.max(a.r,b.r),z:1}}
if(x[0]==3){if(is('(')){i++;const z=[];if(!is(')')){z.push(tier(0));while(is(',')){i++;z.push(tier(0))}}nd(')');const h=H[x[1]];return h?h(z):N0}return x[1]=='TRUE'?!0:x[1]=='FALSE'?!1:N0}
if(x[1]=='('){const v=tier(0);nd(')');return v}throw 0};
const un=()=>{if(is('-')||is('+')){const o=tk[i++][1],v=un();if(o=='+')return DR(v);const x=nu(DR(v));return X(x)?x:x===0?0:-x}let a=atom();while(is('%')){i++;const x=nu(DR(a));a=X(x)?x:x/100}return a};
const tier=(l)=>{if(l==5)return un();let a=tier(l+1);while(tk[i]?.[0]==4&&P[l].includes(tk[i][1])){const o=tk[i++][1];a=bn(o,a,tier(l+1))}return a};
const v=tier(0);if(tk[i])throw 0;return v}
let s='';for(const c of g)if(c&&c.f)s+=c.n+'\t'+sh(vl(c.c,c.r))+'\n';return s}
for(const id of D(I)){M(O+'/'+id,{recursive:!0});W(O+'/'+id+'/values.txt',V(R(I+'/'+id+'/workbook.txt','utf8')))}