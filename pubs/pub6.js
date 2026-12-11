(window.PUB_MODELS=window.PUB_MODELS||{})[6]=function(T,K){
 const g=new T.Group();
 /* Post-war "estate pub": two-storey brick block, shallow hipped roof, on the corner of
    Green Lanes (+z, main door, faces Clissold Park) and Collins Road (+x).
    Small walled front patio on Green Lanes; big tree-shaded beer garden at the side (-x) and rear (-z). */
 const W=18,D=13,H1=3.6,H2=3.2,H=H1+H2;
 const fz=D/2+0.02,fx=W/2+0.02;

 // main block + parapet band + hipped roof
 K.box(g,W,H,D);
 K.box(g,W+0.3,0.35,D+0.3,0,H1-0.15,0);           // fascia band over the pub frontage
 K.box(g,W+0.4,0.15,D+0.4,0,H,0);                 // eaves
 K.hip(g,W+0.4,2.4,D+0.4,0,H+0.15,0,{ridge:0.35});
 K.box(g,1.2,1.6,0.8,-4,H+0.6,-1.5);              // chimney stack
 K.box(g,1.2,1.6,0.8,4.5,H+0.6,-1.5);

 // --- Green Lanes facade (+z) ---
 // ground floor: big pub windows either side of a central door
 K.windows(g,2,3.0,2.0,-5.5,1.6,fz,3.6);
 K.windows(g,2,3.0,2.0,5.5,1.6,fz,3.6);
 K.rect(g,1.8,2.6,0,1.3,fz);                      // main double door
 K.rect(g,1.8,0.5,0,2.85,fz);                     // fanlight
 // fascia signboard
 K.rect(g,8,0.3,0,H1,D/2+0.18);
 // first floor: regular row of windows
 K.windows(g,6,1.2,1.5,0,H1+1.6,fz,2.8);
 K.line(g,[[-W/2,H1+0.35,fz],[W/2,H1+0.35,fz]]);  // sill course

 // --- Collins Road facade (+x) ---
 for(let i=0;i<3;i++)K.rect(g,2.6,2.0,fx,1.6,-3.6+i*3.6,{ry:Math.PI/2});
 K.rect(g,1.2,2.4,fx,1.2,4.9,{ry:Math.PI/2});      // corner side door
 for(let i=0;i<4;i++)K.rect(g,1.2,1.5,fx,H1+1.6,-4.5+i*3,{ry:Math.PI/2});
 K.line(g,[[fx,H1+0.35,-D/2],[fx,H1+0.35,D/2]]);

 // --- rear/side (-x) garden doors ---
 for(let i=0;i<2;i++)K.rect(g,2.2,2.4,-fx,1.2,-2.5+i*5,{ry:-Math.PI/2});

 // --- small walled front patio on Green Lanes ---
 const pz0=D/2,pz1=D/2+3.2;
 K.box(g,W,0.7,0.3,0,0,pz1);
 K.box(g,0.3,0.7,3.2,-W/2+0.15,0,(pz0+pz1)/2);
 K.box(g,0.3,0.7,3.2,W/2-0.15,0,(pz0+pz1)/2);
 for(const x of [-6,6]){K.box(g,1.6,0.75,0.7,x,0,pz0+1.6);K.box(g,1.6,0.08,0.3,x,0.45,pz0+0.9);K.box(g,1.6,0.08,0.3,x,0.45,pz0+2.3);}

 // --- big beer garden: side (-x) wrapping round the rear (-z) ---
 const gx0=-W/2-16,gx1=W/2,gz0=-D/2-10,gz1=pz1;
 // low perimeter fence
 K.box(g,0.15,1.0,gz1-gz0,gx0,0,(gz0+gz1)/2);
 K.box(g,gx1-gx0,1.0,0.15,(gx0+gx1)/2,0,gz0);
 K.box(g,16,1.0,0.15,gx0+8,0,gz1);
 K.box(g,0.15,1.0,10,gx1,0,gz0+5);
 // picnic benches (table + two seats)
 const bench=(x,z)=>{K.box(g,1.8,0.75,0.8,x,0,z);K.box(g,1.8,0.45,0.3,x,0,z-0.75);K.box(g,1.8,0.45,0.3,x,0,z+0.75);};
 for(const x of [gx0+3,gx0+7.5,gx0+12])for(const z of [-5,0,5])bench(x,z);
 for(const x of [-5,0,5])bench(x,gz0+4);
 // umbrellas
 const umb=(x,z)=>{K.cyl(g,0.05,2.4,x,0,z,{seg:6});K.cyl(g,1.4,0.5,x,2.2,z,{rTop:0.05,seg:8});};
 umb(gx0+5.2,-2.5);umb(gx0+9.8,2.5);umb(-2.5,gz0+4);
 // mature trees shading the garden
 const tree=(x,z,r)=>{K.cyl(g,0.25,3,x,0,z,{seg:8});K.cyl(g,r,r*1.4,x,3,z,{rTop:r*0.55,seg:10});K.cyl(g,r*0.55,r*0.6,x,3+r*1.4,z,{rTop:0.1,seg:10});};
 tree(gx0+2,gz0+2,2.4);tree(gx0+13,gz0+3,2.2);tree(gx0+3,gz1-2.5,2);tree(gx0+14,-7,1.8);
 // planters along the building side
 for(const z of [-4,0,4])K.box(g,0.8,0.6,2,-W/2-1,0,z);

 g.userData={name:"Clissold Park Tavern",facing:"Green Lanes",corner:true,accent:null,
  summary:"A plain post-war two-storey brick estate pub with a hipped roof on the corner of Green Lanes and Collins Road, facing the south-west corner of Clissold Park, with a small walled front patio and a big tree-shaded beer garden wrapping its side and rear.",
  sources:["https://pubwiki.co.uk/LondonPubs/StokeNewington/RobinsonCrusoe.shtml","https://camra.org.uk/pubs/clissold-park-tavern-stoke-newington-125033","https://www.pubology.co.uk/pubs/2081.html","https://closedpubs.co.uk/london/n16_stokenewington_robinsoncrusoe.html","https://www.timeout.com/london/bars-and-pubs/clissold-park-tavern"]};
 return g;
};
