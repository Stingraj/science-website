import type { Topic } from './types'
export default [
  { id: 'what-a-matrix-does', lab: 'matrix', title: 'What a matrix does', level: 1, line: 'Nine numbers in a square. Read them as three arrows, and they come to life.',
    set: { a: 1, b: 0, c: 0, d: 0, e: 1, f: 0, g: 0, h: 0, i: 1, t: 1, ghost: true, eig: false },
    shots: [
      { title: 'Nothing yet', say: 'A cube, and three arrows of length one: x, y and z. This matrix leaves everything as it is. In school, a matrix is a table with odd rules. Here you see what it does.', cam: { az: 37, el: 24, dist: 0.6, turn: 2 }, show: ['m', 'det'], play: false, holds: r => r.det === 1 },
      { title: 'Slide', say: 'Now one number changes: a one in the first row. The y arrow tips over, and all of space slides along with it, like a stack of cards. Straight lines stay straight.', set: { b: 1 }, ramp: { t: [0, 1] }, play: false, cam: { az: 20, el: 20, dist: 0.62, turn: 1.5 }, show: ['m', 'det'] },
      { title: 'How to read it', say: 'This is the secret. The first column says where the x arrow lands. The second says where y lands, the third z. Know three arrows, and you know where every point goes.', set: { a: 1.4, d: 0.4, g: 0, b: 0.4, e: 1.1, h: 0.3, c: 0, f: 0.3, i: 0.7 }, ramp: { t: [0, 1] }, play: false, cam: { az: 50, el: 26, dist: 0.42, turn: 2 }, show: ['m'], secs: 14, eq: 'A\\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix}=\\text{first column}' },
      { title: 'One number for the volume', say: 'The cube had the volume one. Now it is {det:2}. This is the determinant. It tells how much a matrix blows space up or presses it together. If it is negative, space has been turned inside out.', cam: { az: 80, el: 18, dist: 0.36, turn: 3 }, show: ['det'], secs: 14, play: false, holds: r => Math.abs(r.det - 0.84) < 0.001 },
      { title: 'No way back', say: 'If the determinant is zero, a dimension is gone. The cube lies flat as a sheet of paper. Different points have fallen on the same spot, and no matrix in the world can pull them apart again.', set: { a: 1, d: 0, g: 0, b: 0, e: 0, h: 0, c: 0, f: 0, i: 1 }, ramp: { t: [0, 1] }, play: false, cam: { az: 30, el: 14, dist: 0.6, turn: 2 }, show: ['det', 'inv'], secs: 14, holds: r => /^no/.test(r.inv) || r.det === 0 },
    ],
    yours: { text: 'Build a matrix that turns space by 90 degrees around the y axis. Which numbers do you need?', keys: ['a', 'c', 'g', 'i', 't'], set: { a: 1, b: 0, c: 0, d: 0, e: 1, f: 0, g: 0, h: 0, i: 1, t: 1 } },
    deep: `A matrix describes a linear map: one that keeps the origin in place and turns evenly spaced points into evenly spaced points. Any point is a mixture of the three arrows, $\\vec v=x\\,\\vec e_x+y\\,\\vec e_y+z\\,\\vec e_z$. A linear map respects mixtures, so

$$A\\vec v=x\\,A\\vec e_x+y\\,A\\vec e_y+z\\,A\\vec e_z$$

That is the whole rule of matrix times vector. It needs no memorising.

Multiplying two matrices means doing one map after the other. Now it is clear why the order matters. Put on your socks and then your shoes, or the other way round.

Every picture on your screen is made in this way. In a game each corner of each object is multiplied by a matrix, millions of times per frame. Graphics chips were built for exactly this, and because artificial neural networks consist mostly of matrix products too, the same chips now train them.

The word was introduced by James Joseph Sylvester in 1850, and Arthur Cayley worked out the algebra in 1858. The method of solving equations with such tables is much older. It is found in the Chinese "Nine Chapters on the Mathematical Art", compiled some two thousand years ago.

Moving everything sideways is not linear, because the origin moves. Computer graphics uses a trick. It adds a fourth dimension, and there a shift becomes a slide.

The steps between start and end in the film are a straight blend. They are only there to guide the eye.`,
    ask: { q: 'A matrix has the determinant 2. You apply it three times in a row. How does the volume change?', a: ['It doubles', 'It becomes six times as large', 'It becomes eight times as large', 'It cannot be said'], right: 2, why: 'Each time the volume is doubled: two times two times two is eight. Determinants multiply.' },
    src: [{ text: 'Strang, Introduction to Linear Algebra, 6th edition, Wellesley-Cambridge Press', url: 'https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html' }], also: ['directions-hold-still', 'robot-finds-elbow', 'network-learns'] },
  { id: 'directions-hold-still', lab: 'matrix', title: 'The directions that hold still', level: 2, line: 'Stretch and shear space as you like. A few lines will not turn.',
    set: { a: 1.4, d: 0.4, g: 0, b: 0.4, e: 1.1, h: 0.3, c: 0, f: 0.3, i: 0.7, t: 1, ghost: true, eig: true },
    shots: [
      { title: 'Everything turns', say: 'A matrix pulls space out of shape. Watch the arrows: each of them ends up pointing somewhere else. It looks as if no direction were safe.', set: { eig: false }, ramp: { t: [0, 1] }, play: false, cam: { az: 37, el: 24, dist: 0.62, turn: 2 }, show: ['m'] },
      { title: 'Except these', say: 'But there are three lines, drawn in violet, on which nothing turns. A point on such a line only moves along it, outwards or inwards. They are called eigenvectors, from the German word eigen, own.', set: { eig: true }, ramp: { t: [0, 1] }, play: false, cam: { az: 60, el: 20, dist: 0.6, turn: 2 }, secs: 14 },
      { title: 'Each has a number', say: 'Along the first everything is stretched {e0:2} times. Along the second nothing changes. Along the third all shrinks to half. These three numbers say more than the nine in the table.', cam: { az: 95, el: 16, dist: 0.5, turn: 3 }, show: ['e0', 'e1', 'e2'], eq: 'A\\vec v=\\lambda\\,\\vec v', play: false, secs: 14, holds: r => Math.abs(r.e0 - 1.708) < 0.01 && Math.abs(r.e1 - 1) < 0.01 && Math.abs(r.e2 - 0.49) < 0.02 },
      { title: 'A rotation has one', say: 'Turn space, and one line stays where it is: the axis. That is why every football that is kicked off again has two points in exactly the place where they were at the start of the match.', set: { a: 0.707, d: 0, g: -0.707, b: 0, e: 1, h: 0, c: 0.707, f: 0, i: 0.707 }, ramp: { t: [0, 1] }, play: false, cam: { az: 30, el: 34, dist: 0.6, turn: 1 }, show: ['e0', 'ec'], secs: 14, holds: r => Math.abs(r.det - 1) < 0.01 },
      { title: 'Why it matters', say: 'Repeat a matrix many times, and the line with the largest number wins. Everything is drawn towards it. The first Google search ranked the whole web by finding just one such direction.', set: { a: 1.4, d: 0.4, g: 0, b: 0.4, e: 1.1, h: 0.3, c: 0, f: 0.3, i: 0.7, t: 1 }, play: false, cam: { az: 120, el: 24, dist: 0.65, turn: 3 }, show: ['e0'], secs: 13 },
    ],
    yours: { text: 'Find a matrix for which all three eigenvalues are the same but which still changes the cube.', keys: ['a', 'b', 'e', 'i'], set: { a: 1, b: 1, c: 0, d: 0, e: 1, f: 0, g: 0, h: 0, i: 1 } },
    deep: `We look for a direction $\\vec v$ that keeps its line: $A\\vec v=\\lambda\\vec v$. This means that $A-\\lambda I$ presses $\\vec v$ to zero, which is only possible if its volume factor vanishes:

$$\\det(A-\\lambda I)=0$$

For three dimensions this is an equation of the third degree. It always has at least one real solution. So every linear map in space has at least one line that it does not turn. The statement about the football follows from it, and it is a theorem by Leonhard Euler from 1775.

If the matrix is the same when mirrored along its diagonal, like the one here, there are always three such lines, and they stand at right angles to each other. This is a deep fact. It is the reason why a rigid body has three natural axes of rotation, and it lies behind quantum mechanics as well. There the eigenvalues are the values that can be measured. The colours of a glowing gas are differences between them.

Musical instruments, bridges and molecules have eigenvectors, too. They are the patterns in which something can vibrate by itself, and the eigenvalues give the tones.

In statistics the method is called principal components. In a cloud of data it finds the direction in which the points differ most. A thousand measurements per person can often be summed up in a few.

Google's first ranking treated the web as a matrix of links. Imagine someone who clicks at random for ever. The share of time spent on each page is the eigenvector with eigenvalue 1.`,
    ask: { q: 'A shear slides the top of a cube sideways and leaves the bottom in place. Which arrows keep their direction?', a: ['None', 'All arrows', 'The arrows that lie flat in the bottom', 'Only the upright one'], right: 2, why: 'The bottom does not move at all, so all directions in it are eigenvectors with the value 1. The upright arrow is tipped over.' },
    src: [{ text: 'Strang, Introduction to Linear Algebra, 6th edition, Wellesley-Cambridge Press', url: 'https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html' }, { text: 'Brin and Page 1998, The anatomy of a large-scale hypertextual Web search engine, Computer Networks 30, 107', url: 'https://doi.org/10.1016/S0169-7552(98)00110-X' }], also: ['what-a-matrix-does', 'shapes-of-sound', 'wingnut-flips'] },
  { id: 'landscape-of-numbers', lab: 'complex', title: 'A landscape of complex numbers', level: 2, line: 'Numbers that lie beside the number line, and the mountains that grow on them.',
    set: { mode: 'land', f: 'z', x: 0, y: 0, w: 2, relief: 1, t: 0 },
    shots: [
      { title: 'Numbers beside the line', say: 'You know the number line. Complex numbers fill the whole plane around it. To walk sideways, you need one new number: i. Multiplying by i means a quarter turn.', cam: { az: 1, el: 40, dist: 1, turn: 2 }, eq: 'i^2=-1', play: false },
      { title: 'Colour and height', say: 'This is a map of the simplest function. The colour shows the direction of a number, the height its size. The pit in the middle is zero. Around it all colours appear once.', cam: { az: 30, el: 46, dist: 0.8, turn: 3 }, show: ['wind'], play: false, holds: r => r.wind === 1 },
      { title: 'Five answers', say: 'Which number, taken to the fifth power, gives one? On the line there is only one answer. In the plane there are five, evenly spread on a circle. Each pit is a solution.', set: { f: 'z^5 - 1', w: 1.8 }, cam: { az: 10, el: 52, dist: 0.95, turn: 2 }, show: ['wind'], play: false, holds: r => r.wind === 5, secs: 13 },
      { title: 'Peaks', say: 'Where a formula divides by zero, a peak rises to infinity. Look at its foot: there the colours run the other way round. So a pit and a peak can be told apart from a distance, just by counting colours.', set: { f: '(z - 1)/(z + 1)', w: 2 }, cam: { az: -20, el: 26, dist: 0.95, turn: 2 }, show: ['wind'], play: false, holds: r => r.wind === 0, secs: 14 },
      { title: 'A wild place', say: 'And this one has gone mad in the middle. However close you come to the centre, it takes on every value, with at most one exception, again and again, infinitely often.', set: { f: 'exp(1/z)', w: 0.6 }, cam: { az: 0, el: 44, dist: 0.85, turn: 2 }, play: false, secs: 13 },
    ],
    yours: { text: 'Write a function with two pits and one peak. Then check the count.', keys: ['f', 'w', 'relief'], set: { f: '(z^2 + 1)/(z - 1)', w: 2.5 } },
    deep: `In 1545 Gerolamo Cardano published a formula for equations of the third degree, found by Scipione del Ferro and Niccolò Tartaglia. In some cases it leads through roots of negative numbers and still ends in a correct, ordinary result. Cardano had met such roots in a simpler puzzle and called the answer "as subtle as it is useless". Rafael Bombelli was the first to calculate with them without fear, in 1572.

Around 1800 Caspar Wessel, Jean-Robert Argand and Carl Friedrich Gauss saw that they are points in a plane. Adding means moving, multiplying means turning and stretching. Leonhard Euler had already given the key:

$$e^{i\\varphi}=\\cos\\varphi+i\\sin\\varphi$$

The most beautiful result is the fundamental theorem of algebra. An equation of degree $n$ has exactly $n$ solutions in the plane, counted properly. The colours prove it. Far outside, $z^n$ dominates, and the colours run round $n$ times. They can only do that if there are $n$ pits inside.

The laboratory counts in the same way. It walks around the edge of the picture and adds up the turns of colour. This gives the number of pits minus the number of peaks, without looking inside.

What are they good for? Everything that swings can be written with them as a turning arrow. Engineers calculate alternating current like this. In quantum mechanics they are not only convenient: the wave function itself is complex.

The wild place in the last picture is called an essential singularity. The statement about all values is Émile Picard's theorem of 1879.`,
    ask: { q: 'You multiply a number by i four times in a row. What do you get?', a: ['Zero', 'The same number', 'Its opposite', 'A number four times as large'], right: 1, why: 'Each step is a quarter turn. Four quarter turns bring you back to where you began.' },
    src: [{ text: 'Wegert, Visual Complex Functions, Birkhäuser', url: 'https://doi.org/10.1007/978-3-0348-0180-5' }, { text: 'Needham, Visual Complex Analysis, Oxford University Press' }], also: ['into-the-mandelbrot-set', 'one-electron-two-slits'] },
  { id: 'into-the-mandelbrot-set', lab: 'complex', title: 'Into the Mandelbrot set', level: 1, line: 'Take a number, square it, add another. Repeat. That is all there is to it.',
    set: { mode: 'mandel', g: 'z^2 + c', x: -0.6, y: 0, w: 1.5, it: 220, relief: 0.6 },
    shots: [
      { title: 'One short rule', say: 'Begin at zero. Square, and add a fixed number c. Repeat. For some c the result races away. For others it stays small for ever. The dark points are the ones that stay.', cam: { az: 0, el: 50, dist: 1, turn: 1 }, eq: 'z\\;\\to\\;z^2+c', play: false },
      { title: 'The border', say: 'Inside it is calm, and far outside as well. All the wonders lie on the border. The colours tell how many steps it takes until a number has escaped.', set: { x: -0.7463, y: 0.1102, w: 0.4 }, cam: { az: 10, el: 56, dist: 0.9, turn: 1 }, show: ['zoom'], play: false },
      { title: 'Going in', say: 'Now we dive. No picture is stored here. Each point is worked out anew in every moment. Spirals appear, and spirals upon spirals, in a place called seahorse valley.', set: { w: 0.4, it: 600 }, cam: { az: 0, el: 62, dist: 0.85, turn: 0.5 }, show: ['zoom'], play: true, speed: 0.9, secs: 17 },
      { title: 'Never the same, always alike', say: 'We are now almost {zoom:1} times closer than at the start. At this size the first picture would be as wide as several football fields. And the border is as rich as ever. It never becomes a smooth line.', set: { w: 0.0019 }, cam: { az: 14, el: 48, dist: 0.8, turn: 1.5 }, show: ['zoom'], play: false, secs: 14, holds: r => r.zoom > 100 },
      { title: 'A family album', say: 'Each point of the map belongs to a picture of its own, a Julia set. If c lies in the dark, the picture is in one piece. If not, it falls into dust. The Mandelbrot set is the table of contents.', set: { mode: 'julia', x: 0, y: 0, w: 1.6, cr: -0.7269, ci: 0.1889, it: 400 }, cam: { az: -10, el: 54, dist: 0.95, turn: 1 }, show: ['c'], play: true, speed: 0.35, secs: 16 },
    ],
    yours: { text: 'Change the rule to a cube, or click on the map to see the Julia set of that place.', keys: ['g', 'w', 'it', 'mode'], set: { mode: 'mandel', g: 'z^3 + c', x: 0, y: 0, w: 1.5 } },
    deep: `Gaston Julia and Pierre Fatou studied what happens when a rule is repeated, around 1918, without a computer. Robert Brooks and Peter Matelski printed the first crude picture of the set in 1978. Benoit Mandelbrot saw it on an IBM machine in 1980 and made it famous.

If the size of $z$ ever exceeds 2, it is certain to escape. That makes the test simple: repeat and watch. The laboratory stops after a set number of steps. Points that would escape later are drawn dark by mistake, so near the border you need more steps.

The set is connected, in a single piece. Adrien Douady and John Hubbard proved it in 1982, although at first the pictures seemed to show islands. The threads that join them are too thin to see.

The border is so crinkled that its dimension is 2, as Mitsuhiro Shishikura showed. It is a line, and yet as rich as a surface. An open question is whether the set is "locally connected". If it is, we would understand it completely.

One surprise hides on the axis. Along the real numbers, the round bulbs follow the steps 1, 2, 4, 8 that lead into chaos in many systems, from dripping taps to animal populations. The ratio of their widths approaches 4.669, Feigenbaum's number.

Does nature look like this? Coasts, clouds and lungs do have detail on many scales. But theirs ends somewhere, at the size of cells or grains of sand. Here it does not end, except in the computer: the numbers in this program run out of digits at a magnification of some tens of thousands.`,
    ask: { q: 'Take c = 1 and start at zero. What happens?', a: ['It stays at 1', 'It runs 0, 1, 2, 5, 26 and escapes', 'It swings between 0 and 1', 'It returns to zero'], right: 1, why: 'Zero squared plus one is one, one squared plus one is two, then five, then twenty-six. So 1 does not belong to the set. With c = −1 it swings between 0 and −1 for ever.' },
    src: [{ text: 'Mandelbrot 1980, Fractal aspects of the iteration of z → λz(1 − z) for complex λ and z, Annals of the New York Academy of Sciences 357, 249', url: 'https://doi.org/10.1111/j.1749-6632.1980.tb29690.x' }, { text: 'Shishikura 1998, The Hausdorff dimension of the boundary of the Mandelbrot set and Julia sets, Annals of Mathematics 147, 225', url: 'https://doi.org/10.2307/121009' }], also: ['landscape-of-numbers', 'butterfly'] },
  { id: 'shapes-with-one-side', lab: 'surface', title: 'Shapes with one side', level: 1, line: 'A strip that has no back, and a bottle that has no inside.',
    set: { mode: 'param', X: '(2 + (v − pi) / 4) cos(u)', Y: '(2 + (v − pi) / 4) sin(u)', Z: '0.02 sin(u)', u1: 2, v1: 2, R: 4, mesh: true, ramp: 'ice' },
    shots: [
      { title: 'An ordinary ring', say: 'A flat ring has a top and a bottom, an inner edge and an outer edge. An ant that never crosses an edge will only ever see one of its two sides.', cam: { az: 35, el: 40, dist: 1, turn: 3 } },
      { title: 'With half a twist', say: 'Now cut a strip of paper, turn one end over, and glue it together. This is the Möbius strip. It looks harmless. But try to paint one side red and the other blue.', set: { X: '(2 + (v − pi) cos(u / 2) / 4) cos(u)', Y: '(2 + (v − pi) cos(u / 2) / 4) sin(u)', Z: '(v − pi) sin(u / 2) / 4' }, ramp: { u1: [0.25, 2] }, cam: { az: 20, el: 34, dist: 0.95, turn: 2 }, secs: 14 },
      { title: 'One side only', say: 'Follow the strip with a finger. After one round you are on the back, without having crossed an edge. After two rounds you are home. There is no other side. And it has just one edge.', cam: { az: 110, el: 26, dist: 0.7, turn: 6 }, secs: 15 },
      { title: 'Without an edge', say: 'Go further and get rid of the edge as well. The result is the Klein bottle. It is closed like a ball, and yet it has no inside. Water poured into it would be outside.', set: { X: '(2 + cos(u/2) sin(v) − sin(u/2) sin(2v)) cos(u)', Y: '(2 + cos(u/2) sin(v) − sin(u/2) sin(2v)) sin(u)', Z: 'sin(u/2) sin(v) + cos(u/2) sin(2v)' }, ramp: { u1: [0.25, 2] }, cam: { az: 40, el: 30, dist: 1, turn: 3 }, secs: 15 },
      { title: 'It needs more room', say: 'Here the surface seems to run through itself. That is only because space is too small for it. With a fourth dimension it could step aside and would never touch itself.', cam: { az: 160, el: 20, dist: 0.75, turn: 4 }, secs: 13 },
    ],
    yours: { text: 'Give the strip a full twist by replacing u / 2 with u. Does it still have only one side?', keys: ['X', 'Y', 'Z', 'u1'], set: { X: '(2 + (v − pi) cos(u) / 4) cos(u)', Y: '(2 + (v − pi) cos(u) / 4) sin(u)', Z: '(v − pi) sin(u) / 4', u1: 2 } },
    deep: `August Ferdinand Möbius and Johann Benedict Listing found the strip independently in 1858. It is the simplest surface that is not orientable. A letter R that travels once around it comes back as its mirror image. On such a surface, left and right have no lasting meaning.

Try it with paper. Cut a Möbius strip along its middle line. It does not fall into two. You get one longer strip, with two full twists. Cut that one along the middle as well, and you get two rings, linked with each other.

In a drive belt the half twist lets both sides wear evenly, and such belts have been patented. There are also resistors in this form, since the current in the two halves cancels its own magnetic field.

Felix Klein described the bottle in 1882. If you cut it in half along the right line, you obtain two Möbius strips.

Mathematicians classify all closed surfaces with only two pieces of information: does the surface have two sides, and what is its Euler number?

$$\\chi=V-E+F$$

Divide it into faces in any way you like and count corners, edges and faces. A ball always gives 2, a ring-shaped doughnut 0, and the Klein bottle also 0. The number does not change if you stretch or bend the surface. Topology studies just such properties. In physics they describe materials that conduct only at their edge and cannot be disturbed by dirt, for which David Thouless, Duncan Haldane and Michael Kosterlitz received the Nobel Prize in 2016.`,
    ask: { q: 'You cut a Möbius strip along its middle line. What do you get?', a: ['Two separate strips', 'Two linked rings', 'One longer strip', 'A Klein bottle'], right: 2, why: 'The strip has only one edge. The cut adds a second one but does not separate anything, because left and right of the line belong to the same side.' },
    src: [{ text: 'Weeks, The Shape of Space, 3rd edition, CRC Press' }, { text: 'Armstrong, Basic Topology, Springer', url: 'https://doi.org/10.1007/978-1-4757-1793-8' }], also: ['wall-divides-space', 'landscape-of-numbers'] },
  { id: 'wall-divides-space', lab: 'surface', title: 'The wall that divides space in two', level: 2, line: 'Two endless mazes, wound around each other, that never meet.',
    set: { mode: 'z', f: '(x^2 − y^2) / 5', a: 1, R: 3, mesh: true, ramp: 'ice', F: 'sin(x)cos(y) + sin(y)cos(z) + sin(z)cos(x) − a + 1' },
    shots: [
      { title: 'What soap wants', say: 'Dip a bent wire into soapy water. The film that forms is as small as it can be. At every point it bends up in one direction and just as much down in the other. A saddle.', cam: { az: 35, el: 24, dist: 1, turn: 3 }, show: ['fx', 'fy'] },
      { title: 'Saddles for ever', say: 'Can such a saddle go on in all directions without end? Hermann Schwarz found the first answer in 1865. This is a piece of it. Every opening leads on to the next room.', set: { mode: 'implicit', F: 'cos(x) + cos(y) + cos(z) − a + 1', R: 6.5 }, cam: { az: 30, el: 24, dist: 1, turn: 3 }, secs: 13 },
      { title: 'The gyroid', say: 'In 1970 Alan Schoen, who worked for NASA, found another one, the gyroid. It contains no straight line and no mirror plane. It divides space into two mazes of the same size.', set: { F: 'sin(x)cos(y) + sin(y)cos(z) + sin(z)cos(x) − a + 1' }, cam: { az: 50, el: 20, dist: 0.95, turn: 3 }, secs: 13 },
      { title: 'Two mazes', say: 'Fly closer. If you walk on one side of the wall, you can reach every place on that side and never get to the other. One maze winds to the left, the other to the right.', cam: { az: 80, el: 14, dist: 0.55, turn: 5 }, secs: 14 },
      { title: 'Butterflies knew it', say: 'The wings of some green butterflies are full of tiny gyroids. They have no green dye. The spacing sends back only green light. Engineers now print the shape in metal, because it is light and stiff.', cam: { az: 120, el: 30, dist: 0.85, turn: 4 }, secs: 14 },
      { title: 'Shifting the wall', say: 'Move the wall a little, and one maze grows while the other gets thin. In the end it breaks into separate pieces. Nature adjusts its shapes in just this way.', ramp: { a: [1, 2.45] }, cam: { az: 150, el: 22, dist: 0.95, turn: 2 }, secs: 14 },
    ],
    yours: { text: 'Try the formula cos(x)cos(y)cos(z) − sin(x)sin(y)sin(z). It is a third famous surface, the diamond.', keys: ['F', 'a', 'R'], set: { mode: 'implicit', F: 'cos(x)cos(y)cos(z) − sin(x)sin(y)sin(z) − a + 1', a: 1, R: 6.5 } },
    deep: `Joseph-Louis Lagrange asked in the eighteenth century for the smallest surface with a given edge. The answer is an equation that says that the average bending is zero everywhere:

$$H=\\tfrac12(\\kappa_1+\\kappa_2)=0$$

Each point is a balanced saddle. Joseph Plateau made such surfaces from soap in the nineteenth century, although he had been blind for years. Others described to him what they saw.

The formulas used in the film are not the true minimal surfaces. They are the simplest waves with the same symmetry, and they come very close, within about one percent of the size of a cell. Physicists and engineers use them for that reason.

The gyroid forms by itself. Molecules with a head that likes water and a tail that does not arrange themselves into walls like this, and so do some plastics made of two parts. In living cells membranes sometimes fold in the same way when something is out of balance.

In the green hairstreak butterfly, one of the two mazes is filled with chitin, the other with air. The repeat distance is about 300 nanometres, just right to reflect green.

Because a gyroid has a large surface and lets liquid flow through easily, it is used for heat exchangers, for the scaffolds on which bone is to grow, and, in most programs for 3D printers, simply as filling. It is almost equally strong in all directions.

The grid of the laboratory has 64 points along each side. Fine details below that are lost.`,
    ask: { q: 'You pour water into one of the two mazes of an endless gyroid. What happens?', a: ['It fills both', 'It fills one completely and never reaches the other', 'It stays in one small room', 'It runs out at the bottom'], right: 1, why: 'Each maze is connected in itself, so the water gets everywhere in it. The wall between the two has no hole.' },
    src: [{ text: 'Schoen 1970, Infinite periodic minimal surfaces without self-intersections, NASA Technical Note D-5541', url: 'https://ntrs.nasa.gov/citations/19700020472' }, { text: 'Schröder-Turk et al. 2011, The chiral structure of porous chitin within the wing-scales of Callophrys rubi, Journal of Structural Biology 174, 290', url: 'https://doi.org/10.1016/j.jsb.2011.01.004' }], also: ['shapes-with-one-side', 'diamond-and-graphite'] },
  { id: 'seventy-years-of-air', lab: 'climate', title: 'Seventy years of air', level: 1, line: 'One man began to measure the air on a volcano. The line has gone up ever since.',
    set: { view: 'co2', year: 2030, relief: 1, src: 'gcag' },
    shots: [
      { title: 'On a volcano', say: 'In March 1958 Charles David Keeling began to measure the air on Mauna Loa in Hawaii, far from cities and forests. Each strip here is one year, from January to December.', ramp: { year: [1959, 1975] }, play: false, cam: { az: 20, el: 22, dist: 0.95, turn: 2 }, show: ['c'], secs: 13 },
      { title: 'It never stopped rising', say: 'In 1959 there were 316 molecules of carbon dioxide in a million molecules of air. Now it is {c:3}. There has not been a single year in which the average fell.', ramp: { year: [1975, 2030] }, play: false, cam: { az: 2, el: 15, dist: 1, turn: 2 }, show: ['c', 'pre'], chart: 'co2', secs: 15, holds: r => r.c > 420 && r.c < 435 },
      { title: 'How we know it is us', say: 'Carbon from coal and oil has a mark. Its carbon-14 is long gone, and it is short of carbon-13. The air shows both, and oxygen has gone down along with it.', cam: { az: 60, el: 18, dist: 0.8, turn: 3 }, show: ['c'], play: false, secs: 14 },
      { title: 'What it does', say: 'Carbon dioxide lets sunlight in and holds back part of the heat on its way out. The extra amount is worth about {rf:2} watts on every square metre of the Earth, day and night.', cam: { az: -30, el: 20, dist: 0.8, turn: 3 }, show: ['rf', 'pre'], play: false, eq: '\\Delta F\\approx5.35\\,\\ln\\frac{C}{C_0}', secs: 14, holds: r => r.rf > 2.1 && r.rf < 2.5 },
      { title: 'And the temperature', say: 'Here is the whole planet, one bar for each year since 1850. Blue is cooler than the reference, red is warmer. The last ten years were about {dt:2} degrees warmer than the end of the nineteenth century.', set: { view: 'temp' }, ramp: { year: [1850, 2030] }, play: false, cam: { az: 0, el: 14, dist: 1, turn: 1 }, show: ['dt'], chart: 'both', secs: 17, holds: r => r.dt > 1.1 && r.dt < 1.5 },
    ],
    yours: { text: 'Look at the chart of both. How many degrees does each extra 100 ppm come with?', keys: ['view', 'year', 'src'], set: { view: 'temp', year: 2030 } },
    deep: `Keeling expected a constant value. In the first months the numbers went up, in summer they went down, and he feared that his instrument was faulty. It was the breathing of the forests. After two years he could show that the average was rising as well.

Air trapped in the ice of Antarctica tells the story before 1958. For 800 000 years the value moved between about 170 and 300 ppm, low in ice ages and high in warm periods. It has now left that range by more than a hundred, in the time of a few human lives.

People emit around 40 billion tonnes of carbon dioxide a year. A bit less than half remains in the air. Oceans and forests take up the rest. In water it forms carbonic acid, and the sea has become more acid by about 30 percent since 1750.

That carbon dioxide holds back heat was measured by Eunice Foote in 1856 and by John Tyndall in 1859. Svante Arrhenius calculated the effect on climate in 1896 with pen and paper. The number of watts in the film is an estimate with the usual formula.

A close match between two curves does not prove a cause. The cause follows from the physics of absorption, from measurements by satellites, and from the pattern: the lower air warms while the upper air cools. That is what a blanket does. A brighter Sun would warm both.

The figures shown are the published ones, monthly for the air and yearly for the temperature. The current year is not complete and is not used for the averages.`,
    ask: { q: 'If all emissions were halved tomorrow, what would the curve on Mauna Loa do at first?', a: ['Fall at once', 'Stay exactly level', 'Rise more slowly or level off, but hardly fall', 'Rise faster'], right: 2, why: 'The air is like a bath that is filling. Turning the tap down by half brings the inflow close to what drains away. To make the level fall, much less must flow in.' },
    src: [{ text: 'NOAA Global Monitoring Laboratory, Trends in atmospheric carbon dioxide, Mauna Loa', url: 'https://gml.noaa.gov/ccgg/trends/' }, { text: 'Keeling 1960, The concentration and isotopic abundances of carbon dioxide in the atmosphere, Tellus 12, 200', url: 'https://doi.org/10.1111/j.2153-3490.1960.tb01300.x' }, { text: 'IPCC 2021, Sixth Assessment Report, The Physical Science Basis, Summary for Policymakers', url: 'https://www.ipcc.ch/report/ar6/wg1/' }], also: ['planet-breathes', 'butterfly', 'why-seasons'] },
  { id: 'planet-breathes', lab: 'climate', title: 'How the planet breathes', level: 1, line: 'Once a year the forests of the north draw a deep breath, and you can see it on a volcano in the Pacific.',
    set: { view: 'breath', year: 2030, relief: 1, src: 'gcag' },
    shots: [
      { title: 'Take away the climb', say: 'This is the air over Hawaii again, but with the long rise taken out. What remains is a wave. It returns every single year, as regular as a pulse.', play: false, cam: { az: 2, el: 18, dist: 1, turn: 2 }, show: ['sw'] },
      { title: 'Breathing in', say: 'In May the wave stands at its highest. Then the leaves of the northern forests open. Until September they take carbon out of the air and turn it into wood, leaves and grass.', play: false, cam: { az: 30, el: 26, dist: 0.7, turn: 3 }, show: ['sw'], eq: '6\\,CO_2+6\\,H_2O\\to C_6H_{12}O_6+6\\,O_2', secs: 14 },
      { title: 'Breathing out', say: 'In autumn the leaves fall. Mushrooms and bacteria eat them and breathe the carbon back out, all winter long. By spring it has returned to the air, and it begins again.', play: false, cam: { az: -30, el: 22, dist: 0.7, turn: 3 }, secs: 13 },
      { title: 'Why the north decides', say: 'South of the equator the seasons are reversed. But there is far less land. So the north sets the beat for the whole planet. At the South Pole the wave is much smaller.', play: false, cam: { az: 60, el: 16, dist: 0.85, turn: 3 }, secs: 13 },
      { title: 'A deeper breath', say: 'The wave has grown. In the far north it is now up to half as large again as sixty years ago. Longer summers and more carbon in the air let plants grow more. They help us, but cannot keep pace.', ramp: { year: [1965, 2030] }, play: false, cam: { az: 10, el: 30, dist: 0.95, turn: 1.5 }, show: ['sw', 'c'], secs: 15, holds: r => r.sw > 5 && r.sw < 9 },
    ],
    yours: { text: 'Compare the swing in 1960 with the swing today. By how much has it grown at Mauna Loa?', keys: ['year', 'view', 'relief'], set: { view: 'breath', year: 1960 } },
    deep: `Plants on land take up around 120 billion tonnes of carbon each year or somewhat more, and give almost all of it back when they breathe and when they decay. That is more than ten times as much as we release by burning coal, oil and gas. Because the two directions nearly balance, the natural flow does not change the amount in the air over the years. Ours has no counterpart.

The swing at Mauna Loa is about six to seven ppm from the highest to the lowest month. In northern Alaska, close to the forests, it is nearly three times as large. Mixing across the equator takes about a year, so the south feels little of it.

The wave is not a clean sine. The fall in summer is quick, the rise in autumn and winter slow. Growing is concentrated in a few months, while rotting goes on whenever it is not too cold.

You can check it from space. Satellites measure the green of the leaves and even a faint red glow that chlorophyll gives off during photosynthesis. Together with the air measurements they show where on Earth carbon is being stored.

Will the plants go on helping? In tropical forests the uptake seems to weaken, since heat and drought kill trees. In frozen soils of the north lies about twice as much carbon as in all the air. If they thaw, part of it will be breathed out.

The long rise is removed here with a running average over twelve months. In the first and the last half year that average is less certain.`,
    ask: { q: 'In which month is the amount of carbon dioxide in northern air at its highest, and why?', a: ['In January, because of heating', 'In May, because decay has gone on all winter and the leaves are only just opening', 'In August, because of the heat', 'In September, because of forest fires'], right: 1, why: 'All winter more is given off than taken up. The turning point comes when the leaves begin to take in more than is given off.' },
    src: [{ text: 'Graven et al. 2013, Enhanced seasonal exchange of CO₂ by northern ecosystems since 1960, Science 341, 1085', url: 'https://doi.org/10.1126/science.1239207' }, { text: 'NOAA Global Monitoring Laboratory, Trends in atmospheric carbon dioxide, Mauna Loa', url: 'https://gml.noaa.gov/ccgg/trends/' }], also: ['seventy-years-of-air', 'why-seasons'] },
  { id: 'network-learns', lab: 'ml', title: 'How a network learns', level: 1, line: 'It starts out knowing nothing. Then it makes a mistake, and another, a little smaller each time.',
    set: { data: 'spiral', noise: 0.08, n: 260, layers: 2, units: 12, act: 'tanh', lr: 0.01, l2: 0, relief: 1 },
    shots: [
      { title: 'A puzzle', say: 'Two kinds of points, wound into each other. The network is to learn which is which. The ground shows its opinion: high means one kind, low the other. Right now it is guessing.', reset: true, play: false, cam: { az: 24, el: 41, dist: 1, turn: 2 }, show: ['tr', 'par'], holds: r => r.tr < 80 },
      { title: 'Try, compare, correct', say: 'It looks at a few points, compares its guess with the truth, and asks of each of its {par} numbers: would it have been better a little larger or smaller? Then it changes them all by a hair.', play: true, cam: { az: 40, el: 34, dist: 0.9, turn: 2 }, show: ['la', 'tr'], chart: 'loss', secs: 15 },
      { title: 'The ground folds', say: 'After a few hundred rounds the landscape begins to fold itself around the spirals. Nobody told it what a spiral is. The form comes out of thousands of tiny corrections.', skip: 8, cam: { az: 60, el: 38, dist: 0.8, turn: 2 }, show: ['tr', 'te'], chart: 'loss', secs: 14 },
      { title: 'The real test', say: 'A quarter of the points were hidden from it. Only they count. If it gets these right as well, it has found a rule and not just a list. Here it is right in {te:2} out of a hundred.', skip: 16, cam: { az: 90, el: 30, dist: 0.85, turn: 2 }, show: ['te', 'tr'], secs: 14, holds: r => r.te > 90 },
      { title: 'Without the layers in between', say: 'Take away the hidden layers. Now it can only draw a single straight border, however long it learns. It is the layers that let it bend the ground.', set: { layers: 0 }, reset: true, play: true, skip: 8, cam: { az: 24, el: 41, dist: 1, turn: 2 }, show: ['te', 'par'], secs: 13, holds: r => r.te < 85 },
    ],
    yours: { text: 'What is the smallest network that still solves the spiral?', keys: ['layers', 'units', 'lr', 'act'], set: { layers: 1, units: 12 } },
    deep: `An artificial nerve cell does something very simple. It multiplies each input by a number, adds them up and bends the result a little:

$$y=\\tanh\\Big(\\sum_iw_ix_i+b\\Big)$$

A network is many of these in layers. Without the bending, all layers together would only be one matrix. With it, a network that is wide enough can come as close as you like to any smooth function.

Learning means changing the numbers $w$ so that the error $E$ gets smaller. Each is moved a small step downhill:

$$w\\leftarrow w-\\eta\\,\\frac{\\partial E}{\\partial w}$$

The slopes for all numbers are found in one go, running backwards through the network, by nothing more than the chain rule of calculus. This is back-propagation. David Rumelhart, Geoffrey Hinton and Ronald Williams made it widely known in 1986, though others had found it before.

The largest networks today work in the same way but have hundreds of billions of numbers, or more. That such simple steps lead to something that can translate or write programs surprised even the experts. Why it works so well is only partly understood.

What a network has learned lies in all its numbers together. You can rarely point to one and say what it means. So one must always test it on examples it has never seen, and such a test says nothing about data that look quite different.

This one is truly being trained, in your browser, while you watch. The points are made up.`,
    ask: { q: 'Why do we keep some points hidden from the network while it learns?', a: ['To save time', 'To check whether it has found a rule that also holds for new cases', 'Because they are wrong', 'So that it does not get tired'], right: 1, why: 'On points it has seen, it could shine by remembering. Only unseen ones show whether it has understood the pattern.' },
    src: [{ text: 'Rumelhart, Hinton and Williams 1986, Learning representations by back-propagating errors, Nature 323, 533', url: 'https://doi.org/10.1038/323533a0' }, { text: 'Goodfellow, Bengio and Courville, Deep Learning, MIT Press', url: 'https://www.deeplearningbook.org/' }], also: ['learning-by-heart', 'what-a-matrix-does', 'fast-nerves'] },
  { id: 'learning-by-heart', lab: 'ml', title: 'Learning by heart', level: 2, line: 'A machine can score full marks and have understood nothing. So can we.',
    set: { data: 'moons', noise: 0.4, n: 80, layers: 3, units: 24, act: 'tanh', lr: 0.02, l2: 0, relief: 1 },
    shots: [
      { title: 'Few and noisy', say: 'Only {n} points to learn from, and many lie on the wrong side by chance. The true border is a gentle wave. The network has {par} numbers to play with, far more than it needs.', reset: true, play: false, cam: { az: 24, el: 41, dist: 1, turn: 2 }, show: ['n', 'par'], holds: r => r.par > 20 * r.n },
      { title: 'Full marks', say: 'It learns, and soon it gets nearly every point right. That sounds like success. But look at the ground. The border bends and folds to get round single stray points.', play: true, skip: 14, cam: { az: 50, el: 30, dist: 0.8, turn: 2 }, show: ['tr'], secs: 14, holds: r => r.tr > 90 },
      { title: 'And in the exam', say: 'On points it has never seen it is right in only {te:2} out of a hundred. It has not learned the pattern but the accidents. This is called overfitting.', skip: 10, cam: { az: 80, el: 36, dist: 0.85, turn: 2 }, show: ['tr', 'te'], chart: 'loss', secs: 13, holds: r => r.te < r.tr },
      { title: 'More examples', say: 'The best cure is more data. With 600 points the accidents cancel each other out. The same network, the same noise, and now the ground is calm.', set: { n: 800 }, reset: true, play: true, skip: 14, cam: { az: 30, el: 38, dist: 0.95, turn: 2 }, show: ['tr', 'te'], chart: 'loss', secs: 14, holds: r => Math.abs(r.tr - r.te) < 8 },
      { title: 'Or a little laziness', say: 'If there are no more data, make large numbers costly. Now the network bends the ground only where it really pays. In training it gets just {tr:2} percent right. On unseen points {te:2}.', set: { n: 80, l2: 0.04 }, reset: true, play: true, skip: 14, cam: { az: 60, el: 34, dist: 0.9, turn: 2 }, show: ['tr', 'te'], chart: 'loss', secs: 14, holds: r => r.te >= r.tr },
    ],
    yours: { text: 'Leave the number of points at 80 and find the settings with the best result on unseen ones.', keys: ['layers', 'units', 'l2', 'n', 'noise'], set: { n: 80, layers: 1, units: 4, l2: 0.005 } },
    deep: `Every measurement is a mixture of pattern and accident. A model that is too simple misses the pattern. A model that is too flexible learns the accidents as well. The error on new data is smallest somewhere in between.

This is not a problem of machines alone. In 1601 Johannes Kepler had good measurements of Mars by Tycho Brahe. With enough circles upon circles anyone could have described them exactly. He looked for the simplest curve and found the ellipse, which also works for all other planets.

One remedy used here adds a price for large numbers to the error:

$$E=E_{\\text{data}}+\\lambda\\sum_iw_i^2$$

Others are to stop early, when the error on unseen data begins to rise, or to switch off parts of the network at random while it learns.

If you try many settings and pick the one that does best on the hidden points, you have used those points for learning as well, through the back door. Serious work therefore keeps a third group, which is looked at only once, at the very end. This is one of the reasons why many results in medicine and psychology could not be repeated.

There is a riddle. Giant networks have more numbers than examples and still do well on new data. Beyond a certain size the error on unseen data sinks a second time. Mikhail Belkin and others described this "double descent" in 2019. Why it happens is a subject of current research.

With so few hidden points in this film, chance plays a part in the score. Restart with other data, and it changes.`,
    ask: { q: 'A program finds every one of last year’s frauds and almost none of this year’s. What is the likely reason?', a: ['It is too small', 'It has learned last year’s cases by heart', 'It needs a faster computer', 'There is no fraud this year'], right: 1, why: 'Perfect on known cases and poor on new ones is the mark of overfitting. It has stored details instead of the pattern, or the pattern has changed.' },
    src: [{ text: 'Goodfellow, Bengio and Courville, Deep Learning, chapter 5, MIT Press', url: 'https://www.deeplearningbook.org/' }, { text: 'Belkin, Hsu, Ma and Mandal 2019, Reconciling modern machine-learning practice and the classical bias–variance trade-off, Proceedings of the National Academy of Sciences 116, 15849', url: 'https://doi.org/10.1073/pnas.1903070116' }], also: ['network-learns', 'seventy-years-of-air'] },
] satisfies Topic[]
