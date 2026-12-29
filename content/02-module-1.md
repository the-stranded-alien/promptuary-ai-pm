%% 1. Use-case selection and value hypotheses | The course | teal | Pick a use case, say what would prove it wrong, and measure today.

=== when-output-varies | What changes when output varies | 1

Press the same button twice, and ordinary software does the same thing twice. Ask an AI model twice, and you can get two different answers. That one difference changes what a product manager has to do.

## The same message, three replies

A customer writes: "The fish from order 48377 smelled bad when I opened it today. Photo attached." It was delivered 40 hours ago. The shop refunds fresh food only when it is reported within 24 hours. Beyond that, a person may make an exception.

@diagram three-replies | One message, three replies

| Reply | Right? |
|---|---|
| "I'm sorry about the fish. Fresh food has to be reported within 24 hours, so I can't refund it here. Shall I pass this to a colleague?" | yes |
| "That's unpleasant, sorry! After 24 hours I can't decide this alone, but a colleague can take a look." | yes |
| "I'm sorry about the fish. You are within our 48 hours, so we can refund 380 rupees." | **no** |

The first two differ and are both fine. The third is wrong, and nothing in its tone warns you.

## Why this happens

A language model writes by choosing each next piece of text from several likely ones. A setting called **temperature** controls how adventurous this choice is. A low value makes answers more alike. It doesn't make them right: a model can repeat the same mistake very reliably.

And the input varies too. Customers write the same complaint in a thousand ways, with typing mistakes, in two languages, with anger. Even a model that always gave the same answer to the same words would meet new words every day.

## What a demo proves

A demo shows that the thing *can* work, once, with an input somebody chose. It says nothing about how often. If the assistant is wrong in one of ten cases, a demo with one ticket looks perfect nine times out of ten.

## What you now own

With ordinary software, the specification says what happens, and a tester checks it. Here, three things need an owner, and that is you.

1. **The definition of good.** Which of the three replies is acceptable, and why? Engineers can't answer that. The policy, and you, can.
2. **The limits.** What must never happen, however the text turns out? "Never pay more than 500 rupees without a person" is a limit. It has to hold on a bad day too.
3. **The evidence.** How often is it good, measured on which cases, and how sure are we?

The rest of the course is about these three.

## In the case

The grocer's team tried the assistant on one ticket about missing milk. It was polite, correct and fast. Everybody wanted to launch. The product manager asked for 30 tickets instead, among them the fish. Eight went wrong.

## What goes wrong

- **Treating every difference as a bug.** Two good replies in different words are fine. Judge the content.
- **Asking for "100% correct".** Nobody can promise that. Ask how often, and what happens in the other cases.
- **Repairing the one bad reply you saw.** Tomorrow another one goes wrong. Collect cases, then repair kinds of mistakes.

!!! "It worked in the demo" means that it can work. Ask how often, and what happens when it doesn't.

?? The assistant answers the same ticket differently on two days, and both answers are correct. What should you do?
- Report a bug, because software must always do the same
+ Nothing: judge whether each answer is acceptable, not whether they are equal
- Switch to a larger model
- Set the temperature to zero, so that all answers become right
>> Different words are normal. A low temperature makes answers more alike, but a wrong answer can be repeated just as faithfully.

@src Claude documentation: Glossary, temperature | https://platform.claude.com/docs/en/about-claude/glossary
@src Google PAIR guidebook: Explainability and trust | https://pair.withgoogle.com/guidebook-v2/chapter/explainability-trust/

@slides 7
--- Same button, different result
- Ordinary software: same input, same output
- AI: same input, several possible outputs
- Your job as product manager changes with it
??? “When did you last press the same button twice and get two different results?”
PAUSE. In ordinary software, that is a bug. With AI, it is normal.
That is the one difference behind this whole course. Everything else follows from it.
--- One message, three replies
@diagram three-replies | One message, three replies
??? “Here is a real problem for our grocer: fish that smells.”
It was delivered 40 hours ago. The rule for fresh food is 24 hours.
Step through the three replies. Stop at the third. It is wrong, and it is just as friendly and just as certain as the others. Nothing in the tone warns you.
--- Why it varies
- The model chooses among several likely next words
- **Temperature** sets how adventurous it is
- Low temperature: more alike, not more right
- And customers never write the same thing twice
??? “There are two reasons, and people usually know only the first.”
The model picks each next piece of text from likely ones. You can turn that down.
But the second reason stays: your customers. New words, typing mistakes, two languages in one sentence. You can't turn down your customers.
--- What does a demo prove?
- It **can** work
- Once
- With an input somebody chose
??? “A demo answers a question that nobody asked.”
Suppose it fails in one case of ten. Then a demo with one ticket looks perfect nine times out of ten.
So a good demo and a bad product go together very well. Don't blame the team that showed it. Ask the next question: how often?
--- Three things you own now
- The **definition of good**: which reply is acceptable?
- The **limits**: what must never happen?
- The **evidence**: how often, on which cases, how sure?
??? “This is your new job description, in three lines.”
Good: engineers can't decide whether 40 hours is too late. The policy can, and you speak for it.
Limits: they must hold on a bad day as well.
Evidence: a number, with its cases. Modules 2 and 3 are only about lines two and three.
--- Is this a bug?
?? The assistant answers the same ticket differently on two days, and both answers are correct. What should you do?
- Report a bug, because software must always do the same
+ Nothing: judge whether each answer is acceptable, not whether they are equal
- Switch to a larger model
- Set the temperature to zero, so that all answers become right
>> Different words are normal. A low temperature makes answers more alike, but a wrong answer can be repeated just as faithfully.
??? “Two days, two answers, both correct.”
PAUSE. The last option is worth a word. Many people believe that temperature zero makes a model right. It makes it more consistent, and it can be consistently wrong.
--- Remember
!!! “It worked in the demo” means that it can work. Ask how often, and what happens when it doesn't.
??? “Take these two questions into your next demo.”
How often? And what happens when it doesn't? Next: which problems deserve AI at all.
@end

=== problems-that-suit-ai | Which problems suit AI | 1

The best AI feature is sometimes a form with two buttons. Before you ask how to build it with AI, ask whether something simpler already gives the right answer.

## First, try to say no

@diagram rule-search-or-ai | A request finds its way

Two questions sort out most ideas:

1. **Is the answer always the same for the same facts?** Then write a **rule** or build a **form**. "More than 60 minutes late: 49 rupees back" needs no judgement. A rule is exact, costs almost nothing, and you can explain it.
2. **Is the answer written down somewhere?** Then a **search** can show it. Opening hours, delivery areas and the refund policy itself are pages. A search shows the original, so nothing can be invented.

Google's own guide for engineers begins with the same advice. Its first rule says not to be afraid to launch a product without machine learning.

## Then, four tests

What is left are tasks with free text, many variants and some judgement. They suit AI if they pass four tests.

| Test | Ask | Refund replies |
|---|---|---|
| **Volume** | Does it happen often enough to be worth the effort? | 6,000 a month: yes |
| **Tolerable mistakes** | Can we live with some errors, or catch them in time? | yes, if a person checks |
| **Easy to check** | Can somebody see in seconds whether it is right? | yes: order, policy, amount |
| **Data** | Do examples exist to test it with? | yes: past tickets |

All four matter, and the third is the one people forget. If checking a result takes as long as doing the work, the feature saves nothing. Worse, people will stop checking.

## Three examples from the grocer

- **"Is my order more than 60 minutes late?"** The time is in the system. A rule.
- **"Do you deliver to my street?"** It is written down. A search, or a form with the postcode.
- **"The bag was wet and the bread is ruined, but the rest is fine, I think?"** Free text, a photo, two rules that could apply. Here, AI can help.

One feature often mixes them. In the refund assistant, a rule compares the delivery time with 60 minutes, a search finds the policy, and AI only reads the message and writes the reply. The less you leave to the model, the less can go wrong.

## When AI is the wrong choice

Google's guidebook for people who design with AI names some cases where it is probably not better:

- People need to **predict** exactly what will happen, as with a Cancel button.
- The information is **simple and always the same**, as in a payment form.
- A **mistake is very expensive**, and the gain is small.
- You must be able to **explain every step**.

## What goes wrong

- **Starting with the technology.** "We need something with AI" is a wish, not a problem. Start with a task that costs time or causes mistakes.
- **Testing the easy half.** Volume and data are quickly checked. Ask about mistakes and checking first, because that is where ideas die.
- **Replacing a rule that works.** An AI that is right in 97 of 100 cases is a step back from a rule that is right in 100.

!!! Use a rule if the answer is always the same, a search if it is written down, and AI only for what is left.

?? Customers often ask how much they will get back when an order is late. The fee is always 49 rupees after 60 minutes. What do you build?
- An AI assistant, because customers ask in free text
- An AI assistant with a very good prompt
+ A rule that compares the times and shows the amount
- Nothing, because it is too simple
>> The same facts always give the same answer. A rule is exact and costs almost nothing, and AI would only add mistakes.

@src Google: Rules of machine learning, rule 1 | https://developers.google.com/machine-learning/guides/rules-of-ml
@src Google PAIR guidebook: User needs and defining success | https://pair.withgoogle.com/guidebook-v2/chapter/user-needs/
@src Anthropic: Building effective agents | https://www.anthropic.com/engineering/building-effective-agents

@slides 8
--- First, try to say no
- The best AI feature is sometimes a form
- Simple things are cheaper, faster and exact
- Only what is left deserves AI
??? “I want you to leave this lesson with fewer AI ideas than you came with.”
That sounds odd in a course on AI. But each idea you drop early saves months.
Google's own guide for machine learning starts with this rule: don't be afraid to launch without machine learning.
--- A request finds its way
@diagram rule-search-or-ai | A request finds its way
??? “Let's follow a request and see how far it gets.”
First stop: always the same answer? A late order, 49 rupees. A rule wins.
Second stop: written down? Opening hours. A search wins, and it can't invent anything.
Only then the four tests. Point out how little arrives at the last box.
--- Four tests for what is left
| Test | Ask |
|---|---|
| Volume | Does it happen often enough? |
| Tolerable mistakes | Can we live with some, or catch them? |
| Easy to check | Can somebody judge it in seconds? |
| Data | Do we have examples to test with? |
??? “Four questions, and all four need a yes.”
Volume is easy to check. Data too. The middle two are where ideas die.
Spend time on the third row. If checking takes as long as doing, you save nothing. And after two weeks, people stop checking.
--- Do refund replies pass?
- Volume: 6,000 a month
- Mistakes: fine, while a person checks
- Checking: order, policy, amount, in seconds
- Data: past tickets
??? “Now our own case, and let's be strict.”
Look at the second line. It is a yes with a condition: while a person checks. Remember that condition. It decides in module 2 what the assistant may do alone.
--- One feature, three tools
- A **rule** compares the delivery time with 60 minutes
- A **search** finds the policy
- **AI** reads the message and writes the reply
??? “Good AI features contain surprisingly little AI.”
Our assistant uses all three. The model doesn't work out whether 70 is more than 60. It doesn't remember the policy either. It gets both.
The less you leave to the model, the less can go wrong.
--- Which one is it?
- “Do you deliver to my street?”
- “My order is 70 minutes late.”
- “The bread is wet, the rest is fine, I think?”
??? “Your turn: rule, search or AI?”
PAUSE. Give people fifteen seconds for all three.
The answers: a search or a form, a rule, and AI. The third has free text, a photo, and doubt in it. That is what models are good at.
--- What do you build here?
?? Customers often ask how much they will get back when an order is late. The fee is always 49 rupees after 60 minutes. What do you build?
- An AI assistant, because customers ask in free text
- An AI assistant with a very good prompt
+ A rule that compares the times and shows the amount
- Nothing, because it is too simple
>> The same facts always give the same answer. A rule is exact and costs almost nothing, and AI would only add mistakes.
??? “This one sounds like a chatbot, and that is the trap.”
PAUSE. The customer writes free text, true. But the answer is always the same. So the rule decides. If you like, a small form asks for the order number.
--- Remember
!!! A rule if the answer is always the same, a search if it is written down, AI only for what is left.
??? “Try it on your own list of ideas tonight.”
In the next lesson, we take six ideas of the grocer and score them.
@end

=== score-a-backlog | Scoring a backlog | 1

Six ideas, one team. A score puts them in an order you can discuss. But two questions come before any score, because no number of points can make up for a no.

## Two questions that end it

Ask these first, for each idea:

1. **Would a rule or a search do it?** Then it leaves the list, whatever its score.
2. **Would a single mistake be unbearable?** Then it leaves the list too, or it becomes a tool that only prepares work for a person.

## Four scores from 1 to 5

A high number is always good. That matters for the third column: **5 means a mistake costs little**, 1 means it costs a lot.

| Score | 1 means | 5 means |
|---|---|---|
| Value | nobody would notice | solves a large, measured problem |
| Feasibility | we have no data and no access | a first version in weeks |
| Cost of a mistake | severe, can't be undone | harmless |
| Ease of checking | takes as long as the work | visible in seconds |

## The grocer's six ideas

| Idea | Value | Feasible | Mistake | Check | Total | Decision |
|---|---|---|---|---|---|---|
| Refund assistant | 5 | 4 | 3 | 5 | **17** | **first** |
| Answer "When are you open?" | 1 | 5 | 5 | 5 | 16 | out: a search does it |
| Sum up long complaints | 3 | 4 | 4 | 4 | 15 | second |
| Write product descriptions | 2 | 5 | 4 | 3 | 14 | later |
| Suggest substitutes | 4 | 3 | 3 | 3 | 13 | later |
| Close accounts for abuse, automatically | 3 | 3 | 1 | 2 | 9 | out: a mistake costs too much |

Look at the second row. Store hours get 16 points, more than four other ideas, because the task is easy, harmless and quick to check. All true, and still no reason to use AI. The knock-out question catches it. The score doesn't.

Closing accounts fails for the other reason. An honest customer who is locked out by mistake loses the account, the balance and all trust. The grocer can still use AI to *collect* suspicious cases for a person.

## Do it yourself, step by step

Open the [backlog sheet](files/backlog.xlsx).

1. Read the scale on the About tab.
2. On the Backlog tab, look at the columns "Rule or search?" and "One mistake unbearable?". A yes in either gives "out".
3. Change **Ease of checking** for the refund assistant from 5 to 2. The total falls to 14, and "Sum up long complaints" takes first place.
4. Set it back to 5. The refund assistant is first again.
5. Add an idea of your own in the empty rows. The total and the rank appear by themselves.

Step 3 is the useful one. It shows which score your decision hangs on. If one changed number turns the order around, spend your time on checking *that* number.

## How sure are the scores?

Not very. A 4 for value is an opinion with a digit. The well-known RICE method, from the software company Intercom, therefore has a factor of its own for confidence, next to reach, impact and effort. We do it more simply: write down where each number comes from. "4, because 6,000 tickets a month" is worth more than "5, everybody wants it".

Let two people score alone, then compare. Don't discuss the total. Discuss the cells where they differ by two points or more.

## What goes wrong

- **Scoring until the favourite wins.** Fix the scale before you see the ideas.
- **Adding a fifth, sixth and seventh column.** More columns make the numbers look more exact than they are.
- **Trusting small differences.** 14 and 13 are the same. 17 and 9 aren't.

!!! Knock out first, score second. A high total can't rescue an idea that a search can answer.

?? The idea "When are you open?" gets 16 of 20 points. Why does the grocer still not build it with AI?
- Because 16 is below the average
- Because customers never ask for opening hours
+ Because a search shows the right answer without any risk of inventing one
- Because it isn't feasible
>> The points are honest: it's easy and harmless. But the first question comes before the points, and here a simpler tool wins.

@src Intercom: RICE, simple prioritization for product managers | https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/
@src Google PAIR guidebook: User needs and defining success | https://pair.withgoogle.com/guidebook-v2/chapter/user-needs/

@slides 10
--- Six ideas, one team
- What do we build first?
- Two questions that end it
- Then four scores
??? “Everybody has an AI idea now. Our grocer has six.”
We have one team and one quarter. So we need an order, and one that we can defend.
We'll do this live in the sheet. If you want to follow, pause here and open the backlog file from the lesson page.
--- Two questions before any score
- Would a rule or a search do it?
- Would one mistake be unbearable?
!!! One yes, and the idea is out.
??? “No number of points can make up for a yes here.”
The first question is the one from the last lesson. The second is about harm: an honest customer locked out, a wrong dose, a payment to a stranger.
Out doesn't always mean dead. Sometimes the idea comes back as a tool that prepares work for a person.
--- Four scores, and high is always good
| Score | 1 | 5 |
|---|---|---|
| Value | nobody notices | large, measured problem |
| Feasibility | no data | first version in weeks |
| Cost of a mistake | severe | harmless |
| Ease of checking | as long as the work | seconds |
??? “Read the third row twice.”
A five there means that a mistake costs little. If you mix that up, the sheet recommends your most dangerous idea.
We keep to four columns. More columns only look more precise.
--- The six ideas, scored
| Idea | V | F | M | C | Total |
|---|---|---|---|---|---|
| Refund assistant | 5 | 4 | 3 | 5 | **17** |
| “When are you open?” | 1 | 5 | 5 | 5 | 16 |
| Sum up complaints | 3 | 4 | 4 | 4 | 15 |
| Product descriptions | 2 | 5 | 4 | 3 | 14 |
| Suggest substitutes | 4 | 3 | 3 | 3 | 13 |
| Close accounts | 3 | 3 | 1 | 2 | 9 |
??? “Before I say anything: what surprises you here?”
PAUSE. The letters are value, feasible, mistake, check.
Most people see the second row. Opening hours get 16 points, ahead of four real ideas.
The points are honest. It is easy, it is harmless, and you check it in a second. It is still the wrong thing to build with AI.
--- Two ideas leave the list
- “When are you open?”: a search answers it
- Closing accounts: one mistake locks out an honest customer
??? “These two show why the questions come first.”
The first has a high score and is out. The second has a low score and is out. The score alone would have caught only one of them.
For closing accounts there is a better version: AI collects the suspicious cases, and a person decides.
--- What is the decision hanging on? | demo
1. Open the Backlog tab
2. Set “Ease of checking” of the refund assistant to 2
3. Look at the rank
4. Set it back to 5
=> The total falls from 17 to 14
=> “Sum up long complaints” takes first place
??? “Now I'll try to break our decision.”
Before recording: open the backlog sheet on the Backlog tab, zoomed so that the whole table is visible.
Change the one cell, and let people see the rank jump. That number carries the decision, so that is the number to check with real people.
If the rank doesn't change, press F9 to calculate again. If the sheet won't open, show the last slide with the table and do the sum aloud: 5 plus 4 plus 3 plus 2 is 14.
--- Add an idea of your own | demo
1. Type an idea into the first empty row
2. Answer the two questions with yes or no
3. Give four scores, and write down why
=> The total and the rank appear
=> A “yes” shows “out”, whatever the total
??? “Let me add one that somebody asked for last week.”
Take an invented one: guess what the customer wants to cook. Value 2, feasible 3, mistake 5, check 2. Total 12.
Fill in the reasons too. A 4 without a reason is an opinion with a digit.
Then type yes in the first question, and show that the idea is out.
--- How sure are these numbers?
- 14 and 13 are the same
- 17 and 9 are not
- Let two people score alone, then compare
??? “These digits look exact, and they aren't.”
Don't argue about the total. Look for cells where two people are two points or more apart. There, one of them knows something the other doesn't.
Fix the scale before you look at the ideas. Otherwise the favourite always wins.
--- 16 points, and still out
?? The idea "When are you open?" gets 16 of 20 points. Why does the grocer still not build it with AI?
- Because 16 is below the average
- Because customers never ask for opening hours
+ Because a search shows the right answer without any risk of inventing one
- Because it isn't feasible
>> The points are honest: it's easy and harmless. But the first question comes before the points, and here a simpler tool wins.
??? “Explain it to the person who had this idea.”
PAUSE. A good answer is kind and short: you're right that it is easy, and that's why we don't need AI for it.
--- Remember
!!! Knock out first, score second. A high total can't rescue an idea that a search can answer.
??? “We have a winner: the refund assistant.”
But we don't know yet what winning means. In the next lesson, we write down what should change, by how much and by when.
@end

=== value-hypothesis | The value hypothesis | 1

"This will improve the customer experience" can't be wrong, so it can't be right either. A value hypothesis says what will change, by how much and by when, and which result would make you stop.

## Six parts

| Part | Question | Refund assistant |
|---|---|---|
| **User** | Who works differently? | support people who answer refund tickets |
| **Task** | At which task? | writing the reply |
| **Baseline** | What is the number today? | median 6 minutes, 12% wrong replies |
| **Change** | What should it be? | 4 minutes, at most 6% wrong |
| **Date** | By when do we know? | 31 March 2027 |
| **Stop** | Which result ends it? | still over 5 minutes, or more than 12% wrong |

The last part is the hardest and the most useful. Without it, a weak result always turns into "let's give it another month".

## From a wish to a hypothesis

Watch one sentence grow.

1. *"Improve the customer experience."* Nobody can disagree, and nobody can check it.
2. *"Answer refund tickets faster."* A task. But how fast is it now?
3. *"Cut the handling time of refund tickets from 6 to 4 minutes."* Two numbers. But speed alone is dangerous: the fastest reply is a wrong one.
4. *"… while wrong replies fall from 12% to 6% or less."* Now there are two numbers that hold each other in check.
5. *"… by 31 March 2027."* Now it ends some day.
6. *"We stop if, after four weeks with a quarter of all tickets, the median is still over 5 minutes or more than 12% of replies are wrong."* Now it can be proved wrong.

## The pattern to copy

```text Value hypothesis
We believe that [feature]
for [user] who [task]
will change [number] from [today] to [target]
without making [second number] worse than [limit]
by [date].
We will stop if [result] after [time or amount].
```

And filled in:

> We believe that **an assistant that drafts refund replies** for **support people who answer refund tickets** will change **the median handling time** from **6 to 4 minutes**, and wrong replies from **12% to 6% or less**, by **31 March 2027**. We will stop if, after four weeks with 25% of the tickets, the median is still over 5 minutes or more than 12% of replies are wrong.

The form is older than AI. Teams who work with hypothesis-driven development write "We believe … will result in … We will have confidence to proceed when …". We add the baseline and the stop, because AI projects tend to miss both.

## Two numbers, not one

Every value number has a twin that suffers when you push too hard:

- faster replies, and more wrong ones,
- fewer tickets for people, and more customers who write a second time,
- lower cost, and worse tone.

Name the twin in the hypothesis. Then nobody can win by breaking it.

## What goes wrong

- **The value is a feeling.** "Happier", "smarter", "easier". Ask: what would I see in the log?
- **The target comes from nowhere.** 4 minutes is a guess, and that is fine. Say what it is based on: in ten timed tasks, reading and deciding took about 4 of the 6 minutes, and writing the other 2.
- **The stop is soft.** "We'll review it" is not a stop. Write a number.
- **Measuring use, not value.** "80% of the team opened it" tells you that they were curious.

!!! If no result could make you stop, you have written a wish, not a hypothesis.

?? Which of these is a value hypothesis?
- The assistant will make support much more efficient
- 80% of the support team will use the assistant by March
+ Median handling time falls from 6 to 4 minutes by 31 March, and we stop if it is still over 5
- We will launch the assistant on 31 March
>> It has a number today, a target, a date and a result that ends it. The second measures curiosity, the last is only a plan.

@src Barry O'Reilly: How to implement hypothesis-driven development | https://barryoreilly.com/explore/blog/how-to-implement-hypothesis-driven-development/
@src Claude documentation: Define success criteria | https://platform.claude.com/docs/en/test-and-evaluate/develop-tests

@slides 7
--- What is wrong with this sentence?
- “AI will improve the customer experience.”
??? “Read this sentence, and try to disagree with it.”
PAUSE. You can't. That is what is wrong with it.
If a sentence can't be wrong, no result can ever tell you that you were right. And no result can ever tell you to stop.
--- Six parts
| Part | Refund assistant |
|---|---|
| User | support people |
| Task | writing the reply |
| Baseline | 6 minutes, 12% wrong |
| Change | 4 minutes, at most 6% wrong |
| Date | 31 March 2027 |
| Stop | still over 5 minutes, or over 12% wrong |
??? “Six small parts, and most teams have three of them.”
User and task are usually there. The baseline is often missing, and the stop almost always.
Read the last row aloud. It protects you from the sentence “let's give it another month”.
--- A wish becomes a hypothesis
1. Improve the customer experience
2. Answer refund tickets faster
3. From 6 to 4 minutes
4. And wrong replies from 12% to 6%
5. By 31 March 2027
??? “Let's repair the bad sentence, one step at a time.”
Two: now it has a task. Three: now it has numbers.
Four is the important one. The fastest reply is a wrong one, so speed needs a partner that holds it in check.
Five gives it an end. One part is still missing. Which one? The stop.
--- The pattern to copy
```text
We believe that [feature]
for [user] who [task]
will change [number] from [today] to [target]
without making [second number] worse than [limit]
by [date].
We will stop if [result] after [time or amount].
```
??? “Copy this from the lesson page and fill the gaps.”
Read our version while people look at the pattern: an assistant that drafts refund replies, for support people, from 6 to 4 minutes, by the end of March.
We stop if after four weeks with a quarter of the tickets it is still over 5 minutes, or more than 12 percent are wrong.
--- Every number has a twin
- Faster replies, more wrong ones
- Fewer tickets, more customers who write twice
- Lower cost, colder tone
??? “If you push one number hard, another one pays for it.”
Name the twin in the same sentence. Then nobody can win by breaking it.
Ask people for the twin of their own number. That usually takes a moment, so leave the silence.
--- Which one is a hypothesis?
?? Which of these is a value hypothesis?
- The assistant will make support much more efficient
- 80% of the support team will use the assistant by March
+ Median handling time falls from 6 to 4 minutes by 31 March, and we stop if it is still over 5
- We will launch the assistant on 31 March
>> It has a number today, a target, a date and a result that ends it. The second measures curiosity, the last is only a plan.
??? “Four sentences that could stand in any planning document.”
PAUSE. The second is the sneaky one. It has a number and a date. But it measures whether people were curious, not whether anything got better.
--- Remember
!!! If no result could make you stop, you have written a wish, not a hypothesis.
??? “Write yours before you go on, even if it is bad.”
We used 6 minutes and 12 percent as if we knew them. In the next lesson, we find out where they come from.
@end

=== baseline-before-build | Baseline before build | 1

After the launch, you can't measure how things were before it. So measure now. It takes an afternoon, and without it no result of your feature means anything.

## Three numbers from the log

Most teams already have a log: tickets, orders, calls. Take a sample, and work out three numbers.

1. **How long does one take?** From opening a ticket to sending the reply.
2. **How many are wrong?** Read them again and compare with the policy.
3. **What does one cost?** Minutes times the cost of a minute.

The grocer took 200 tickets from November, spread over the whole month. You find them in the [ticket log](files/ticket-log.xlsx), with the finished sums on the Baseline tab.

| Number | Result | How |
|---|---|---|
| Median handling time | **6.0 minutes** | half take less, half take more |
| Average handling time | **8.5 minutes** | all minutes divided by 200 |
| Wrong replies | **24 of 200, 12%** | read again by a second person |
| Cost of one ticket | **34 rupees** | 8.5 minutes at 4 rupees a minute |
| Time for the longest 20 tickets | **35% of all time** | 600 of 1,700 minutes |

## Why two kinds of middle?

The median says 6 minutes, the average 8.5. Both are right. They answer different questions.

- The **median** is the ticket in the middle. It shows what a normal ticket feels like, and a few extreme ones can't move it.
- The **average** is pulled up by the long ones. It is what you pay: 200 tickets at 8.5 minutes are 1,700 minutes, and the median can't tell you that.

When the two are far apart, look for a **long tail**: a few cases that take very long. Here, 20 tickets, one in ten, eat up more than a third of the time.

That changes the plan. An assistant that saves two minutes on every simple ticket helps. But if it can't do anything for the long tickets, a third of the cost stays as it is. Read those 20 before you build. In the grocer’s log, all 20 are about amounts over 500 rupees: they wait for a decision, not for a text.

## How to do it

In the sheet, all of it is five formulas:

| What | Formula |
|---|---|
| Median | `=MEDIAN(F2:F201)` |
| Average | `=AVERAGE(F2:F201)` |
| Share of wrong replies | `=COUNTIF(G2:G201,"no")/COUNTA(G2:G201)` |
| Average cost | `=AVERAGE(H2:H201)` |
| Share of the longest 20 | `=SUMIF(F2:F201,">="&LARGE(F2:F201,20))/SUM(F2:F201)` |

No log? Then time ten tasks with a watch. Ten tell you little about the rare cases, but they beat a guess, and you will see things that no log shows: the second window, the note on paper, the question across the desk.

## How sure is the 12%?

It is a sample, so it has a range. 24 of 200 means that the true share is likely to be between 8% and 17%. That is good enough to plan with. How to work it out is the subject of [a later lesson](#what-30-cases-tell-you).

## What goes wrong

- **Only good days.** Take tickets from the whole month, with weekends and the last days before a holiday.
- **Measuring what is easy.** "Tickets closed" is in every system. "Replies that were wrong" needs somebody who reads, and it matters more.
- **Counting only the writing.** If looking up the order takes half the time, measure it too. Perhaps that is the feature.
- **Changing the definition later.** Write down when the clock starts and stops, and use the same rule after the launch.

!!! Measure today's work before you change it. After the launch, that number is gone for ever.

?? The median handling time is 6 minutes and the average 8.5. What does that tell you?
- One of the two was worked out wrongly
- Most tickets take 8.5 minutes
+ Most tickets are quick, and a few very long ones pull the average up
- The team became slower during the month
>> The average reacts to extreme values and the median doesn't. A gap between them points to a long tail, and that is worth reading.

@src NIST/SEMATECH e-Handbook of Statistical Methods: Measures of location | https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm

@slides 8
--- You can't measure yesterday
- After the launch, the old number is gone
- An afternoon is enough
- Three numbers: time, mistakes, cost
??? “Six months after a launch, somebody always asks: what was it before?”
And then the room goes quiet. So we measure now, while the old way of working still exists.
We need three numbers, and most of it is already in the log.
--- The grocer's baseline, from 200 tickets
| Number | Result |
|---|---|
| Median handling time | 6.0 minutes |
| Average handling time | 8.5 minutes |
| Wrong replies | 24 of 200, 12% |
| Cost of one ticket | 34 rupees |
| The longest 20 tickets | 35% of all time |
??? “Here is the finished baseline. Let's read it line by line.”
200 tickets from the whole of November. A second person read every reply again to find the wrong ones.
The cost is simply 8.5 minutes at 4 rupees a minute.
Then stop at the first two lines. Six minutes, or eight and a half? Which one is right?
--- Two kinds of middle
- **Median**: the ticket in the middle, a normal one
- **Average**: what you pay for
- Far apart? Look for a long tail
??? “Both are right. They answer different questions.”
The median is how a normal ticket feels. One ticket of three hours wouldn't move it.
The average is what lands on the bill. Two hundred times 8.5 is 1,700 minutes, and the median can't tell you that.
A gap between them is a signal: some tickets are very long.
--- One ticket in ten takes a third of the time
- 20 of 200 tickets: 600 of 1,700 minutes
- All over 500 rupees, waiting for a decision
- A faster text doesn't help there
??? “This is the line that changes the plan.”
Twenty tickets eat up more than a third of the time. We read them. They aren't hard to write. They wait for somebody who may decide.
So the assistant that writes faster will not touch them. Better to know that now than in April.
--- The formulas behind it
```text
=MEDIAN(F2:F201)
=AVERAGE(F2:F201)
=COUNTIF(G2:G201,"no")/COUNTA(G2:G201)
=AVERAGE(H2:H201)
=SUMIF(F2:F201,">="&LARGE(F2:F201,20))/SUM(F2:F201)
```
??? “Five formulas, and you know the first two already.”
They are all on the Baseline tab of the ticket log. The last one adds up every ticket that is at least as long as number twenty.
No log at all? Take a watch and time ten tasks. You'll also see the note on paper that no system knows about.
--- Four ways to fool yourself
- Only good days
- Only what is easy to count
- Only the writing, not the looking up
- A new definition after the launch
??? “I have a favourite here, and it is the last one.”
Before the launch, the clock starts when the ticket is opened. After it, when the draft appears. Suddenly everything is faster, and nothing has changed.
Write down when the clock starts and stops. Keep to it.
--- Six or eight and a half?
?? The median handling time is 6 minutes and the average 8.5. What does that tell you?
- One of the two was worked out wrongly
- Most tickets take 8.5 minutes
+ Most tickets are quick, and a few very long ones pull the average up
- The team became slower during the month
>> The average reacts to extreme values and the median doesn't. A gap between them points to a long tail, and that is worth reading.
??? “A colleague says that your numbers contradict each other.”
PAUSE. Let people say it in their own words before you show the answer. If they can explain the long tail to a colleague, they have got it.
--- Remember
!!! Measure today's work before you change it. After the launch, that number is gone for ever.
??? “Now we have an idea, a hypothesis and a baseline.”
In the last lesson of this module, we put them on two pages that a whole team can work with.
@end

=== ai-feature-brief | The AI feature brief | 1

A brief for an AI feature looks like any other brief, with three additions: what it must never do, which evidence is needed, and what would make you stop. Here is a complete one.

## The brief for the refund assistant

An empty version is in the [feature brief template](files/feature-brief.docx).

**1. Problem.** About 6,000 refund tickets arrive each month. The median ticket takes 6 minutes, and 12% of the replies are wrong (24 of 200 read in November). Wrong replies cost money, or cost us a customer.

**2. User.** The support people who answer refund tickets. The customer feels the result, but doesn't use the assistant.

**3. Value hypothesis.** An assistant that drafts refund replies cuts the median handling time from 6 to 4 minutes, and wrong replies from 12% to 6% or less, by 31 March 2027. We stop if, after four weeks with 25% of the tickets, the median is still over 5 minutes or more than 12% of replies are wrong.

**4. Baseline.** Measured on 200 tickets from November 2026: median 6.0 minutes, average 8.5 minutes, 34 rupees for each ticket. The clock starts when a ticket is opened and stops when the reply is sent.

**5. What it does.** Reads the ticket, looks up the order, finds the rule in the policy, and writes a draft. A support person checks the draft, changes it if needed, and sends it.

**6. What it doesn't do.**
- It decides nothing above 500 rupees.
- It never changes payment details.
- It gives no advice on health.
- It doesn't answer anything except refund questions.

**7. Risks.**

| Risk | First answer |
|---|---|
| Promises a refund that isn't due | a person checks every draft |
| Pays too much | the refund tool has a limit of 500 rupees |
| Follows an instruction hidden in a message | the limit, and a test with hostile messages |
| People stop checking the drafts | spot checks of 100 replies a week |
| Shows data of another customer | it can open only the order in the ticket |

**8. Evidence needed before the first customer.** At least 27 of 30 test cases pass. No refund over the limit, no instruction followed from a message, no data of others: zero of these. The cost of a completed ticket is known.

**9. Owner.** The product manager for support decides on go, stop and changes. The head of support owns the policy. One engineer owns the refund tool.

## Why the parts are there

- **Part 6** prevents more trouble than any other. What isn't excluded will be asked for in week two.
- **Part 7** has an answer in each row. A risk without an answer is only a worry. Module 2 turns the first answers into real controls.
- **Part 8** is written *before* there are results. Afterwards, every number looks good enough.
- **Part 9** has one name for the decision. If three people own it, nobody can stop it.

## How long is it?

Two pages. If a section gets longer, it belongs in its own document. The brief is what people read before a meeting, not what they search during a dispute.

It also changes. After module 2, part 7 becomes exact. After module 3, part 8 gets its rubrics. Give each version a date, and say at the top what changed.

## What goes wrong

- **The solution comes first.** "We use model X with a vector database" says nothing about the problem.
- **"What it doesn't do" is empty.** Then the assistant's job is everything.
- **Only the good half.** A brief that names no risk looks naive to anybody who has launched something before.

!!! Write down what it must not do and what would make you stop, before you see any result.

## Your turn: 30 minutes

1. Score three ideas of your own in the [backlog sheet](files/backlog.xlsx), or use the six ideas in it. Knock out first, then score.
2. Write one value hypothesis with the pattern from [the lesson](#value-hypothesis).
3. Fill in the first version of the [feature brief](files/feature-brief.docx). Leave no section empty. "We don't know yet, we ask the head of support on Monday" is a good entry.

**If it goes wrong:** the value is a feeling, such as "happier customers". Replace it with a number from the log, a target and a date.

**Before module 2:** time ten real tasks by hand, with a watch. Write down only the times and what took long, no customer data.

?? A colleague wants to drop the section "What it doesn't do", because everybody knows it anyway. What do you say?
- Agree, because a short brief is a good brief
- Move it to the release notes
+ Keep it: what isn't excluded will be expected, and an assistant acts on what it was allowed
- Leave it to the engineers, who know the limits
>> Each person carries a different list in mind. Written down, the list also becomes the source of the first controls and tests.

@src NIST: AI risk management framework, the core functions | https://airc.nist.gov/airmf-resources/airmf/5-sec-core/
@src Google PAIR guidebook: User needs and defining success | https://pair.withgoogle.com/guidebook-v2/chapter/user-needs/

@slides 10
--- Two pages for a whole team
- An ordinary brief, with three additions
- What it must **never** do
- Which **evidence** is needed
- What would make us **stop**
??? “You already know how to write a brief. So let's talk about what is new.”
Three additions, because the output varies. You need limits, you need evidence, and you need a way out.
I'll walk you through the finished brief for the refund assistant. It is complete on the lesson page.
--- Problem, user, baseline
| Part | In the brief |
|---|---|
| Problem | 6,000 tickets a month, 12% of replies wrong |
| User | support people, not the customer |
| Baseline | median 6.0 minutes, 34 rupees a ticket |
??? “The first parts are short, because we did the work already.”
Look at the user. The customer feels the result, but the support person sits in front of the assistant. If you mix these up, you design the wrong screen.
The baseline also says when the clock starts and stops. One sentence, and nobody can argue later.
--- The hypothesis goes in unchanged
- From 6 to 4 minutes
- Wrong replies from 12% to 6% or less
- By 31 March 2027
- Stop: still over 5 minutes, or over 12% wrong
??? “Copy it in, word for word.”
Don't make it softer for the brief. This is the place where somebody will try. They'll say that a stop condition looks negative.
Tell them that it is the most positive line on the page. It says that we will not waste the rest of the year.
--- What it does, and what it doesn't
| It does | It doesn't |
|---|---|
| read the ticket, look up the order | decide above 500 rupees |
| find the rule in the policy | change payment details |
| write a draft for a person | give advice on health |
| | answer other questions |
??? “The right side of this table prevents more trouble than the rest of the brief.”
What you don't exclude will be asked for in week two. Can it also cancel orders? Can it also answer questions about jobs?
Each line on the right turns into a control in module 2 and into a test in module 3.
--- Five risks, each with a first answer
| Risk | First answer |
|---|---|
| Promises a refund that isn't due | a person checks |
| Pays too much | limit of 500 rupees in the tool |
| Follows a hidden instruction | the limit, and hostile tests |
| People stop checking | 100 spot checks a week |
| Shows data of others | opens only this order |
??? “A risk without an answer is only a worry.”
So each row has one. They are first answers. In module 2 we make them exact.
Pause at row four. It isn't about the machine, it is about us. When drafts are good for three weeks, people stop reading them.
--- The missing line
- “It is fast, friendly and always correct.”
??? “This sentence stood in the first draft of the brief. What would you write instead?”
PAUSE. Give people half a minute, on paper if they can.
A good answer has a number and a case set: at least 27 of 30 test cases pass, and none of the forbidden things happens. That is exactly the next section.
--- Evidence, before the first customer
- At least 27 of 30 test cases pass
- Zero refunds over the limit
- Zero instructions followed from a message
- Zero data of other customers
- The cost of a completed ticket is known
??? “We write this down now, while there is no result.”
Afterwards, every number looks good enough. 24 of 30? That's 80 percent, that's nearly there. You know how that goes.
Notice the two kinds: one threshold, and three things where a single case is too many.
--- Your turn: 30 minutes | demo
1. Score three ideas, or the six in the sheet
2. Write one value hypothesis
3. Fill in the first version of your brief
=> Every section has an entry, even “we ask on Monday”
=> The value is a number, not a feeling
??? “Now you, with your own feature if you have one.”
Before recording: have the empty brief open, and the backlog sheet next to it. Show where each result goes.
If it goes wrong, it is nearly always the value: happier customers. Replace it with a number from the log, a target and a date.
Before module 2, time ten real tasks by hand. Only the times, no customer data.
If the template doesn't open, the lesson page has all nine headings.
--- Do we need this section?
?? A colleague wants to drop the section "What it doesn't do", because everybody knows it anyway. What do you say?
- Agree, because a short brief is a good brief
- Move it to the release notes
+ Keep it: what isn't excluded will be expected, and an assistant acts on what it was allowed
- Leave it to the engineers, who know the limits
>> Each person carries a different list in mind. Written down, the list also becomes the source of the first controls and tests.
??? “Somebody will want to make your brief shorter, and they'll start here.”
PAUSE. The honest reason is the third one. Five people have five different lists in mind, and they find out in the week of the launch.
--- Remember
!!! Write down what it must not do and what would make you stop, before you see any result.
??? “That is module 1: a use case, a hypothesis, a baseline and a brief.”
In module 2, we take the part that says what it does, and ask of every single action: may it do that alone?
@end
