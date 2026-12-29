// Signs identify the simulated space. Directional instructions stay in the accessible route panel.
function drawSign(c,mall){
  c.fillStyle=mall?'#303046':'#083450';c.fillRect(0,0,768,160);
  c.fillStyle=mall?'#fec964':'#4ce5c4';c.fillRect(0,151,768,9);
  c.fillStyle='white';c.font='bold 66px Arial';c.textAlign='left';c.textBaseline='middle';
  c.fillText(mall?'Ocean Terminal':'Corridor A',151,79,469);
  c.fillStyle=mall?'#fec964':'#4ce5c4';c.fillRect(30,24,99,99);c.fillStyle='#0b3042';
  if(mall){c.font='bold 44px Arial';c.fillText('L2',53,77)}
  else {c.fillRect(67,40,25,68);c.fillRect(46,61,67,25)}
  c.fillStyle='white';c.font='bold 48px Arial';c.fillText(mall?'HC':'G/F',652,80);
}
function furnishCorridor(scene,hospital,mall){
  function texture(width,height,paint){
    const canvas=document.createElement('canvas');
    canvas.width=width;canvas.height=height;
    paint(canvas.getContext('2d'));
    const tex=new THREE.CanvasTexture(canvas);
    if(THREE.SRGBColorSpace)tex.colorSpace=THREE.SRGBColorSpace;
    else tex.encoding=THREE.sRGBEncoding;
    tex.anisotropy=4;
    return new THREE.MeshBasicMaterial({map:tex});
  }
  function surface(parent,geometry,material,x,y,z,rotation=0){
    const o=new THREE.Mesh(geometry,material);
    o.position.set(x,y,z);o.rotation.y=rotation;parent.add(o);return o;
  }
  const metal=new THREE.MeshBasicMaterial({color:0x465867});
  const pole=new THREE.BoxGeometry(.032,.45,.032);
  const board=new THREE.PlaneGeometry(2.55,.53);
  const frame=new THREE.BoxGeometry(2.59,.56,.08);
  for(let z=-3.55;z>-47;z-=15.2){
    for(const x of [-1,1])surface(scene,pole,metal,x,2.99,z);
    surface(scene,frame,metal,0,2.51,z);
    for(const [group,shop] of [[hospital,false],[mall,true]]){
      if(!group.userData.sign)group.userData.sign=texture(768,160,ctx=>drawSign(ctx,shop));
      surface(group,board,group.userData.sign,0,2.51,z+.042);
    }
  }
  const wall=texture(1024,864,c=>{
    const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
    const light=c.createLinearGradient(0,0,0,864);
    for(const [at,col] of [[0,'#91a1a5'],[.13,'#d2dddb'],[.5,'#c4d3d1'],[1,'#9fb1b4']])light.addColorStop(at,col);
    box(0,0,1024,864,light);
    box(0,522,1024,342,'#62a5a6');box(0,505,1024,17,'#146a77');
    box(0,812,1024,52,'#2c4857');box(295,180,436,684,'#244353');box(308,194,410,662,'#236b78');
    box(324,208,377,627,'#327d8d');box(324,760,377,75,'#1e5466');
    box(395,261,232,231,'#19475c');box(407,273,208,207,'#98c7cd');
    c.beginPath();c.moveTo(407,273);c.lineTo(615,273);c.lineTo(407,461);c.fillStyle='#b6d7de';c.fill();
    box(632,532,28,80,'#174159');box(565,554,98,12,'#dce0d4');
    box(84,313,153,116,'#073651');box(84,418,153,11,'#56e2c6');
    c.font='bold 62px Arial';c.fillStyle='#eef6f5';c.fillText('A',139,387);
    box(795,276,147,190,'#dce6e5');box(798,279,141,72,'#194c67');
    for(let y=375;y<435;y+=20)box(816,y,y===415?66:100,6,'#7c9fa5');
    const shade=c.createLinearGradient(0,0,1024,0);
    shade.addColorStop(0,'#0b283152');shade.addColorStop(.14,'#0b283100');shade.addColorStop(.86,'#0b283100');shade.addColorStop(1,'#0b283152');box(0,0,1024,864,shade);
  });
  const shops=texture(1024,864,c=>{
    c.fillStyle='#182a3d';c.fillRect(0,0,1024,864);
    c.fillStyle='#faf1d3';c.font='bold 70px Georgia';c.textAlign='center';c.fillText('H A R B O U R',512,130);
    const g=c.createLinearGradient(0,150,0,864);
    g.addColorStop(0,'#ebc38d');g.addColorStop(.34,'#ffe6bd');g.addColorStop(1,'#896659');
    c.fillStyle=g;c.fillRect(22,181,980,655);
    for(let i=100;i<1000;i+=195){
      c.fillStyle='#554d4c';c.fillRect(i,185,5,112);
      c.fillStyle='#fffbe6';c.beginPath();c.arc(i,297,28,0,Math.PI*2);c.fill();
      c.fillStyle='#987863';c.fillRect(i-40,566,100,270);
      c.fillStyle='#f6eedc';c.fillRect(i-20,480,60,86);
    }
    c.fillStyle='#13273a';for(let x=20;x<1000;x+=320)c.fillRect(x,174,19,675);
  });
  const plane=new THREE.PlaneGeometry(3.8,3.2);
  for(let z=.1;z>-54;z-=3.8)for(const side of [-1,1]){
    surface(hospital,plane,wall,side*2.064,1.6,z,-side*Math.PI/2);
    surface(mall,plane,shops,side*1.95,1.6,z,-side*Math.PI/2);
  }
  const floor=texture(1024,800,c=>{
    const light=c.createLinearGradient(0,0,1024,0);
    light.addColorStop(0,'#7e919a');light.addColorStop(.3,'#becbc8');light.addColorStop(.5,'#ced9d8');light.addColorStop(.7,'#becbc8');light.addColorStop(1,'#7e919a');
    c.fillStyle=light;c.fillRect(0,0,1024,800);c.fillStyle='#36526a40';
    for(let x=0;x<1024;x+=128)c.fillRect(x,0,2,800);
    for(let y=0;y<800;y+=100)c.fillRect(0,y,1024,2);
  });
  const tile=new THREE.PlaneGeometry(4.18,3.2);
  for(let z=2;z>-56;z-=3.2) surface(scene,tile,floor,0,.002,z).rotation.x=-Math.PI/2;
  const strip=new THREE.BoxGeometry(.12,.035,56);
  const glow=new THREE.MeshBasicMaterial({color:0xdfe8e8});
  for(const side of [-1,1])surface(scene,strip,glow,1.48*side,3.09,-26);
}
// Perspective illustration on browsers without WebGL.
function decorateFallback(c,project,venue){
  const mall=venue==='harbour';
  function panel(side,near,far,top,base,color){
    const pts=[project(side,top,near),project(side,top,far),project(side,base,far),project(side,base,near)];
    c.fillStyle=color;c.beginPath();pts.forEach(p=>c.lineTo(p.x,p.y));c.closePath();c.fill();
  }
  for(const side of [-1,1]){
    panel(side,.22,5,.23,.95,mall?'#b68457':'#69b5be');
    for(let z=3.9;z>.32;z-=.82){
      panel(side,z,z+.45,-.56,1,'#184b61');
      panel(side,z+.015,z+.43,-.52,.91,mall?'#efbe87':'#258795');
      panel(side,z+.08,z+.35,-.38,.09,mall?'#ffe2b9':'#c0e5e7');
      panel(side,z-.11,z-.025,-.26,-.07,'#103852');
    }
  }
  const centre=project(0,-.69,1.1), scale=Math.min(c.canvas.width/c.getTransform().a*.39,245)/768;
  c.save();c.translate(centre.x-384*scale,centre.y-80*scale);c.scale(scale,scale);drawSign(c,mall);c.restore();
}
