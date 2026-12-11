(window.PUB_MODELS=window.PUB_MODELS||{})[3]=function(T,K){
 const g=new T.Group(), b=new T.Group(); g.add(b); b.position.z=2.75; // centre footprint incl. rear yard
 /* 6 Ferme Park Road: a 1989 shop conversion inside a late-Victorian three-storey shop parade.
    Modelled as two shop-unit bays of the parade (mid-terrace), pub frontage on the ground floor. */
 const W=11, D=14, G=4.0, U=3.2, H=G+2*U;           // width, depth, ground storey, upper storeys, eaves
 const zf=D/2, zw=zf+0.02, half=W/2;
 // main block
 K.box(b,W,H,D,0,0,0);
 // parapet + crowning cornice on the front
 K.box(b,W,0.9,0.35,0,H,zf-0.175);
 K.box(b,W+0.2,0.18,0.55,0,H+0.9,zf-0.2);
 // shallow pitched roof behind the parapet (ridge along x), set back from front
 K.gable(b,W-0.4,2.2,D-1.2,0,H,-0.5);
 // party-wall chimney stacks on both flanks, front and rear
 for(const sx of[-1,1])for(const cz of[zf-2.2,-zf+2.5]){
  K.box(b,0.8,1.9,1.4,sx*(half-0.4),H+0.6,cz);
  for(const p of[-0.18,0.18])K.cyl(b,0.12,0.45,sx*(half-0.4),H+2.5,cz+p*2,{seg:8});
  K.box(b,0.95,0.12,1.55,sx*(half-0.4),H+2.5-0.12,cz);
 }
 // pilasters with console brackets dividing the two shop units
 for(const px of[-half+0.2,0,half-0.2]){
  K.box(b,0.4,G-0.6,0.18,px,0,zf+0.09);
  K.box(b,0.5,0.6,0.35,px,G-0.6,zf+0.175);
 }
 // fascia (sign board) and cornice over the pub front
 K.box(b,W-0.1,0.6,0.25,0,G-0.6,zf+0.125);
 K.box(b,W+0.1,0.12,0.4,0,G,zf+0.2);
 K.rect(b,W-1.6,0.36,0,G-0.3,zf+0.27);              // lettering panel "NICHOLAS NICKLEBY"
 // shopfront glazing: stallriser line + large windows, entrance door in left unit, pair of windows right
 const uw=half-0.4;                                  // clear width of a unit between pilasters
 for(const sx of[-1,1]){
  const cx=sx*half/2;
  K.line(b,[[cx-uw/2,0.7,zw],[cx+uw/2,0.7,zw]]);
  K.line(b,[[cx-uw/2,2.75,zw],[cx+uw/2,2.75,zw]]);   // transom line
  if(sx<0){
   K.rect(b,1.2,2.7,cx-1.7,1.35,zw);                 // recessed door
   K.rect(b,1.2,0.5,cx-1.7,3.0,zw);                  // fanlight
   K.rect(b,2.9,2.0,cx+0.65,1.73,zw);                // window
   K.windows(b,3,0.9,0.5,cx+0.65,3.0,zw,0.97);
  }else{
   K.windows(b,2,2.2,2.0,cx,1.73,zw,2.35);
   K.windows(b,4,1.0,0.5,cx,3.0,zw,1.15);
  }
 }
 // upper floors: two tall sashes per unit per floor, with cill and string courses
 for(let f=0;f<2;f++){
  const y0=G+f*U, wh=f===0?1.9:1.6, wy=y0+0.55+wh/2;
  K.line(b,[[-half,y0+0.35,zw],[half,y0+0.35,zw]]);
  for(const sx of[-1,1])K.windows(b,2,0.95,wh,sx*half/2,wy,zw,2.4);
  for(const sx of[-1,1])for(const o of[-1.2,1.2])K.box(b,1.15,0.1,0.15,sx*half/2+o,y0+0.5,zf+0.07);
 }
 // hanging pub sign on a bracket at the left end
 K.box(b,0.08,0.08,0.9,-half+0.6,G+1.5,zf+0.45);
 K.box(b,0.06,1.0,0.7,-half+0.6,G+0.45,zf+0.6);
 // single-storey rear extension and rear drinking-area wall
 K.box(b,W-1.0,3.2,3.5,0,0,-zf-1.75);
 K.box(b,W-0.8,0.2,3.7,0,3.2,-zf-1.75);
 K.box(b,0.2,1.8,3,-half+0.1,0,-zf-3.5-1.5);
 K.box(b,0.2,1.8,3,half-0.1,0,-zf-3.5-1.5);
 K.box(b,W,1.8,0.2,0,0,-zf-3.5-3+0.1);
 // side (party) walls read as plain; mark the terrace continuation with stub lines on the flanks
 for(const sx of[-1,1])K.line(b,[[sx*half,G,zf],[sx*half,G,-zf]]);
 g.userData={name:"Nicholas Nickleby",facing:"Ferme Park Road",corner:false,accent:null,
  summary:"A 1989 conversion of former shops at 6 Ferme Park Road, near its Stroud Green Road end, now Bohem Brewery's Czech-style pub; exterior photos could not be inspected, so it is modelled as two bays of a typical three-storey late-Victorian brick shop parade with a pub shopfront, fascia, hanging sign and a rear drinking area.",
  sources:["https://pubology.co.uk/pubs/7186.html","https://camra.org.uk/pubs/nicholas-nickleby-stroud-green-124842","https://northlondon.camra.org.uk/viewnode.php?id=9763","https://morningadvertiser.co.uk/Article/2024/07/08/Bohem-bring-Czech-twist-to-London-pub/","https://www.inapub.co.uk/venues/nicholas-nickleby/london/n44ed/14559"]};
 return g;
};
