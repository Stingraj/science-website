import * as THREE from 'three'
import { texture } from './viz'
/** Sun disc with animated granulation (procedural, illustrative) over the published colour map. */
export function sunMaterial(map: THREE.Texture) { return new THREE.ShaderMaterial({ uniforms: { map: { value: map }, t: { value: 0 } }, vertexShader: 'varying vec2 vUv; varying vec3 vN,vV; void main(){ vUv=uv; vN=normalize(normalMatrix*normal); vec4 p=modelViewMatrix*vec4(position,1.); vV=normalize(-p.xyz); gl_Position=projectionMatrix*p; }', fragmentShader: 'uniform sampler2D map; uniform float t; varying vec2 vUv; varying vec3 vN,vV; void main(){ vec2 w=vec2(sin(vUv.y*60.+t*.7),cos(vUv.x*70.-t*.6))*.0016; vec3 c=texture2D(map,vUv+w).rgb; float m=max(dot(vN,vV),0.); float limb=.35+.65*pow(m,.55); gl_FragColor=vec4(pow(c,vec3(1.15))*vec3(1.9,1.45,.95)*limb+vec3(.5,.16,.02)*pow(1.-m,3.),1.);\n#include <colorspace_fragment>\n}' }) }
/** Earth with day and night sides, cloud shadowing, ocean glint and a scattering rim. The Sun direction is in world space. */
export function earthMaterial(day: THREE.Texture, night: THREE.Texture, clouds: THREE.Texture) {
  return new THREE.ShaderMaterial({ transparent: true, uniforms: { day: { value: day }, night: { value: night }, clouds: { value: clouds }, sun: { value: new THREE.Vector3(1, 0, 0) }, drift: { value: 0 }, ambient: { value: 0.012 }, opacity: { value: 1 } },
    vertexShader: 'varying vec2 vUv; varying vec3 vN,vP; void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }',
    fragmentShader: `uniform sampler2D day,night,clouds; uniform vec3 sun; uniform float drift,ambient,opacity; varying vec2 vUv; varying vec3 vN,vP;
void main(){ vec3 n=normalize(vN),v=normalize(cameraPosition-vP),l=normalize(sun); float mu=dot(n,l); float lit=smoothstep(-.12,.28,mu)*max(mu,0.)*1.0+smoothstep(-.1,.1,mu)*.02;
vec3 d=texture2D(day,vUv).rgb; float c=texture2D(clouds,vUv+vec2(drift,0.)).r; float sh=texture2D(clouds,vUv+vec2(drift+.0025,.001)).r; float water=smoothstep(.06,.0,d.r-d.b*.72);
vec3 h=normalize(l+v); float spec=pow(max(dot(n,h),0.),70.)*water*(1.-c)*.85; vec3 col=d*(1.-sh*.45)*1.55*(lit+ambient)+vec3(1.,.88,.7)*spec*step(0.,mu); col=mix(col,vec3(1.)*(lit*1.15+ambient),c*.92);
vec3 nl=texture2D(night,vUv).rgb; col+=pow(nl,vec3(1.4))*vec3(1.7,1.25,.75)*smoothstep(.06,-.18,mu)*(1.-c*.75);
float f=1.-max(dot(n,v),0.); col+=mix(vec3(.9,.35,.12),vec3(.2,.5,1.),smoothstep(-.1,.3,mu))*pow(f,3.2)*smoothstep(-.22,.35,mu)*.95; gl_FragColor=vec4(col,opacity);
#include <colorspace_fragment>
}` })
}
/** Thin glowing shell that thickens towards the lit limb. */
export function atmosphere(color: THREE.ColorRepresentation, strength = 1) { return new THREE.ShaderMaterial({ transparent: true, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false, uniforms: { c: { value: new THREE.Color(color) }, k: { value: strength }, sun: { value: new THREE.Vector3(1, 0, 0) } }, vertexShader: 'varying vec3 vN,vP; void main(){ vN=normalize(mat3(modelMatrix)*normal); vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }', fragmentShader: 'uniform vec3 c,sun; uniform float k; varying vec3 vN,vP; void main(){ vec3 v=normalize(cameraPosition-vP); float r=dot(normalize(vN),-v); float g=pow(clamp(r*1.9,0.,1.),2.6); gl_FragColor=vec4(c*g*k*smoothstep(-.35,.5,dot(normalize(vN),normalize(sun))),1.); }' }) }
export async function ringMesh(inner: number, outer: number) { const g = new THREE.RingGeometry(inner, outer, 160, 1), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (Math.hypot(p.getX(i), p.getY(i)) - inner) / (outer - inner), 0.5); g.rotateX(-Math.PI / 2); const t = await texture('saturn_ring'); return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide, transparent: true, depthWrite: false, color: 0xd9d3c6 })) }
