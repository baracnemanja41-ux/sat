/* ===== UI ===== */
const $=s=>document.querySelector(s),waLink=t=>WA_NUMBER?`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t)}`:`https://ig.me/m/m_np_watches`;
$('#fwa').href=waLink("Hello M_NP_Watches, I have a question.");
function wsvg(g){const c=g?'#C6A66A':'#C5C8CC';let m='';for(let i=0;i<12;i++){const a=i*30;m+=`<rect x="99" y="52" width="2" height="${i%3?7:13}" fill="${c}" transform="rotate(${a} 100 120)"/>`}
return `<svg viewBox="0 0 200 250" aria-hidden="true"><defs><linearGradient id="s${g}" x1="0" x2="1"><stop offset="0" stop-color="#555"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="#444"/></linearGradient></defs><rect x="68" y="0" width="64" height="250" rx="8" fill="url(#s${g})"/><circle cx="100" cy="120" r="64" fill="url(#s${g})"/><circle cx="100" cy="120" r="55" fill="#0c0d10"/>${m}<path d="M100 120V76M100 120l24 14" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><circle cx="100" cy="120" r="3" fill="${c}"/><rect x="164" y="114" width="9" height="12" fill="${c}"/></svg>`}
let cur="all",sel=0;
const price=p=>p.price||"Price on request";
function render(){const L=PRODUCTS.map((p,i)=>({p,i})).filter(o=>cur==="all"||o.p.cat.includes(cur));
 $('#filters').innerHTML=FILTERS.map(f=>`<button role="tab" class="${f[0]===cur?'on':''}" data-f="${f[0]}">${f[1]}</button>`).join('');
 $('#list').innerHTML=L.map(o=>`<button class="item" data-i="${o.i}"><img class="th" src="${o.p.img}" alt="" loading="lazy"><div><h3>${o.p.name}</h3><div class="m">${o.p.brand} · ${o.p.avail||'Ask about availability'}</div><div class="m">${o.p.desc}</div></div><div class="pr">${price(o.p)}</div><div class="go">Discover</div></button>`).join('')||'<p style="padding:30px 0;color:var(--ag)">No watches in this category yet. Add products in the PRODUCTS data.</p>';
 if(L[0])pv(L[0].i)}
function pv(i){sel=i;const p=PRODUCTS[i];$('#showsvg').innerHTML=p.img?`<img src="${p.img}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover">`:wsvg(p.cat.includes('women')||p.cat.includes('featured'));$('#showcap').textContent=p.name}
document.addEventListener('click',e=>{const f=e.target.closest('[data-f]');if(f){cur=f.dataset.f;render();if(f.tagName==='A')return}
 const it=e.target.closest('.item');if(it)openP(+it.dataset.i)});
$('#list').addEventListener('pointerover',e=>{const it=e.target.closest('.item');if(it){pv(+it.dataset.i);$('#show').classList.add('hov')}});
$('#list').addEventListener('pointerleave',()=>$('#show').classList.remove('hov'));
function openP(i){const p=PRODUCTS[i],msg=`Hello M_NP_Watches, I would like to order: ${p.name}${p.price?' ('+p.price+')':''}.`;
 $('#dvb').innerHTML=`<div class="vis" id="vis" aria-label="Drag to rotate, scroll to zoom"><div id="vs" style="transition:none">${p.img?`<img src="${p.img}" alt="${p.name}" style="width:100%;height:100%;object-fit:contain">`:wsvg(true)}</div></div><div><div style="color:var(--au);font-size:13px;letter-spacing:.14em">${p.brand}</div><h2>${p.name}</h2><div class="pr">${price(p)}</div><p style="color:var(--ag)">${p.desc}</p><dl><dt>Specifications</dt><dd>${p.specs.length?p.specs.join('<br>'):'To be confirmed on request.'}</dd><dt>Warranty</dt><dd>Warranty on the mechanism.</dd><dt>Delivery</dt><dd>Serbia, Montenegro and Bosnia and Herzegovina.</dd><dt>Availability</dt><dd>${p.avail||'Ask when ordering.'}</dd></dl><a class="btn solid" target="_blank" rel="noopener" href="${waLink(msg)}">Order your watch</a></div>`;
 $('#dv').classList.add('open');document.body.style.overflow='hidden';$('#dx').focus();
 let ry=0,rx=0,z=1,d=null;const vis=$('#vis'),vs=$('#vs');const up=()=>vs.style.transform=`rotateY(${ry}deg) rotateX(${rx}deg) scale(${z})`;
 vis.onpointerdown=e=>{d=[e.clientX,e.clientY];vis.setPointerCapture(e.pointerId)};vis.onpointermove=e=>{if(!d)return;ry+=(e.clientX-d[0])*.6;rx-=(e.clientY-d[1])*.3;d=[e.clientX,e.clientY];up()};vis.onpointerup=()=>d=null;
 vis.onwheel=e=>{e.preventDefault();z=Math.min(2.5,Math.max(.7,z-e.deltaY*.001));up()}}
const closeP=()=>{$('#dv').classList.remove('open');document.body.style.overflow=''};
$('#dx').onclick=closeP;addEventListener('keydown',e=>e.key==='Escape'&&closeP());
$('#rev').innerHTML=REVIEWS.length?REVIEWS.map(r=>`<q>${r.text}</q><span>${r.name}</span>`).join(''):`<q>What our customers say.</q><a class="btn" target="_blank" rel="noopener" href="https://www.instagram.com/m_np_watches">Read customer reviews on Instagram</a>`;
$('#ig').innerHTML=INSTA.map(t=>`<a href="https://www.instagram.com/m_np_watches" target="_blank" rel="noopener">${t}</a>`).join('');
render();

/* ===== 3D WATCH ===== */
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cv=$('#gl'),R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(35,1,.1,100);
sc.add(new THREE.AmbientLight(0xffffff,.45));
const k=new THREE.DirectionalLight(0xffffff,1.3);k.position.set(4,8,6);sc.add(k);
const g1=new THREE.PointLight(0xC6A66A,1.6,40);g1.position.set(-6,3,5);sc.add(g1);
const s1=new THREE.PointLight(0xC5C8CC,1.1,40);s1.position.set(6,-4,6);sc.add(s1);
const M=(c,m,r)=>new THREE.MeshStandardMaterial({color:c,metalness:m,roughness:r});
const gold=()=>M(0xC6A66A,.9,.25),steel=()=>M(0xC5C8CC,.9,.3),dark=()=>M(0x17191D,.6,.45);
const tilt=new THREE.Group(),root=new THREE.Group();tilt.add(root);sc.add(tilt);
const parts=[],V=(x,y,z)=>new THREE.Vector3(x,y,z);
function add(key,o,dir,d){o.userData.key=key;root.add(o);parts.push({key,o,b:o.position.clone(),dir,d})}
const INFO={glass:["Crystal","A transparent cover that protects the dial while keeping it in clear view."],bezel:["Bezel","The rings around the crystal. They frame the dial and hold the crystal in place."],dial:["Dial","The face of the watch, carrying the markings that make the time readable."],dialring:["Dial ring","Inner rings that sit around the dial and finish the face of the watch."],case:["Main case","The body of the watch with its lugs. It houses and protects the inside."],crown:["Crown","Used to set the time and operate the watch."],links:["Bracelet links","Articulated links that let the bracelet follow the wrist."],clasp:["Clasp","Fastens the bracelet and adjusts how it sits on the wrist."]};
R.outputEncoding=THREE.sRGBEncoding;
{const pm=new THREE.PMREMGenerator(R),es=new THREE.Scene();es.add(new THREE.Mesh(new THREE.SphereGeometry(30,24,16),new THREE.MeshBasicMaterial({color:0x15171b,side:THREE.BackSide})));
[[0,12,0,16,8,[5,5,5]],[-12,3,4,6,6,[4,4,4.4]],[12,3,4,6,6,[4,3.2,2]],[0,-3,12,14,3,[2,2,2]]].forEach(([x,y,z,w,h,c])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c[0],c[1],c[2]),side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m)});
sc.environment=pm.fromScene(es,.03).texture}
const tex=IMGS.map(([m,b],i)=>{const t=new THREE.Texture();t.flipY=false;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;if(i==0||i==3)t.encoding=THREE.sRGBEncoding;const im=new Image();im.onload=()=>{t.image=im;t.needsUpdate=true};im.src=`data:${m};base64,${b}`;return t});
const SP={0:['crown',1.8],2:['crown',1.8],1:['dial',1.2],3:['dialring',1],4:['dialring',.5],5:['case',1.2],6:['bezel',2.9],7:['bezel',2.4],8:['bezel',3.2],9:['glass',3.9],10:['links',1.6],55:['links',1.6],11:['clasp',2.4],52:['clasp',2.4],53:['clasp',2.4],54:['clasp',2.4]};
const SC=.62;
try{new THREE.GLTFLoader().parse(Uint8Array.from(atob(GLB),c=>c.charCodeAt(0)).buffer,'',gl=>{
 const ms=[];gl.scene.traverse(o=>o.isMesh&&ms.push(o));
 new Set(ms.map(m=>m.material)).forEach(m=>{if(m.name==='Glass'){m.map=tex[3];m.metalnessMap=m.roughnessMap=tex[4];m.normalMap=tex[5];m.transparent=true;m.depthWrite=false}else{m.map=tex[0];m.metalnessMap=m.roughnessMap=tex[1];m.normalMap=tex[2]}m.normalScale.set(1,-1);m.needsUpdate=true});
 ms.forEach((m,i)=>{const[k,d]=SP[i]||['links',1.6];m.material=m.material.clone();m.frustumCulled=false;
  m.geometry.computeBoundingBox();const bc=m.geometry.boundingBox.getCenter(new THREE.Vector3());
  const pg=new THREE.Group();pg.rotation.x=-Math.PI/2;pg.scale.setScalar(SC);pg.position.set(0,-3.5*SC,4.1*SC);pg.add(m);
  let dir=V(0,1,0);if(k==='crown')dir=V(1,.35,0);else if(k==='case')dir=V(0,-1,0);else if(k==='links'||k==='clasp')dir=V(0,bc.z,-(bc.y-4.1)).normalize();
  add(k,pg,dir,d*SC)});
 hl(S.hl||'glass')})}catch(e){console.error(e)}
const st=new THREE.BufferGeometry(),N=220,pa=new Float32Array(N*3);for(let i=0;i<N*3;i++)pa[i]=(Math.random()-.5)*(i%3==2?10:16);st.setAttribute('position',new THREE.BufferAttribute(pa,3));
const pts=new THREE.Points(st,new THREE.PointsMaterial({color:0xC6A66A,size:.035,transparent:true,opacity:.7}));sc.add(pts);
const S={e:0,zh:11,ry:0,rx:0,hl:null};let drag=null,P=0,Ps=0,T=0,vis=true;
const COK=['glass','bezel','crown','dial','dialring','links','clasp','case'],ORD={};COK.forEach((k,i)=>ORD[k]=i);
const cos=$('#cos'),lnS=$('#ln'),ht=$('#ht'),hint=$('#hint'),ab=$('#about'),abi=$('#abi');
cos.innerHTML=COK.map((k,i)=>`<div class="co ${i%2?'r':''}" style="top:${14+Math.floor(i/2)*19}vh;${i%2?'right':'left'}:5vw"><small>0${i+1}</small><h3>${INFO[k][0]}</h3><p>${INFO[k][1]}</p></div>`).join('');
lnS.innerHTML=COK.map(()=>'<line/><circle r="3.5"/>').join('');
const cEl=[...cos.children],lEl=[...lnS.querySelectorAll('line')],dEl=[...lnS.querySelectorAll('circle')],rep={},bb=new THREE.Box3(),c3=new THREE.Vector3(),st8=COK.map(()=>false);
function fit(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<.9?58:35;cam.updateProjectionMatrix()}addEventListener('resize',fit);fit();
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function hl(key){S.hl=key;parts.forEach(p=>p.o.traverse(m=>{if(m.material&&m.material.emissive)m.material.emissive.set(p.key===key?0x6b5320:0x000000)}))}
const pts0=new THREE.Points(new THREE.BufferGeometry(),new THREE.PointsMaterial());
const ray=new THREE.Raycaster(),mp=new THREE.Vector2();
addEventListener('pointerdown',e=>{if(e.target.closest('[data-3d]')&&!e.target.closest('a,button'))drag={x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY}});
addEventListener('pointermove',e=>{if(!drag)return;S.ry+=(e.clientX-drag.x)*.008;S.rx+=(e.clientY-drag.y)*.004;S.rx=Math.max(-.6,Math.min(.6,S.rx));drag.x=e.clientX;drag.y=e.clientY});
addEventListener('pointerup',e=>{if(!drag)return;const mv=Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)>6;drag=null;if(mv||!e.target.closest('.stage')||Ps>.85)return;
 mp.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);ray.setFromCamera(mp,cam);const h=ray.intersectObjects(root.children,true)[0];if(h){let n=h.object;while(n&&!n.userData.key)n=n.parent;if(n)hl(n.userData.key===S.hl?null:n.userData.key)}});
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.create({trigger:'#intro',start:'top top',end:'bottom bottom',onUpdate:s=>P=s.progress,onRefresh:s=>{P=s.progress;Ps=P}});
$('#go').onclick=e=>{e.preventDefault();const it=$('#intro');scrollTo({top:it.offsetTop+(it.offsetHeight-innerHeight)*.16,behavior:'smooth'})};
(function loop(t){requestAnimationFrame(loop);const col=$('#collection').getBoundingClientRect().top;vis=col>innerHeight*.15;if(!vis)return;
 T=t*.001;Ps+=(P-Ps)*(RM?1:.075);const p=Ps,rp=(a,b)=>Math.min(1,Math.max(0,(p-a)/(b-a)));
 const tt=p<.74?rp(.1,.7):1-rp(.74,.84),zp=ease(rp(.82,.96)),Eg=ease(tt),narrow=innerWidth/innerHeight<.9;
 parts.forEach(q=>{const L=ease(Math.min(1,Math.max(0,(tt-ORD[q.key]*.075)/.4)));q.o.position.copy(q.b).addScaledVector(q.dir,q.d*1.8*L);if(!rep[q.key])rep[q.key]=q.o});
 const auto=(drag||RM)?0:Math.sin(T*.35)*.3,spin=RM?0:T*.12*(1-Eg);let ang=S.ry+auto+spin;ang=Math.atan2(Math.sin(ang),Math.cos(ang));
 const bt=.95-.15*Eg+S.rx;tilt.rotation.x=bt+(1.5708-bt)*zp;root.rotation.y=ang*(1-zp);
 pts.rotation.y=RM?0:T*.02;
 cam.position.set(0,.3*(1-zp),11-1.8*rp(0,.1)+Eg*(narrow?11:7.5)-zp*7.2);cam.lookAt(0,-1.6*(1-zp),0);
 R.render(sc,cam);
 ht.style.opacity=hint.style.opacity=1-rp(.02,.08);
 const r=rp(.86,.97)*150;ab.style.clipPath=`circle(${r}% at 50% 50%)`;ab.style.visibility=r>0?'visible':'hidden';abi.style.opacity=rp(.93,.99);
 const act=COK.map((k,i)=>p<.76&&tt>0&&ease(Math.min(1,Math.max(0,(tt-i*.075)/.4)))>.1);
 let top=-1;act.forEach((a,i)=>{if(a)top=i});
 COK.forEach((k,i)=>{const on=act[i]&&(!narrow||i===top);if(on!==st8[i]){st8[i]=on;cEl[i].classList.toggle('on',on);lEl[i].classList.toggle('on',on&&!narrow);dEl[i].classList.toggle('on',on)}
  if(!on||!rep[k])return;tilt.updateMatrixWorld(true);bb.setFromObject(rep[k]).getCenter(c3);c3.project(cam);
  const sx=(c3.x+1)/2*innerWidth,sy=(1-c3.y)/2*innerHeight;dEl[i].setAttribute('cx',sx);dEl[i].setAttribute('cy',sy);
  if(!narrow){const rc=cEl[i].getBoundingClientRect();lEl[i].setAttribute('x1',i%2?rc.left-8:rc.right+8);lEl[i].setAttribute('y1',rc.top+22);lEl[i].setAttribute('x2',sx);lEl[i].setAttribute('y2',sy)}});
})(0);
