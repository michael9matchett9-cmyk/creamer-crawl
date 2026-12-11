(window.PUB_MODELS=window.PUB_MODELS||{})[4]=function(T,K){
 const g=new T.Group();
 /* Main block: 3-storey Victorian former hotel, flat-fronted, on Green Lanes (facade at +z) */
 const W=16, D=14, z0=2.6;            // main block centre shifted back so the front terrace sits in front
 const G=4.2, U=3.3, H=G+2*U;          // ground floor, two upper storeys
 const fz=z0+D/2;                      // front face z
 K.box(g,W,H,D,0,0,z0);
 // parapet + cornice
 K.box(g,W+0.3,0.25,D+0.3,0,H,z0);    // cornice band
 K.box(g,W,0.8,0.3,0,H+0.25,fz-0.15); // front parapet
 K.box(g,0.3,0.8,D-0.6,-W/2+0.15,H+0.25,z0);
 K.box(g,0.3,0.8,D-0.6,W/2-0.15,H+0.25,z0);
 // central raised name panel on parapet
 K.box(g,5,1.2,0.35,0,H+0.25,fz-0.2);
 K.rect(g,4.2,0.6,0,H+0.85,fz+0.0);
 // hipped slate roof behind parapet
 K.hip(g,W-1.2,2.4,D-1.6,0,H+0.25,z0,{ridge:0.35});
 // chimney stacks on the flank walls
 [-1,1].forEach(s=>{K.box(g,0.9,2.6,2.2,s*(W/2-0.8),H+0.25,z0-1.5);K.box(g,1.05,0.2,2.35,s*(W/2-0.8),H+2.85,z0-1.5);});
 // string courses
 K.line(g,[[-W/2,G,fz+0.02],[W/2,G,fz+0.02]]);
 K.line(g,[[-W/2,G+U,fz+0.02],[W/2,G+U,fz+0.02]]);
 // upper storeys: 5 bays of tall sash windows with sill/heads
 const zf=fz+0.02;
 [G+U/2+0.1, G+U+U/2+0.05].forEach((y,i)=>{
  K.windows(g,5,1.2,i?1.9:2.1,0,y,zf,2.9);
  K.windows(g,5,1.6,0.15,0,y-(i?1.05:1.15),zf+0.04,2.9);   // sills
 });
 // ground-floor pub frontage: pilasters, fascia, big windows, central door
 K.box(g,W+0.2,0.9,0.35,0,G-1.0,fz);                           // fascia
 K.rect(g,W-1.5,0.45,0,G-0.55,fz+0.37);                         // signboard on fascia
 for(let i=0;i<6;i++)K.box(g,0.45,G-1.0,0.3,-W/2+0.25+i*(W-0.5)/5,0,fz);  // pilasters
 const bayW=(W-0.5)/5;
 for(let i=0;i<5;i++){const x=-W/2+0.25+(i+0.5)*bayW;
  if(i===2){K.rect(g,1.8,2.6,x,1.3,zf+0.3);K.rect(g,1.8,0.6,x,2.9,zf+0.3);}   // main doors + fanlight
  else K.rect(g,bayW-1.1,2.2,x,1.9,zf+0.3);}
 // side return (+x): windows on the flank
 const xf=W/2+0.02;
 [-1,0,1].forEach(i=>{const z=z0+1+i*3.2;
  K.rect(g,1.2,2.0,xf,G+U/2+0.1,z,{ry:Math.PI/2});
  K.rect(g,1.2,1.9,xf,G+U+U/2+0.05,z,{ry:Math.PI/2});
  K.rect(g,1.8,2.2,xf,1.9,z,{ry:Math.PI/2});});
 // covered front terrace: semi-permanent canopy out to the pavement
 const tD=4, tz=fz+tD/2;
 for(let i=0;i<5;i++)K.cyl(g,0.08,2.6,-W/2+0.6+i*(W-1.2)/4,0,fz+tD-0.2,{seg:8});
 K.box(g,W,0.15,tD,0,2.6,tz);                                    // flat canopy deck
 const s=new T.Shape();s.moveTo(-tD/2,0);s.lineTo(tD/2,0);s.lineTo(tD/2,0.25);s.lineTo(-tD/2,0.9);s.closePath();
 const cg=new T.ExtrudeGeometry(s,{depth:W,bevelEnabled:false});cg.translate(0,0,-W/2);cg.rotateY(Math.PI/2);cg.translate(0,2.75,tz);
 K.add(g,cg);                                                    // lean-to canopy roof sloping to the street
 K.box(g,W,0.9,0.08,0,0,fz+tD-0.2);                              // low terrace screen
 // rear single-storey back room (live music / comedy)
 K.box(g,W-2,4.6,9,0,0,z0-D/2-4.5);
 K.box(g,W-1.7,0.4,9.3,0,4.6,z0-D/2-4.5);
 [-1,0,1].forEach(i=>K.rect(g,1.2,1.6,W/2-1+0.02,2.4,z0-D/2-4.5+i*2.6,{ry:Math.PI/2}));

 g.userData={name:"The Finsbury",facing:"Green Lanes",corner:false,accent:null,
  summary:"A big three-storey Victorian former hotel (the Finsbury Park Hotel/Tavern, trading by 1871) on Green Lanes facing the Manor House corner of Finsbury Park, with a parapeted front, pub frontage on the ground floor, a semi-permanent covered terrace running out to the pavement and a back room with a stage behind.",
  sources:["https://camra.org.uk/pubs/124813","https://pubology.co.uk/pubs/7187.html","https://www.timeout.com/london/bars-and-pubs/the-finsbury","https://pubwiki.co.uk/Middlesex/FinsburyPark/FinsburyParkHotel.shtml"]};
 return g;
};
