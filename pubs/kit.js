/* Pub modelling kit. Units are METRES. Origin = ground centre of the building footprint.
   +y is up. The pub's MAIN ENTRANCE FACADE faces +z (toward the street the door is on).
   Style: white faces, 1px black outlines (like an architect's isometric line drawing). */
window.makePubKit=function(T){
 const cache={};
 const face=new T.MeshBasicMaterial({color:0xffffff,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1});
 const ink=new T.LineBasicMaterial({color:0x111111});
 const accent=hex=>cache[hex]||(cache[hex]=new T.MeshBasicMaterial({color:hex,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1}));
 /* add any geometry as a white (or given) mesh plus its outline */
 const add=(g,geo,mat=face,thresh=25)=>{const m=new T.Mesh(geo,mat);m.castShadow=true;g.add(m);g.add(new T.LineSegments(new T.EdgesGeometry(geo,thresh),ink));return m};
 const place=(geo,x,y,z,ry)=>{if(ry)geo.rotateY(ry);geo.translate(x,y,z);return geo};
 /* box sitting ON y (y = its base), centred at x,z */
 const box=(g,w,h,d,x=0,y=0,z=0,o={})=>{const geo=new T.BoxGeometry(w,h,d);geo.translate(0,h/2,0);return add(g,place(geo,x,y,z,o.ry),o.mat||face)};
 /* cylinder sitting on y */
 const cyl=(g,r,h,x=0,y=0,z=0,o={})=>{const geo=new T.CylinderGeometry(o.rTop??r,r,h,o.seg||16);geo.translate(0,h/2,0);return add(g,place(geo,x,y,z,o.ry),o.mat||face,o.thresh??30)};
 /* gable roof: triangular prism, base w (along x) by d (along z), ridge height h, ridge runs along x.
    set o.ridge='z' to run the ridge along z instead. base sits on y */
 const gable=(g,w,h,d,x=0,y=0,z=0,o={})=>{
  const s=new T.Shape();const half=(o.ridge==='z'?w:d)/2;s.moveTo(-half,0);s.lineTo(half,0);s.lineTo(0,h);s.closePath();
  const len=o.ridge==='z'?d:w;const geo=new T.ExtrudeGeometry(s,{depth:len,bevelEnabled:false});geo.translate(0,0,-len/2);
  if(o.ridge!=='z')geo.rotateY(Math.PI/2);return add(g,place(geo,x,y,z,o.ry),o.mat||face)};
 /* hipped/pyramid roof: 4-sided pyramid frustum over w x d, height h, ridge length as fraction of w (0 = pyramid) */
 const hip=(g,w,h,d,x=0,y=0,z=0,o={})=>{const r=o.ridge||0;const P=[[-w/2,0,-d/2],[w/2,0,-d/2],[w/2,0,d/2],[-w/2,0,d/2],[-w*r/2,h,0],[w*r/2,h,0]];
  const v=[];const tri=(a,b,c)=>v.push(...P[a],...P[b],...P[c]);tri(0,4,1);tri(1,4,5);tri(1,5,2);tri(2,5,3);tri(3,5,4);tri(3,4,0);tri(0,1,2);tri(0,2,3);
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.computeVertexNormals();return add(g,place(geo,x,y,z,o.ry),o.mat||face)};
 /* vertical extrusion of a plan polygon [[x,z],...] (counter-clockwise seen from above), height h, base at y */
 const extrude=(g,pts,h,y=0,o={})=>{const s=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,-z)));const geo=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false});geo.rotateX(-Math.PI/2);geo.translate(0,y,0);return add(g,geo,o.mat||face)};
 /* outline-only rectangle (window, door, panel) in a vertical plane. Centre x,y,z; faces +z unless ry given. o.fill: hex to fill it */
 const rect=(g,w,h,x,y,z,o={})=>{const pts=[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2],[-w/2,-h/2]].map(([a,b])=>new T.Vector3(a,b,0));
  const geo=new T.BufferGeometry().setFromPoints(pts);const L=new T.Line(geo,ink);L.position.set(x,y,z);if(o.ry)L.rotation.y=o.ry;g.add(L);
  if(o.fill!=null){const pg=new T.PlaneGeometry(w,h);const m=new T.Mesh(pg,new T.MeshBasicMaterial({color:o.fill,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));m.position.set(x,y,z);if(o.ry)m.rotation.y=o.ry;g.add(m)}return L};
 /* a row of n windows along a facade: centred on x, spacing sp */
 const windows=(g,n,w,h,x,y,z,sp,o={})=>{for(let i=0;i<n;i++)rect(g,w,h,x+(i-(n-1)/2)*sp,y,z,o)};
 /* simple line (e.g. cornice, string course): points [[x,y,z],...] */
 const line=(g,pts)=>{g.add(new T.Line(new T.BufferGeometry().setFromPoints(pts.map(p=>new T.Vector3(...p))),ink))};
 return {T,face,ink,accent,add,box,cyl,gable,hip,extrude,rect,windows,line};
};
