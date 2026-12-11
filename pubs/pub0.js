(window.PUB_MODELS=window.PUB_MODELS||{})[0]=function(T,K){ const g=new T.Group();
 /* North Nineteen: c.1960 post-war rebuild (ex-Enterprise, Watney's) - plain three-storey flat-roofed brick block
    on the corner of Sussex Way (+z, address street) and Kingsdown Road (+x). Two trade areas with big picture
    windows, a partly covered dog-leg trade terrace wrapping the front and side, and a rooftop courtyard. */
 const W=14, D=11, z0=-3, z1=8;            // main block: x -7..7, z -3..8
 const G=3.6, F=3.0, H=G+2*F;               // ground 3.6 m, two 3.0 m upper storeys -> 9.6 m
 const zc=(z0+z1)/2, RED=K.accent('#9b2d2a');
 const zf=z1+0.02, xf=W/2+0.02, R=Math.PI/2;
 const side=(n,w,h,zm,y,sp)=>{for(let i=0;i<n;i++)K.rect(g,w,h,xf,y,zm+(i-(n-1)/2)*sp,{ry:R})}; // windows on the +x (Kingsdown Rd) face

 // main block + parapet coping
 K.box(g,W,H,D,0,0,zc);
 K.box(g,W+0.2,0.35,D+0.2,0,H,zc);
 // single-storey rear wing carrying the rooftop courtyard
 const wd=5, wz=z0-wd/2;
 K.box(g,W,G,wd,0,0,wz);
 K.box(g,W+0.1,0.15,wd+0.1,0,G,wz);

 // ground-floor fascia / sign band (accent) on both street fronts
 K.box(g,W+0.3,0.7,0.2,0,G-0.85,z1+0.1,{mat:RED});
 K.box(g,0.2,0.7,D+0.3,W/2+0.1,G-0.85,zc,{mat:RED});

 // ground floor: large picture windows + doors
 K.windows(g,3,3.0,1.9,-1.6,1.45,zf,3.6);
 K.rect(g,1.2,2.3,5.4,1.15,zf);                       // main door, Sussex Way, near the corner
 side(2,3.0,1.9,1.2,1.45,3.6);                      // Kingsdown Road side
 K.rect(g,1.2,2.3,xf,1.15,5.6,{ry:R});               // side door to second bar

 // upper floors: regular punched windows (5 bays front, 4 bays side)
 for(const y of [G+1.5, G+F+1.5]){
  K.windows(g,5,1.4,1.5,0,y,zf,2.6);
  side(4,1.4,1.5,zc,y,2.6);
 }
 // first-floor string course
 K.line(g,[[-W/2,G+F,zf],[xf,G+F,zf],[xf,G+F,z0]]);

 // roof: stair/lift housing to rooftop + vents
 K.box(g,3,2.4,2.6,-4,H+0.35,z0+1.6);
 K.rect(g,0.9,2.0,-4,H+0.35+1.0,z0+1.6+1.32);
 K.box(g,0.6,1.0,0.6,3.5,H+0.35,zc);
 K.box(g,0.6,1.0,0.6,4.5,H+0.35,zc);

 // rooftop courtyard on the wing: railing + parasols
 const ry=G+0.15, rh=1.1, xa=-W/2+0.2, xb=W/2-0.2, za=z0-wd+0.2, zb=z0-0.05;
 K.line(g,[[xa,ry+rh,zb],[xa,ry+rh,za],[xb,ry+rh,za],[xb,ry+rh,zb]]);
 for(let x=xa;x<=xb+0.01;x+=(xb-xa)/6)K.line(g,[[x,ry,za],[x,ry+rh,za]]);
 for(const z of [za+(zb-za)/3,za+2*(zb-za)/3,zb]){K.line(g,[[xa,ry,z],[xa,ry+rh,z]]);K.line(g,[[xb,ry,z],[xb,ry+rh,z]]);}
 const parasol=(x,y,z)=>{K.cyl(g,0.04,2.2,x,y,z,{seg:6});K.cyl(g,1.3,0.5,x,y+1.9,z,{rTop:0.02,seg:8});K.box(g,0.8,0.75,0.8,x,y,z)};
 parasol(-3,ry,wz); parasol(2.5,ry,wz);

 // dog-leg trade terrace wrapping front (+z) and side (+x): low fence, partly covered at the front
 const tz=z1+2.6, tx=W/2+2.4;
 K.box(g,W+2.4,0.9,0.08,1.2,0,tz);                   // front fence along Sussex Way
 K.box(g,0.08,0.9,tz-z0,tx,0,(tz+z0)/2);             // side fence along Kingsdown Road
 // canopy over front seating
 K.box(g,7.5,0.15,2.4,-3.2,2.7,z1+1.2);
 for(const x of [-6.8,0.4])K.cyl(g,0.05,2.7,x,0,tz-0.25,{seg:6});
 // picnic benches
 const bench=(x,z,ry0)=>{K.box(g,1.8,0.75,0.8,x,0,z,{ry:ry0});};
 for(const x of [-5,-2,3.5])bench(x,z1+1.3,0);
 for(const z of [1,5])bench(W/2+1.2,z,R);
 parasol(W/2+1.2,0,-1.2);

 g.userData={name:"North Nineteen",facing:"Sussex Way",corner:true,accent:"#9b2d2a",
  summary:"A plain c.1960 post-war rebuild: a three-storey, flat-roofed brick block on the corner of Sussex Way and Kingsdown Road, with big ground-floor picture windows, a partly covered dog-leg trade terrace wrapping the front and side, and a rooftop courtyard.",
  sources:["https://media.rightmove.co.uk/261k/260759/145420907/260759_2460409-lh_DOC_02_0004.pdf","https://www.pubology.co.uk/pubs/4534.html","https://camra.org.uk/pubs/north-nineteen-upper-holloway-125091","https://timeout.com/london/bars-and-pubs/north-nineteen","https://useyourlocal.com/pubs/north-nineteen-holloway-6568"]};
 return g; };
