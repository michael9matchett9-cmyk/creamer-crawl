(window.PUB_MODELS=window.PUB_MODELS||{})[1]=function(T,K){ const g=new T.Group();
 /* The WB Yeats, 20 Fonthill Road N4: Victorian (c.1870) corner pub, three storeys of London stock brick
    with a cornice and parapet, flats above; dual timber pub frontage (Fonthill Road + side street);
    large timber deck out front on Fonthill Road. Main block W x D, single-storey rear wing behind. */
 const W=11, D=10, RD=4;                 // main block width (x), depth (z), rear wing depth
 const z0=(RD)/2;                        // shift so whole footprint (D+RD) is centred on origin
 const zf=z0+D/2, xr=W/2;                // front face z, right (+x) face x
 const G=4.0, F1=3.3, F2=3.0, H=G+F1+F2; // storey heights -> eaves/cornice at 10.3 m
 const P=K.accent('#2e4a3b');            // painted timber pub frontage (deep green)
 const e=0.02;

 // ---- main block + rear wing ----
 K.box(g,W,H,D,0,0,z0);
 K.box(g,W,3.6,RD,0,0,z0-D/2-RD/2);
 K.box(g,W+0.1,0.35,RD+0.1,0,3.6,z0-D/2-RD/2); // rear wing parapet coping

 // cornice + parapet (4 thin walls) with a low hidden roof behind
 K.box(g,W+0.4,0.3,D+0.4,0,H,z0-0.2+0.2);
 const ph=0.9,pt=0.3,py=H+0.3;
 K.box(g,W+0.2,ph,pt,0,py,zf-pt/2+0.1);
 K.box(g,W+0.2,ph,pt,0,py,zf-D+pt/2-0.1);
 K.box(g,pt,ph,D-0.4,xr-pt/2+0.1,py,z0);
 K.box(g,pt,ph,D-0.4,-xr+pt/2-0.1,py,z0);
 K.box(g,W+0.4,0.12,0.5,0,py+ph,zf-0.05);               // parapet coping, front
 K.box(g,0.5,0.12,D+0.4,xr-0.05,py+ph,z0);             // parapet coping, side
 K.hip(g,W-0.8,1.3,D-0.8,0,py,z0,{ridge:0.3});         // slate roof hidden behind parapet

 // chimney stacks on the party wall (-x) side
 [zf-2.2,zf-D+2.2].forEach(cz=>{
  K.box(g,1.0,2.2,1.6,-xr+0.8,py,cz);
  K.box(g,1.15,0.2,1.75,-xr+0.8,py+2.2,cz);
  [-0.4,0,0.4].forEach(o=>K.cyl(g,0.13,0.45,-xr+0.8,py+2.4,cz+o,{seg:8}));
 });

 // ---- upper floors: sash windows with lintels, string course between floors ----
 const sashF=(n,sp)=>{
  K.windows(g,n,1.15,2.0,0,G+F1/2+0.1,zf+e,sp);               // first floor (taller)
  K.windows(g,n,1.15,1.7,0,G+F1+F2/2,zf+e,sp);                 // second floor
  for(let i=0;i<n;i++){const x=(i-(n-1)/2)*sp;
   K.box(g,1.45,0.18,0.08,x,G+F1/2+1.1,zf);                     // 1st floor cornice head
   K.box(g,1.35,0.08,0.14,x,G+F1/2-0.92,zf);}                   // sill
 };
 sashF(3,3.2);
 const sp2=2.9;
 for(let i=0;i<3;i++){const z=z0+(i-1)*sp2+0.6;
  K.rect(g,1.15,2.0,xr+e,G+F1/2+0.1,z,{ry:Math.PI/2});
  K.rect(g,1.15,1.7,xr+e,G+F1+F2/2,z,{ry:Math.PI/2});
  K.box(g,0.08,0.18,1.45,xr,G+F1/2+1.1,z);
  K.box(g,0.14,0.08,1.35,xr,G+F1/2-0.92,z);}
 // string course at first floor level
 K.line(g,[[-xr,G+0.25,zf+e],[xr,G+0.25,zf+e],[xr+e,G+0.25,zf],[xr+e,G+0.25,zf-D]]);

 // ---- ground floor: dual timber pub frontage (accent) ----
 const fp=0.22;                                   // frontage projection
 K.box(g,W+fp,G,fp,fp/2,0,zf+fp/2,{mat:P});        // Fonthill Road shopfront
 K.box(g,fp,G,D-0.6,xr+fp/2,0,z0+0.3,{mat:P});      // side-street shopfront
 // fascia + cornice over both frontages
 K.box(g,W+0.6,0.7,0.35,0.15,G-0.75,zf+0.17,{mat:P});
 K.box(g,0.35,0.7,D-0.3,xr+0.17,G-0.75,z0+0.15,{mat:P});
 K.box(g,W+0.8,0.12,0.5,0.2,G-0.05,zf+0.2);
 K.box(g,0.5,0.12,D-0.1,xr+0.2,G-0.05,z0+0.1);

 // Fonthill Road: six pilasters, five bays = four windows + central double door w/ fanlight
 const zF=zf+fp, bays=5, bw=W/bays;
 for(let i=0;i<=bays;i++){const x=-W/2+i*bw;
  K.box(g,0.32,G-0.75,0.14,Math.min(x,W/2-0.16)+(i===0?0.16:0),0,zF+0.07,{mat:P});
  K.box(g,0.42,0.3,0.24,Math.min(x,W/2-0.16)+(i===0?0.16:0),G-1.05,zF+0.12,{mat:P});} // console
 for(let i=0;i<bays;i++){const x=-W/2+(i+0.5)*bw;
  if(i===2){ K.rect(g,1.5,2.5,x,1.25,zF+e,{fill:0xffffff}); K.line(g,[[x,0,zF+e],[x,2.5,zF+e]]);
             K.rect(g,1.5,0.55,x,2.85,zF+e); }
  else { K.rect(g,bw-0.6,0.7,x,0.45,zF+e);                           // panelled stallriser
         K.rect(g,bw-0.6,2.25,x,2.0,zF+e,{fill:0xffffff}); }        // big clear glass window
 }
 // side street: five pilasters, four bays of windows
 const sb=4, sd=(D-0.6)/sb, xS=xr+fp, zs0=z0+0.3+(D-0.6)/2;
 for(let i=0;i<=sb;i++){const z=zs0-i*sd;
  K.box(g,0.14,G-0.75,0.32,xS+0.07,0,Math.max(Math.min(z,zs0-0.16),zs0-(D-0.6)+0.16),{mat:P});}
 for(let i=0;i<sb;i++){const z=zs0-(i+0.5)*sd;
  K.rect(g,sd-0.6,0.7,xS+e,0.45,z,{ry:Math.PI/2});
  K.rect(g,sd-0.6,2.25,xS+e,2.0,z,{ry:Math.PI/2,fill:0xffffff});}

 // ---- large timber deck out front on Fonthill Road ----
 const dz0=zF+0.2, dd=4.6, dcz=dz0+dd/2;
 K.box(g,W+0.6,0.3,dd,0.2,0,dcz);
 for(let i=1;i<6;i++)K.line(g,[[-W/2-0.1,0.31,dz0+i*dd/6],[W/2+0.5,0.31,dz0+i*dd/6]]);
 // low timber balustrade round the deck, gap for steps at centre
 const ry=0.3, rh=0.9, xe=W/2+0.45, xw=-W/2-0.05, zb=dz0+dd-0.05;
 K.box(g,xe-0.9,0.08,0.08,(xw+(-0.9))/2,ry+rh,zb);
 K.box(g,xe-0.9,0.08,0.08,(0.9+xe)/2,ry+rh,zb);
 K.box(g,0.08,0.08,dd-0.1,xw,ry+rh,dcz);
 K.box(g,0.08,0.08,dd-0.1,xe,ry+rh,dcz);
 [[xw,zb],[-0.9,zb],[0.9,zb],[xe,zb],[xw,dz0+0.1],[xe,dz0+0.1],[xw,dcz],[xe,dcz],[-3.2,zb],[3.2,zb]]
  .forEach(([x,z])=>K.box(g,0.1,rh,0.1,x,ry,z));
 // benches + parasols
 [-3.2,3.2].forEach(x=>{
  K.box(g,1.8,0.08,0.8,x,ry+0.72,dcz);                                    // table top
  K.box(g,1.8,0.06,0.3,x,ry+0.42,dcz-0.65); K.box(g,1.8,0.06,0.3,x,ry+0.42,dcz+0.65); // benches
  K.box(g,1.4,0.42,0.06,x,ry,dcz-0.65); K.box(g,1.4,0.42,0.06,x,ry,dcz+0.65);
  K.box(g,0.08,0.72,0.08,x,ry,dcz);
  K.cyl(g,0.04,2.4,x,ry,dcz,{seg:6});
  K.cyl(g,1.35,0.55,x,ry+2.2,dcz,{rTop:0.02,seg:8});
 });

 g.userData={name:"The WB Yeats",facing:"Fonthill Road",corner:true,accent:"#2e4a3b",
  summary:"A three-storey Victorian (c.1870) London stock-brick corner pub with a corniced parapet and flats above, wrapped at ground floor by a dual painted-timber frontage of pilasters, big clear windows and a fanlit double door, fronted by a large timber deck on Fonthill Road.",
  sources:["https://camra.org.uk/pubs/william-butler-yeats-finsbury-park-124835","https://www.timeout.com/london/bars-and-pubs/wb-yeats","https://zoopla-web.prod.zoopla.co.uk/to-rent/commercial/details/69902411","https://www.pubology.co.uk/pubs/5024.html"]};
 return g; };
