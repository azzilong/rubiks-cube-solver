import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
import{join}from'node:path';
const F='URFDLB',L=(f,n)=>9*F.indexOf(f)+n-1,
CF=[[L('U',9),L('R',1),L('F',3)],[L('U',7),L('F',1),L('L',3)],[L('U',1),L('L',1),L('B',3)],[L('U',3),L('B',1),L('R',3)],[L('D',3),L('F',9),L('R',7)],[L('D',1),L('L',9),L('F',7)],[L('D',7),L('B',9),L('L',7)],[L('D',9),L('R',9),L('B',7)]],
EF=[[L('U',6),L('R',2)],[L('U',8),L('F',2)],[L('U',4),L('L',2)],[L('U',2),L('B',2)],[L('D',6),L('R',8)],[L('D',2),L('F',8)],[L('D',4),L('L',8)],[L('D',8),L('B',8)],[L('F',6),L('R',4)],[L('F',4),L('L',6)],[L('B',6),L('L',4)],[L('B',4),L('R',6)]],
CC=['URF','UFL','ULB','UBR','DFR','DLF','DBL','DRB'],EC=['UR','UF','UL','UB','DR','DF','DL','DB','FR','FL','BL','BR'],
// BASIC moves as a string: per face cp(8 digits 0-7) co(8 digits 0-2) ep(12 chars 0-9a-b) eo(12 bits)
BS='30124567000000003012456789ab000000000000|41207563200110028123b56749a0000000000000|15230467120021000923486715ab010001001100|01235674000000000123567489ab000000000000|026341570120021001a34597826b000000000000|0137452600120021012b456a8937000100010011';
const B=BS.split('|').map(s=>{const a=s.split('');return{cp:a.slice(0,8).map(Number),co:a.slice(8,16).map(Number),ep:a.slice(16,28).map(c=>parseInt(c,12)),eo:a.slice(28,40).map(Number)}});
class C{
 constructor(p,o,e,d){this.cp=p||[0,1,2,3,4,5,6,7];this.co=o||[0,0,0,0,0,0,0,0];this.ep=e||[0,1,2,3,4,5,6,7,8,9,10,11];this.eo=d||[0,0,0,0,0,0,0,0,0,0,0,0]}

 iv(){const p=new Array(8),o=new Array(8),e=new Array(12),d=new Array(12);for(let i=0;i<8;i++){p[this.cp[i]]=i;o[this.cp[i]]=(3-this.co[i])%3}for(let i=0;i<12;i++){e[this.ep[i]]=i;d[this.ep[i]]=this.eo[i]}return new C(p,o,e,d)}
 tf(){const o=new Array(54);for(let i=0;i<6;i++)o[9*i+4]=F[i];for(let i=0;i<8;i++)for(let n=0;n<3;n++)o[CF[i][(n+this.co[i])%3]]=CC[this.cp[i]][n];for(let i=0;i<12;i++)for(let n=0;n<2;n++)o[EF[i][(n+this.eo[i])%2]]=EC[this.ep[i]][n];return o.join('')}
 static ff(s){if(typeof s!=='string'||!/^[URFDLB]{54}$/.test(s))return null;for(let i=0;i<6;i++)if(s[9*i+4]!==F[i])return null;const c=new C,sc=new Set;for(let i=0;i<8;i++){let o=0;while(o<3&&s[CF[i][o]]!=='U'&&s[CF[i][o]]!=='D')o++;if(o===3)return null;const j=CC.findIndex(cc=>cc[0]===s[CF[i][o]]&&cc[1]===s[CF[i][(o+1)%3]]&&cc[2]===s[CF[i][(o+2)%3]]);if(j<0||sc.has(j))return null;sc.add(j);c.cp[i]=j;c.co[i]=o}const se=new Set;for(let i=0;i<12;i++){const a=s[EF[i][0]],b=s[EF[i][1]];let j=EC.findIndex(ec=>ec[0]===a&&ec[1]===b),o=0;if(j<0){j=EC.findIndex(ec=>ec[0]===b&&ec[1]===a);o=1}if(j<0||se.has(j))return null;se.add(j);c.ep[i]=j;c.eo[i]=o}return c.tf()!==s?null:c}
}
const FA=[1,1,2,6,24,120,720,5040,40320],CK=(()=>{const t=[];for(let n=0;n<=12;n++){t[n]=[];for(let k=0;k<=12;k++)t[n][k]=k>n?0:k===0||k===n?1:t[n-1][k-1]+t[n-1][k]}return t})(),
K=(n,k)=>k<0||k>n?0:CK[n][k],
li=a=>{let v=0;for(let i=0;i<a.length;i++){let c=0;for(let j=i+1;j<a.length;j++)if(a[j]<a[i])c++;v+=c*FA[a.length-1-i]}return v},
lf=(v,k)=>{const av=[];for(let i=0;i<k;i++)av.push(i);const o=new Array(k);for(let i=0;i<k;i++){const f=FA[k-1-i],q=(v/f)|0;v%=f;o[i]=av.splice(q,1)[0]}return o},
ci=p=>{let v=0;for(let i=0;i<p.length;i++)v+=K(p[i],i+1);return v},
cf=(a,n,k)=>{const p=new Array(k);let r=a,pr=n;for(let i=k-1;i>=0;i--){let j=pr-1;while(j>=0&&K(j,i+1)>r)j--;p[i]=j;r-=K(j,i+1);pr=j}return p},
gp=(pm,st,en,n)=>{const k=en-st+1,pos=[],it=[];for(let j=0;j<n;j++){const v=pm[j];if(v>=st&&v<=en){pos.push(j);it.push(v-st)}}return ci(pos)*FA[k]+li(it)},
sp=(pm,id,st,en,n)=>{const k=en-st+1,f=FA[k],b=id%f,a=(id/f)|0,pos=cf(a,n,k),od=lf(b,k);for(let j=0;j<n;j++)pm[j]=-1;for(let i=0;i<k;i++)pm[pos[i]]=st+od[i]},
tg=c=>{let v=0;for(let i=0;i<=6;i++)v=3*v+c.co[i];return v},
ts=(c,v)=>{let p=0;for(let i=6;i>=0;i--){c.co[i]=v%3;p+=c.co[i];v=(v/3)|0}c.co[7]=(3-p%3)%3},
fg=c=>{let v=0;for(let i=0;i<=10;i++)v=2*v+c.eo[i];return v},
fs=(c,v)=>{let p=0;for(let i=10;i>=0;i--){c.eo[i]=v%2;p+=c.eo[i];v=(v/2)|0}c.eo[11]=(2-p%2)%2},
pr=c=>{let s=0;for(let i=7;i>=1;i--)for(let j=i-1;j>=0;j--)if(c.cp[j]>c.cp[i])s++;return s%2},
NT=2187,NF=2048,NR=11880,NC=20160,NE=20160,N3=1320,NS=495,NB=24,
G1=[0,1,2,4,7,9,10,11,13,16],IG=new Uint8Array(18);for(const m of G1)IG[m]=1;
const N1=[];for(let l=0;l<=6;l++){const o=[];for(let f=0;f<6;f++)if(l===6||(f!==l&&f!==l-3))for(let p=0;p<3;p++)o.push(f*3+p);N1.push(o)}
const N2=[];for(let l=0;l<=6;l++)N2.push(G1.filter(m=>l===6||(((m/3)|0)!==l&&((m/3)|0)!==l-3)));
const T={};
function it(){
 if(T.ok)return;
 const mt=(g,s,sz,ic)=>{const t=new Int32Array(sz*18),c=new C,ap=b=>{if(ic){const p=new Array(8),o=new Array(8);for(let i=0;i<8;i++){const f=b.cp[i];p[i]=c.cp[f];o[i]=(c.co[f]+b.co[i])%3}c.cp=p;c.co=o}else{const e=new Array(12),d=new Array(12);for(let i=0;i<12;i++){const f=b.ep[i];e[i]=c.ep[f];d[i]=(c.eo[f]+b.eo[i])%2}c.ep=e;c.eo=d}};for(let i=0;i<sz;i++){c.cp=[-1,-1,-1,-1,-1,-1,-1,-1];c.co=[0,0,0,0,0,0,0,0];c.ep=[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1];c.eo=[0,0,0,0,0,0,0,0,0,0,0,0];s(c,i);for(let j=0;j<6;j++){for(let k=0;k<3;k++){ap(B[j]);t[i*18+j*3+k]=g(c)}ap(B[j])}}return t};
 T.tw=mt(tg,ts,NT,1);T.fl=mt(fg,fs,NF,0);T.fr=mt(c=>gp(c.ep,8,11,12),(c,v)=>sp(c.ep,v,8,11,12),NR,0);T.c6=mt(c=>gp(c.cp,0,5,8),(c,v)=>sp(c.cp,v,0,5,8),NC,1);T.e6=mt(c=>gp(c.ep,0,5,12),(c,v)=>sp(c.ep,v,0,5,12),NE,0);T.ea=mt(c=>gp(c.ep,0,2,12),(c,v)=>sp(c.ep,v,0,2,12),N3,0);T.eb=mt(c=>gp(c.ep,3,5,12),(c,v)=>sp(c.ep,v,3,5,12),N3,0);
 T.mg=new Int32Array(336*336);
 const d3=x=>{const a=(x/6)|0,b=x%6;return[cf(a,8,3),lf(b,3)]};
 for(let x=0;x<336;x++)for(let y=0;y<336;y++){const[p1,o1]=d3(x),[p2,o2]=d3(y),pos=[],it2=[];let i1=0,i2=0;while(i1<3||i2<3){if(i2===3||(i1<3&&p1[i1]<p2[i2])){pos.push(p1[i1]);it2.push(o1[i1]);i1++}else{pos.push(p2[i2]);it2.push(3+o2[i2]);i2++}}T.mg[x*336+y]=ci(pos)*720+li(it2)}
 const pr2=(sz,mv,nx,st=0)=>{const t=new Uint8Array(sz).fill(255);t[st]=0;let dn=1;for(let d=0;dn<sz;d++)for(let i=0;i<sz;i++)if(t[i]===d)for(const m of mv){const j=nx(i,m);if(t[j]===255){t[j]=d+1;dn++}}return t},
 A18=Array.from({length:18},(_,m)=>m);
 T.st=pr2(NS*NT,A18,(i,m)=>T.tw[((i/NS)|0)*18+m]*NS+((T.fr[(i%NS)*24*18+m]/24)|0),NS-1);
 T.sf=pr2(NS*NF,A18,(i,m)=>T.fl[((i/NS)|0)*18+m]*NS+((T.fr[(i%NS)*24*18+m]/24)|0),NS-1);
 T.tf=new Uint8Array(NT*NF).fill(255);T.tf[0]=0;{let dn=1;for(let d=0;dn<NT*NF;d++)for(let i=0;i<NT*NF;i++)if(T.tf[i]===d){const tw=(i/NF)|0,fl2=i%NF;for(let m=0;m<18;m++){const j=T.tw[tw*18+m]*NF+T.fl[fl2*18+m];if(T.tf[j]===255){T.tf[j]=d+1;dn++}}}}
 T.sl=new Int16Array(NS*18);for(let s=0;s<NS;s++)for(let m=0;m<18;m++)T.sl[s*18+m]=(T.fr[s*24*18+m]/24)|0;
 const s2=(s,m)=>T.fr[(494*24+s)*18+m]%24,p2=(p,m)=>p^((m%3===1)?0:1);
 T.sc=pr2(NB*NC*2,G1,(i,m)=>{const p=i%2,s=((i/2)|0)%NB,c=((i/2/NB)|0);return(T.c6[c*18+m]*NB+s2(s,m))*2+p2(p,m)});
 T.se=pr2(NB*NE*2,G1,(i,m)=>{const p=i%2,s=((i/2)|0)%NB,c=((i/2/NB)|0);return(T.e6[c*18+m]*NB+s2(s,m))*2+p2(p,m)});
 T.ok=true;
}
const d1=(f,t,s)=>{const a=T.sf[NS*f+s],b=T.st[NS*t+s],c=T.tf[t*NF+f];return a>b?a>c?a:c:b>c?b:c},
d2=(e,c,s,p)=>Math.max(T.se[(NB*e+s)*2+p],T.sc[(NB*c+s)*2+p]);
function co(c){const fr=gp(c.ep,8,11,12);return{fl:fg(c),tw:tg(c),sl:(fr/24)|0,fr,pr:pr(c),c6:gp(c.cp,0,5,8),ea:gp(c.ep,0,2,12),eb:gp(c.ep,3,5,12)}}
function s2p(cube,{ml=22,fi=false}={}){
 it();const c0=co(cube),pa=new Int8Array(64);let best=null,bl=ml+1,sp2=0,stp=false;
 function p2(dp,tg2,e6,c6,sb,pr2,la){
  if(++sp2>1e9){stp=true;return false}
  if(tg2===0)return d2(e6,c6,sb,pr2)===0;
  if(d2(e6,c6,sb,pr2)>tg2)return false;
  const nx=N2[la];
  for(let k=0;k<nx.length;k++){const m=nx[k];pa[dp]=m;if(p2(dp+1,tg2-1,T.e6[e6*18+m],T.c6[c6*18+m],T.fr[(494*24+sb)*18+m]%24,pr2^((m%3===1)?0:1),(m/3)|0))return true;if(stp)return false}
  return false;
 }
 function sp2f(d1v){
  let c6=c0.c6,fr=c0.fr,pr2=c0.pr,a=c0.ea,b=c0.eb;
  for(let i=0;i<d1v;i++){const m=pa[i];c6=T.c6[c6*18+m];fr=T.fr[fr*18+m];pr2^=(m%3===1)?0:1;a=T.ea[a*18+m];b=T.eb[b*18+m]}
  const e6=T.mg[a*336+b],la=d1v===0?6:(pa[d1v-1]/3)|0,dm=d2(e6,c6,fr%24,pr2);
  for(let d2v=dm;d1v+d2v<bl;d2v++){if(p2(d1v,d2v,e6,c6,fr%24,pr2,la)){best=Array.from(pa.subarray(0,d1v+d2v));bl=d1v+d2v;if(fi)stp=true;return}if(stp)return}
 }
 function p1(dp,tg2,fl,tw,sl,la){
  if(stp)return;
  if(tg2===0){if(d1(fl,tw,sl)===0&&(dp===0||!IG[pa[dp-1]]))sp2f(dp);return}
  if(d1(fl,tw,sl)>tg2)return;
  const nx=N1[la];
  for(let k=0;k<nx.length;k++){const m=nx[k];pa[dp]=m;p1(dp+1,tg2-1,T.fl[fl*18+m],T.tw[tw*18+m],(T.fr[sl*24*18+m]/24)|0,(m/3)|0);if(stp)return}
 }
 for(let d=0;d<bl&&!stp;d++)p1(0,d,c0.fl,c0.tw,c0.sl,6);
 return{moves:best,nodes:sp2};
}
const GF=G1.map(m=>(m/3)|0),GI=[2,1,0,3,4,7,6,5,8,9],GN=[];
for(let l=0;l<=6;l++){const o=[];for(let gi=0;gi<10;gi++){const f=GF[gi];if(l===6||(f!==l&&f!==l-3))o.push(gi)}GN.push(o)}
function bm(){
 const mm=new Map();
 (function dfs(cp,ep,s,p,dp,pk,la){
  const k=((cp*20160+ep)*24+s)*2+p,v=dp*10000000+pk,ol=mm.get(k);
  if(ol===undefined||((ol/10000000)|0)>dp)mm.set(k,v);
  if(dp===7)return;
  const nx=GN[la];
  for(let i=0;i<nx.length;i++){const gi=nx[i],m=G1[gi];dfs(T.c6[cp*18+m],T.e6[ep*18+m],T.fr[(494*24+s)*18+m]%24,p^((m%3===1)?0:1),dp+1,GI[gi]+10*pk,GF[gi])}
 })(0,0,0,0,0,0,6);
 return mm;
}
const un=v=>{const l=(v/10000000)|0;let pk=v%10000000;const o=[];for(let i=0;i<l;i++){o.push(G1[pk%10]);pk=(pk/10)|0}return o};
function sw(cube,A,bl0,mm,bd){
 const c0=co(cube),fT=T.fl,wT=T.tw,sT=T.sl,sF=T.sf,sW=T.st,tF=T.tf,c6T=T.c6,eaT=T.ea,ebT=T.eb,frT=T.fr,mg=T.mg,pa=new Int8Array(32);
 let best=null,bl=bl0,nd=0,ed=0,stp=false;
 function rp(d){let c6=c0.c6,ea=c0.ea,eb=c0.eb,fr=c0.fr,pr2=c0.pr;for(let i=0;i<d;i++){const m=pa[i];c6=c6T[c6*18+m];ea=eaT[ea*18+m];eb=ebT[eb*18+m];fr=frT[fr*18+m];pr2^=(m%3===1)?0:1}return[c6,mg[ea*336+eb],fr%24,pr2]}
 function n1(c6,e6,s,pr2){let bB=99,bV=0,bM=0;for(let gi=0;gi<10;gi++){const m=G1[gi],k=((T.c6[c6*18+m]*20160+T.e6[e6*18+m])*24+(T.fr[(494*24+s)*18+m]%24))*2+(pr2^((m%3===1)?0:1)),v=mm.get(k);if(v!==undefined){const b=(v/10000000)|0;if(1+b<bB){bB=1+b;bV=v;bM=m}}}return bB===99?null:[bM].concat(un(bV))}
 function p1(dp,tg,fl,tw,sl,la){
  if(stp)return;
  if(++nd>bd){stp=true;return}
  if(tg===0){
   if(fl===0&&tw===0&&sl===494){
    ed++;const g=rp(dp),v=mm.get(((g[0]*20160+g[1])*24+g[2])*2+g[3]);
    if(v!==undefined){const b=(v/10000000)|0;if(dp+b<bl){bl=dp+b;best=Array.from(pa.subarray(0,dp)).concat(un(v))}}
    else if(dp+8<bl){const nb=n1(g[0],g[1],g[2],g[3]);if(nb&&dp+nb.length<bl){bl=dp+nb.length;best=Array.from(pa.subarray(0,dp)).concat(nb)}}
   }
   return;
  }
  let d=sF[495*fl+sl];const b1=sW[495*tw+sl];if(b1>d)d=b1;const c1=tF[tw*2048+fl];if(c1>d)d=c1;
  if(d>tg)return;
  if(dp+d>=bl)return;
  const nx=N1[la];
  for(let k=0;k<nx.length;k++){const m=nx[k];pa[dp]=m;p1(dp+1,tg-1,fT[fl*18+m],wT[tw*18+m],sT[sl*18+m],(m/3)|0);if(stp)return}
 }
 for(let d=0;d<=A&&d<bl&&!stp;d++)p1(0,d,c0.fl,c0.tw,c0.sl,6);
 return{moves:best,len:bl,nodes:nd,ends:ed};
}
const NO=[[0,1,0],[1,0,0],[0,0,1],[0,-1,0],[-1,0,0],[0,0,-1]],
fp=(f,r,c)=>f===0?[c-1,1,r-1]:f===1?[1,1-r,1-c]:f===2?[c-1,1-r,1]:f===3?[c-1,-1,1-r]:f===4?[-1,1-r,c-1]:[1-c,1-r,-1],
fc=(f,x,y,z)=>f===0?[z+1,x+1]:f===1?[1-y,1-z]:f===2?[1-y,x+1]:f===3?[1-z,x+1]:f===4?[1-y,z+1]:[1-y,1-x],
fn=n=>NO.findIndex(v=>v[0]===n[0]&&v[1]===n[1]&&v[2]===n[2]);
function rm(sg){
 const col=[NO[sg[1]],NO[sg[0]],NO[sg[2]]],Mx=p=>[col[0][0]*p[0]+col[1][0]*p[1]+col[2][0]*p[2],col[0][1]*p[0]+col[1][1]*p[1]+col[2][1]*p[2],col[0][2]*p[0]+col[1][2]*p[1]+col[2][2]*p[2]],pos=new Array(54);
 for(let f=0;f<6;f++)for(let r=0;r<3;r++)for(let c=0;c<3;c++){const p2=Mx(fp(f,r,c)),n2=Mx(NO[f]),f2=fn(n2),rc=fc(f2,p2[0],p2[1],p2[2]);pos[f*9+r*3+c]=f2*9+rc[0]*3+rc[1]}
 const iv=new Array(6);for(let f=0;f<6;f++)iv[sg[f]]=f;
 return{pos,iv};
}
function rc(cube,r,sg){const s=cube.tf(),o=new Array(54);for(let i=0;i<54;i++)o[r.pos[i]]=F[sg[F.indexOf(s[i])]];return C.ff(o.join(''))}
const VW=[[0,1,2,3,4,5],[1,3,2,4,0,5],[2,1,3,5,4,0],[3,4,2,0,1,5],[4,0,2,1,3,5],[5,1,0,2,4,3]],VM=VW.map(rm),
im=mv=>mv.slice().reverse().map(m=>((m/3)|0)*3+[2,1,0][m%3]);
function sc(cube,mm){
 const fb=s2p(cube,{ml:22,fi:true});let best=fb.moves,bl=fb.moves.length;const ci2=cube.iv();
 for(let v=0;v<6&&bl>17;v++){
  const r1=rc(cube,VM[v],VW[v]),r=sw(r1,12,bl,mm,3000000);
  if(r.moves){best=r.moves.map(m=>VM[v].iv[(m/3)|0]*3+(m%3));bl=r.len}
  if(bl<=17)break;
  const r2=rc(ci2,VM[v],VW[v]),r3=sw(r2,12,bl,mm,3000000);
  if(r3.moves){best=im(r3.moves.map(m=>VM[v].iv[(m/3)|0]*3+(m%3)));bl=r3.len}
 }
 return best;
}
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
it();const mm=bm();
for(const id of readdirSync(I).sort()){
 const cube=C.ff(readFileSync(join(I,id,'cube.txt'),'utf8').trim());
 if(cube===null)throw new Error(id+'/cube.txt names no cube');
 const mv=sc(cube,mm);
 mkdirSync(join(O,id),{recursive:true});
 writeFileSync(join(O,id,'solution.txt'),(mv??[]).map(m=>F[(m/3)|0]+['','2',"'"][m%3]).join(' ')+'\n');
}
