# Together: classes, accounts, an assistant and hosted computing

Plan for stage 4, written on 24 December 2026. **Nothing in it is built, ordered or paid for.** Each step starts only after a separate yes.

Prices are in US dollars, before tax, read from the providers' own pages on 24 December 2026. The parts about law are my reading of the sources, not legal advice; the points a lawyer has to confirm are marked **[lawyer]**.

## In short

1. Start with **classes that need no accounts**. A teacher sends a link, pupils work in their browser and hand in a file. Extra cost: $0. Data stored about pupils: none.
2. Then **accounts and online projects** for people aged 16 and over: about **$45 a month**, whether 10 or 1,000 people use them.
3. Then **classes online**, with a class code and a nickname instead of an email address. Needs a contract with each school.
4. Then the **AI assistant**. This is the expensive part: about **$42 for every 1,000 questions** with the strongest model, $21 or $1 with smaller ones. It needs a fixed limit.
5. **Hosted computing** and **payment** come last, when somebody asks for them.

## What it is for

The site is good for one person alone. A teacher cannot set work, a learner loses everything with the browser's data, and two people can only work together by sending files.

**Must be true at the end**
- Everything that is free and open today stays so, without an account.
- The site keeps working when the server is down, or when a budget is used up.
- We store as little as possible about people, and least of all about pupils.
- No bill can grow without a limit set beforehand.

**Not part of this plan:** several people typing in the same document at the same moment, chat between users, public profiles, marks or grades, parents' accounts, connections to school systems such as Moodle, single sign-on, own apps for phones.

## What we can build on

- A project is already one file with runs, notes, hypotheses, references and up to 50 earlier versions. It can be sent as an editable or a read-only copy, and runs from several files can be merged into one project.
- Every file that is opened is checked first, because it may come from anybody.
- The courses check answers by rules, not by AI, and give new numbers each time.
- Measured today: a saved run takes about 24 kB, half of it the picture. A project with ten runs is about a quarter of a megabyte.

## Three ways to do it

| Way | For | Against |
| --- | --- | --- |
| **A. Files and links only** | No cost, no personal data, no contracts | Nothing follows you to another device; the teacher collects files |
| **B. Ready-made services**: database and sign-in from Supabase in Frankfurt, small server functions at Vercel | Little to maintain; sign-in, backups and access rules exist; contracts for personal data are ready to sign | Depends on two companies; fixed monthly price |
| **C. Own server** with our own database and sign-in | Everything in one hand; can be cheaper at large size | Somebody has to install security updates, check backups and answer at night. That is a risk with pupils' data |

**Recommendation: A first, then B.** A is useful by itself and shows whether teachers want this before money is spent. B uses an ordinary PostgreSQL database, so moving to C later stays possible. C is not advisable while one person runs the project.

## The five steps

### Step 1. Classes without accounts

- **Teacher:** picks laboratories, course levels, films or a free experiment, writes a short instruction, and gets a link and a QR code. The whole assignment is inside the link.
- **Pupil:** opens the link, works, enters a name or number the teacher has agreed on, and saves a hand-in file. The file goes to the teacher the way the school already uses.
- **Teacher:** drops all files on one page and sees a table: who did which task, readings, answers, observations. It can be saved as a spreadsheet file. Everything happens in the teacher's browser.
- The teacher's page calculates every answer again, so a changed "correct" in a file is noticed. It cannot notice copying from a neighbour. The page says so, and says that it is meant for practice, not for marks.
- **To test first:** whether a class of 30 behind one school connection meets Vercel's check for robots. That has stopped automated browsers before and would spoil a lesson.

### Step 2. Accounts and online projects (16 and over)

- Sign in with a code sent by email. No passwords to lose.
- Projects are saved on the device first and then online, so work goes on without a connection. If the same project was changed in two places, both versions are kept and the person chooses.
- Share a project to read or to edit, by invitation or by link. One person edits at a time. Earlier versions can be brought back.
- Download everything, or delete the account, with one button each.
- Existing projects move online only if the person chooses to.

### Step 3. Classes online

- The teacher has an account and creates a class with a code. Pupils join with the code and a nickname. No email address, no birthday, no photo.
- Each pupil gets a personal code to come back with; the teacher can print a new one.
- The teacher sees finished levels, readings and handed-in projects. Pupils see only their own work, unless the teacher forms groups.
- A class is deleted at the end of the school year, at the latest after twelve months. The teacher is reminded and can download it first.
- Opens for a school only after its contract is signed.

### Step 4. The assistant

- Answers questions about the laboratory that is open, using our own texts and the readings on the screen, and names the chapter or laboratory each statement comes from.
- Summarises an experiment, points out what the readings do not show, and helps to order notes. Helping with research papers comes later, because it needs outside sources.
- Every answer is labelled as written by AI and stands apart from calculated values. It never writes numbers into a record of an experiment.
- In courses it gives hints, not solutions. **It never marks or ranks pupils.**
- First for adults with an account. For classes only if the teacher switches it on, and only after the points under "Rules" are settled.
- **Before it opens:** 100 real questions, answered by each model in question and graded by somebody who knows the subject. This decides the model, not the price alone.

### Step 5. Hosted computing, then payment

- For calculations too large for a browser. One program first (LAMMPS, for the movement of atoms), with prepared experiments and number fields. No code written by users.
- Each calculation runs in its own closed environment without internet access, with limits on time, memory and number per day. Never in the web server.
- Payment is switched on only when paid rights, cancellation, refunds and receipts work and have been tested. Knowledge stays free. Before the first sale, the licences of the anatomy models and the star catalogue must be settled.

**When does the next step start?** After step 1: when at least one teacher has used it with a real class, or people ask for accounts. After step 2: when a school wants to take part. Otherwise we stop there and lose nothing.

## What it costs per month

### Without AI and hosted computing

| Situation | Web hosting | Database and sign-in | Email | Together |
| --- | ---: | ---: | ---: | ---: |
| Today, and step 1 | $0 | – | – | **$0** |
| Trial of step 2 with invited people and test data | $0 | $0 | $0 | **$0** |
| Real operation, up to about 1,000 people a month | $20 | $25 | $0 | **$45** |
| 10,000 people a month | $20 | $30 | $20 | **$70** |
| 100,000 people a month | $20 | about $150 | $90 | **about $260** |

- From step 2 on, an own internet address is needed too, because the mail service [sends to other people only from one](https://resend.com/docs/knowledge-base/403-error-resend-dev-domain). My estimate is $10 to $20 a year for an ordinary name.
- **Web hosting:** Vercel's free plan is only for [personal or non-commercial use](https://vercel.com/legal/terms). The paid plan costs [$20 a month per developer](https://vercel.com/docs/plans/hobby), with traffic at a [flat rate](https://vercel.com/pricing). The offer shown there now for $25 includes a pass for AI models that we do not need.
- **Database and sign-in:** [Supabase](https://supabase.com/pricing) is free up to 50,000 people a month, but pauses a project after a week without use and lists daily backups only from the $25 plan on. The free plan is therefore for trials only. $25 covers 100,000 people a month, 8 GB of database and 100 GB of files; that is room for about 400,000 projects of ordinary size.
- **Email:** [Resend](https://resend.com/pricing) is free up to 3,000 emails a month and 100 a day. If many people sign in on the same day, that is too little, and the next plan costs $20 a month.
- The larger figures assume a bigger database computer ($15 and $110) and that everybody opens 20 projects a month.
- **Possible jump:** some schools or authorities ask for certified security (SOC 2, ISO 27001). Supabase lists it only from the plan at **$599 a month**. We would know this before signing with such a school.

### The assistant

One question is counted as 6,000 units of text (tokens) from our own pages, half of the time still in the provider's short-term memory, 1,500 for question and readings, and 1,000 for the answer. [Prices](https://platform.claude.com/docs/en/about-claude/pricing):

| Model | 1,000 questions | A school with 1,000 pupils, 10 questions each a month |
| --- | ---: | ---: |
| Claude Opus 5.6 (strongest of the three) | $42 | $416 |
| Claude Sonnet 5.6 | $21 | $208 |
| Claude Haiku 5.5 (smallest) | $1 | $11 |

I would start the test with Opus 5.6 and change to a smaller model only if the graded questions show that it is good enough.

**The limit:** credit is bought in advance (from $5) and not topped up automatically. Each person has a daily number of questions, and there is a total for the month. When it is used up, the assistant says so and everything else goes on.

### Hosted computing

A calculation of ten minutes on four processors with 8 GB of memory costs about [$0.11 at Vercel](https://vercel.com/pricing) or [$0.08 at Modal](https://modal.com/pricing). 1,000 of them cost about $80 to $115.

### Once, not monthly

A lawyer for the privacy notice, the terms and the school contract. I have no reliable figure; ask for a fixed price before step 2.

## Which data is stored

| Who | Stored | Not stored |
| --- | --- | --- |
| Visitor without an account | Nothing with us. Projects and progress stay in the browser, as today | – |
| Pupil, step 1 | Nothing with us. The file is with the pupil and the teacher | – |
| Person with an account | Email address, name to display, projects, progress, sharing, time of last visit | Password, birthday, address, telephone, advertising or tracking data |
| Pupil, step 3 | Nickname, class, progress, handed-in work | Email address, real name, birthday, photo |
| Assistant | Number of questions, for the limits. The question goes to the AI provider | The text of questions, unless a person saves an answer in a project |

- The database would be in Frankfurt; Supabase offers [that region](https://supabase.com/docs/guides/platform/regions) and a [contract for personal data](https://supabase.com/legal/customer-resources/data-processing-addendum). Vercel, the mail service and the AI provider are US companies and need such a contract too. **[lawyer]**
- The hosting companies see internet addresses for technical reasons. The privacy notice must say so.
- Deleting works at once. Copies in backups disappear after 7 days.
- For Claude Opus 5.6 the provider requires that questions may be kept for 30 days. Confirm the terms in writing before pupils use it.

## Rules that shape the plan

- **United States, under 13.** The children's privacy rule was tightened, with [most duties due by 22 April 2026](https://benieducation.com/coppa-2026.html). The authority had planned to write into the rule when a school may agree in place of parents, and [did not do so](https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule). Children's data [may not be kept indefinitely](https://www.ecfr.gov/current/title-16/section-312.10), and a written plan for deletion is required. A nickname alone counts as personal data only [if it works like contact information](https://www.ecfr.gov/current/title-16/section-312.2). Hence nicknames, no email, fixed deletion, and no children under 13 online before this is cleared. **[lawyer]**
- **Europe, own accounts.** Where consent is the basis, a child can give it alone [from 16](https://gdpr-info.eu/art-8-gdpr/); countries may lower this to 13. Hence 16 as the single rule for step 2.
- **Europe, AI in education.** AI that evaluates learning results [counts as high-risk](https://artificialintelligenceact.eu/annex/3/), with strict duties [from 2 December 2027](https://artificialintelligenceact.eu/ai-act-explorer/digital-omnibus/). Telling people that they are talking to an AI [has been a duty since 2 August 2026](https://www.5bsoftware.com/blog/eu-ai-act-timeline). Hence: labelled answers, and no marking or ranking by AI. Whether that keeps us outside the high-risk group has to be confirmed. **[lawyer]**
- **The AI provider.** Anthropic allows products for minors only [with safeguards](https://support.claude.com/en/articles/9307344-responsible-use-of-anthropic-s-models-guidelines-for-organizations-serving-minors) such as age checks, filters and monitoring, and may audit them.

## Security

- The database itself decides who may read or change a row, not the web page. For every table there are tests in which a stranger, a pupil of another class and a former member try to read and change data, and fail.
- Keys with full rights exist only on the server and are entered through a secure form, never in chat or in the public code.
- Everything that comes from other people, files and shared projects included, is checked and treated as data, also by the assistant.
- Limits on sign-in attempts, on class codes tried, and on requests per person. Class codes expire.
- A tested restore from backup before real people join, and again every three months.
- An independent security review before step 3.
- The budget limit at Vercel can switch off [all projects](https://vercel.com/pricing), and that would include the public site. The server part therefore gets its own limits below that amount.

## What could go wrong

| Risk | What we do |
| --- | --- |
| Nobody uses it | Step 1 costs nothing and shows it early |
| Pupils' data leaks | Store little, delete early, test access rules, review before step 3 |
| The AI says something wrong | Graded test first, sources named, calculated values kept apart, a button to report an answer |
| The AI bill grows | Prepaid credit, daily and monthly limits |
| A provider raises prices or closes | Ordinary database, project files that can be downloaded at any time |
| Too much for one person to run | Ready-made services; no step begins before the one before it runs calmly |

## My working time

Writing takes me minutes; testing and reviews take most of the time. A complete run of today's browser tests alone takes roughly 20 to 30 minutes, judged from the parts that were timed.

| Step | My time, estimated | What else it needs |
| --- | --- | --- |
| 1 | 2 to 3 hours | A teacher who tries it |
| 2 | 4 to 6 hours | Own internet address, services ordered, privacy notice |
| 3 | 4 to 6 hours | School contract, security review |
| 4 | 3 to 4 hours | Somebody who grades 100 answers, AI credit |
| 5 | 4 to 6 hours for one program | A user who needs it |

## What has to be decided, and when

| Before | Decision | My suggestion |
| --- | --- | --- |
| Step 1 | Start with it? | Yes |
| Step 2 | Who is legally responsible, with name and address in the privacy notice | You, or a company or association |
| Step 2 | Internet address, and which services to order | Supabase in Frankfurt, Vercel paid plan, Resend |
| Step 2 | Highest amount per month | $70 without AI |
| Step 3 | Which country first | The one where a teacher you know works |
| Step 4 | Model and monthly amount for AI | After the graded test; start with $20 of credit |

## Left to the builder

How the assignment is packed into the link, names of tables, look of the pages within the present design, and how often projects are saved online. Fixed are: the project file stays the common format, the site works without a server, and the data table above.
