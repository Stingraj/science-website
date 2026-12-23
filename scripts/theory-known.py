# The second calculation of every worked example in the chapters of the theory: by other routes and with other constants than the site uses, or a published value.
# Run it from the root of the project: python3 scripts/theory-known.py. It writes tests/unit/helpers/theory-known.ts, which tests/unit/theory.test.ts compares with the pages.
from math import *
hc=1239.842   # eV nm
hbc=197.32698 # MeV fm
kB=8.617333e-5 # eV/K
c=2.99792458e8
mec2=510998.95 # eV
alpha=1/137.035999
eV=1.602176634e-19
hb=6.582119569e-16 # eV s
GMe=3.986004418e14; GMs=1.32712440018e20; G=6.6743e-11
yr=365.25*86400
au=1.495978707e11
K={}
def k(id,tol=0.012,**v): K[id]={n:(x,tol) for n,x in v.items()}
k('measuring',t=499.0,m=8.317)
k('speed',t=2.019,v=19.81,k=71.3)
k('inertia',km=5.365e8,au=3.586)
k('force',a=9.259,F=11111,kg=1132.6)
k('momentum',p=8,v=2)
k('energy',h=3203.7)
k('turning',T=0.016,f=62.5)
v=sqrt(GMe/6.371e6); k('gravity',v=v,T=2*pi*sqrt(6.371e6**3/GMe)/60,e=11186)
k('chaos',d=19.93,g=6.644)
k('swinging',k=68670,f=1.204)
k('waves',l=1.3,v=143,a=3.118)
k('interference',mm=13,m=0.013)
k('heat',v=sqrt(3*8.314462*293/0.028),n=2.505e22)
k('entropy',w=1.26765e30,y=4.017e10)
k('together',T=2.269185,p=76.27)
F=alpha*hbc/(52.917721e3)**2 # MeV/fm at a0
k('charge',F=F*1e6*eV/1e-15,r=2.27e39)
k('magnetism',r=938.272e6*0.1/c/3e-5) # p = m c beta /e -> r = p/(qB)
k('light',c=2.99792e8,f=5.451e14)
k('polarisation',a=0.5,p=0.125)
k('speed-of-light',a=7071.07,b=3.477e-13)
k('spacetime',a=3,b=4/0.99*sqrt(1-0.99**2))
k('fast-view',d=3,l=233.33)
k('emc2',g=8.98755e13,s=4.259e9)
gh=9.81*3/c**2
k('falling',a=3.274e-16,b=8.27e-7,c=8849/3*8.27e-7)
k('curvature',e=2*GMe/c**2,s=2953.25,q=4.245e-6,a=1.7512)
k('mercury',a=0.10352,n=415.2,t=42.98)
k('black-holes',r=1.270e10,e=0.00887)
k('gravitational-waves',d=4e-18,p=4e-18/1.68e-15,s=3.974e-5)
k('coins',e=3.6117e-19,v=hc/550,k=kB*1000,r=hc/550/(kB*1000))
e=hc/400; k('photons',e=e,k=e-2.3,v=c*sqrt(2*(e-2.3)/mec2),l=hc/2.3)
k('lines',e=1.8896,l=656.1)
v=c*sqrt(2*600/mec2); k('matter-waves',v=v,l=1e3*hc/sqrt(2*600*mec2),b=6.1636e-35)
k('chance',a=0.04,b=0,c=0.02)
E1=(hc)**2/(8*mec2); k('schrodinger',a=E1,b=4*E1,l=hc/(3*E1),q=hc/(12*E1))
k('uncertainty',v=c*(hbc*1e6*1e-15/2/5e-11)/mec2,s=5.273e-23)
kk=sqrt(2*mec2*4)/(hbc*1e6*1e-6); k('tunnelling',k=kk,a=exp(-kk),b=exp(-1.2*kk),r=exp(.2*kk))
k('superposition',p=.36,q=.64,r=.98)
k('spin',a=.75,b=.5,c=.25,d=0)
k('measurement',a=0,b=250,c=1000*(cos(radians(9))**2)**10)
k('phase',a=1,b=.5,c=0)
k('watching',a=.8,b=.14107,c=2.6561e-5)
k('entanglement',a=0,b=.25,c=.5)
k('bell',a=.70711,s=2.828427)
k('meaning',a=3.169e8,b=1e7)
k('atom',a=52.918,r=62997,s=504)
k('exclusion',a=2,b=8,c=18)
k('bond',k=kB*293,r=4.48/(kB*293),s=kB*5772)
k('solids',s=hc/1.12,d=hc/5.5,b=hc/450)
e=hc/633; k('laser',tol=0.03,e=e,n=exp(-e/(kB*293)),m=exp(-e/(kB*6000)))
mc2=86.909*931.494e6
lam=lambda T: hc/sqrt(2*pi*mc2*kB*T)*1e-9
k('condensates',a=lam(293),b=lam(1e-7))
k('computing',a=1/8,b=.78125,c=.9453125,d=.330078,n=785.4)
hbSI=1.054571817e-34
k('action',t=1.25-.1*9.81**2/24,l=1.25,d=.40098,h=.40098/hbSI)
k('symmetry',a=.6,b=3)
T=.01/(.01*c); k('paths',e=sqrt(pi*hb*T*c*c/(2*mec2)),d=sqrt(pi*hbSI*10/2e-9))
k('fields',p=1.021998,l=hc/1.021998e6*1e3)
cas=lambda d: pi**2*hbc*1e6*eV*1e-15/(240*d**4)
k('vacuum',a=cas(1e-6),b=cas(1e-7),c=cas(1e-8))
k('exchange',p=1.4138,w=.0024553,r=684.2)
k('gauge',a=4.135668e-15,b=82.71)
k('quarks',q=9.1,p=.96986)
k('weak',q=.7823,s=exp(-600/880))
vv=1/sqrt(sqrt(2)*1.1663788e-5); k('higgs',t=sqrt(2)*172.57/vv,e=sqrt(2)*.00051099895/vv,r=172.57/.00051099895)
k('standard-model',p=1,n=0)
L=log(1e14/91.19)/(2*pi); k('unification',a=59-4.1*L,b=29.6+19/6*L,c=8.5+7*L)
k('big-bang',v=6800,t=977.79/68*1e9,z=1089.8)
k('structure',z=1090,d=.0109*1/1.09)
Mk=210e3**2*20000*3.0857e16/GMs; k('dark-matter',m=Mk,p=100*(1-6e10/Mk))
rc=1.87834e-26*.68**2*.68 ; k('dark-energy',tol=0.02,r=rc,p=rc/1.67353e-27,e=rc*1.08321e21*1e3,q=5.155e96/(16*pi**2))
ng=410.73e6; k('antimatter',g=ng,b=ng*6.1e-10,r=1.639e9)
k('hawking',tol=0.02,t=6.17e-8,y=2.1e67*1.0,m=1.227e11,n=2.67e12)
k('quantum-gravity',l=1.616255e-35,e=1.220890e19,r=1.22089e19/6800)
k('untested',e=hbc*1e-3*1e-15/1e-34,r=hbc*1e-3*1e-15/1e-34/13600)
k('open',a=5,b=95)
out="/** Every worked example of the chapters, calculated a second time in Python with other constants (hc in eV nm, GM of the Sun and Earth, the Fermi constant, the density of photons …), or a published value, with the tolerance allowed. Written by scripts/theory-known.py. */\nexport const KNOWN: Record<string, Record<string, [value: number, tolerance: number]>> = {\n"
for i,v in K.items(): out+="  '%s': { %s },\n"%(i,', '.join('%s: [%s, %s]'%(n,repr(float('%.5g'%x)),t) for n,(x,t) in v.items()))
open('tests/unit/helpers/theory-known.ts','w').write(out+"}\n")
print(len(K))
