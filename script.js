const projects = [
  {
    title: "AI Chatbot using RAG",
    description: "Built an AI chatbot using Retrieval-Augmented Generation and LangChain. It retrieves information from a knowledge base and integrates an LLM to ground answers in source content.",
    tags: ["Python", "LangChain", "RAG", "LLM"]
  },
  {
    title: "AI Finance Management and Tracker",
    description: "Developed a Python finance tracker that automatically categorizes transactions. Built machine learning models for predictive spending insights and monthly budget monitoring, with visualizations of spending patterns.",
    tags: ["Python", "Machine Learning", "Data Visualization"]
  },
  {
    title: "IT Company Website with Admin Dashboard",
    description: "Designed and developed a responsive company website with a database-backed content layer and an admin dashboard using Supabase and PostgreSQL.",
    tags: ["HTML5", "CSS3", "JavaScript", "Supabase"]
  }
];

document.querySelector("#year").textContent = new Date().getFullYear();
document.querySelector("#hero-year").textContent = new Date().getFullYear();
const dialog = document.querySelector("#project-dialog");
document.querySelectorAll("[data-project]").forEach(button => {
  button.addEventListener("click", () => {
    const project = projects[Number(button.dataset.project)];
    document.querySelector("#dialog-title").textContent = project.title;
    document.querySelector("#dialog-description").textContent = project.description;
    document.querySelector("#dialog-tags").replaceChildren(...project.tags.map(tag => {
      const element = document.createElement("span");
      element.textContent = tag;
      return element;
    }));
    dialog.showModal();
  });
});
dialog.querySelector(".close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});

// Lightweight 3D geometry projected onto a canvas. No external libraries required.
const vector = (x, y, z) => ({x, y, z});
const subtract = (a, b) => vector(a.x-b.x, a.y-b.y, a.z-b.z);
const cross = (a, b) => vector(a.y*b.z-a.z*b.y, a.z*b.x-a.x*b.z, a.x*b.y-a.y*b.x);
function normalize(v) {
  const length = Math.hypot(v.x, v.y, v.z) || 1;
  return vector(v.x/length, v.y/length, v.z/length);
}
function rotate(v, ax, ay, az) {
  const cx=Math.cos(ax), sx=Math.sin(ax), cy=Math.cos(ay), sy=Math.sin(ay);
  const cz=Math.cos(az), sz=Math.sin(az);
  const y=v.y*cx-v.z*sx, z=v.y*sx+v.z*cx;
  const x=v.x*cy+z*sy, zz=-v.x*sy+z*cy;
  return vector(x*cz-y*sz, x*sz+y*cz, zz);
}
function surface(rows, columns, point) {
  const vertices = [], faces = [];
  for (let i=0; i<rows; i++) {
    for (let j=0; j<columns; j++) vertices.push(point(i/rows*Math.PI*2, j/columns*Math.PI*2));
  }
  const index = (i,j) => (i%rows)*columns+(j%columns);
  for (let i=0; i<rows; i++) {
    for (let j=0; j<columns; j++) {
      faces.push([index(i,j), index(i+1,j), index(i+1,j+1), index(i,j+1)]);
    }
  }
  return {vertices, faces};
}
function knotCenter(t) {
  const r = 1.02 + .36*Math.cos(3*t);
  return vector(r*Math.cos(2*t), r*Math.sin(2*t), .46*Math.sin(3*t));
}
const knot = surface(100, 10, (t, u) => {
  const p=knotCenter(t);
  const tangent=normalize(subtract(knotCenter(t+.001), p));
  const normal=normalize(cross(tangent, vector(0,0,1)));
  const binormal=normalize(cross(tangent, normal));
  const a=.17*Math.cos(u), b=.17*Math.sin(u);
  return vector(p.x+a*normal.x+b*binormal.x, p.y+a*normal.y+b*binormal.y, p.z+a*normal.z+b*binormal.z);
});
const ring = surface(80, 6, (t,u) => {
  const r=1.72+.018*Math.cos(u);
  return vector(r*Math.cos(t), r*Math.sin(t), .018*Math.sin(u));
});
function boxes(specs) {
  const vertices=[], faces=[];
  specs.forEach(([x,y,z,w,h,d]) => {
    const start=vertices.length;
    [[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]].forEach(([a,b,c]) => {
      vertices.push(vector(x+a*w, y+b*h, z+c*d));
    });
    [[0,3,2,1],[4,5,6,7],[0,1,5,4],[3,7,6,2],[0,4,7,3],[1,2,6,5]].forEach(face => faces.push(face.map(i=>i+start)));
  });
  return {vertices, faces};
}
const heights=[.55,.9,.72,1.25,1.05,1.5];
const bars=boxes(heights.map((h,i)=>[-1.2+i*.42,-.9,-.28,.28,h,.56]));
const layers=boxes([
  [-1,-.9,-.7,2,.12,1.4],
  [-1,-.4,-.7,2,.12,1.4],
  [-1,.1,-.7,2,.12,1.4],
  [-1,.6,-.7,2,.12,1.4]
]);
function renderMesh(ctx, mesh, width, height, angles, color, scale, wire=false) {
  const vertices=mesh.vertices.map(v=>rotate(v, ...angles));
  const focal=5.8, size=Math.min(width,height)*scale;
  const points=vertices.map(v => {
    const perspective=focal/(focal+v.z);
    return {x:width/2+v.x*size*perspective, y:height/2-v.y*size*perspective};
  });
  const faces=mesh.faces.map(face => ({
    face, depth:face.reduce((sum,i)=>sum+vertices[i].z,0)/face.length
  })).sort((a,b)=>b.depth-a.depth);
  for (const {face} of faces) {
    const a=vertices[face[0]], b=vertices[face[1]], c=vertices[face[2]];
    const normal=normalize(cross(subtract(b,a), subtract(c,a)));
    const light=Math.max(.23, Math.min(1, .55+normal.x*.23+normal.y*.35-normal.z*.26));
    ctx.beginPath();
    face.forEach((id,i)=>i ? ctx.lineTo(points[id].x,points[id].y) : ctx.moveTo(points[id].x,points[id].y));
    ctx.closePath();
    if (wire) {
      ctx.strokeStyle="rgba(173,148,255,.48)";
      ctx.lineWidth=.65;
    } else {
      ctx.fillStyle="rgb("+color.map(v=>Math.round(v*light)).join(",")+")";
      ctx.fill();
      ctx.strokeStyle="rgba(230,220,255,.16)";
      ctx.lineWidth=.55;
    }
    ctx.stroke();
  }
}

const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)");
const canvases=[...document.querySelectorAll("canvas")];
const visible=new Set();
const observer=new IntersectionObserver(entries => {
  entries.forEach(entry => entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target));
  if (reducedMotion.matches) restartAnimation();
}, {rootMargin:"80px"});
canvases.forEach(canvas=>observer.observe(canvas));
let lastFrame=0;
let animationId=0;
function draw(time) {
  if (time-lastFrame >= 32 || reducedMotion.matches) {
    lastFrame=time;
    const t=reducedMotion.matches ? 0 : time*.00045;
    visible.forEach(canvas => {
      const rect=canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr=Math.min(window.devicePixelRatio || 1, 2);
      const w=Math.round(rect.width*dpr), h=Math.round(rect.height*dpr);
      if (canvas.width!==w || canvas.height!==h) { canvas.width=w; canvas.height=h; }
      const ctx=canvas.getContext("2d");
      ctx.setTransform(dpr,0,0,dpr,0,0);
      ctx.clearRect(0,0,rect.width,rect.height);
      if (canvas.classList.contains("hero-geometry")) {
        renderMesh(ctx,ring,rect.width,rect.height,[.48+Math.sin(t)*.12,.24,-.55+t*.12],[173,148,255],.29,true);
      } else if (canvas.dataset.shape==="knot") {
        renderMesh(ctx,knot,rect.width,rect.height,[.45+t*.4,.35+t*.5,.1],[196,161,255],.28);
      } else if (canvas.dataset.shape==="bars") {
        renderMesh(ctx,bars,rect.width,rect.height,[-.32,.5+Math.sin(t)*.4,0],[112,237,207],.30);
      } else {
        renderMesh(ctx,layers,rect.width,rect.height,[.5+t*.18,.55+t*.36,-.15],[242,156,219],.31);
      }
    });
  }
  if (!reducedMotion.matches) animationId=requestAnimationFrame(draw);
}
function restartAnimation() {
  cancelAnimationFrame(animationId);
  animationId=requestAnimationFrame(draw);
}
restartAnimation();
reducedMotion.addEventListener("change", restartAnimation);
window.addEventListener("resize", () => {
  if (reducedMotion.matches) restartAnimation();
});

const scene=document.querySelector("#portrait-scene");
scene.addEventListener("pointermove", event => {
  if (reducedMotion.matches || event.pointerType==="touch") return;
  const rect=scene.getBoundingClientRect();
  const x=(event.clientX-rect.left)/rect.width-.5;
  const y=(event.clientY-rect.top)/rect.height-.5;
  scene.style.setProperty("--tilt-x",(-y*12)+"deg");
  scene.style.setProperty("--tilt-y",(x*16)+"deg");
});
scene.addEventListener("pointerleave", () => {
  scene.style.setProperty("--tilt-x","0deg");
  scene.style.setProperty("--tilt-y","0deg");
});
