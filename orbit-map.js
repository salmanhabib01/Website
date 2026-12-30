"use strict";

(() => {
  const stage = document.getElementById("origin-map-stage");
  if (!stage || !window.d3 || typeof GEOGRAPHY === "undefined" || typeof ORBIT_GEODATA === "undefined") return;
  const d3 = window.d3;
  const radians = Math.PI / 180;
  const full = Math.PI * 2;
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const wrap = value => ((value + 540) % 360 + 360) % 360 - 180;
  const cities = {
    dhaka: {name:"Dhaka", place:"Bangladesh", coords:[90.40744, 23.71040], color:"#82cfff"},
    dallas: {name:"Dallas", place:"Texas", coords:[-96.80667, 32.78306], color:"#ffb784"}
  };
  const areas = {
    Canada:{id:"CAN", coords:[-101.91,60.32], zoom:1.47},
    "United States":{id:"USA", coords:[-97.48,39.54], zoom:1.72},
    Bangladesh:{id:"BGD", coords:[89.68,24.21], zoom:4.6},
    Texas:{id:"TX", coords:[-99.35,31.1], zoom:3.4}
  };
  const world = new Map(GEOGRAPHY.world.map(([key,coordinates])=>[key,{type:"MultiPolygon",coordinates}]));
  const states = new Map([...GEOGRAPHY.states,...ORBIT_GEODATA.extraStates].map(([key,coordinates])=>[key,{type:"MultiPolygon",coordinates}]));
  const countries = {type:"GeometryCollection",geometries:[...world.values()]};
  const stateLines = {type:"GeometryCollection",geometries:[...states.values()]};
  const graticule = d3.geoGraticule().step([15,15]).precision(3)();
  const globeBoundary = {type:"Sphere"};
  const arcBetween = d3.geoInterpolate(cities.dallas.coords,cities.dhaka.coords);
  const arc = {type:"LineString",coordinates:Array.from({length:81},(_,i)=>arcBetween(i/80))};
  const globe = d3.geoOrthographic().clipAngle(90).precision(.55);
  const flat = d3.geoEqualEarth().precision(.55);
  const flatBounds = d3.geoPath(d3.geoEqualEarth().scale(1).translate([0,0])).bounds(globeBoundary);
  const flatUnits = [flatBounds[1][0]-flatBounds[0][0],flatBounds[1][1]-flatBounds[0][1]];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const canvas = document.createElement("canvas");
  canvas.className="origin-earth";
  canvas.setAttribute("aria-hidden","true");
  const ctx=canvas.getContext("2d",{alpha:true});
  if(!ctx)return;
  const worldCanvas=document.createElement("canvas");
  const worldContext=worldCanvas.getContext("2d");
  const surface=document.createElement("div");
  surface.className="orbit-surface";
  surface.setAttribute("aria-hidden","true");
  const overlay=document.createElement("div");
  overlay.className="orbit-annotations";
  stage.append(canvas,surface,overlay);
  if(!stage.hasAttribute("tabindex"))stage.tabIndex=0;

  function emit(name,detail){stage.dispatchEvent(new CustomEvent("origin:"+name,{bubbles:true,detail}));}
  function makeButton(name,kind,key,label){
    const b=document.createElement("button");
    b.type="button";b.textContent=name;b.setAttribute("aria-label",label);
    b.dataset[kind]=key;
    return b;
  }
  const markers=[];
  const visitorLabel=document.createElement("span");
  visitorLabel.className="orbit-marker orbit-visitor";
  visitorLabel.style.visibility="hidden";
  overlay.append(visitorLabel);
  const visitor={el:visitorLabel,coords:null,city:"visitor",color:"#ffcc91",w:90,h:28};
  markers.push(visitor);
  for(const [key,city] of Object.entries(cities)){
    const box=document.createElement("div");
    box.className="orbit-marker orbit-city";box.dataset.key=key;
    box.style.visibility="hidden";
    box.setAttribute("role","group");box.setAttribute("aria-label",city.name+" map marker");
    box.append(makeButton(city.name,"orbitCity",key,"Focus map on "+city.name),
      makeButton(city.place,"orbitPlace",city.place,"Show research location in "+city.place));
    overlay.append(box);
    markers.push({el:box,coords:city.coords,city:key,color:city.color,w:86,h:46});
  }
  for(const name of ["Canada","United States"]){
    const b=makeButton(name,"orbitPlace",name,"Show research location in "+name);
    b.className="orbit-marker orbit-country";
    b.style.visibility="hidden";
    overlay.append(b);
    markers.push({el:b,coords:areas[name].coords,place:name,color:"#a0c3e5",w:92,h:28});
  }

  const reliefCanvas=document.createElement("canvas");
  const reliefContext=reliefCanvas.getContext("2d");
  const image=new Image();
  let texture=null,textureW=0,textureH=0;
  let motionAtlas=null,borderAlpha=null;
  const atlasWidth=1024,atlasHeight=512;
  // Pre-rendered from the same geometry. Keep a runtime fallback for older offline copies.
  function loadMotionAtlas(){
    const motionImage=new Image(),borderImage=new Image();
    function load(target,src){return new Promise((resolve,reject)=>{target.onload=()=>resolve(target);target.onerror=reject;target.src=src;});}
    Promise.all([load(motionImage,"./assets/earth-motion.webp"),load(borderImage,"./assets/earth-borders.webp")]).then(()=>{
      const borders=document.createElement("canvas");borders.width=atlasWidth;borders.height=atlasHeight;
      const ink=borders.getContext("2d",{willReadFrequently:true});ink.drawImage(borderImage,0,0);
      const rgba=ink.getImageData(0,0,atlasWidth,atlasHeight).data;
      borderAlpha=new Uint8Array(atlasWidth*atlasHeight);
      for(let i=0;i<borderAlpha.length;i++)borderAlpha[i]=rgba[i*4+3];
      motionAtlas=motionImage;
    }).catch(()=>{
      if("requestIdleCallback" in window)requestIdleCallback(buildMotionAtlas);
      else setTimeout(buildMotionAtlas,0);
    });
  }
  // Fallback caches real geographical boundaries, so movement does not reclip every polygon.
  function buildMotionAtlas(){
    const atlas=document.createElement("canvas");
    atlas.width=atlasWidth;atlas.height=atlasHeight;
    const ink=atlas.getContext("2d",{willReadFrequently:true});
    const atlasProjection=d3.geoEquirectangular().translate([atlasWidth/2,atlasHeight/2]).scale(atlasWidth/full);
    const outlines=d3.geoPath(atlasProjection,ink);
    ink.lineJoin="round";
    function stroke(shape,color,width){
      ink.beginPath();outlines(shape);ink.strokeStyle=color;ink.lineWidth=width;ink.stroke();
    }
    stroke(countries,"rgba(166,199,222,.57)",1.05);
    stroke(stateLines,"rgba(170,201,225,.44)",.8);
    const rgba=ink.getImageData(0,0,atlasWidth,atlasHeight).data;
    borderAlpha=new Uint8Array(atlasWidth*atlasHeight);
    for(let i=0;i<borderAlpha.length;i++)borderAlpha[i]=rgba[i*4+3];
    ink.globalCompositeOperation="destination-over";
    ink.beginPath();outlines(countries);ink.fillStyle="#41627d";ink.fill();
    motionAtlas=atlas;
  }
  image.onload=()=>{
    const source=document.createElement("canvas");
    textureW=source.width=image.naturalWidth;
    textureH=source.height=image.naturalHeight;
    const s=source.getContext("2d",{willReadFrequently:true});
    s.drawImage(image,0,0);
    const raw=s.getImageData(0,0,textureW,textureH).data;
    texture=new Uint8Array(textureW*textureH);
    for(let i=0;i<texture.length;i++)texture[i]=raw[i*4];
    stage.dataset.relief="ready";request();
  };
  // The self-contained, public terrain image is also readable from an extracted offline site.
  image.src=ORBIT_GEODATA.relief;

  let w=0,h=0,cx=0,cy=0,left=0,baseRadius=1,mapBase=1,pixelRatio=1;
  const home=[8,59];
  const flatHome=[0,12];
  let view="globe",center=home.slice(),zoom=1,initial=true,selected="",selectedArea="";
  let projection=globe,path=d3.geoPath(globe,ctx);
  const outlinePath=d3.geoPath(globe).digits(5);
  const projectedPaths=new Map();
  let projectionKey="",worldKey="",renderInteractive=false;
  const flatOutline=d3.geoPath(flat);
  let lastSurfaceKey="";
  let queued=0,animation=null,drag=null,touch=null,wheelTimer=0;
  let lastTerrainKey="",reliefRect=[0,0,0,0];
  const occupied=[];
  const controlBoxes=[];
  const hasRoom=(box,spacing)=>!occupied.some(b=>box.x<b.x+b.w+spacing && box.x+box.w>b.x-spacing && box.y<b.y+b.h+spacing && box.y+box.h>b.y-spacing);

  function cssFraction(style,name,fallback){
    const value=parseFloat(style.getPropertyValue(name));
    return Number.isFinite(value)?clamp(value,.1,.9):fallback;
  }
  function dimensions(){
    const nextW=stage.clientWidth,nextH=stage.clientHeight,style=getComputedStyle(stage);
    if(nextW<8||nextH<8)return;
    w=nextW;h=nextH;
    const xFrac=cssFraction(style,"--orbit-center-x",w>=900?.66:.5);
    const yFrac=cssFraction(style,"--orbit-center-y",.50);
    cx=w*xFrac;cy=h*yFrac;
    left=Math.max(4,2*cx-w+3);
    const availableW=Math.min(w-cx-8,cx-left-4)*2;
    const availableH=Math.min(cy,h-cy)*2;
    baseRadius=Math.max(20,Math.min(availableW*.48,availableH*.463));
    mapBase=Math.max(12,Math.min((availableW-9)/flatUnits[0],(h-32)/flatUnits[1]));
    pixelRatio=clamp(window.devicePixelRatio||1,1,2);
    const bufferWidth=Math.round(w*pixelRatio),bufferHeight=Math.round(h*pixelRatio);
    const resized=canvas.width!==bufferWidth || canvas.height!==bufferHeight;
    const frame=stage.getBoundingClientRect();
    controlBoxes.length=0;
    for(const control of stage.parentElement.querySelectorAll(".origin-tools,.origin-zoom,#origin-hint")){
      const bounds=control.getBoundingClientRect();
      if(!bounds.width||!bounds.height||bounds.bottom<=frame.top||bounds.top>=frame.bottom)continue;
      controlBoxes.push({x:bounds.left-frame.left-5,y:bounds.top-frame.top-5,w:bounds.width+10,h:bounds.height+10});
    }
    // Complete layout reads before changing the canvas or scheduling its paint.
    if(resized){canvas.width=bufferWidth;canvas.height=bufferHeight;}
    ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0);
    request();
  }
  function setupProjection(){
    projection=view==="globe"?globe:flat;
    projection.translate([cx,cy]).clipExtent([[0,0],[w,h]]);
    if(view==="globe")globe.rotate([-center[0],-center[1],0]).scale(baseRadius*zoom);
    else flat.rotate([-center[0],0,0]).center([0,center[1]]).scale(mapBase*zoom);
    path.projection(projection);
    outlinePath.projection(projection);
    const next=[view,w,h,cx,cy,zoom,center[0],center[1]].join("/");
    if(next!==projectionKey){projectionKey=next;projectedPaths.clear();}
  }
  function sizeGestureSurface(){
    // Stars and title space belong to the page. Only the projected earth receives map gestures.
    const key=[view,w,h,cx,cy,zoom,view==="map"?center[1]:0].join("/");
    if(key===lastSurfaceKey)return;
    lastSurfaceKey=key;
    surface.style.clipPath=view==="globe"
      ? "circle("+(baseRadius*zoom)+"px at "+cx+"px "+cy+"px)"
      : 'path("'+flatOutline(globeBoundary)+'")';
  }
  function visible(coords,tolerance=.035){
    return view==="map" || Math.cos(d3.geoDistance(center,coords))>tolerance;
  }
  function circle(x,y,r,fill){
    ctx.beginPath();ctx.arc(x,y,r,0,full);
    if(fill){ctx.fillStyle=fill;ctx.fill();}
  }
  function trace(geometry,fill,stroke,lineWidth){
    if(!renderInteractive && typeof Path2D!=="undefined"){
      let outline=projectedPaths.get(geometry);
      if(!outline){outline=new Path2D(outlinePath(geometry)||"");projectedPaths.set(geometry,outline);}
      if(fill){ctx.fillStyle=fill;ctx.fill(outline);}
      if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lineWidth;ctx.stroke(outline);}
      return;
    }
    ctx.beginPath();path(geometry);
    if(fill){ctx.fillStyle=fill;ctx.fill();}
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lineWidth;ctx.stroke();}
  }
  function sky(){
    const count=Math.min(142,Math.ceil(w*h/6200));
    let seed=1037;
    const unit=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
    for(let i=0;i<count;i++){
      const x=unit()*w,y=unit()*h,n=unit(),r=n>.95?1.1:.65;
      ctx.fillStyle="rgba(182,210,255,"+(.20+n*.35)+")";ctx.fillRect(x,y,r,r);
    }
  }

  // Invert the orthographic view into the real equirectangular relief texture.
  // Borders and graticules are drawn separately as vector paths at device resolution.
  function terrain(radius,interactive){
    if(!texture)return false;
    const x0=Math.max(0,Math.floor(cx-radius)),x1=Math.min(w,Math.ceil(cx+radius));
    const y0=Math.max(0,Math.floor(cy-radius)),y1=Math.min(h,Math.ceil(cy+radius));
    if(x1<=x0||y1<=y0)return false;
    const resolution=interactive?Math.min(.62,235/Math.max(x1-x0,y1-y0)):Math.min(pixelRatio,830/Math.max(x1-x0,y1-y0));
    const width=Math.max(1,Math.round((x1-x0)*resolution)),height=Math.max(1,Math.round((y1-y0)*resolution));
    const key=[view,w,h,cx,cy,zoom,center[0],center[1],width,height,!!(interactive&&borderAlpha)].join("/");
    if(key!==lastTerrainKey){
      if(reliefCanvas.width!==width)reliefCanvas.width=width;
      if(reliefCanvas.height!==height)reliefCanvas.height=height;
      const data=reliefContext.createImageData(width,height),out=data.data;
      const phi=center[1]*radians,lambda=center[0]*radians,cp=Math.cos(phi),sp=Math.sin(phi);
      const sx=(x1-x0)/width,sy=(y1-y0)/height;
      const lngToPixel=textureW/full,latToPixel=textureH/Math.PI;
      const borders=interactive&&borderAlpha,borderX=atlasWidth/textureW,borderY=atlasHeight/textureH;
      for(let j=0;j<height;j++){
        const north=(cy-y0-(j+.5)*sy)/radius;
        const row=1-north*north;
        for(let i=0;i<width;i++){
          const east=(x0+(i+.5)*sx-cx)/radius;
          const depthSq=row-east*east;
          if(depthSq<=0)continue;
          const z=Math.sqrt(depthSq);
          const lon=lambda+Math.atan2(east,z*cp-north*sp);
          const lat=Math.asin(clamp(north*cp+z*sp,-1,1));
          let tx=(lon+Math.PI)*lngToPixel;
          if(tx>=textureW)tx-=textureW;else if(tx<0)tx+=textureW;
          const ty=clamp(Math.floor((Math.PI/2-lat)*latToPixel),0,textureH-1);
          const ix=Math.min(textureW-1,Math.floor(tx));
          const relief=texture[ty*textureW+ix];
          const light=clamp(.42-.43*east+.42*north+.32*z,0,1);
          const rim=1-z,edge=rim*rim*rim;
          const k=(j*width+i)*4;
          if(relief){
            const shade=clamp((relief-202)/87,-1.3,.85);
            out[k]=22+58*light+53*shade+30*edge;
            out[k+1]=44+75*light+62*shade+41*edge;
            out[k+2]=67+83*light+58*shade+44*edge;
          }else{
            out[k]=3+12*light+23*edge;
            out[k+1]=13+21*light+39*edge;
            out[k+2]=28+34*light+57*edge;
          }
          if(borders){
            const strength=borders[Math.floor(ty*borderY)*atlasWidth+Math.floor(ix*borderX)]/255;
            if(strength){
              out[k]+=(166-out[k])*strength;out[k+1]+=(199-out[k+1])*strength;out[k+2]+=(222-out[k+2])*strength;
            }
          }
          out[k+3]=255;
        }
      }
      reliefContext.putImageData(data,0,0);
      lastTerrainKey=key;reliefRect=[x0,y0,x1-x0,y1-y0];
    }
    ctx.imageSmoothingEnabled=true;
    ctx.drawImage(reliefCanvas,...reliefRect);
    return true;
  }

  // Each latitude in Equal Earth projects to a straight parallel of known width.
  // Drawing short strips from the cached atlas preserves that projection and its date line.
  function flatMotionSurface(){
    const top=clamp(flat([center[0],90])[1],0,h),bottom=clamp(flat([center[0],-90])[1],0,h);
    const band=Math.max(2,Math.ceil((bottom-top)/120)),cut=((center[0]%360+360)%360)/360*atlasWidth;
    const latitude=y=>flat.invert([cx,y])[1];
    let sourceY=clamp((90-latitude(top+.001))/180*atlasHeight,0,atlasHeight);
    for(let y=top;y<bottom;y+=band){
      const end=Math.min(y+band,bottom),lat=latitude((y+end)/2);
      const half=d3.geoEqualEarthRaw(Math.PI,lat*radians)[0]*flat.scale();
      const nextY=clamp((90-latitude(end-.001))/180*atlasHeight,0,atlasHeight);
      const from=Math.min(sourceY,atlasHeight-.01),span=Math.min(Math.max(.01,nextY-from),atlasHeight-from);
      const first=2*half*(1-cut/atlasWidth),x=cx-half;
      if(first>.01)ctx.drawImage(motionAtlas,cut,from,atlasWidth-cut,span,x,y,first,end-y);
      if(cut>.01)ctx.drawImage(motionAtlas,0,from,cut,span,x+first,y,2*half-first,end-y);
      sourceY=nextY;
    }
  }

  function drawWorld(interactive){
    const sphere=view==="globe";
    const radius=baseRadius*zoom;
    const ocean=ctx.createRadialGradient(cx-radius*.24,cy-radius*.30,0,cx,cy,radius);
    ocean.addColorStop(0,"#183956");ocean.addColorStop(.74,"#102a44");ocean.addColorStop(1,"#0b1b31");
    if(sphere){
      const glow=ctx.createRadialGradient(cx,cy,radius*.972,cx,cy,radius*1.115);
      glow.addColorStop(0,"rgba(77,147,244,0)");glow.addColorStop(.19,"rgba(83,161,246,.27)");
      glow.addColorStop(.52,"rgba(67,125,212,.086)");glow.addColorStop(1,"rgba(61,113,205,0)");
      circle(cx,cy,radius*1.115,glow);
    }
    ctx.save();
    if(sphere){circle(cx,cy,radius,ocean);ctx.clip();}
    else trace(globeBoundary,"#0e243b","#34516d",.85);
    const hasTerrain=sphere&&terrain(radius,interactive);
    const atlasInMotion=interactive&&motionAtlas&&(!sphere||hasTerrain);
    if(atlasInMotion&&!sphere)flatMotionSurface();
    else if(!hasTerrain){
      const land=ctx.createLinearGradient(cx-radius*.7,cy-radius,cx+radius*.7,cy+radius);
      land.addColorStop(0,"#577f9b");land.addColorStop(.55,"#3a5d7b");land.addColorStop(1,"#29445e");
      trace(countries,land,null,0);
    }
    if(!atlasInMotion)trace(countries,null,"rgba(151,193,223,.45)",.62);
    for(const id of ["CAN","USA"]){
      trace(world.get(id),"rgba(98,161,212,.095)","rgba(159,204,237,.73)",.86);
    }
    if(!atlasInMotion)trace(stateLines,null,zoom>1.8?"rgba(177,208,237,.49)":"rgba(163,198,228,.31)",zoom>1.8?.72:.47);
    trace(world.get("BGD"),"rgba(100,197,250,.52)","#a8e2ff",1.25);
    trace(states.get("TX"),"rgba(255,175,107,.28)","#ffcb95",1.12);
    if(selectedArea&&areas[selectedArea]){
      const {id}=areas[selectedArea];
      trace(id==="TX"?states.get(id):world.get(id),null,id==="TX"?"#ffce9d":"#bee8ff",1.8);
    }
    trace(graticule,null,"rgba(150,201,244,.23)",.58);
    ctx.lineCap="round";ctx.lineJoin="round";
    trace(arc,null,"rgba(134,195,254,.27)",4);
    ctx.setLineDash([2,4.1]);trace(arc,null,"#dfedff",1.45);ctx.setLineDash([]);
    ctx.restore();
    if(sphere){
      circle(cx,cy,radius,null);ctx.strokeStyle="rgba(137,202,255,.84)";ctx.lineWidth=1.18;ctx.stroke();
      if(zoom<1.45){
        circle(cx,cy,radius+4.4,null);ctx.strokeStyle="rgba(124,187,247,.16)";ctx.lineWidth=.72;ctx.stroke();
      }
    }
  }

  function annotationBounds(box) {
    return box.x>=left+2 && box.y>=3 && box.x+box.w<=w-4 && box.y+box.h<=h-4;
  }
  function geographicDot(x,y,color,city){
    if(city){
      circle(x,y,9,color+"28");ctx.strokeStyle=color+"ab";ctx.lineWidth=.82;ctx.stroke();
      circle(x,y,3.25,color);ctx.lineWidth=1.2;ctx.strokeStyle="#061222";ctx.stroke();
    }else{
      circle(x,y,2.1,color);ctx.lineWidth=1;ctx.strokeStyle="#0c1827";ctx.stroke();
    }
  }
  function markerPositions(){
    occupied.length=0;
    occupied.push(...controlBoxes);
    for(const m of markers){
      m.placement=null;
      if(!m.coords || (m!==visitor && visitor.coords && d3.geoDistance(m.coords,visitor.coords)<.012)){
        continue;
      }
      const [x,y]=projection(m.coords);
      if(!visible(m.coords)||x<left-4||x>w+4||y<0||y>h)continue;
      const right=m.city?x>=cx:true;
      const gap=m.city?12:5;
      const dirs=right?[1,-1]:[-1,1];
      let placement=null;
      for(const dy of (m.city?[-m.h*.55,-m.h-10,10]:[-m.h-4,4,-m.h*.5,-m.h-20,17])){
        for(const dir of dirs){
          const box={x:x+(dir===1?gap:-gap-m.w),y:y+dy,w:m.w,h:m.h};
          if(annotationBounds(box)&&hasRoom(box,3)){placement=box;break;}
        }
        if(placement)break;
      }
      if(!placement&&m.city){
          const xs=[x+gap,x-gap-m.w,x-m.w*.5],ys=[y-m.h*.55,y-m.h-gap,y+gap];
          for(const occupiedBox of occupied){
            xs.push(occupiedBox.x-m.w-6,occupiedBox.x+occupiedBox.w+6);
            ys.push(occupiedBox.y-m.h-6,occupiedBox.y+occupiedBox.h+6);
          }
          let nearest=Infinity;
          for(const px of xs)for(const py of ys){
            const box={x:clamp(px,left+3,w-m.w-4),y:clamp(py,4,h-m.h-4),w:m.w,h:m.h};
            if(!annotationBounds(box)||!hasRoom(box,3))continue;
            const dx=clamp(x,box.x,box.x+m.w)-x,dy=clamp(y,box.y,box.y+m.h)-y;
            const distance=Math.hypot(dx,dy);
            if(distance<6)continue;
            const score=distance+.18*Math.abs(box.y+m.h*.5-y);
            if(score<nearest){placement=box;nearest=score;}
          }
      }
      if(!placement){geographicDot(x,y,m.color,!!m.city);continue;}
      const b=placement;
      m.placement=b;
      const targetX=clamp(x,b.x,b.x+b.w),targetY=clamp(y,b.y,b.y+b.h);
      if(Math.hypot(targetX-x,targetY-y)>3){
        ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(targetX,targetY);
        ctx.strokeStyle=m.color+(m.city?"b0":"82");ctx.lineWidth=m.city?.95:.65;ctx.stroke();
      }
      occupied.push(b);geographicDot(x,y,m.color,!!m.city);
    }
  }
  function placeMarkers(){
    // Keep the layout boxes measurable even when their place is behind the globe.
    for(const m of markers){
      m.el.style.visibility=m.placement?"visible":"hidden";
      if(m.placement)m.el.style.transform="translate("+Math.round(m.placement.x)+"px,"+Math.round(m.placement.y)+"px)";
    }
  }
  function countryNames(){
    ctx.save();
    const fontSize=zoom>=2?12:11.5;
    ctx.font='450 '+fontSize+'px "IBM Plex Sans",Arial,sans-serif';
    ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.lineWidth=3;ctx.strokeStyle="rgba(4,16,30,.70)";ctx.fillStyle="#ccdeed";
    const maxRank=zoom>=2.4?6:zoom>=1.6?4:2;
    const limit=Math.max(4,Math.min(20,Math.floor((w-left)*h/(zoom<1.5?43000:25000))));
    let count=0;
    for(const [id,name,lon,lat,rank] of ORBIT_GEODATA.labels){
      if(count>=limit||rank>maxRank)break;
      if(["USA","CAN","BGD","ATA"].includes(id))continue;
      const point=[lon,lat];
      if(!visible(point,zoom>1.5?.3:.44))continue;
      const [x,y]=projection(point);
      const width=ctx.measureText(name).width;
      const b={x:x-width/2-2,y:y-fontSize*.65,w:width+4,h:fontSize*1.35};
      if(!annotationBounds(b)||!hasRoom(b,zoom<1.5?12:7))continue;
      ctx.strokeText(name,x,y);ctx.fillText(name,x,y);occupied.push(b);count++;
    }
    ctx.restore();
  }
  function render(time){
    queued=0;if(w<=0||h<=0)return;
    if(animation){
      const t=clamp((time-animation.start)/animation.duration,0,1);
      const e=t*t*(3-2*t);
      if(animation.voyage){
        const turn=Math.min(1,t/.8),approach=clamp((t-.36)/.64,0,1);
        center=animation.arc(turn*turn*(3-2*turn));
        const midway=animation.from+(animation.cruise-animation.from)*Math.min(1,t/.36);
        zoom=midway+(animation.to-midway)*approach*approach*(3-2*approach);
      }else{center=animation.arc(e);zoom=animation.from+(animation.to-animation.from)*e;}
      if(t===1){center=animation.destination.slice();zoom=animation.to;animation=null;controls();}
    }
    setupProjection();
    ctx.clearRect(0,0,w,h);
    renderInteractive=!!(animation||drag?.moved||touch?.moved||wheelTimer);
    const nextWorldKey=[projectionKey,pixelRatio,selectedArea,!!texture,renderInteractive,!!(renderInteractive&&motionAtlas)].join("/");
    if(nextWorldKey!==worldKey){
      sky();drawWorld(renderInteractive);
      if(!renderInteractive){
        if(worldCanvas.width!==canvas.width)worldCanvas.width=canvas.width;
        if(worldCanvas.height!==canvas.height)worldCanvas.height=canvas.height;
        worldContext.clearRect(0,0,worldCanvas.width,worldCanvas.height);
        worldContext.drawImage(canvas,0,0);
        worldKey=nextWorldKey;
      }else worldKey="";
    }else ctx.drawImage(worldCanvas,0,0,w,h);
    markerPositions();countryNames();
    sizeGestureSurface();placeMarkers();
    stage.dataset.orbitReady="true";stage.dataset.projection=view;
    stage.dataset.scale=String(Number(zoom.toFixed(3)));
    if(animation)request();
  }
  function request(){if(!queued)queued=requestAnimationFrame(render);}
  function controls(){
    for(const b of document.querySelectorAll("button[data-orbit-city]"))b.setAttribute("aria-pressed",String(b.dataset.orbitCity===selected));
    for(const b of document.querySelectorAll("button[data-orbit-zoom]")){
      b.disabled=b.dataset.orbitZoom==="in"?zoom>=10-.001:zoom<=.8+.001;
    }
  }
  function fly(destination,magnification,voyage=false){
    initial=false;
    if(reduced.matches){center=destination.slice();zoom=magnification;animation=null;}
    else {
      const distance=d3.geoDistance(center,destination);
      animation={arc:d3.geoInterpolate(center,destination),destination,from:zoom,to:magnification,start:performance.now(),
        voyage,cruise:distance>.24?Math.min(zoom,1.25):zoom,duration:voyage?650+distance*175:480};
    }
    request();
  }
  function clearVisitor(){
    visitor.coords=null;visitorLabel.style.visibility="hidden";
    delete stage.dataset.visitorPlace;
  }
  stage.addEventListener("origin:locate-visitor",event=>{
    const place=event.detail;
    if(!place || typeof place.name!=="string" || !Number.isFinite(place.lat) || Math.abs(place.lat)>90 ||
      !Number.isFinite(place.lon) || Math.abs(place.lon)>180 || !Number.isFinite(place.zoom))return;
    selected="";selectedArea="";
    visitor.coords=[place.lon,place.lat];visitorLabel.textContent=place.name;
    visitorLabel.title=place.name;stage.dataset.visitorPlace=String(place.id);
    fly(visitor.coords,clamp(place.zoom,.8,10),true);
    controls();emit("visitor",{id:place.id});
  });
  function selectCity(id){
    const target=cities[id];if(!target)return;
    clearVisitor();
    selected=id;selectedArea="";
    fly(target.coords,Math.max(zoom,1.85));
    controls();emit("city",{city:id});
  }
  function selectPlace(name){
    const target=areas[name];if(!target)return;
    clearVisitor();
    selected="";selectedArea=name;
    fly(target.coords,target.zoom);
    controls();emit("place",{place:name});
  }
  function reset(){
    clearVisitor();
    view="globe";center=home.slice();zoom=1;initial=true;
    selected="";selectedArea="";animation=null;
    controls();request();emit("view",{view});emit("reset",{});
  }
  function adjustZoom(factor){
    animation=null;initial=false;
    zoom=clamp(zoom*factor,.8,10);request();controls();
  }
  function move(dx,dy){
    animation=null;initial=false;
    const horizontal=view==="globe"?64/(baseRadius*zoom):63/(mapBase*zoom);
    const vertical=view==="globe"?59/(baseRadius*zoom):51/(mapBase*zoom);
    center=[wrap(center[0]-dx*horizontal),clamp(center[1]+dy*vertical,-86,86)];
    request();
  }
  function pick(x,y){
    setupProjection();
    if(view==="globe"&&Math.hypot(x-cx,y-cy)>baseRadius*zoom)return;
    const p=projection.invert([x,y]);
    if(!p||!p.every(Number.isFinite))return;
    const actual=projection(p);
    if(view==="map"&&Math.hypot(actual[0]-x,actual[1]-y)>2)return;
    for(const name of ["Bangladesh","Texas","United States","Canada"]){
      const id=areas[name].id,geom=id==="TX"?states.get(id):world.get(id);
      if(d3.geoContains(geom,p)){selectPlace(name);break;}
    }
  }
  function at(clientX,clientY){
    const b=stage.getBoundingClientRect();return [clientX-b.left,clientY-b.top];
  }
  function externalAction(event){
    const b=event.target.closest("button");if(!b)return;
    if(b.hasAttribute("data-orbit-reset"))reset();
    else if(b.dataset.orbitCity)selectCity(b.dataset.orbitCity);
    else if(b.dataset.orbitPlace)selectPlace(b.dataset.orbitPlace);
    else if(b.dataset.orbitZoom)adjustZoom(b.dataset.orbitZoom==="in"?1.35:1/1.35);
  }
  document.addEventListener("click",externalAction);
  surface.addEventListener("pointerdown",e=>{
    if(e.pointerType==="touch"||e.button!==0)return;
    animation=null;stage.focus({preventScroll:true});
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,moved:false};
    surface.setPointerCapture(e.pointerId);
  });
  surface.addEventListener("pointermove",e=>{
    if(!drag||drag.id!==e.pointerId)return;
    if(!drag.moved && Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY)<3)return;
    drag.moved=true;stage.dataset.dragging="";move(e.clientX-drag.x,e.clientY-drag.y);
    drag.x=e.clientX;drag.y=e.clientY;
  });
  function endDrag(e){
    if(!drag||drag.id!==e.pointerId)return;
    const clicked=!drag.moved&&e.type==="pointerup";
    drag=null;delete stage.dataset.dragging;request();
    if(clicked)pick(...at(e.clientX,e.clientY));
  }
  surface.addEventListener("pointerup",endDrag);
  surface.addEventListener("pointercancel",endDrag);
  surface.addEventListener("lostpointercapture",endDrag);
  surface.addEventListener("wheel",e=>{
    if(!e.ctrlKey && !e.metaKey)return;
    const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?h:1);
    if(!delta || !e.cancelable)return;
    e.preventDefault();
    if((zoom<=.8&&delta>0)||(zoom>=10&&delta<0))return;
    clearTimeout(wheelTimer);
    wheelTimer=setTimeout(()=>{wheelTimer=0;request();},140);
    adjustZoom(Math.exp(-clamp(delta,-140,140)*.0032));
  },{passive:false});
  stage.addEventListener("keydown",e=>{
    if(e.key==="Escape"){stage.blur();return;}
    if(e.target!==stage||e.altKey||e.ctrlKey||e.metaKey)return;
    const step=36;
    if(e.key==="ArrowLeft")move(step,0);
    else if(e.key==="ArrowRight")move(-step,0);
    else if(e.key==="ArrowUp")move(0,step);
    else if(e.key==="ArrowDown")move(0,-step);
    else if(["+","="].includes(e.key))adjustZoom(1.35);
    else if(e.key==="-")adjustZoom(1/1.35);
    else if(e.key==="Home")reset();
    else return;
    e.preventDefault();
  });

  function touchState(touches){
    const a=touches[0],b=touches[1];
    return b?{x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2,span:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}:
      {x:a.clientX,y:a.clientY,span:0};
  }
  surface.addEventListener("touchstart",e=>{
    const now=touchState(e.targetTouches);
    touch={...now,startX:now.x,startY:now.y,moved:false,lock:now.span?"pinch":""};
    if(now.span){animation=null;e.preventDefault();}
  },{passive:false});
  surface.addEventListener("touchmove",e=>{
    if(!touch)return;
    const now=touchState(e.targetTouches),dx=now.x-touch.startX,dy=now.y-touch.startY;
    if(now.span&&touch.span){
      e.preventDefault();touch.moved=true;adjustZoom(now.span/touch.span);move(now.x-touch.x,now.y-touch.y);
    }else{
      if(!touch.lock && Math.hypot(dx,dy)>6)touch.lock=Math.abs(dx)>Math.abs(dy)?"turn":"scroll";
      if(touch.lock==="turn"){e.preventDefault();touch.moved=true;move(now.x-touch.x,now.y-touch.y);}
    }
    Object.assign(touch,now);
  },{passive:false});
  surface.addEventListener("touchend",e=>{
    if(!touch)return;
    const tapped=!touch.lock && !touch.moved && !e.targetTouches.length;
    if(tapped)pick(...at(touch.x,touch.y));
    touch=null;request();
  },{passive:true});
  surface.addEventListener("touchcancel",()=>{touch=null;request();},{passive:true});
  const markerByElement=new Map(markers.map(marker=>[marker.el,marker]));
  const resizeObserver=new ResizeObserver(entries=>{
    let stageChanged=false;
    for(const entry of entries){
      if(entry.target===stage){stageChanged=true;continue;}
      const marker=markerByElement.get(entry.target);
      if(!marker)continue;
      const size=entry.borderBoxSize?.[0];
      const box=size?{width:size.inlineSize,height:size.blockSize}:entry.target.getBoundingClientRect();
      marker.w=Math.round(box.width)||marker.w;marker.h=Math.round(box.height)||marker.h;
    }
    if(stageChanged)dimensions();else request();
  });
  resizeObserver.observe(stage);
  for(const marker of markers)resizeObserver.observe(marker.el);
  if(document.fonts)document.fonts.ready.then(request);
  controls();
  loadMotionAtlas();
})();
