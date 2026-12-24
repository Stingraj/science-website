// orthographic near side of the Moon from the equirectangular map (longitude 0 in the middle)
import sharp from 'sharp'
const {data,info}=await sharp('public/textures/moon.webp').removeAlpha().raw().toBuffer({resolveWithObject:true}),N=400,o=Buffer.alloc(N*N*4)
for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=(x+.5)/N*2-1,v=1-(y+.5)/N*2,r=u*u+v*v;if(r>1)continue;const z=Math.sqrt(1-r),lat=Math.asin(v),lon=Math.atan2(u,z),X=((lon/Math.PI+1)/2*info.width)|0,Y=((.5-lat/Math.PI)*info.height)|0,i=(Math.min(info.height-1,Y)*info.width+X%info.width)*info.channels,j=(y*N+x)*4;for(let k=0;k<3;k++)o[j+k]=Math.min(255,data[i+Math.min(k,info.channels-1)]*1.25);o[j+3]=255}
await sharp(o,{raw:{width:N,height:N,channels:4}}).webp({quality:82}).toFile('public/shots/moon-face.webp')
