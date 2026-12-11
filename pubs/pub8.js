(window.PUB_MODELS=window.PUB_MODELS||{})[8]=function(T,K){
 const g=new T.Group();
 /* The Floirin (ex-Mulberry Tree / Bailey's Corner), 563 Holloway Road N19 4DQ.
    Locally listed c1880 classical corner pub: three storeys, tiled ground floor, stock brick above,
    heavy stucco window surrounds, pedimented first-floor windows, cornice, strongly rusticated stucco quoins.
    Main frontage on Holloway Road (+z); side-street return on +x; square (quoined) corner at +x/+z. */
 const W=9.6,D=14,H0=4.2,H1=7.7,H2=10.7;   // width on Holloway Rd, depth along side street, floor levels
 const zf=D/2,xf=W/2;

 /* ---- massing ---- */
 K.box(g,W+0.12,H0,D+0.12,0,0,0);          // tiled ground floor (slightly proud)
 K.box(g,W+0.3,0.55,D+0.3,0,H0,0);         // pub fascia
 K.box(g,W+0.45,0.15,D+0.45,0,H0+0.55,0);  // fascia cornice
 K.box(g,W,H2-H0-0.7,D,0,H0+0.7,0);        // stock-brick upper storeys
 K.box(g,W+0.08,0.12,D+0.08,0,H1-0.1,0);   // second-floor sill band
 K.box(g,W+0.5,0.38,D+0.5,0,H2,0);         // main cornice
 K.box(g,W+0.1,0.75,D+0.1,0,H2+0.38,0);    // parapet
 K.box(g,W+0.22,0.1,D+0.22,0,H2+1.13,0);   // parapet coping
 K.hip(g,W-1.4,2.0,D-1.6,0,H2+0.5,-0.2,{ridge:0.3}); // slate roof behind parapet
 // chimney stacks on rear party wall and inner flank
 [[-2.6,-D/2+0.7,1.6,0.7],[2.6,-D/2+0.7,1.6,0.7],[-W/2+0.5,1.5,0.7,1.6]].forEach(([x,z,w,d])=>{
  K.box(g,w,2.6,d,x,H2+0.5,z);K.box(g,w+0.2,0.18,d+0.2,x,H2+3.1,z);
  for(let i=0;i<2;i++){const o=(i-0.5)*0.6;K.cyl(g,0.13,0.45,w>1?x+o:x,H2+3.28,w>1?z:z+o,{seg:8})}
 });

 /* ---- rusticated stucco quoins at the street corner (+x/+z) and the two outer ends ---- */
 const quoins=(x,z)=>{for(let y=H0+0.75,i=0;y<H2-0.3;y+=0.5,i++){const L=i%2?0.55:0.85;
   K.box(g,L,0.4,0.18,x-(x>0?L/2-0.09:-L/2+0.09),y,z+0.09*Math.sign(z||1));     // on +z face
   if(x>0&&z>0)K.box(g,0.18,0.4,L,x+0.09,y,z-L/2+0.09);                          // on +x face
 }};
 quoins(xf,zf);quoins(-xf,zf);
 for(let y=H0+0.75,i=0;y<H2-0.3;y+=0.5,i++){const L=i%2?0.55:0.85;K.box(g,0.18,0.4,L,xf+0.09,y,-zf+L/2-0.09)} // rear end of side return

 /* ---- facade helpers: local group facing +z ---- */
 const facade=(x,z,ry)=>{const f=new T.Group();f.position.set(x,0,z);f.rotation.y=ry;g.add(f);return f};
 const upper=(f,x)=>{
  // first floor: tall sash in heavy stucco surround with triangular pediment
  K.rect(f,1.1,2.2,x,5.95,0.03);K.rect(f,1.5,2.55,x,5.95,0.03);
  K.box(f,1.7,0.12,0.16,x,4.6,0.08);                        // sill
  K.box(f,1.7,0.12,0.18,x,7.25,0.09);                       // pediment base
  K.gable(f,1.7,0.42,0.18,x,7.37,0.09,{ridge:'z'});                     // triangular pediment
  // second floor: shorter sash with plain stucco surround
  K.rect(f,1.05,1.75,x,9.1,0.03);K.rect(f,1.4,2.05,x,9.1,0.03);
  K.box(f,1.55,0.1,0.14,x,7.98,0.07);
 };
 const ground=(f,xs,doorAt,span)=>{
  xs.forEach((x,i)=>{
   if(i===doorAt){K.rect(f,1.3,2.7,x,1.35,0.03);K.rect(f,1.3,0.55,x,3.1,0.03);K.line(f,[[x,0,0.04],[x,2.7,0.04]])}
   else{K.rect(f,2.1,2.6,x,2.0,0.03);K.line(f,[[x-1.05,2.75,0.04],[x+1.05,2.75,0.04]]);K.rect(f,2.1,0.6,x,0.35,0.03)} // big pub window + transom + tiled stallriser
  });
  // pilasters between bays and at the ends (tiled ground floor)
  const ends=[-span/2+0.2,span/2-0.2];const piers=[ends[0],...xs.slice(1).map((x,i)=>(x+xs[i])/2),ends[1]];
  piers.forEach(px=>{K.box(f,0.42,H0,0.12,px,0,0.06);K.box(f,0.56,0.22,0.16,px,H0-0.25,0.08)});
 };

 /* ---- Holloway Road frontage (+z): three bays, door in the centre ---- */
 const hx=[-3.0,0,3.0];
 const fu=facade(0,zf,0),fg=facade(0,zf+0.06,0),ff=facade(0,zf+0.15,0);
 hx.forEach(x=>upper(fu,x));ground(fg,hx,1,W+0.12);
 K.rect(ff,6.8,0.32,0,H0+0.27,0.01);       // fascia lettering

 /* ---- side-street return (+x): four bays, side door at the corner end ---- */
 const sx=[-4.8,-1.6,1.6,4.8];
 const su=facade(xf,0,Math.PI/2),sg=facade(xf+0.06,0,Math.PI/2),sf=facade(xf+0.15,0,Math.PI/2);
 sx.forEach(x=>upper(su,x));ground(sg,sx,3,D+0.12);
 K.rect(sf,9.5,0.32,0,H0+0.27,0.01);

 /* hanging pub sign off the corner at first floor */
 K.box(g,0.08,0.08,1.2,xf+0.45,6.6,zf+0.45,{ry:Math.PI/4});
 K.box(g,0.9,1.1,0.08,xf+0.75,5.4,zf+0.75,{ry:-Math.PI/4});

 g.userData={name:"The Floirin",address:"563 Holloway Road, Upper Holloway, London N19 4DQ",facing:"Holloway Road",corner:true,accent:null,
  summary:"A locally listed c1880 classical corner pub (formerly the Mulberry Tree, later Bailey's Corner, now an Irish pub): three storeys with a tiled ground-floor pub frontage, London stock brick above with heavy stucco window surrounds, pedimented first-floor windows, a cornice and strongly rusticated stucco quoins at the corners.",
  confirmed:"Address 563 Holloway Road N19 4DQ; Irish pub; former names Mulberry Tree (Tavern) and Bailey's Corner, open by 1861, formerly 4 Shakespeare Terrace; Islington local list (Grade B, ref 265): c1880 classical corner pub, three storeys, tiled ground floor, stock brick upper floors, heavy stucco window surrounds and cornice, pedimented first-floor windows, strongly rusticated stucco quoins.",
  guessed:"Name of the side street and which frontage is longer; footprint (~9.6 x 14 m); bay counts (3 on Holloway Rd, 4 on the return) and door positions; square rather than canted corner; parapet with hipped slate roof behind; chimney positions; hanging sign; frontage paint/tile colour unknown so no accent.",
  sources:["https://camra.org.uk/pubs/floirin-upper-holloway-125086","https://www.pubology.co.uk/pubs/5318.html","https://pubwiki.co.uk/LondonPubs/Islington/MulberryTree.shtml","https://www.islington.gov.uk/~/media/sharepoint-lists/public-records/planningandbuildingcontrol/information/adviceandinformation/20192020/20190925registeroflocallylistedbuildingsandshopfrontsapril2010.pdf"]};
 return g;
};
