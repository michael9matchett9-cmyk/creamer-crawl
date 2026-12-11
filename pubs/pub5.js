(window.PUB_MODELS=window.PUB_MODELS||{})[5]=function(T,K){
 const g=new T.Group();
 /* The Brownswood, 271 Green Lanes N4: three-storey Victorian (c.1864) ex-Wenlock Brewery corner pub.
    Main bar frontage on Green Lanes (+z), second frontage on Brownswood Road (+x), canted corner at +x/+z.
    London stock brick above, ground floor clad in dark polished larvikite with arched bays and carved spandrels. */
 const W=16,D=18,C=2.6;               // footprint along Green Lanes (x), along Brownswood Rd (z), corner cant
 const LARV=K.accent('#2e3740');      // larvikite ground floor (dark blue-grey polished stone)
 const glass=new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
 const plan=e=>{const w=W/2+e,d=D/2+e,c=C;return [[-w,-d],[w,-d],[w,d-c],[w-c,d],[-w,d]]};
 const band=(y0,y1,e,mat)=>K.extrude(g,plan(e),y1-y0,y0,mat?{mat}:{});

 /* ---- massing ---- */
 band(0,3.5,0.10,LARV);        // larvikite ground floor
 band(3.5,4.2,0.18);           // pub fascia
 band(4.2,4.35,0.26);          // fascia cornice
 band(4.35,10.9,0);            // brick upper storeys
 band(7.5,7.62,0.05);          // string course
 band(10.9,11.3,0.3);          // main cornice
 band(11.3,12.0,0.05);         // parapet
 K.hip(g,13,2.0,15,-0.5,11.3,-0.5,{ridge:0.1}); // slate roof behind parapet
 // chimney stacks on the party/rear walls
 [[-4,-D/2+0.6,1.8,0.8],[3.5,-D/2+0.6,1.8,0.8],[-W/2+0.6,2,0.8,1.8]].forEach(([x,z,w,d])=>{
  K.box(g,w,2.8,d,x,11.3,z);K.box(g,w+0.2,0.2,d+0.2,x,14.1,z);
  const n=w>1?2:1;for(let i=0;i<n;i++){const o=(i-(n-1)/2)*0.7;K.cyl(g,0.14,0.5,w>1?x+o:x,14.3,w>1?z:z+o,{seg:8})}
 });

 /* ---- facade helpers: build in a local group facing +z, then place it ---- */
 const facade=(x,z,ry)=>{const f=new T.Group();f.position.set(x,0,z);f.rotation.y=ry;g.add(f);return f};
 const arch=(f,x,yb,w,h)=>{const r=w/2,hr=h-r;
  const p=new T.Mesh(new T.PlaneGeometry(w,hr),glass);p.position.set(x,yb+hr/2,0.02);f.add(p);
  const s=new T.Mesh(new T.CircleGeometry(r,16,0,Math.PI),glass);s.position.set(x,yb+hr,0.02);f.add(s);
  const pts=[[x-r,yb],[x-r,yb+hr]];for(let i=0;i<=16;i++){const a=Math.PI-i*Math.PI/16;pts.push([x+r*Math.cos(a),yb+hr+r*Math.sin(a)])}
  pts.push([x+r,yb],[x-r,yb]);K.line(f,pts.map(([a,b])=>[a,b,0.03]))};
 const upper=(f,x)=>{ // first & second floor sash windows with sills and hoods
  K.rect(f,1.15,2.2,x,5.85,0.02);K.box(f,1.45,0.1,0.14,x,4.65,0.07);K.box(f,1.6,0.16,0.16,x,7.0,0.08);
  K.rect(f,1.15,1.85,x,9.1,0.02);K.box(f,1.45,0.1,0.14,x,8.07,0.07);K.box(f,1.55,0.14,0.14,x,10.1,0.07)};
 const ground=(f,xs,doorAt)=>{xs.forEach((x,i)=>{
   if(i===doorAt){arch(f,x,0,1.6,3.1);K.line(f,[[x,0,0.04],[x,2.2,0.04]]);K.rect(f,1.2,0.5,x,2.55,0.04)}
   else{arch(f,x,0.7,2.2,2.6);K.line(f,[[x-1.1,1.95,0.04],[x+1.1,1.95,0.04]])}
   if(i<xs.length-1)K.rect(f,0.5,0.45,(x+xs[i+1])/2,2.9,0.03,{fill:0xffffff}); // carved spandrel roundel
  })};

 /* ---- Green Lanes frontage (+z): long bar, vestibule entrance in second bay ---- */
 const gx=[-6.25,-2.95,0.35,3.65];
 const fu=facade(0,D/2,0),fg=facade(0,D/2+0.1,0),ff=facade(0,D/2+0.18,0);
 gx.forEach(x=>upper(fu,x));ground(fg,gx,1);
 K.rect(ff,9.5,0.4,-1.3,3.85,0.02);   // fascia lettering "THE BROWNSWOOD"
 // curved etched-glass vestibule: bowed glass screens either side of the door, drawn on the door arch
 [-1,1].forEach(s=>{const pts=[];for(let i=0;i<=8;i++){const t=i/8;pts.push([gx[1]+s*(0.62-0.12*Math.sin(t*Math.PI)),0.1+t*2.4,0.04])}K.line(fg,pts)});

 /* ---- Brownswood Road frontage (+x) ---- */
 const bx=[-4.1,-0.5,3.1,6.7];
 const su=facade(W/2,0,Math.PI/2),sg=facade(W/2+0.1,0,Math.PI/2),sf=facade(W/2+0.18,0,Math.PI/2);
 bx.forEach(x=>upper(su,x));ground(sg,bx,3);
 K.rect(sf,10,0.4,1.3,3.85,0.02);

 /* ---- canted corner ---- */
 const cx=W/2-C/2,cz=D/2-C/2,k=Math.SQRT1_2;
 const cu=facade(cx,cz,Math.PI/4),cg=facade(cx+0.1*k,cz+0.1*k,Math.PI/4);
 upper(cu,0);arch(cg,0,0,1.6,3.1);K.line(cg,[[0,0,0.04],[0,2.2,0.04]]);
 // hanging pub sign off the corner at first floor
 K.box(g,0.08,0.08,1.2,cx+0.75,6.9,cz+0.75,{ry:Math.PI/4});
 K.box(g,0.9,1.1,0.08,cx+1.05,5.7,cz+1.05,{ry:-Math.PI/4});

 g.userData={name:"The Brownswood",facing:"Green Lanes",corner:true,accent:"#2e3740",
  summary:"A three-storey Victorian (c.1864) ex-Wenlock Brewery corner pub of London stock brick on the Green Lanes / Brownswood Road crossroads, with a ground floor clad in dark polished larvikite, arched bar windows with carved plaster spandrels and a vestibule entrance on Green Lanes.",
  sources:["https://londonpubsgroup.camra.org.uk/viewnode.php?id=28472","https://camra.org.uk/pubs/brownswood-finsbury-park-124810","https://www.pubsgalore.co.uk/pubs/55109/","https://londonist.com/london/pubs/the-brownswood"]};
 return g;
};
