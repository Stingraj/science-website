import * as THREE from 'three'
import type { Experiment } from '@/core/experiment'
import { deflection } from '@/science/astro'
import { texture } from '@/core/viz'
import { duration, fmt } from '@/core/units'

const G = 6.6743e-11, C = 299792458, MS = 1.98841e30, HB = 1.054571817e-34, KB = 1.380649e-23
export default {
  params: [
    { key: 'M', label: 'Mass', symbol: 'M', type: 'range', value: 6.5e9, min: 3, max: 1e11, log: true, unit: 'Suns', group: 'Black hole', help: 'The picture is the same for every mass; only its size and the readings change.' },
    { key: 'dist', label: 'Your distance', symbol: 'r', type: 'range', value: 22, min: 4, max: 60, step: 0.5, unit: 'horizon radii', group: 'Viewpoint' },
    { key: 'inc', label: 'Tilt above the disc', type: 'range', value: 7, min: -89, max: 89, step: 1, unit: '°', group: 'Viewpoint' },
    { key: 'disc', label: 'Glowing disc of gas', type: 'toggle', value: true, group: 'Disc' },
    { key: 'inner', label: 'Inner edge', type: 'range', value: 3, min: 3, max: 8, step: 0.1, unit: 'horizon radii', group: 'Disc', when: p => p.disc, help: '3 is the innermost stable orbit of a black hole that does not spin.' },
    { key: 'outer', label: 'Outer edge', type: 'range', value: 12, min: 6, max: 20, step: 0.5, unit: 'horizon radii', group: 'Disc', when: p => p.disc },
    { key: 'dop', label: 'Doppler beaming and redshift', type: 'toggle', value: true, group: 'Relativity', help: 'Gas moving towards you looks brighter and bluer. Films often leave this out.' },
    { key: 'bend', label: 'Gravity bends light', type: 'toggle', value: true, group: 'Relativity' },
    { key: 'grid', label: 'Sky as a grid', type: 'toggle', value: false, group: 'Display' },
  ],
  presets: [{ name: 'Edge-on, as in the cinema', set: { inc: 7, dist: 22, disc: true, dop: true, bend: true, grid: false, inner: 3, outer: 12 } }, { name: 'From above', set: { inc: 72, dist: 24, disc: true, bend: true, grid: false } }, { name: 'No disc: a hole in the sky', set: { disc: false, dist: 14, inc: 4, bend: true, grid: false } }, { name: 'Bent grid', set: { disc: false, dist: 14, inc: 12, bend: true, grid: true } }, { name: 'Without relativity', set: { inc: 7, bend: false, dop: false, disc: true } }],
  autoplay: true, speeds: [0.25, 0.5, 1, 2],
  method: { version: '1.0', engine: 'SCIENCE relativistic ray tracer', numerics: 'Each pixel’s light ray is traced backwards through the Schwarzschild metric on the graphics card by integrating the exact photon path equation.', resolution: '90 to 260 steps per ray, by quality setting', evidence: ['simulated', 'illustrative'], evidenceNote: 'The bending of light is computed. The brightness, colour and texture of the disc are illustrative.', uncertainty: 'The shadow radius agrees with the exact value of 2.598 horizon radii to within the step size, about 1%.', assumptions: ['No spin and no charge', 'Thin, opaque disc in circular orbits', 'The disc emits like a thin accretion disc, hottest near its inner edge'], limitations: ['Real black holes spin, which shifts the shadow sideways and lets the disc reach closer in', 'Real gas is thick and turbulent; colours are chosen so you can see them', 'The view is that of an observer at rest'], references: [{ text: 'Luminet 1979, Image of a spherical black hole with thin accretion disk, Astron. Astrophys. 75, 228', url: 'https://ui.adsabs.harvard.edu/abs/1979A%26A....75..228L' }, { text: 'Event Horizon Telescope 2019, Astrophys. J. Lett. 875, L1', url: 'https://doi.org/10.3847/2041-8213/ab0ec7' }] },
  guide: [{ title: 'You can see behind it', text: 'The arch over the top is the far side of the flat disc. Its light starts upwards and is bent down to you.', set: { inc: 7, disc: true, bend: true } }, { title: 'Turn gravity’s lens off', text: 'Without bending, the disc is as flat as Saturn’s rings. Everything strange comes from curved space.', set: { bend: false }, check: { ask: 'Turn the bending back on.', test: p => p.bend === true } }, { title: 'One side is brighter', text: 'The gas on one side races towards you at up to half the speed of light. Relativity makes it brighter and bluer.', set: { dop: true, inc: 14 } }, { title: 'The edge of no return', text: 'The dark disc is larger than the hole itself: any light passing closer than 2.6 horizon radii falls in.', set: { disc: false, grid: true, dist: 14 } }],
  async create({ engine: e, params: p, setParam }) {
    const map = await texture('milkyway'); map.wrapS = THREE.RepeatWrapping; e.setBloom(0.5, 0.8, 0.8); e.background('#000', '#000'); const steps = Math.round(90 + 170 * Math.min(1, e.detail))
    const mat = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, side: THREE.BackSide, defines: { STEPS: steps }, uniforms: { sky: { value: map }, t: { value: 0 }, disc: { value: 1 }, r0: { value: 3 }, r1: { value: 12 }, dop: { value: 1 }, bend: { value: 1 }, grid: { value: 0 } },
      vertexShader: 'varying vec3 vD; void main(){ vec4 w=modelMatrix*vec4(position,1.); vD=w.xyz-cameraPosition; gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: `uniform sampler2D sky; uniform float t,disc,r0,r1,dop,bend,grid; varying vec3 vD;
float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
vec3 bb(float T){ return T<1.? mix(vec3(.55,.045,.004),vec3(1.,.32,.06),T) : T<2.? mix(vec3(1.,.32,.06),vec3(1.,.86,.62),T-1.) : mix(vec3(1.,.86,.62),vec3(.62,.8,1.),min(1.,T-2.)); }
vec3 stars(vec3 d){ if(grid>.5){ vec2 g=vec2(atan(d.z,d.x),asin(clamp(d.y,-1.,1.)))*57.29578/15.; vec2 a=abs(fract(g+.5)-.5)/fwidth(g*1.); float l=1.-min(min(a.x,a.y)*.7,1.); vec3 c=mod(floor(g.x)+floor(g.y),2.)<.5?vec3(.012,.03,.09):vec3(.03,.07,.2); return mix(c,vec3(.25,.75,1.),l*.8); } vec2 u=vec2(atan(d.z,d.x)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.14159265+.5); return pow(textureLod(sky,u,0.).rgb,vec3(1.25))*1.25; }
void main(){ vec3 o=cameraPosition, d=normalize(vD), x=o, v=d; vec3 L=cross(x,v); float h2=dot(L,L); vec4 acc=vec4(0.); bool cap=false; float rMax=length(o)*1.6+r1*2.;
for(int i=0;i<STEPS;i++){ float r=length(x); if(r<1.02){ cap=true; break; } if(r>rMax && dot(x,v)>0.) break; float ds=clamp((r-.9)*.13,.02,1.6); if(abs(x.y)<ds*1.5 && r<r1*1.2) ds=max(.03,ds*.5); vec3 a=bend>.5? -1.5*h2*x/pow(r,5.) : vec3(0.); vec3 x2=x+v*ds+.5*a*ds*ds; float r2=length(x2); vec3 a2=bend>.5? -1.5*h2*x2/pow(r2,5.) : vec3(0.); vec3 v2=v+.5*(a+a2)*ds;
 if(disc>.5 && x.y*x2.y<0. && acc.a<.99){ float k=x.y/(x.y-x2.y); vec3 q=mix(x,x2,k); float R=length(q.xz); if(R>r0 && R<r1){ float om=sqrt(.5/(R*R*R)), ph=atan(q.z,q.x); float per=60./om*.02; float s1=0.; { float a1=ph-om*t*6., b1=log(R)*7.; vec2 c1=vec2(cos(a1),sin(a1)); s1=.55*n(vec2(R*3.2,3.)+c1*R*.8)+.3*n(vec2(R*8.,9.)+c1*R*1.9)+.15*n(vec2(b1*3.,5.)+c1*5.); } float f=pow(r0/R,3.)*(1.-sqrt(r0/R)*.985); float T=pow(f*60.,.25)*1.45; float g=1.; if(dop>.5){ vec3 tan=normalize(vec3(-q.z,0.,q.x)); float b=sqrt(.5/(R-1.)); g=sqrt(1.-1.5/R)/(1.-b*dot(tan,-normalize(v))*-1.*-1.); g=sqrt(max(0.,1.-1.5/R))/(1.+b*dot(tan,normalize(v))); }
  float I=pow(f*60.,.7)*(.35+1.25*s1)*pow(g,3.2)*.95; float al=smoothstep(r0,r0+.25,R)*(1.-smoothstep(r1*.72,r1,R))*(.35+.65*smoothstep(.2,.75,s1)); vec3 c=bb(T*g)*I; acc.rgb+=(1.-acc.a)*al*c; acc.a+=(1.-acc.a)*al; } }
 x=x2; v=v2; }
 vec3 col=acc.rgb; if(!cap) col+=(1.-acc.a)*stars(normalize(v)); gl_FragColor=vec4(col,1.);
#include <colorspace_fragment>
}` })
    const sky = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 20), mat); sky.renderOrder = -10; sky.frustumCulled = false; e.root.add(sky); let t = 0, self = false
    const place = (s = 0) => { const a = (p.inc * Math.PI) / 180, az = Math.atan2(e.camera.position.x, e.camera.position.z) || 0.3; self = true; e.flyTo(new THREE.Vector3(Math.sin(az) * Math.cos(a), Math.sin(a), Math.cos(az) * Math.cos(a)).multiplyScalar(p.dist), new THREE.Vector3(), s); setTimeout(() => (self = false), s * 1000 + 80) }
    const sync = () => { const u = mat.uniforms; u.disc.value = +p.disc; u.r0.value = p.inner; u.r1.value = Math.max(p.inner + 1, p.outer); u.dop.value = +p.dop; u.bend.value = +p.bend; u.grid.value = +p.grid }
    e.controls.minDistance = 3.2; e.controls.maxDistance = 60; e.controls.enablePan = false; e.camera.position.set(6, 2.6, 21); sync(); place()
    const Rs = () => (2 * G * p.M * MS) / C ** 2; const B: number[] = [], D: number[] = []; for (let b = 2.601; b < 20; b *= 1.03) { B.push(b); D.push((deflection(b) * 180) / Math.PI) }
    let seen = 0
    return {
      update(dt) { t += dt; mat.uniforms.t.value = t }, frame() { if (self || performance.now() - seen < 250) return; seen = performance.now(); const c = e.camera.position, r = c.length(), i = (Math.asin(c.y / r) * 180) / Math.PI; if (Math.abs(r - p.dist) > 0.3) setParam('dist', +r.toFixed(1)); if (Math.abs(i - p.inc) > 0.6) setParam('inc', Math.round(i)) },
      param(k) { if (k === 'dist' || k === 'inc') { const c = e.camera.position, r = c.length(), i = (Math.asin(c.y / r) * 180) / Math.PI; if (Math.abs(r - p.dist) > 0.35 || Math.abs(i - p.inc) > 0.75) place() } else sync(); e.wake() }, reset() { t = 0; place(0.6) }, unit: Rs, time: () => `${t.toFixed(1)} s`,
      readouts() { const r = Rs(), a = p.dist, tide = (G * p.M * MS * 2 * 1.8) / r ** 3; return [{ key: 'rs', label: 'Radius of the horizon', symbol: 'r_s', value: r > 1.5e10 ? `${fmt(r / 1.495978707e11)} au` : `${fmt(r / 1000)} km`, raw: [r / 1000, 'km'] }, { key: 'sh', label: 'Radius of the shadow', value: 2.598, unit: 'r_s' }, { key: 'dil', label: 'One hour here, far away', value: `${fmt(60 / Math.sqrt(1 - 1 / a), 5)} min`, raw: [60 / Math.sqrt(1 - 1 / a), 'min'] }, { key: 'orb', label: 'One orbit at the inner edge', value: duration((2 * Math.PI * Math.sqrt((p.inner * r) ** 3 / (G * p.M * MS)))) }, { key: 'tide', label: 'Stretch from head to toe, at the horizon', value: tide / 9.81, unit: 'g', digits: 3 }, { key: 'TH', label: 'Hawking temperature', value: (HB * C ** 3) / (8 * Math.PI * G * p.M * MS * KB), unit: 'K', digits: 3 }, { key: 'rho', label: 'Average density inside', value: (p.M * MS) / ((4 / 3) * Math.PI * r ** 3), unit: 'kg/m³', digits: 3 }] },
      charts: [{ id: 'def', title: 'How far light is bent', x: 'closest aim (horizon radii)', y: 'bend (°)', xLog: true, yLog: true, note: 'Below 2.598 light never comes back.', series: () => [{ name: 'Exact path', x: B, y: D }, { name: 'Weak-field formula 2r_s/b', x: B, y: B.map(b => (2 / b) * 57.29578), dash: true }] }],
    }
  },
} satisfies Experiment
