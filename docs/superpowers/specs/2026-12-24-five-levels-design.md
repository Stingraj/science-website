# Five levels in every laboratory

**Why.** The laboratories show a lot and ask little. Somebody who has watched a film and moved the sliders should be able to go on, in the same place, until they can work with the subject themselves.

**What a visitor gets.** Each of the 84 laboratories has a course in its side panel:

1. **See.** Set something up, look, and reach a goal the laboratory can recognise.
2. **Measure.** Change one setting, write down what an instrument shows, see the points appear, and answer a question about them.
3. **Calculate.** A problem with new numbers each time. The answer is checked, typical mistakes are recognised by name, and the laboratory can be set to the same numbers to compare.
4. **Derive.** Find the formula line by line. Each wrong line says why it is wrong.
5. **Research.** State an expectation first, take a series of readings, and see whether the readings support it. The question, the expectation and the readings can be kept as a project in the workspace. Ends with what is not known, and sources.

Any level can be opened at any time. Progress is kept on the device. Nothing is locked.

**Rules that keep it honest**

- Every answer is calculated by the program. No number of a solution is typed by hand if it depends on the drawn numbers.
- Where the laboratory can show the answer, a test sets the laboratory to the drawn numbers and compares.
- Every correct line of a derivation is an equation that a test evaluates with numbers. Every wrong line must fail the same test.
- The claims of levels 2 and 5 are tested by taking the readings in the running laboratory.
- Open questions and limits are named. Sources are real publications.

**Approaches considered.** (a) Longer guides in the present style: cheap, but nothing to answer. (b) Separate exercise pages: easy to print, but away from the experiment. (c) Levels inside the laboratory, driving it: chosen, because the exercise and the instrument check each other.

**Not part of this stage.** Accounts, classes, marks for teachers, printed worksheets.

**Parts**

- `src/course/types.ts` the format, `src/course/answer.ts` reading and judging an answer, `src/course/lines.ts` formulas written once and used for display and for the test
- `src/course/parts/*.ts` the courses, by subject; `src/course/index.ts` and `library.json` the list for menus
- `src/ui/Course.tsx` the panel, used by 3D laboratories and by page laboratories through one small interface, the bench
- `tests/unit/course.test.ts` rules and derivations; `tests/e2e/course.spec.ts` answers against the running laboratories
