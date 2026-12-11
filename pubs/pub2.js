(window.PUB_MODELS=window.PUB_MODELS||{})[2]=function(T,K){
 const g=new T.Group();
 const IVY=K.accent('#4e6b3c');
 /* ---- main corner block: 3 storeys, chamfered corner (Perth Rd +z / Ennis Rd +x) ---- */
 const W=12,FZ=7,BZ=-4,CH=1.6;            // x -6..6, z -4..7, chamfer 1.6m
 const xL=-W/2,xR=W/2;
 const H1=3.8,H2=3.2,H3=3.0,HT=H1+H2+H3;  // 10.0m to parapet coping
 K.extrude(g,[[xL,BZ],[xR,BZ],[xR,FZ-CH],[xR-CH,FZ],[xL,FZ]],HT);
 // parapet coping + string courses (lines)
 const ring=(y,o=0.02)=>K.line(g,[[xL,y,FZ+o],[xR-CH,y,FZ+o],[xR+o,y,FZ-CH],[xR+o,y,BZ]]);
 ring(H1+H2-0.05);ring(HT-0.5);
 // fascia band over the ground-floor pub front (wraps the corner)
 K.extrude(g,[[xL,FZ-0.1],[xR-CH+0.05,FZ-0.1],[xR-0.1,FZ-CH+0.05],[xR-0.1,BZ+0.4],[xR+0.25,BZ+0.4],[xR+0.25,FZ-CH+0.1],[xR-CH+0.1,FZ+0.25],[xL,FZ+0.25]],0.7,H1-0.8);
 // pilasters on Perth Rd ground floor
 [-5.8,-2.7,0.3,3.3].forEach(x=>K.box(g,0.35,H1-0.8,0.25,x,0,FZ+0.12));
 [5.2,1.6,-1.8].forEach(z=>K.box(g,0.25,H1-0.8,0.35,xR+0.12,0,z));
 // ground floor: big pub windows
 const zF=FZ+0.27,xF=xR+0.27;
 [-4.25,-1.2,1.8].forEach(x=>{K.rect(g,2.4,2.0,x,1.8,zF);K.line(g,[[x-1.2,1.1,zF],[x+1.2,1.1,zF]])});
 K.rect(g,0.8,2.3,3.85,1.15,zF);           // side door on Perth Rd (main room vestibule)
 [3.4,-0.1].forEach(z=>{K.rect(g,2.4,2.0,xF,1.8,z,{ry:Math.PI/2});K.line(g,[[xF,1.1,z-1.2],[xF,1.1,z+1.2]])});
 K.rect(g,1.0,2.3,xF,1.15,-2.9,{ry:Math.PI/2});      // Ennis Rd door
 // corner door on the chamfer
 const cx=xR-CH/2,cz=FZ-CH/2,n=0.3;
 K.rect(g,1.0,2.4,cx+n,1.2,cz+n,{ry:Math.PI/4});
 K.rect(g,0.9,1.7,cx+0.02,5.5,cz+0.02,{ry:Math.PI/4});
 K.rect(g,0.9,1.4,cx+0.02,8.3,cz+0.02,{ry:Math.PI/4});
 // fascia sign panels
 K.rect(g,9.6,0.45,-0.9,H1-0.45,FZ+0.27);
 K.rect(g,9.0,0.45,xR+0.27,H1-0.45,0.9,{ry:Math.PI/2});
 // upper windows: Perth Rd (3 bays) and Ennis Rd (3 bays)
 const zU=FZ+0.02,xU=xR+0.02;
 K.windows(g,3,1.1,1.9,-1.2,5.5,zU,3.0);K.windows(g,3,1.1,1.5,-1.2,8.35,zU,3.0);
 for(let i=0;i<3;i++){const z=-2.6+i*2.9;K.rect(g,1.1,1.9,xU,5.5,z,{ry:Math.PI/2});K.rect(g,1.1,1.5,xU,8.35,z,{ry:Math.PI/2})}
 // hanging sign (cartoon rugby player) on a bracket at the corner
 K.box(g,0.08,0.08,1.0,cx+0.7,H1+0.4,cz+0.7,{ry:Math.PI/4});
 K.box(g,0.9,1.1,0.08,cx+0.9,H1-0.75,cz+0.9,{ry:-Math.PI/4});
 // roof: hidden slate hip behind parapet + chimney stacks on the party walls
 K.hip(g,W-1.2,1.6,FZ-BZ-1.2,0,HT-0.3,(FZ+BZ)/2-0.3,{ridge:0.4});
 K.box(g,0.9,1.9,2.6,xL+0.45,HT,1.0);K.box(g,2.4,1.6,0.8,-2.5,HT,BZ+0.4);
 [-0.85,-0.3,0.25].forEach(z=>K.cyl(g,0.14,0.5,xL+0.45,HT+1.9,z+1.0,{seg:8}));
 /* ---- ivy mantle (the building is famously ivy-clad): green piers between windows, ragged tops ---- */
 const ivyF=[[-5.65,0.7,9.6],[-2.7,1.6,10.2],[0.3,1.6,9.9],[3.3,1.6,10.1]];
 ivyF.forEach(([x,w,top])=>{const m=K.box(g,w,top-H1,0.3,x,H1,FZ+0.15,{mat:IVY});});
 K.box(g,10.4,0.45,0.32,-0.85,HT-0.2,FZ+0.16,{mat:IVY});   // ivy spilling over the parapet
 const ivyE=[[-3.75,0.5,10.0],[-1.15,1.8,10.3],[1.75,1.8,9.7],[4.35,1.7,10.2]];
 ivyE.forEach(([z,w,top])=>K.box(g,0.3,top-H1,w,xR+0.15,H1,z,{mat:IVY}));
 K.box(g,0.32,0.45,9.5,xR+0.16,HT-0.2,0.75,{mat:IVY});
 K.box(g,0.3,HT-H1+0.4,0.7,cx+0.75,H1,cz+0.75,{mat:IVY,ry:Math.PI/4});
 /* ---- back room (former billiards hall) with blocked roof lantern ---- */
 const RB=-12;
 K.box(g,10,4.4,8,-1,0,(BZ+RB)/2);
 K.box(g,4.5,0.7,3.0,-1,4.4,(BZ+RB)/2);
 K.gable(g,4.5,0.8,3.0,-1,5.1,(BZ+RB)/2);
 K.rect(g,1.6,2.4,-1,1.2,RB-0.02,{});                // garden doors (face -z; outline only)
 K.box(g,2.0,4.4,8,5.0,0,(BZ+RB)/2);                   // service yard wall/outbuilding on Ennis Rd
 /* ---- walled garden behind, with the stacked timber deck "treehouse" ---- */
 const GZ0=RB,GZ1=-25;
 K.box(g,0.3,2.4,GZ0-GZ1,xL+0.15,0,(GZ0+GZ1)/2);
 K.box(g,0.3,2.4,GZ0-GZ1,xR-0.15,0,(GZ0+GZ1)/2);
 K.box(g,W,2.4,0.3,0,0,GZ1+0.15);
 const deck=(x0,x1,z0,z1,y,rail)=>{          // platform on posts with a rail
  const w=x1-x0,d=z0-z1,x=(x0+x1)/2,z=(z0+z1)/2;
  K.box(g,w,0.25,d,x,y-0.25,z);
  [[x0+0.15,z0-0.15],[x1-0.15,z0-0.15],[x0+0.15,z1+0.15],[x1-0.15,z1+0.15]].forEach(([px,pz])=>K.box(g,0.18,y-0.25,0.18,px,0,pz));
  const r=y+1.0;rail.forEach(s=>{const P={n:[[x0,r,z0],[x1,r,z0]],s:[[x0,r,z1],[x1,r,z1]],w:[[x0,r,z0],[x0,r,z1]],e:[[x1,r,z0],[x1,r,z1]]}[s];K.line(g,P);
   const [a,b]=P;const steps=Math.max(2,Math.round(Math.hypot(b[0]-a[0],b[2]-a[2])/1.2));
   for(let i=0;i<=steps;i++){const t=i/steps,px=a[0]+(b[0]-a[0])*t,pz=a[2]+(b[2]-a[2])*t;K.line(g,[[px,y,pz],[px,r,pz]])}});
 };
 const stair=(x,z,dx,dz,y0,y1,w,axis)=>{      // straight flight of block steps
  const nS=Math.round((y1-y0)/0.3),rise=(y1-y0)/nS;
  for(let i=0;i<nS;i++){const t=(i+0.5)/nS,sx=x+dx*t,sz=z+dz*t,run=Math.hypot(dx,dz)/nS;
   if(axis==='z')K.box(g,w,y0+rise*(i+1)-0.0,run,sx,0,sz);else K.box(g,run,y0+rise*(i+1),w,sx,0,sz)}
 };
 // level 1 terrace off the back room, level 2 across the back, level 3 crow's nest with pergola
 deck(-6,-0.5,-15.5,-19.5,1.5,['s','e']);
 deck(-6,2.5,-20.5,-25,3.0,['n','e']);
 deck(2.5,6,-17,-25,4.5,['n','w']);
 stair(0.6,-13.2,0,-5.8,0,1.5,1.1,'z');                // ground -> deck 1 (rises toward -z)
 stair(-5.4,-19.5,0,-1.0,1.5,3.0,1.1,'z');             // deck 1 -> deck 2
 K.box(g,1.1,1.5,1.0,-5.4,0,-19.0);                     // stair landing base
 stair(1.5,-21.0,1.0,0,3.0,4.5,1.6,'x');               // deck 2 -> deck 3
 // pergola over the top deck (palms/foliage implied by green-free white slats)
 [[2.7,-17.2],[5.8,-17.2],[2.7,-24.8],[5.8,-24.8]].forEach(([x,z])=>K.box(g,0.15,2.4,0.15,x,4.5,z));
 for(let i=0;i<6;i++)K.box(g,3.4,0.12,0.12,4.25,6.9,-17.5-i*1.45);
 K.box(g,0.15,0.15,8.0,2.7,6.75,-21);K.box(g,0.15,0.15,8.0,5.8,6.75,-21);
 // booths/benches on the decks and at ground level
 [[-4.5,1.5,-17.5],[-2.5,1.5,-17.5],[-4,3.0,-22.8],[-1,3.0,-22.8],[4.2,4.5,-19],[4.2,4.5,-23]].forEach(([x,y,z])=>{K.box(g,1.6,0.75,0.8,x,y,z);K.box(g,1.6,0.45,0.35,x,y,z+0.7);K.box(g,1.6,0.45,0.35,x,y,z-0.7)});
 [[3.5,-13.5]].forEach(([x,z])=>{K.box(g,1.6,0.75,0.8,x,0,z)});
 g.userData={name:"The Faltering Fullback",facing:"Perth Road",corner:true,accent:"#4e6b3c",
  summary:"A Victorian (c.1870s) three-storey corner pub on the wedge where Ennis Road meets Perth Road, its brick front almost buried in ivy above a fascia that wraps a splayed corner door, backed by a former billiards room and a walled garden climbing in stacked timber decks and stairs like a treehouse.",
  sources:["https://camra.org.uk/pubs/faltering-fullback-finsbury-park-124834","https://londonpubsgroup.camra.org.uk/viewnode.php?id=54252","https://www.pubology.co.uk/pubs/7190.html","https://www.timeout.com/london/bars-and-pubs/faltering-fullback","https://falteringfullback.opalstacked.com/blog/article/my-london-the-ivy-clad-faltering-fullback-is-one-o/"]};
 return g;
};
