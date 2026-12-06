/* 解説用の図（SVGをその場で描く。外部ファイル不要なのでオフラインでも表示され、色はテーマ変数でダークモードにも追従）
   window.FIG[章][セクション番号] = SVG を含む HTML */
(function(){
const phi=x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI);
const npdf=(x,m,s)=>phi((x-m)/s)/s;
function lgam(z){const g=7,c=[0.99999999999980993,676.5203681218851,-1259.1392167224028,771.32342877765313,-176.61502916214059,12.507343278686905,-0.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7];if(z<0.5)return Math.log(Math.PI/Math.sin(Math.PI*z))-lgam(1-z);z-=1;let x=c[0];for(let i=1;i<g+2;i++)x+=c[i]/(z+i);const t=z+g+0.5;return 0.5*Math.log(2*Math.PI)+(z+0.5)*Math.log(t)-t+Math.log(x)}
const tpdf=(x,k)=>Math.exp(lgam((k+1)/2)-lgam(k/2))/Math.sqrt(k*Math.PI)*Math.pow(1+x*x/k,-(k+1)/2);
const chipdf=(x,k)=>x<=0?0:Math.exp((k/2-1)*Math.log(x)-x/2-(k/2)*Math.log(2)-lgam(k/2));
const comb=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return r};
const f1=v=>Math.round(v*10)/10;
// 座標系
function P(x0,x1,y0,y1,L,T,R,B){const X=x=>f1(L+(x-x0)/(x1-x0)*(R-L)),Y=y=>f1(B-(y-y0)/(y1-y0)*(B-T));
 return{X,Y,
  path:(f,a,b,n=120)=>{let d='';for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;d+=(i?'L':'M')+X(x)+' '+Y(f(x))}return d},
  area:(f,a,b,n=80)=>{let d='M'+X(a)+' '+Y(0);for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;d+='L'+X(x)+' '+Y(f(x))}return d+'L'+X(b)+' '+Y(0)+'Z'},
  axis:()=>'<line class="ln" x1="'+L+'" y1="'+B+'" x2="'+R+'" y2="'+B+'"/>'}}
const t=(x,y,s,c='tx',a='middle')=>'<text class="'+c+'" x="'+x+'" y="'+y+'" text-anchor="'+a+'">'+s+'</text>';
const ln=(x1,y1,x2,y2,c='ln')=>'<line class="'+c+'" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'"/>';
const pa=(d,c)=>'<path class="'+c+'" d="'+d+'"/>';
const ci=(x,y,r,c)=>'<circle class="'+c+'" cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
const re=(x,y,w,h,c)=>'<rect class="'+c+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/>';
const fig=(h,body,cap,w=360)=>'<figure class="fig"><svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+cap+'">'+body+'</svg><figcaption>'+cap+'</figcaption></figure>';
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const rn=()=>{let s=0;for(let i=0;i<6;i++)s+=rnd();return (s-3)*Math.SQRT2};

const F={};
// ===== 第1章 =====
F[1]={};
{const p=P(0,10,0,0.42,20,20,340,140);const f=x=>x<=0?0:0.55*x*Math.exp(-x/1.6)/1.6*1.15;
 const mode=1.6,med=2.7,mean=3.2;
 F[1][1]=fig(175,pa(p.area(f,0,10),'fs')+pa(p.path(f,0,10),'la')+p.axis()
  +ln(p.X(mode),p.Y(f(mode)),p.X(mode),140,'lk')+ln(p.X(med),p.Y(f(med)),p.X(med),140,'lk')+ln(p.X(mean),p.Y(f(mean)),p.X(mean),140,'lr')
  +t(p.X(mode)-4,156,'最頻値','ts','end')+t(p.X(med),168,'中央値','ts')+t(p.X(mean)+4,156,'平均','tr','start')
  +t(p.X(7.2),70,'右に長い裾','ts')+t(p.X(7.2),84,'（大きな値が少しある）','ts')
  +'<path class="lr" d="M'+p.X(5.2)+' 104 L'+p.X(4.0)+' 112" marker-end="url(#ar)"/>'+t(p.X(6.4),102,'平均だけ引っぱられる','tr'),
  '右に裾が長い分布：最頻値 ＜ 中央値 ＜ 平均');}
{const xs=[2,3.5,4.5,5,6,6.5,7,8.5],m=5.375;const p=P(0,10,0,1,30,0,330,0);let b='';
 b+=ln(p.X(0.5),60,p.X(9.5),60,'ln')+ln(p.X(m),30,p.X(m),90,'lr')+t(p.X(m),24,'平均 x̄','tr');
 xs.forEach((x,i)=>{const y=i%2?78:42;b+=ln(p.X(m),y,p.X(x),y,'la')+ci(p.X(x),60,5,'dot')+ln(p.X(x),60,p.X(x),y,'lk')});
 b+=t(p.X(1.6),112,'偏差 x − x̄ の長さを2乗して平均 → 分散','ts','start')+t(p.X(1.6),128,'青い線が長い（散らばる）ほど分散は大きい','ts','start');
 F[1][2]=fig(140,b,'分散は「平均からのずれ」の大きさ');}
{const p=P(0,16,0,1,20,0,340,0);const d=[1,3,4,6,8,9,12,15];let b='';
 d.forEach(x=>b+=ci(p.X(x),40,5,'dot'));b+=ln(20,58,340,58,'lk');
 b+=re(p.X(3.5),75,p.X(10.5)-p.X(3.5),34,'fs bx')+ln(p.X(7),75,p.X(7),109,'lr')+ln(p.X(1),92,p.X(3.5),92,'ln')+ln(p.X(10.5),92,p.X(15),92,'ln')+ln(p.X(1),84,p.X(1),100,'ln')+ln(p.X(15),84,p.X(15),100,'ln');
 b+=t(p.X(1),124,'最小 1','ts')+t(p.X(3.5),124,'Q1 3.5','ts')+t(p.X(7),124,'中央値 7','tr')+t(p.X(10.5),124,'Q3 10.5','ts')+t(p.X(15),124,'最大 15','ts');
 b+='<path class="la" d="M'+p.X(3.5)+' 140 h'+(p.X(10.5)-p.X(3.5))+'"/>'+t(p.X(7),156,'四分位範囲 = 7（真ん中50%の幅）','ta');
 F[1][3]=fig(165,b,'データ（上）と箱ひげ図（下）の対応');}
{const p=P(0,12,0,1,20,20,340,130);let b='';
 const bars=[[0,5,20,'幅5・度数20'],[5,15,30,'幅10・度数30']];
 const q=P(0,15,0,5,30,20,330,120);
 b+=re(q.X(0),q.Y(4),q.X(5)-q.X(0),q.Y(0)-q.Y(4),'fa bx')+re(q.X(5),q.Y(3),q.X(15)-q.X(5),q.Y(0)-q.Y(3),'fa bx')+q.axis();
 b+=t(q.X(2.5),q.Y(4)-6,'高さ 20÷5 = 4','tx')+t(q.X(10),q.Y(3)-6,'高さ 30÷10 = 3','tx')+t(q.X(2.5),138,'面積20','ta')+t(q.X(10),138,'面積30','ta');
 F[1][5]=fig(150,b,'階級幅が違うときは「面積 = 度数」になるよう高さを決める');}
// ===== 第2章 =====
F[2]={};
F[2][1]=fig(150,re(20,10,320,130,'fr0')+'<circle class="fa bx" cx="140" cy="75" r="52"/><circle class="fb bx" cx="220" cy="75" r="52"/>'
 +t(110,80,'A だけ')+t(250,80,'B だけ')+t(180,72,'A∩B','tr')+t(180,86,'2回数える','ts')+t(36,28,'S','ts','start'),
 'A と B を足すと真ん中（A∩B）を2回数えるので1回引く');
F[2][3]=fig(150,re(20,10,320,130,'fr0')+'<circle class="fs bx" cx="140" cy="75" r="52"/><circle class="fb bx" cx="220" cy="75" r="52"/><circle class="fa0" cx="140" cy="75" r="52"/>'
 +'<path class="fr" d="M180 41.8 A52 52 0 0 1 180 108.2 A52 52 0 0 1 180 41.8Z"/>'
 +t(115,80,'新しい全体 A','ta')+t(180,80,'A∩B','tr')+t(275,30,'外側は考えない','ts'),
 'P(B|A)：A が起きた世界だけを全体とみなし、その中で B の割合を見る');
{let b='';const X0=20,W=320,Y0=20,H=110,a=0.15;const wx=W*a;
 b+=re(X0,Y0,wx,H,'fs bx')+re(X0+wx,Y0,W-wx,H,'fr0 bx');
 b+=re(X0,Y0,wx,H*0.95,'fr')+re(X0+wx,Y0,W-wx,H*0.10,'fa');
 b+=t(X0+wx/2,Y0+H+16,'病気','ts')+t(X0+wx+(W-wx)/2,Y0+H+16,'健康','ts');
 b+=t(X0+wx/2,Y0+60,'陽性','tx')+t(X0+wx+(W-wx)/2,Y0+H*0.05+5,'陽性（誤り）','tx')+t(X0+wx+(W-wx)/2,Y0+70,'陰性','ts');
 F[2][5]=fig(155,b,'陽性の人＝赤＋青の部分。病気が少ないと、陽性の大半が「健康なのに陽性」になる');}
// ===== 第3章 =====
F[3]={};
{const p=P(-0.5,2.5,0,0.6,40,15,320,120);let b=p.axis();const pr=[0.2,0.5,0.3];
 pr.forEach((q,i)=>{b+=re(p.X(i-0.3),p.Y(q),p.X(0.6)-p.X(0),p.Y(0)-p.Y(q),'fa bx')+t(p.X(i),p.Y(q)-5,q,'ts')+t(p.X(i),136,'x = '+i,'ts')});
 const e=1.1;b+='<path class="tri" d="M'+p.X(e)+' 142 l-9 16 h18 z"/>'+t(p.X(e)+14,170,'E(X) = 1.1 で釣り合う','tr','start');
 F[3][1]=fig(178,b,'期待値は、確率を重さとみなしたときの「釣り合う位置」');}
{const p=P(-3.5,3.5,0,0.45,20,15,340,125);const f=phi;
 F[3][5]=fig(150,pa(p.area(f,-0.5,1.2),'fa')+pa(p.path(f,-3.5,3.5),'la')+p.axis()+t(p.X(-0.5),140,'a','tx')+t(p.X(1.2),140,'b','tx')+t(p.X(0.35),p.Y(0.15),'面積 = P(a≤X≤b)','tx')+t(p.X(2.6),p.Y(0.3),'全体の面積 = 1','ts'),
 '連続型では「グラフの下の面積」が確率');}
// ===== 第4章 =====
F[4]={};
{const n=10,q=0.3,p=P(-0.6,10.6,0,0.3,30,15,330,125);let b=p.axis();
 for(let k=0;k<=n;k++){const v=comb(n,k)*Math.pow(q,k)*Math.pow(1-q,n-k);b+=re(p.X(k-0.35),p.Y(v),p.X(0.7)-p.X(0),p.Y(0)-p.Y(v),'fa bx')+t(p.X(k),140,k,'ts')}
 b+=pa(p.path(x=>npdf(x,3,Math.sqrt(2.1)),-0.6,10.6),'lr')+ln(p.X(3),15,p.X(3),125,'lk')+t(p.X(3)-6,26,'平均 np = 3','tr','end')+t(p.X(7.5),p.Y(0.2),'赤線：正規分布で近似','tr');
 F[4][1]=fig(150,b,'B(10, 0.3)：成功回数の分布。山の中心が np');}
{const p=P(-0.5,14,0,0.4,30,15,330,125);let b=p.axis();const ls=[[1,'lr'],[3,'la'],[7,'lk2']];
 ls.forEach(([l,c])=>{let d='';for(let k=0;k<=14;k++){let v=Math.exp(-l);for(let i=1;i<=k;i++)v*=l/i;d+=(k?'L':'M')+p.X(k)+' '+p.Y(v);b+=ci(p.X(k),p.Y(v),2.5,c.replace('l','d'))}b+=pa(d,c)});
 b+=t(p.X(1.6),p.Y(0.37),'λ = 1','tr','start')+t(p.X(3.6),p.Y(0.24),'λ = 3','ta','start')+t(p.X(8),p.Y(0.17),'λ = 7','tx','start');
 for(let k=0;k<=14;k+=2)b+=t(p.X(k),140,k,'ts');
 F[4][2]=fig(150,b,'ポアソン分布：λ が小さいと0付近に偏り、大きいと左右対称に近づく');}
// ===== 第5章 =====
F[5]={};
{const p=P(-3.6,3.6,0,0.45,20,15,340,125);let b='';
 b+=pa(p.area(phi,-3,3),'fs')+pa(p.area(phi,-2,2),'fa')+pa(p.area(phi,-1,1),'fa');
 b+=pa(p.path(phi,-3.6,3.6),'la')+p.axis();
 [-3,-2,-1,0,1,2,3].forEach(k=>b+=t(p.X(k),140,k===0?'μ':(k>0?'+':'−')+Math.abs(k)+'σ','ts'));
 b+=t(p.X(0),p.Y(0.2),'68%','tx')+t(p.X(-1.5),p.Y(0.06),'95%','ts')+t(p.X(1.5),p.Y(0.06),'95%','ts')+t(p.X(3.1),p.Y(0.1),'99.7%','ts');
 F[5][1]=fig(150,b,'μ±1σ に約68%、±2σ に約95%、±3σ に約99.7%');}
{const p=P(20,100,0,0.05,20,10,340,80);const q=P(-4,4,0,0.45,20,100,340,160);let b='';
 b+=pa(p.path(x=>npdf(x,60,10),20,100),'la')+ln(20,80,340,80,'ln')+t(p.X(60),92,'60','ts')+t(p.X(80),92,'80','ts')+t(p.X(28),30,'X ~ N(60, 10²)','ta','start');
 b+=pa(q.path(phi,-4,4),'lr')+ln(20,160,340,160,'ln')+t(q.X(0),172,'0','ts')+t(q.X(2),172,'2','ts')+t(q.X(-3.7),116,'Z ~ N(0, 1)','tr','start');
 b+='<path class="lk" d="M'+p.X(80)+' 80 L'+q.X(2)+' 160" marker-end="url(#ar)"/>'+t(q.X(2.4),128,'(80−60)/10 = 2','tx','start');
 F[5][2]=fig(178,b,'標準化：「平均から σ 何個分か」に言い換えると、どの正規分布も同じ表で読める');}
{const p=P(-3.6,3.6,0,0.45,20,15,340,125);let b='';
 b+=pa(p.area(phi,1.25,3.6),'fr')+pa(p.area(phi,-3.6,-1.25),'fr')+pa(p.path(phi,-3.6,3.6),'la')+p.axis();
 b+=t(p.X(1.25),140,'1.25','ts')+t(p.X(-1.25),140,'−1.25','ts')+t(p.X(2.3),p.Y(0.1),'0.1056','tr')+t(p.X(-2.3),p.Y(0.1),'0.1056','tr')+t(p.X(0),p.Y(0.15),'1 − 2×0.1056','tx');
 F[5][3]=fig(150,b,'数表は右側の面積 P(Z ≥ z)。左右対称なので左側も同じ値');}
{const p=P(-4,4,0,0.45,20,15,340,125);const s=1.6;let b='';
 b+=pa(p.path(x=>npdf(x,-1,1),-4,4),'la')+pa(p.path(x=>npdf(x,1.2,0.8),-4,4),'lk2')+pa(p.path(x=>npdf(x,0.2,Math.sqrt(1+0.64)),-4,4),'lr')+p.axis();
 b+=t(p.X(-2.3),p.Y(0.35),'X','ta')+t(p.X(2.3),p.Y(0.45),'Y','tx')+t(p.X(2.8),p.Y(0.15),'X + Y','tr');
 F[5][5]=fig(150,b,'独立な正規分布を足すと、中心は足し算、広がり（分散）も足し算で太くなる');}
// ===== 第6章 =====
F[6]={};
{const p=P(0,8,0,1.2,20,15,340,125);const ex=x=>x<0?0:0.5*Math.exp(-x/2);let b='';
 b+=pa(p.path(ex,0,8),'lk')+pa(p.path(x=>npdf(x,2,2/2),0,8),'la')+pa(p.path(x=>npdf(x,2,2/5),0,8),'lr')+p.axis()+ln(p.X(2),15,p.X(2),125,'lk');
 b+=t(p.X(6),p.Y(0.12),'母集団（偏った形）','ts')+t(p.X(3.4),p.Y(0.36),'X̄（n = 4）','ta','start')+t(p.X(2.7),p.Y(0.98),'X̄（n = 25）','tr','start')+t(p.X(2),140,'μ','ts');
 F[6][1]=fig(150,b,'標本平均 X̄ は μ のまわりに集まり、n が大きいほど細く正規分布に近づく');}
{const p=P(-4,4,0,0.42,20,15,340,125);let b='';
 b+=pa(p.path(phi,-4,4),'la')+pa(p.path(x=>tpdf(x,2),-4,4),'lr')+p.axis();
 b+=t(p.X(0),p.Y(0.41)-4,'標準正規分布','ta')+t(p.X(2.5),p.Y(0.24),'t分布（自由度2）','tr')+t(p.X(2.5),p.Y(0.24)+14,'裾が厚い →','ts');
 F[6][4]=fig(150,b,'t分布は正規分布より裾が厚い（はみ出しやすい）。自由度が増えると正規分布に近づく');}
// ===== 第7章 =====
F[7]={};
{seed=11;const p=P(-3.2,3.2,0,1,30,10,330,10);let b=ln(p.X(0),8,p.X(0),178,'lk2')+t(p.X(0),190,'本当の μ（動かない）','ts');
 for(let i=0;i<20;i++){let c=Math.max(-0.95,Math.min(0.95,rn()*0.6));if(i===13)c=1.9;const y=14+i*8;const miss=i===13;b+=ln(p.X(c-1.96*0.6),y,p.X(c+1.96*0.6),y,miss?'lr':'la')+ci(p.X(c),y,2.2,miss?'dr':'dot')}
 F[7][3]=fig(196,b,'標本を取り直すたびに区間は動く。95%信頼区間なら、20本中およそ19本が μ を含む（赤は外れ）');}
{const p=P(-3,3,0,1,40,0,320,0);let b='';
 [[1,'n',30],[0.5,'4n',70]].forEach(([w,l,y])=>{b+=ln(p.X(-w*1.96),y,p.X(w*1.96),y,'la')+ln(p.X(-w*1.96),y-6,p.X(-w*1.96),y+6,'la')+ln(p.X(w*1.96),y-6,p.X(w*1.96),y+6,'la')+t(36,y+4,'標本 '+l,'tx','end')});
 F[7][4]=fig(90,b,'n を4倍にすると、区間の幅は半分になる（幅は 1/√n に比例）');}
// ===== 第8章 =====
F[8]={};
{const p=P(-3.6,3.6,0,0.45,20,15,340,120);let b='';
 b+=pa(p.area(phi,1.96,3.6),'fr')+pa(p.area(phi,-3.6,-1.96),'fr')+pa(p.path(phi,-3.6,3.6),'la')+p.axis();
 b+=t(p.X(1.96),134,'1.96','ts')+t(p.X(-1.96),134,'−1.96','ts')+t(p.X(2.8),p.Y(0.09),'2.5%','tr')+t(p.X(-2.8),p.Y(0.09),'2.5%','tr')+t(p.X(0),p.Y(0.15),'H₀ のもとで','ts')+t(p.X(0),p.Y(0.15)+14,'よくある範囲','ts');
 b+=t(p.X(2.9),p.Y(0.26),'ここに入ったら','tr')+t(p.X(2.9),p.Y(0.26)+13,'棄却','tr');
 F[8][3]=fig(145,b,'両側5%：H₀ が正しいとき、めったに出ない両端5%（赤）に入ったら H₀ を棄却');}
{const p=P(-3.6,6,0,0.45,20,15,340,120);const c=1.645;let b='';
 b+=pa(p.area(x=>npdf(x,2.5,1),-3.6,c),'fb')+pa(p.area(phi,c,6),'fr')+pa(p.path(phi,-3.6,6),'la')+pa(p.path(x=>npdf(x,2.5,1),-3.6,6),'lk2')+p.axis()+ln(p.X(c),15,p.X(c),120,'lk');
 b+=t(p.X(0),p.Y(0.42),'H₀ が正しい世界','ta')+t(p.X(3.6),p.Y(0.42),'H₁ が正しい世界','tx')+t(p.X(c)+4,p.Y(0.03)-2,'α','tr','start')+t(p.X(1.1),p.Y(0.06),'β','ta')+t(p.X(c),134,'棄却の境目','ts');
 F[8][5]=fig(145,b,'赤 α：正しい H₀ を棄却（第1種の誤り）。青 β：差があるのに見逃す（第2種の誤り）。境目を右にずらすと α は減り β は増える');}
// ===== 第9章 =====
F[9]={};
{const ob=[8,12,9,11,6,14],p=P(0.3,6.7,0,16,30,10,330,120);let b=p.axis()+ln(p.X(0.4),p.Y(10),p.X(6.6),p.Y(10),'lr dash')+t(p.X(6.6),p.Y(10)-5,'期待度数 10','tr','end');
 ob.forEach((o,i)=>{const x=i+1;b+=re(p.X(x-0.3),p.Y(o),p.X(0.6)-p.X(0),p.Y(0)-p.Y(o),'fa bx')+t(p.X(x),134,x+'の目','ts')+ln(p.X(x+0.38),p.Y(10),p.X(x+0.38),p.Y(o),'lr')});
 F[9][0]=fig(145,b,'観測（青い柱）と期待（赤い線）のズレ（赤い縦線）を2乗して足し合わせたのが χ²');}
{const p=P(0,20,0,0.5,20,15,340,120);let b=p.axis();
 [[1,'lr'],[3,'la'],[8,'lk2']].forEach(([k,c])=>b+=pa(p.path(x=>Math.min(chipdf(x,k),0.5),0.05,20,200),c));
 b+=t(p.X(1.6),p.Y(0.45),'自由度1','tr','start')+t(p.X(2.6),p.Y(0.25),'自由度3','ta','start')+t(p.X(9.5),p.Y(0.11),'自由度8','tx','start');
 F[9][1]=fig(135,b,'χ²分布は0以上で右に裾が長い。ズレが大きいほど右へ → いつも右側で棄却');}
// ===== 第10章 =====
F[10]={};
{seed=5;const p=P(-3,3,-3,3,40,10,320,150);let b='';const mx=p.X(0),my=p.Y(0);
 b+=re(mx,10,320-mx,my-10,'fa0')+re(40,my,mx-40,150-my,'fa0')+ln(40,my,320,my,'lk')+ln(mx,10,mx,150,'lk');
 for(let i=0;i<40;i++){const x=rn()*1.1,y=0.75*x+rn()*0.6;b+=ci(p.X(x),p.Y(y),3,'dot')}
 b+=t(300,26,'＋','tr')+t(56,142,'＋','tr')+t(56,26,'−','ta')+t(300,142,'−','ta')+t(mx+4,164,'x̄','ts','start')+t(34,my+4,'ȳ','ts','end');
 F[10][0]=fig(170,b,'右上・左下（＋）の点が多いほど、共分散・相関は正になる');}
{seed=3;let b='';const sets=[['r ≈ 0.9',x=>0.9*x+rn()*0.35],['r ≈ 0',x=>rn()*0.9],['r ≈ −0.7',x=>-0.7*x+rn()*0.6],['U字でも r ≈ 0',x=>x*x-1+rn()*0.2]];
 sets.forEach(([l,f],j)=>{const ox=j*90;b+=re(ox+6,8,80,80,'fr0 bx');for(let i=0;i<25;i++){const x=(rnd()*2-1)*1.2,y=f(x);b+=ci(ox+46+x*28,48-Math.max(-1.4,Math.min(1.4,y))*26,2,'dot')}b+=t(ox+46,104,l,j===3?'tr':'ts')});
 F[10][2]=fig(112,b,'相関係数は「直線的な」関係の強さ。U字のような関係は r では測れない');}
{const xs=[1,2,3,4,5],ys=[2,4,5,4,5],p=P(0,6,0,6.5,30,10,330,140);let b=p.axis()+ln(30,10,30,140,'ln');
 b+=pa('M'+p.X(0.3)+' '+p.Y(2.2+0.6*0.3)+'L'+p.X(5.7)+' '+p.Y(2.2+0.6*5.7),'la');
 xs.forEach((x,i)=>{b+=ln(p.X(x),p.Y(ys[i]),p.X(x),p.Y(2.2+0.6*x),'lr')+ci(p.X(x),p.Y(ys[i]),4,'dot')});
 b+=ci(p.X(3),p.Y(4),5,'ring')+t(p.X(3)+8,p.Y(4)+16,'(x̄, ȳ) を通る','ta','start')+t(p.X(5.6),p.Y(2.6),'赤 = 残差','tr','end')+t(p.X(0.4),p.Y(6),'y = 2.2 + 0.6x','ta','start');
 F[10][3]=fig(150,b,'回帰直線：残差（赤）の2乗の合計が最小になるように引いた直線');}
// ===== 第11章 =====
F[11]={};
{const g=[[4,5,6],[6,7,8],[8,9,10]],p=P(0,4,2.5,11,40,10,330,140);let b=ln(40,p.Y(7),330,p.Y(7),'lk2 dash')+t(332,p.Y(7)+4,'全体平均','ts','start');
 g.forEach((d,i)=>{const x=i+1,m=d[1];b+=ln(p.X(x)-26,p.Y(m),p.X(x)+26,p.Y(m),'la');b+='<path class="lr" d="M'+(p.X(x)+32)+' '+p.Y(7)+' V'+p.Y(m)+'"/>';d.forEach((v,k)=>{const xx=p.X(x)-12+k*12;b+=ln(xx,p.Y(v),xx,p.Y(m),'lk')+ci(xx,p.Y(v),4,'dot')});b+=t(p.X(x),156,'ABC'[i]+'群','ts')});
 b+=t(44,24,'赤：群の平均と全体平均の差（群間）','tr','start')+t(44,38,'灰：群の中での個人差（群内）','ts','start');
 F[11][0]=fig(165,b,'群間の差（赤）が群内の個人差（灰）に比べて大きいほど F が大きくなる',370);}
window.FIG=F;
window.FIGDEFS='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" class="arh"/></marker></defs></svg>';
})();
