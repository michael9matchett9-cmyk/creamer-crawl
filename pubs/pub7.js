(window.PUB_MODELS=window.PUB_MODELS||{})[7]=function(T,K){ const g=new T.Group();
 /* The Auld Shillelagh, 105 Stoke Newington Church Street.
    Listing: narrow 2 storeys + attic, 1 window wide, early C19 stock brick front with parapet,
    slate mansard with one dormer, small modern projecting pub front. Long bar behind, garden at back.
    Facade (+z) = Church Street; alley along +x. */
 const W=3.8;                 // one-bay frontage
 const FD=8;                  // front (listed) range depth
 const RD=12;                 // long single-storey rear bar
 const GD=7;                  // beer garden
 const TOT=FD+RD+GD;          // 27
 const zF=TOT/2;              // street face
 const zR=zF-FD;              // back of front range
 const zB=zR-RD;              // back of bar = start of garden
 const zG=-TOT/2;             // end of garden
 const GH=3.5, FH=3.0, PAR=0.8;
 const eaves=GH+FH;           // 6.5 top of first floor
 const green=K.accent('#1f4a35');
 const front=zF+0.02;

 /* ---- front range: brick box to parapet ---- */
 K.box(g,W,eaves+PAR,FD,0,0,zF-FD/2);
 K.box(g,W+0.06,0.12,0.14,0,eaves+PAR,zF-0.05);           // parapet coping
 K.line(g,[[-W/2,eaves,front],[W/2,eaves,front]]);         // parapet base / string course
 // first floor: one tall sash under a gauged flat arch
 K.rect(g,1.1,1.9,0,GH+1.45,front);
 K.rect(g,1.1,0.95,0,GH+1.45+0.475,front);                 // meeting rail
 K.rect(g,1.3,0.22,0,GH+2.52,front);                       // flat brick arch
 K.rect(g,1.3,0.08,0,GH+0.46,front);                       // sill

 /* ---- slate mansard behind the parapet ---- */
 const mH=2.4, mf=zF-0.35, mb=zR+0.3;
 const s=new T.Shape();
 s.moveTo(mf,0); s.lineTo(mf-1.1,mH); s.lineTo(mb+0.9,mH); s.lineTo(mb,0); s.closePath();
 const mg=new T.ExtrudeGeometry(s,{depth:W-0.1,bevelEnabled:false});
 mg.rotateY(-Math.PI/2); mg.translate((W-0.1)/2,eaves,0);
 K.add(g,mg);
 // single dormer on the front slope
 const dz=mf-0.45, dy=eaves+0.45;
 K.box(g,1.2,1.35,1.0,0,dy,dz-0.3);
 K.gable(g,1.4,0.45,1.15,0,dy+1.35,dz-0.3,{ridge:'z'});
 K.rect(g,0.75,1.0,0,dy+0.65,dz+0.22);
 // party-wall chimney stacks rising through the mansard
 K.box(g,0.6,mH+1.1,0.9,-W/2+0.3,eaves,zR+1.6);
 K.box(g,0.6,mH+1.1,0.9, W/2-0.3,eaves,zR+1.6);
 K.cyl(g,0.12,0.35,-W/2+0.3,eaves+mH+1.1,zR+1.6);
 K.cyl(g,0.12,0.35, W/2-0.3,eaves+mH+1.1,zR+1.6);

 /* ---- small projecting pub front (painted, the accent) ---- */
 const pD=0.45, pz=zF+pD/2, pf=zF+pD+0.02;
 K.box(g,W,0.25,pD+0.1,0,0,pz+0.05);                       // stall plinth
 K.box(g,W,GH-0.15,pD,0,0,pz,{mat:green});                  // painted front
 K.box(g,W+0.2,0.55,pD+0.25,0,GH-0.7,pz+0.12,{mat:green});  // fascia
 K.box(g,W+0.3,0.12,pD+0.35,0,GH-0.15,pz+0.17);             // fascia cornice
 const ff=zF+pD+0.12+0.15;                                  // fascia face
 K.rect(g,W-0.3,0.32,0,GH-0.42,ff+0.02,{fill:'#f4efe2'});    // "THE AULD SHILLELAGH" name band
 // door at the alley end, one big window, stall panels
 K.rect(g,0.95,2.35,W/2-0.75,0.25+1.175,pf,{fill:'#ffffff'});
 K.rect(g,2.1,1.85,-0.55,1.05+0.925,pf,{fill:'#ffffff'});
 K.rect(g,2.1,0.6,-0.55,0.6,pf);
 K.rect(g,2.1,0.4,-0.55,2.9+0.2,pf,{fill:'#ffffff'});       // transom lights
 // hanging sign on a bracket at first-floor level, alley corner
 K.box(g,0.06,0.06,0.9,W/2-0.25,GH+1.9,zF+0.45);
 K.box(g,0.08,0.85,0.65,W/2-0.25,GH+1.0,zF+0.6,{mat:green});

 /* ---- long narrow bar behind (single storey, flat roof) ---- */
 K.box(g,W,GH+0.3,RD,0,0,zR-RD/2);
 K.box(g,W+0.06,0.1,RD,0,GH+0.3,zR-RD/2);                  // coping
 K.box(g,1.2,0.35,2.0,0,GH+0.4,zR-4);                       // roof lanterns
 K.box(g,1.2,0.35,2.0,0,GH+0.4,zR-8.5);

 /* ---- alley elevation (+x) ---- */
 const ax=W/2+0.02, ry=Math.PI/2;
 K.rect(g,0.9,1.5,ax,GH+1.5,zF-4.5,{ry});                   // side sash, front range
 K.rect(g,0.9,1.5,ax,1.6,zF-5.5,{ry});
 for(let i=0;i<3;i++) K.rect(g,0.9,1.3,ax,1.9,zR-2.5-i*3.2,{ry});  // bar windows
 K.rect(g,1.0,2.2,ax,1.1,zB+1.0,{ry});                       // side door to garden

 /* ---- beer garden ---- */
 K.box(g,W,0.05,GD,0,0,zB-GD/2);
 K.box(g,0.2,1.9,GD,-W/2+0.1,0,zB-GD/2);                     // party wall
 K.box(g,0.2,1.9,GD, W/2-0.1,0,zB-GD/2);                     // alley wall
 K.box(g,W,1.9,0.2,0,0,zG+0.1);                              // back wall
 for(const z of [zB-2.2,zB-5]){                              // picnic benches
  K.box(g,1.6,0.75,0.7,0,0.05,z);
  K.box(g,1.6,0.45,0.25,0,0.05,z+0.6);
  K.box(g,1.6,0.45,0.25,0,0.05,z-0.6);
 }
 K.cyl(g,0.03,2.2,0,0.8,zB-3.6,{seg:6});                      // parasol
 K.cyl(g,0.02,0.45,0,2.6,zB-3.6,{rTop:0.02,seg:8});
 const pg=new T.ConeGeometry(1.1,0.5,8); pg.translate(0,3.0,zB-3.6); K.add(g,pg);

 g.userData={name:"The Auld Shillelagh",facing:"Stoke Newington Church Street",corner:true,accent:"#1f4a35",
  summary:"A tiny one-bay, two-storey early-19th-century stock-brick terrace house with a parapet and slate mansard attic with a single dormer, fronted by a small projecting dark-green pub front beside an alleyway, opening into a long narrow single-storey bar and a beer garden behind.",
  sources:["https://historicengland.org.uk/listing/the-list/list-entry/1235422","https://britishlistedbuildings.co.uk/101235422-105-and-107-stoke-newington-church-street-n16-stoke-newington-ward","https://londonist.com/pubs/the-auld-shillelagh","https://www.pubsgalore.co.uk/pubreviews/25618/","https://www.pubology.co.uk/pubs/2070.html"]};
 return g; };
