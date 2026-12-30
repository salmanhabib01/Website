/* Shared, deterministic framing. Coordinates are percentages of the original photograph. */
(() => {
  const clamp = (x,lo,hi) => Math.max(lo,Math.min(x,hi));
  function axis(start,end,visible,preferred) {
    // object-position is relative to the part cropped away, not the image width.
    const crop = 100 * (1 - visible);
    if (crop < .0001) return 50;
    const offset = clamp(preferred * crop / 100, Math.max(0,end - visible*100), Math.min(start,crop));
    return 100 * offset / crop;
  }
  function frame(p,role) {
    const [left,top,right,bottom] = p.safe || [0,0,100,100];
    const [x,y] = p.focus || [50,50];
    const aspect = role==='thumb' ? p.thumbWidth / p.thumbHeight : p.width / p.height;
    const target = role==='thumb' ? 1.48 : role==='map' ? 1.3 : aspect<.95 ? 1.05 : 1.52;
    // A small inset accommodates subpixel rounding in the filmstrip.
    const w=Math.min(1,(right-left+2)/100), h=Math.min(1,(bottom-top+2)/100);
    const ratio=clamp(target,aspect*w,aspect/h);
    return {ratio, x:axis(left,right,Math.min(1,ratio/aspect),x), y:axis(top,bottom,Math.min(1,aspect/ratio),y)};
  }
  function apply(img,box,photo,role) {
    const {ratio,x,y}=frame(photo,role);
    box.style.setProperty('--shot-ratio',String(ratio));
    img.style.objectPosition=x+'% '+y+'%';
    img.style.objectFit='cover';
  }
  window.PhotoFrame={frame,apply};
})();
