import { AU, G, M_EARTH, R_EARTH, YEAR } from '@/science/constants'
import { S } from '../sources'
import type { Part } from '../types'
const x = String.raw
export default {
  id: 'motion', title: 'Motion', line: 'What moves, what makes it move, and what never changes while it does.',
  chapters: [
    { id: 'measuring', title: 'What physics is', line: 'Ask a question that can be answered with a number, and let nature decide.', needs: [], film: 'solar-system-is-empty', stand: 'tested',
      see: x`Physics looks for rules that are true everywhere and always. A falling apple, a wave in the sea and a star that explodes look very different. But behind them are only a few rules, and every one of them can be tested.

It works like this. Someone has an idea about how something behaves. From the idea follows a number: the ball will need 1.4 seconds to fall. Then one measures. If the number is wrong, the idea is wrong, however beautiful it is and however famous the person who had it. If the number is right, the idea may stay, until a better test comes along.

To compare numbers, people must agree on units. A metre, a second and a kilogram are such agreements. Today they no longer rest on a metal bar in a vault but on nature itself: a second is a fixed number of swings of the light from caesium atoms, and a metre is the way light travels in a fixed part of a second.

A measurement is never perfectly exact. So an honest number has two parts: the value, and how far it may be off.`,
      words: [['atom', 'The smallest piece of an element, about a ten-millionth of a millimetre across.'], ['unit', 'An agreed amount to compare with, such as the metre or the second.'], ['uncertainty', 'How far a measured number may be from the true one.']],
      num: { eq: x`c = 299\,792\,458\ \text{m/s}`, say: x`$c$ is the speed of light. Its value is exact, because the metre is defined by it.`, work: x`The Sun is 149.6 million kilometres away. Its light needs $1.496\times10^{11}\ \text{m} / c$ = {t:3} seconds, a little more than {m:1} minutes. You always see the Sun as it was then.`, v: () => ({ t: AU / 299792458, m: AU / 299792458 / 60 }) },
      maths: x`Every equation in physics must have the same units on both sides. This simple check, *dimensional analysis*, can even guess laws. How long does a pendulum of length $\ell$ need for a small swing? It can depend on $\ell$ (metres), on gravity $g$ (metres per second squared) and perhaps on the mass $m$ (kilograms). The only combination with the unit second is

$$T \sim \sqrt{\ell/g}$$

The mass cannot take part, because nothing else could remove the kilogram. The missing factor $2\pi$ must come from the equation of motion or from an experiment.

If a result is computed from measured values $a$ and $b$ with independent uncertainties, then for a product the *relative* uncertainties add like the sides of a right triangle: $(\Delta f/f)^2=(\Delta a/a)^2+(\Delta b/b)^2$.`,
      how: 'Since 20 May 2019 all seven basic units rest on fixed constants of nature. Optical clocks now differ by less than a second in the age of the universe.', limits: 'Physics says how things behave. Why there are rules at all, and why these, is not something it can answer today.',
      ask: { q: 'An idea has explained everything known so far. Then a careful, repeated measurement contradicts it. What does a physicist do?', a: ['Trust the idea, because it has worked so often', 'Check the measurement, and if it stands, change the idea', 'Take the average of the two'], right: 1, why: 'Nature has the last word. But one looks twice first: most surprises turn out to be mistakes in the measurement.' }, src: [S.si, S.codata, S.phys1] },

    { id: 'speed', title: 'Speed and how it changes', line: 'Speed tells you how fast your place changes. Acceleration tells you how fast your speed does.', needs: ['measuring'], film: 'push-and-mass', at: 2, stand: 'tested',
      see: x`Look out of a car. The posts at the roadside fly past. The more of them you pass in a second, the faster you go. That is all speed is: the way you cover in a certain time.

The driver steps on the pedal, and you are pressed into the seat. What you feel is not the speed. At a steady hundred you can pour coffee. You feel the *change* of speed. It has a name of its own: acceleration. Braking is one, too, only backwards. And a bend is one as well, even if the needle does not move, because your direction changes.

This gives a ladder. Place. How fast the place changes: speed. How fast the speed changes: acceleration. Nearly all of physics happens on these three rungs. Nature’s rules, it turns out, speak about the third.`,
      words: [['acceleration', 'How much the speed, or its direction, changes each second.']],
      num: { eq: x`v = a\,t,\qquad s = \tfrac12\,a\,t^2`, say: x`$a$ is the acceleration, $t$ the time since the start from rest, $v$ the speed reached and $s$ the way covered.`, work: x`A stone falls from a bridge, 20 metres high. Falling adds 9.81 metres per second of speed every second. It needs $\sqrt{2\cdot20/9.81}$ = {t:3} seconds and arrives with {v:3} metres per second, that is {k:2} kilometres per hour.`, v: () => { const t = Math.sqrt(40 / 9.81); return { t, v: 9.81 * t, k: 9.81 * t * 3.6 } } },
      maths: x`Speed at one instant is a limit. Take the way covered in a short time and make the time shorter and shorter:

$$v=\lim_{\Delta t\to0}\frac{x(t+\Delta t)-x(t)}{\Delta t}=\frac{dx}{dt},\qquad a=\frac{dv}{dt}=\frac{d^2x}{dt^2}$$

This is the derivative, which Newton invented for this purpose and Leibniz found independently. The way back is the integral: the way covered is the area under the curve of speed. With constant $a$ the speed is a rising line, the area below it a triangle, and that is where the $\tfrac12$ comes from.

In space, place and speed are arrows (*vectors*). On a circle of radius $r$ with the steady speed $v$, the arrow of the speed keeps its length but turns. Its change points to the centre and has the size $a=v^2/r$.`,
      how: 'Galileo let balls roll down slopes around 1604 and timed them with water running out of a vessel. The ways grew as 1, 4, 9, 16: with the square of the time.', limits: 'Adding speeds in the simple way (train plus passenger) holds only well below the speed of light.',
      ask: { q: 'A car drives round a roundabout at a steady 30 kilometres per hour. Is it accelerating?', a: ['No, the speed is steady', 'Yes, because its direction keeps changing', 'Only when it leaves'], right: 1, why: 'You feel it: the door presses against you and pushes you round the bend. A change of direction is an acceleration towards the middle of the circle.' }, src: [S.phys1, S.feynman] },

    { id: 'inertia', title: 'Left alone, things keep going', line: 'Steady motion needs no cause. Only a change does.', needs: ['speed'], film: 'keeps-moving', stand: 'tested',
      see: x`Push a book across a table, and it stops. So it seems natural that things come to rest when nobody moves them. For two thousand years clever people thought so.

Now take away what holds the book back. On ice it slides farther. On a cushion of air it slides farther still. Imagine that nothing holds it back at all: then it would never stop. Rest is not what things want. They want to go on just as they are.

This has a strange consequence. In a train that runs quite smoothly, with the curtains closed, you cannot find out whether you are moving. A ball you let fall lands at your feet. Coffee pours straight into the cup. All rules are the same as at home. So nobody can say *I am the one at rest*. There is only motion compared with something else.

Keep this in mind. Three hundred years after Galileo, Einstein took this one sentence completely seriously, and space and time became something new.`,
      words: [['inertia', 'The tendency of things to keep their speed and direction.'], ['frame of reference', 'The place and motion from which someone measures.']],
      num: { eq: x`F = 0\ \Rightarrow\ v = \text{constant}`, say: x`$F$ is the sum of all forces on the body and $v$ its speed, with its direction.`, work: x`Voyager 1 has been coasting at about 17 kilometres per second since 1980, without an engine. In a year it covers $17\times3.1558\times10^{7}$ = {km:3} kilometres, or {au:2} times the distance from the Earth to the Sun.`, v: () => ({ km: 17 * YEAR, au: (17000 * YEAR) / AU }) },
      maths: x`Let a second observer move past with the steady speed $u$. Their coordinates are

$$x' = x - ut,\qquad t'=t$$

Differentiate twice: $v'=v-u$, but $a'=a$. The accelerations are the same for both, and if the laws speak only of accelerations, both find the same laws. This is **Galilean relativity**. A frame in which bodies left alone move steadily is called an *inertial frame*.

In a frame that itself accelerates or turns, extra terms appear, which feel like forces: the push in a braking bus, or the Coriolis force that turns the winds on the rotating Earth. They are signs that the frame is not inertial.

The innocent-looking $t'=t$ will not survive. It is the assumption that relativity corrects.`,
      how: 'Air tracks and space probes show it directly. In orbit everything that is let go keeps its motion, as every film from a space station shows.', limits: 'Exactly inertial frames are an ideal. The ground turns with the Earth, which is noticeable only in long-lasting motions such as winds or a Foucault pendulum.',
      ask: { q: 'You jump straight up inside a train that runs smoothly at 200 kilometres per hour. Where do you land?', a: ['Behind the place where you jumped', 'In the same place on the floor', 'In front of it'], right: 1, why: 'You had the speed of the train before you jumped, and nothing takes it from you in the air.' }, src: [S.phys1, S.feynman] },

    { id: 'force', title: 'Force', line: 'A force is whatever changes a motion. The heavier the thing, the harder it is to change.', needs: ['inertia'], film: 'push-and-mass', stand: 'tested',
      see: x`If steady motion needs no cause, what does a push do? It *changes* the motion. A gentle push changes it slowly, a strong one quickly. The same push changes a bicycle quickly and a lorry hardly at all. What makes the difference is the mass.

That is a complete rule of nature: the change of speed is the force divided by the mass. Newton wrote it down in 1687, and with it he could calculate cannon balls, tides and the paths of the planets.

What makes this rule so powerful is that it works from moment to moment. Tell me where everything is now, how fast it moves and which forces act. Then I can say where it will be in a tiny moment. From there I can take the next step, and the next. The future is wound off like a thread.

Mass has two faces. It says how hard a thing is to move, and it says how strongly gravity pulls it. Nobody knew why the two should be the same number. Remember this riddle, too. Einstein solved it.`,
      words: [['force', 'A push or a pull: whatever changes a motion.'], ['mass', 'How much a thing resists a change of its motion.']],
      num: { eq: x`F = m\,a`, say: x`$F$ is the force in newtons, $m$ the mass in kilograms, $a$ the acceleration in metres per second, per second.`, work: x`A car of 1,200 kilograms brakes from 100 kilometres per hour to rest in 3 seconds. Its speed changes by {a:3} metres per second each second. The brakes need a force of {F:3} newtons, about the weight of {kg:3} kilograms.`, v: () => { const a = 100 / 3.6 / 3; return { a, F: 1200 * a, kg: (1200 * a) / 9.81 } } },
      maths: x`Newton’s law is a *differential equation*. For given forces it reads

$$m\,\frac{d^2x}{dt^2}=F(x,\dot x,t)$$

Two numbers, the place and the speed at one instant, fix the whole solution. A few cases can be solved in one line. For constant force: $x=x_0+v_0t+\tfrac{F}{2m}t^2$. For a drag proportional to the speed, $F=-\gamma v$, the speed dies away as $v_0e^{-\gamma t/m}$. For a spring, $F=-kx$, it swings.

Most cases have no formula. Then one takes small steps: $v\to v+\tfrac Fm\Delta t$, $x\to x+v\,\Delta t$. Better recipes, such as leapfrog and Runge–Kutta, make the same idea far more exact. The laboratories here say which one they use.

In terms of the momentum $p=mv$ the law is $F=dp/dt$. In this form it survives in relativity.`,
      how: 'Space agencies steer probes over thousands of millions of kilometres with this law and arrive within a few kilometres, with small corrections on the way.', limits: 'Close to the speed of light the momentum is no longer mass times speed. For things as small as electrons, the idea of a definite path itself fails.',
      ask: { q: 'You push a full and an empty shopping trolley with the same force. Which one gains speed faster?', a: ['The full one', 'The empty one', 'Both equally'], right: 1, why: 'Same force, less mass, more acceleration.' }, src: [S.phys1, S.feynman] },

    { id: 'momentum', title: 'Pushing back', line: 'Every force has a twin. Because of it, the total momentum of the world never changes.', needs: ['force'], film: 'two-sledges', stand: 'tested',
      see: x`Try to push someone on ice without sliding back yourself. It cannot be done. Whatever you push pushes you, just as hard, the other way. That is not a weakness of ice. It is always so. When you walk, you push the ground back and the ground pushes you on.

Now multiply the mass of a thing by its speed, count one direction as plus and the opposite one as minus, and call it momentum. A push gives one of the two as much of it as the other loses. Add up both, and nothing has changed. Add up everything in the world, and nothing has ever changed.

This is the first of the great *conservation laws*: there is a number that nature does not touch, whatever happens. A collision may bend metal, shatter glass and make a noise, but the momentum before is the momentum after. That is why the police can read from the skid marks how fast the cars were, and why physicists, when momentum is missing after a collision, say with confidence: something flew away that we did not see.`,
      words: [['momentum', 'Mass times speed, with its direction. The total never changes.'], ['conservation law', 'A rule saying that a certain sum stays the same whatever happens.']],
      num: { eq: x`m_1v_1+m_2v_2=\text{constant}`, say: x`$m$ are the masses and $v$ the speeds, positive to one side and negative to the other.`, work: x`A rifle of 4 kilograms fires a bullet of 10 grams at 800 metres per second. The bullet carries $0.01\cdot800$ = {p:2} kilogram metres per second. The rifle must carry the same backwards, so it kicks with {v:2} metres per second.`, v: () => ({ p: 8, v: 2 }) },
      maths: x`For two bodies that act only on each other, $F_{12}=-F_{21}$. Therefore

$$\frac{d}{dt}(p_1+p_2)=F_{21}+F_{12}=0$$

For any number of bodies all inner forces cancel in pairs, and only forces from outside can change the total. The centre of mass $X=\sum m_ix_i/\sum m_i$ of a system left alone moves steadily, whatever happens inside. When a firework explodes, its centre of mass flies on along the old parabola (as long as air does not matter).

A rocket: it throws out the mass $-dm$ with the speed $u$ relative to itself. From $m\,dv=-u\,dm$ follows

$$\Delta v=u\ln\frac{m_{\text{start}}}{m_{\text{end}}}$$

The logarithm is merciless. To reach three times the exhaust speed, $e^3\approx20$ kilograms must stand on the launch pad for each one that arrives.`,
      how: 'Colliders check it in thousands of millions of collisions. Neutrinos, particles that pass through almost everything, usually show up there only as missing momentum.', limits: 'No violation is known. In a field, such as light, one must count the momentum of the field itself, too.',
      ask: { q: 'How can a rocket speed up in empty space, where there is nothing to push against?', a: ['It cannot', 'It pushes its own exhaust backwards and is pushed forwards by it', 'It pushes against gravity'], right: 1, why: 'The twin force acts between the rocket and its gas. No air is needed, it would only be in the way.' }, src: [S.phys1, S.feynman] },

    { id: 'energy', title: 'Energy', line: 'A sum with many names that always comes out the same.', needs: ['momentum'], film: 'energy-only-changes', stand: 'tested',
      see: x`Lift a stone, and you put something into it. Let it fall, and it gives it back: as speed, then as a bang, a dent and a little warmth. What is it that wanders from one form into the next? We call it energy.

You cannot see energy. What you can do is calculate a number for every form it takes: one for height, one for speed, one for warmth, one for a stretched spring, one for the fuel in a tank. The miracle is that the sum of all these numbers never changes. Not by a little, not sometimes. Never, in any experiment on Earth.

It is as if a child had 28 building blocks. In the evening there are only 25 in the room. Then you find two under the bed and see that the box is heavier by one. The comparison is Richard Feynman’s, and he added the important point: with energy, there are no blocks. There is only the sum.

Whoever *uses up* energy only changes it into forms that are no longer of much use, mostly lukewarm warmth.`,
      words: [['energy', 'A number that can be worked out for every state of things and whose total never changes.'], ['joule', 'The unit of energy: about what it takes to lift a small apple by one metre.']],
      num: { eq: x`E = m g h + \tfrac12 m v^2 + Q`, say: x`The energy of height (mass $m$, gravity $g$, height $h$), the energy of motion (speed $v$) and the heat $Q$.`, work: x`A bar of chocolate holds about 2.2 million joules. A person of 70 kilograms who turned all of it into height would climb $2.2\times10^{6}/(70\cdot9.81)$ = {h:2} metres. In truth about a quarter goes into climbing and the rest becomes warmth.`, v: () => ({ h: 2.2e6 / (70 * 9.81) }) },
      maths: x`Multiply Newton’s law by the speed: $m\dot v\,v=F v$. On the left stands $\frac{d}{dt}\tfrac12mv^2$. So the energy of motion changes by the **work** $\int F\,dx$. If the force can be written as the slope of a landscape, $F=-dV/dx$, then

$$\frac{d}{dt}\Big(\tfrac12mv^2+V(x)\Big)=0$$

Near the ground $V=mgh$, for a spring $V=\tfrac12kx^2$, for gravity in space $V=-GMm/r$. Friction has no such landscape, because it always acts against the motion. Its energy goes into the disordered motion of atoms.

A picture of $V(x)$ tells a lot without any calculation. Where $V>E$ a body can never get. In a valley it swings between the two points where $V=E$. On the ground of a valley it can rest. This way of thinking helps with atoms and quarks, too, but there *never* becomes *seldom*.`,
      how: 'From Joule’s stirred water to the particle colliders, every balance has come out. When one did not, in radioactive decay, it led to the discovery of the neutrino.', limits: 'In the expanding universe the total energy cannot be defined in general. The light of the oldest galaxies has lost energy, and there is no account for it.',
      ask: { q: 'A ball rolls down a slope without friction and up another one that is less steep. How high does it get?', a: ['Less high', 'Just as high, but farther away', 'Higher'], right: 1, why: 'Only the height counts, not the way. All of the energy of motion becomes height again.' }, src: [S.phys1, S.joule, S.feynman] },

    { id: 'turning', title: 'Turning', line: 'What turns keeps turning, and it keeps its axis, too.', needs: ['energy'], film: 'top-stays-up', stand: 'tested',
      see: x`A skater turns slowly with arms stretched out. Then the arms come in, and suddenly the skater whirls. Nobody pushed. What happened?

Besides momentum there is a second quantity that nature guards: the turning, called angular momentum. It counts the mass, the speed *and* the distance from the axis. When the arms come closer, the distance shrinks, so the speed must grow. That is why collapsing stars end as spinning tops that turn many times a second, and why the water in the drain swirls.

Turning also has a direction, namely the axis. That, too, is kept. A bicycle wheel, a top and the Earth hold their axis stubbornly. The axis of the Earth is tilted, and it points towards the Pole Star in winter and in summer. That is why there are seasons.

Later you will meet particles that have such a turning, although nothing in them turns. It will be one of the strangest things on this path.`,
      words: [['angular momentum', 'The amount of turning: mass times speed times distance from the axis.']],
      num: { eq: x`L = m\,v\,r`, say: x`$L$ is the angular momentum of a mass $m$ that circles at the distance $r$ with the speed $v$.`, work: x`The core of a star, 3,000 kilometres in radius, turns once in 1,000 seconds. It collapses to 12 kilometres. $L$ stays, so the time for a turn shrinks with the square of the radius: $1000\cdot(12/3000)^2$ = {T:2} seconds. The star now turns about {f:2} times a second.`, v: () => ({ T: 1000 * (12 / 3000) ** 2, f: 1 / (1000 * (12 / 3000) ** 2) }) },
      maths: x`For a point mass $\mathbf L=\mathbf r\times\mathbf p$, and

$$\frac{d\mathbf L}{dt}=\mathbf r\times\mathbf F=\boldsymbol\tau$$

A force along $\mathbf r$, such as gravity between two balls, has no torque $\boldsymbol\tau$. Then $\mathbf L$ is constant, and this is Kepler’s second law: the line from the Sun to a planet sweeps equal areas in equal times.

For a rigid body $\mathbf L=I\boldsymbol\omega$, where $I$ is in general a *matrix*. The axis of turning and $\mathbf L$ need not point in the same direction, and then the body tumbles.

A leaning top does not fall, because the torque of its weight points sideways. It changes only the direction of $\mathbf L$, and the axis wanders round with the angular speed $\Omega=mgd/(I\omega)$. Faster tops wander more slowly.`,
      how: 'Pulsars, collapsed stars, turn up to 716 times a second. The day of the Earth gets longer by about 2 milliseconds per century, and the Moon carries off the turning and drifts away by 3.8 centimetres a year.', limits: 'None known. In quantum theory angular momentum comes in fixed steps.',
      ask: { q: 'You sit on a turning chair with two weights in your outstretched hands and pull them in. What happens?', a: ['You turn more slowly', 'You turn faster', 'Nothing changes'], right: 1, why: 'Less distance from the axis needs more speed for the same angular momentum.' }, src: [S.phys1, S.feynman] },

    { id: 'gravity', title: 'Gravity', line: 'The apple and the Moon fall for the same reason.', needs: ['turning'], film: 'orbits-are-ellipses', stand: 'tested',
      see: x`Everything pulls everything. You pull the Earth, the Earth pulls you, and this page pulls you too, only far too weakly to notice. The more mass, the stronger the pull. The farther apart, the weaker: at twice the distance a quarter.

Then why does the Moon not fall down? It does fall. Throw a stone, and it lands a little way off. Throw it harder, and it lands farther away. Throw it so hard that the ground curves away under it as fast as it falls, and it never lands. It falls round the Earth. Exactly that is what the Moon does, and every satellite, and the Earth around the Sun.

With this thought the sky became part of our world. Until then people had believed that other laws ruled up there. Newton showed that one rule is enough for both the apple and the Moon.

But *how* does the Sun reach across empty space and pull at us? Newton said honestly that he did not know. The answer had to wait for more than two hundred years, and it will turn this chapter upside down.`,
      words: [['gravity', 'The attraction between all masses.'], ['orbit', 'A fall that always misses.']],
      num: { eq: x`F = G\,\frac{m_1 m_2}{r^2}`, say: x`$G=6.674\times10^{-11}\ \text{N m}^2/\text{kg}^2$ is the constant of gravity, $m_1$ and $m_2$ are the masses and $r$ is the distance between their centres.`, work: x`How fast must something fly to circle the Earth just above the ground? Gravity must bend its path just enough: $v=\sqrt{GM/R}$ = {v:3} metres per second. One round takes {T:2} minutes. To get away for good, it needs $\sqrt2$ times as much, {e:3} metres per second.`, v: () => { const v = Math.sqrt((G * M_EARTH) / R_EARTH); return { v, T: (2 * Math.PI * R_EARTH) / v / 60, e: v * Math.SQRT2 } } },
      maths: x`From $m\ddot{\mathbf r}=-GMm\,\mathbf r/r^3$ follow Kepler’s three laws. Since $L$ is constant, one can look at the radius alone, in the effective landscape

$$V_{\text{eff}}(r)=-\frac{GMm}{r}+\frac{L^2}{2mr^2}$$

The second part is a wall that keeps the planet away from the Sun as long as it turns at all. The solution is a conic section, $r(\varphi)=\dfrac{\ell}{1+e\cos\varphi}$, where $\varphi$ is the direction, $\ell$ sets the size and $e$ says how stretched the path is: an ellipse for $E<0$, a parabola for $E=0$, a hyperbola for $E>0$. For ellipses

$$T^2=\frac{4\pi^2}{GM}\,a^3,$$

where $a$ is half the long axis.

With this formula one weighs stars, by watching what circles them.

A ball pulls from outside as if all its mass sat in the centre. Newton needed years to be sure of the proof. It works only because the force falls with exactly the square of the distance.`,
      how: 'Cavendish measured the pull between lead balls in a laboratory in 1798. The return of Halley’s comet and the discovery of Neptune were predicted with this law.', limits: 'Near very heavy bodies it is too simple: Mercury’s orbit turns a little too fast. And galaxies turn as if there were much more mass than we see.',
      ask: { q: 'Why do astronauts float in the space station?', a: ['There is no gravity up there', 'They and the station are falling round the Earth together', 'The air pressure holds them up'], right: 1, why: 'At 400 kilometres gravity is still about 90 per cent as strong as here. But when everything falls together, nothing presses on anything.' }, src: [S.phys1, S.feynman] },

    { id: 'chaos', title: 'Strict rules, open future', line: 'A clockwork can be perfectly determined and still impossible to predict.', needs: ['gravity'], film: 'three-bodies', stand: 'tested',
      see: x`If the present fixes the future, everything should be predictable. Around 1800 Pierre-Simon Laplace imagined a mind that knows every particle and could calculate all that was and will be.

But look at three stars that pull at one another. Each follows Newton’s strict rule. And yet: move one of them at the start by the width of a hair, and after a while everything is different. Not a little different, but completely. The tiny error doubles, and doubles again, like the grains of rice on the chessboard.

This is called chaos. It has nothing to do with chance, and nothing is wrong with the rules. It means that a small lack of knowledge does not stay small. And there is always a small lack. That is why the weather can be forecast for about two weeks at best, and why nobody knows on which side of the Sun the Earth will stand in a hundred million years.

So even in Newton’s world the future is hidden in practice. In the world of the very small, it turns out, it is hidden in principle.`,
      words: [['chaos', 'When tiny differences at the start grow until everything is different.']],
      num: { eq: x`\delta(t)=\delta_0\,e^{\lambda t}`, say: x`$\delta_0$ is the small error at the start, $\delta$ the error after the time $t$, and $\lambda$ says how quickly it grows.`, work: x`Suppose an error in the weather doubles every two days, starting with a thousandth of what would spoil the forecast. It takes $2\cdot\log_2 1000$ = {d:2} days until the forecast is worthless. Measure ten times more exactly, and you gain only {g:2} more days.`, v: () => ({ d: 2 * Math.log2(1000), g: 2 * Math.log2(10) }) },
      maths: x`The state of a system is a point in **phase space**, with one axis for each place and each momentum. The laws are a flow in this space. For Hamiltonian systems this flow keeps volumes (*Liouville’s theorem*). It can, however, stretch a small drop of states in one direction and squeeze it in another, and fold it over. Stretching and folding is the recipe for chaos, as with dough.

The rate of stretching is the *Lyapunov exponent* $\lambda$. If it is positive, the time for which one can predict grows only with the logarithm of the accuracy:

$$t\approx\frac1\lambda\ln\frac{\Delta}{\delta_0}$$

In two dimensions of continuous flow chaos is impossible, because orbits cannot cross (*Poincaré–Bendixson*). From three on it is the rule. For the planets of the Solar System $1/\lambda$ is about five million years.`,
      how: 'Henri Poincaré discovered it in 1889 in the motion of three bodies. Edward Lorenz met it again in 1961, when he fed a weather model with rounded numbers.', limits: 'Chaos limits the prediction of single courses, not of averages. Nobody can forecast the weather of a day thirty years ahead, but everybody can forecast that July in Europe will be warmer than January.',
      ask: { q: 'What makes a chaotic system unpredictable?', a: ['Its laws contain chance', 'Tiny unknown differences grow quickly', 'It is too large'], right: 1, why: 'The laws are strict. A pendulum with two joints is enough for chaos.' }, src: [S.phys1, S.feynman] },
  ],
} satisfies Part
