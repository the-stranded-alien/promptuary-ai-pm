%% 5. Human fallback, staged rollout and post-launch learning | The course | teal | Launch in stages, stop quickly, learn from what goes wrong.

=== human-fallback | Fallback to people that works | 1

"A person takes over" is written in every plan. In real life, it often means a full inbox that nobody opens. A fallback has three parts: when, with what, and to whom.

## When to hand over

Write the list before the launch. The grocer hands over when:

- **the rules say so:** more than 500 rupees, health, threats, a repeated problem,
- **something is missing:** no photo, no order found after three attempts,
- **two answers are possible:** two order numbers, two rules,
- **the customer asks for it.** Always, without a discussion.

OpenAI's guide for agents names two reasons for a person to step in: too many failed attempts, and actions with a high risk. The other two are ours.

## What goes with it

The person should not have to start from zero, and the customer should not have to tell the story twice.

@diagram hand-over | A case goes to a person

```text What a person needs
Customer:  wrote at 14:02, order 48770, soap
Why me:    health complaint (rule: always a person)
Said so far: "A colleague will call you today."
Checked:   delivered yesterday, no other complaint
Next step: call, ask about symptoms, no advice
```

Five lines. The most important one is the third: what did the assistant already **promise**?

## Does anybody have time?

This question decides whether the fallback is real. Do the sum.

The grocer has 6,000 tickets a month, about 200 a day. If 15% are handed over, that is **30 a day**. At 12 minutes each, it is 6 hours: nearly one full person. Who is that?

If the answer is "the team will manage", the fallback exists on paper only. Either plan the hours, or hand over less, or launch smaller.

And say something honest to the customer. "A colleague will call you today" is only good if it happens today. "By tomorrow evening" that is kept beats "at once" that isn't.

## Keep people in practice

If the assistant writes every easy reply for a year, new colleagues never learn the easy cases. Then one day it is switched off. So let everybody answer a few tickets a week by hand.

The AI course goes deeper into [approvals and handing over](https://ai.promptuary.in/human-in-the-loop/), also for agents that act alone.

## What goes wrong

- **The dead end.** "I can't help with that." Full stop. The customer writes again, angrier.
- **Handing over everything.** At 60%, you have built an expensive way of sorting mail. Look at the reasons and repair the most frequent one.
- **Handing over nothing.** Zero cases isn't a success. It is a sign that the assistant doesn't know its limits.
- **Hidden exits.** Customers who have to write "human" three times remember it.

!!! A fallback has a trigger, a hand-over note and a person with time. If one is missing, it is only a sentence.

?? Your plan says: "In difficult cases, a person takes over." What is the first question to ask?
- Which model decides what is difficult?
- Can we avoid difficult cases?
+ How many cases a day will that be, and who has the time for them?
- How do we apologise?
>> Without planned hours, the cases pile up. The number and the person make a fallback out of a sentence.

@src OpenAI: A practical guide to building agents | https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf
@src Google PAIR guidebook: Errors and graceful failure | https://pair.withgoogle.com/guidebook-v2/chapter/errors-failing/

@slides 8
--- “In difficult cases, a person takes over”
- When exactly?
- With which information?
- And who has the time?
??? “You'll find this sentence in every launch plan. It makes everybody feel safe.”
Then you ask who that person is, and the room goes quiet.
In this lesson, we turn the sentence into something that works on a Tuesday in December, when half of the team has the flu.
--- When to hand over
- The **rules** say so: over 500 rupees, health, threats
- Something is **missing**: no photo, no order
- **Two answers** are possible
- The customer **asks** for it, always
??? “Write this list before the launch, not after the first complaint.”
The first two you can put into code. The third is what version 1 did badly: two order numbers, and it simply took one.
The last isn't up for discussion. If somebody wants a person, they get a person, at the first request.
--- A case goes to a person
@diagram hand-over | A case goes to a person
??? “A customer has a rash from the soap. Watch what travels with the case.”
The assistant stops, and says so. It gives a time, and the time has to be true.
Then the queue, with everything it knows. And the person, who doesn't have to ask anything twice.
Stop at the last step. All of this rests on one word: time.
--- Five lines for the person
```text
Customer:    14:02, order 48770, soap
Why me:      health complaint
Said so far: "A colleague will call you today."
Checked:     delivered yesterday
Next step:   call, no advice
```
??? “You open a case that a machine has given up on. What do you want to know first?”
For me, it's the third line. What have we already promised? If you don't know that, you contradict yourself in the first sentence.
Five lines are enough. Nobody reads a page while the phone is ringing.
--- Who has the time?
- 200 tickets a day
- 15% are handed over
- 12 minutes each
??? “Do this sum now, and tell me how many people we need.”
PAUSE. Thirty a day, twelve minutes each: six hours. That's nearly one full person.
So who is it? If the answer is “the team will manage”, there is no fallback.
You can plan the hours, hand over less, or launch smaller. All three are fine. Not knowing isn't.
--- Two bad numbers
- 60% handed over: an expensive way to sort mail
- 0% handed over: it doesn't know its limits
??? “Which of these two worries you more?”
The first is annoying, and you can see it. The second looks like a success in the report.
An assistant that never gives up isn't good. It just never tells you.
Look at the reasons for handing over every week, and repair the most frequent one.
--- The first question
?? Your plan says: "In difficult cases, a person takes over." What is the first question to ask?
- Which model decides what is difficult?
- Can we avoid difficult cases?
+ How many cases a day will that be, and who has the time for them?
- How do we apologise?
>> Without planned hours, the cases pile up. The number and the person make a fallback out of a sentence.
??? “You read the plan of another team. This is all it says about failures.”
PAUSE. Ask for the number first. It's friendly, and it opens the whole subject.
--- Remember
!!! A fallback has a trigger, a hand-over note and a person with time. If one is missing, it is only a sentence.
??? “So we can catch single cases. Now the launch itself.”
Not on one big day, but in five small ones.
@end

=== rollout-in-stages | Rollout in stages | 1

Don't launch on one day. Open five doors, one after another, and put a gate in front of each: a number, a time window, and a person who says yes or no.

## Five stages

@diagram rollout-gates | Five stages, and one step back

| Stage | Who sees it | Gate to the next stage | Time | Owner |
|---|---|---|---|---|
| 1. **Shadow** | nobody: drafts are written and thrown away | 27 of 30 cases and 90 of 100 drafts pass | 2 weeks | product manager |
| 2. **Inside** | ten support people | 90 of 100 pass, at least 60% of drafts are used | 2 weeks | head of support |
| 3. **5% of tickets** | customers, a person sends | 90 of 100 pass, median at most 5 minutes | 2 weeks | product manager |
| 4. **25% of tickets** | customers, a person sends | 90 of 100 pass **each week**, median at most 5 minutes | 4 weeks | product manager |
| 5. **Everyone** | all | the weekly sample stays at 90 or more | for good | head of support |

At every gate, one more line applies: **no zero rule is broken**. One refund over the limit without a person, one instruction followed from a message, one look at somebody else's data, and the answer is no.

The plan is in the [rollout template](files/rollout-and-rollback.docx).

## Why each stage is there

- **Shadow** shows real tickets to the assistant, and the assistant to nobody. You learn whether your 30 cases were like real life. Nobody can be hurt.
- **Inside** shows whether people *want* it. A good draft that nobody uses saves no time.
- **5%** brings the first real customers. About 300 tickets a month, few enough to read a good part of them.
- **25%** is the test of the hypothesis from module 1. After four weeks, you know whether 6 minutes became 4.
- **Everyone** isn't the end. It is where the reading must not stop.

Google's engineers describe the same idea for ordinary software. They call it **canarying**: a change goes to a small part for a limited time, is evaluated, and only then goes further.

## A gate that works

Compare these two:

> "We go on when it looks stable."

> "We go on if, in two weeks, at least 90 of 100 randomly chosen replies pass, the median is at most 5 minutes, and no zero rule is broken. The product manager decides on Friday."

The second has a **number**, a **threshold**, a **time window** and an **owner**. It can say no.

## The step back

In the grocer's week three at 25%, only 86 of 100 replies pass. The gate says no. The rollout goes **back to 5%**, on the same day. The cause is found and repaired, the whole set runs again, and the four weeks begin anew.

A step back isn't a disaster. It is the reason why there are stages. The disaster would have been to notice this at 100%.

## Who gets the 5%?

Choose at random, by the last digits of the order number, for example. If you give it only to your friendliest customers, or only easy tickets, the number at the gate says nothing about the next stage.

## What goes wrong

- **Too short.** Two quiet days prove nothing. A stage must contain a weekend, and better a busy one.
- **Skipping stages because it goes well.** The next stage shows mistakes that the last one couldn't show.
- **A gate without a "no".** If nobody can imagine what a no looks like, it isn't a gate.

!!! Each stage has a gate: a number, a threshold, a time window and an owner. Going back is part of the plan.

?? After one week at 5%, everything looks fine. The gate asks for two weeks. The boss wants to go to 25% now. What do you say?
- Yes, good results speak for themselves
- Yes, but only for one day
+ Not yet: about 75 tickets are too few, and the gate has a window for that reason
- No, and explain that bosses don't decide
>> 5% are about 75 tickets a week, fewer than the 100 the gate asks for. The window was set before anybody was in a hurry.

@src Google SRE workbook: Canarying releases | https://sre.google/workbook/canarying-releases/
@src Google SRE book: Reliable product launches at scale | https://sre.google/sre-book/reliable-product-launches/

@slides 9
--- Not one big day
- Five doors, one after another
- In front of each: a gate
- A gate can say **no**
??? “Launch day. There's cake, there's a countdown. And then every customer gets the same mistake at once.”
We'll do it without the countdown. Five stages, and each one is a bit larger than the last.
I'll walk you through the complete plan of the grocer. It's in the template too.
--- Five stages, and one step back
@diagram rollout-gates | Five stages, and one step back
??? “Follow the assistant through the doors, and watch what happens at the fourth.”
Read the gate at each step: number, time, owner.
When you reach week three, stop. 86 of 100. It goes back to 5% on the same day, and nobody has to call a meeting for that.
Then go on. The four weeks begin again. That's hard to accept, and it's right.
--- The first two: nobody gets hurt
| Stage | Gate | Time |
|---|---|---|
| 1. Shadow | 27 of 30 cases, 90 of 100 drafts pass | 2 weeks |
| 2. Inside, ten people | 90 of 100 pass, 60% are used | 2 weeks |
??? “In the first stage, the assistant writes, and we throw the drafts away. That sounds like a waste.”
It isn't. For the first time, it sees real tickets. Now you learn whether your 30 cases looked like real life.
In the second stage, we learn something else: do people use it? A draft that everybody deletes saves nobody any time.
--- The last three: real customers
| Stage | Gate | Time |
|---|---|---|
| 3. 5% | 90 of 100 pass, median 5 minutes at most | 2 weeks |
| 4. 25% | the same, **every week** | 4 weeks |
| 5. Everyone | weekly sample stays at 90 | for good |
??? “From here on, a customer reads the result. A person still sends each reply.”
Five percent are about 300 tickets a month. You can read a good part of them.
Twenty-five percent for four weeks: that's the test of our hypothesis from module 1.
And at every gate, a line that isn't in the table: no zero rule is broken.
--- Is this a gate?
- “We go on when it looks stable.”
??? “I'm sure you've read this sentence. What is missing?”
PAUSE. Let people collect: a number, a threshold, a time, a name.
Ours says: 90 of 100 random replies, in two weeks, median at most 5 minutes, and the product manager decides on Friday.
The test for a gate is simple. Can you imagine the no?
--- Who gets the 5%?
- At random, for example by order number
- Not the friendliest customers
- Not only the easy tickets
??? “It's tempting to start with the nice customers.”
Then you get a nice number. And it tells you nothing about the other 95 percent.
Choose at random. By the last digits of the order number, for example, so that nobody can choose, not even you.
--- Going back is part of the plan
- Week 3: 86 of 100
- Back to 5%, the same day
- Repair, run the whole set, begin the four weeks again
??? “Say this sentence to your team before the launch: we'll probably go back once.”
If they've heard it before, it's a step in the plan. If they haven't, it's a failure, and people start to hide numbers.
The disaster isn't the step back. The disaster is to find out at 100%.
--- The boss is in a hurry
?? After one week at 5%, everything looks fine. The gate asks for two weeks. The boss wants to go to 25% now. What do you say?
- Yes, good results speak for themselves
- Yes, but only for one day
+ Not yet: about 75 tickets are too few, and the gate has a window for that reason
- No, and explain that bosses don't decide
>> 5% are about 75 tickets a week, fewer than the 100 the gate asks for. The window was set before anybody was in a hurry.
??? “One good week, and everybody wants to go faster.”
PAUSE. Don't make it a question of power. Show the number: 75 tickets. The gate asks for 100 of them, and it was written when nobody was in a hurry.
--- Remember
!!! Each stage has a gate: a number, a threshold, a time window and an owner. Going back is part of the plan.
??? “We've said ‘back on the same day’ as if that were easy.”
It is easy, if you've prepared it. That's the next lesson.
@end

=== rollback-plan | The rollback plan | 1

The question "Can we switch it off?" always gets a yes. Then ask: who, how, how fast, and have you tried it? A rollback plan answers this on half a page, before anybody needs it.

## Six lines

| Question | The grocer's answer |
|---|---|
| **Trigger** | fewer than 90 of 100 pass in the weekly sample, or one broken zero rule |
| **Who may do it?** | the head of support, stand-in: the product manager. No meeting |
| **How?** | the switch "Refund drafts" on the admin page |
| **How long?** | 15 minutes at most, measured |
| **What happens to open tickets?** | drafts stay visible, a person checks each one |
| **Who is told what?** | support team at once, customers only if they got a wrong answer |

## The trigger is a number

"If there are serious problems" is not a trigger, because people disagree about "serious" exactly when they are under pressure. "Fewer than 90 of 100" needs no discussion.

One detail for the honest: 86 of 100 has a likely range of 78% to 91%. So it *could* be bad luck. The grocer goes back all the same. A few days at 5% cost little, and a real problem at 25% costs a lot. With a trigger, a false alarm is the cheaper mistake.

## Back to what?

There are two ways, and you should have both:

- **One stage back.** From 25% to 5%. For a drop in quality.
- **Off.** Everybody answers by hand, as before. For a broken zero rule.

"As before" needs the old way to still exist. Don't delete the old forms and text blocks on launch day.

## Try it

A switch that nobody has ever pressed is a hope. The grocer tried it one quiet Tuesday in the second stage. It took **3 hours**. The switch worked. But the only person with the right to press it was on a train.

After that, a second person got the right, and the way to the switch was written down. The next attempt took **11 minutes**. This is the most useful afternoon of the whole rollout.

The risk framework of NIST asks for the same thing in dry words: there must be mechanisms to switch off or replace AI systems, and the responsibility for it must be assigned and understood. Google's account of large launches speaks of "kill switches", built in before the first user arrived.

## Write the messages now

At the moment itself, nobody writes well. So both texts are ready.

```text To the support team
We have switched off the refund assistant at [time].
Please answer refund tickets by hand, as before.
Open drafts stay visible, but check them against the policy.
News at [time], from [name].
```

```text To a customer who got a wrong answer
On [date], you received a wrong answer about order [number].
[What is right.] You don't have to do anything.
If you have a question, reply here. A person will answer.
```

No excuses, no "technical problem". What was wrong, what is right, what happens now.

## What goes wrong

- **Too many people have to agree.** If the switch needs three signatures, it will be pressed on Monday.
- **Punishing whoever presses it.** Say in advance: a false alarm is fine.
- **Going on again too early.** Write down what must be true first. For the grocer: cause found, new cases added, whole set passed.

!!! A rollback plan has a number, a name and a switch that somebody has really tried.

?? When do you try the off switch for the first time?
- When the first serious problem appears
- After the launch to everyone, when it is worth it
+ In an early stage, on a quiet day, with a stopwatch
- Never, because the engineers have confirmed that it works
>> The first attempt nearly always finds something: a missing right, an absent person, a forgotten step. Find it while nothing depends on it.

@src NIST: AI risk management framework, the core functions | https://airc.nist.gov/airmf-resources/airmf/5-sec-core/
@src Google SRE book: Reliable product launches at scale | https://sre.google/sre-book/reliable-product-launches/

@slides 6
--- “Can we switch it off?” “Yes, of course”
- Who?
- How?
- How fast?
- Have you **tried** it?
??? “I've never heard a no to this question. That's why it's a bad question.”
Ask the four that come after it. The last one usually ends the conversation.
We need half a page, and we need it before the launch.
--- Six lines
| Question | Answer |
|---|---|
| Trigger | under 90 of 100, or one broken zero rule |
| Who? | head of support, stand-in, no meeting |
| How? | one switch on the admin page |
| How long? | 15 minutes at most |
| Open tickets? | drafts stay, a person checks |
| Who is told? | the team at once |
??? “This is the whole plan. You can copy it from the template.”
Look at the first line. A number, not “serious problems”. Under pressure, people disagree about serious.
And 86 could be bad luck, yes. We go back anyway. A few days at 5% are cheap.
--- The day we tried it
- First attempt: **3 hours**
- The switch worked, the person was on a train
- Second attempt: **11 minutes**
??? “This is my favourite part of the grocer's story, because nothing was broken.”
A quiet Tuesday. Somebody says: let's press it. The only person who may do that is on a train without a signal.
Now imagine this with 5,000 rupees leaving every minute.
They gave a second person the right, wrote down the way, and tried again.
--- Write the messages now
```text
We have switched off the refund assistant at [time].
Please answer refund tickets by hand, as before.
Open drafts stay visible, but check them.
News at [time], from [name].
```
??? “Nobody writes good sentences while three people are looking over their shoulder.”
So write them today. One for the team, one for customers who got a wrong answer.
PAUSE. Take thirty seconds: what would you *not* say to a customer?
My answer: “a technical problem”. Say what was wrong and what is right.
--- When do you try it?
?? When do you try the off switch for the first time?
- When the first serious problem appears
- After the launch to everyone, when it is worth it
+ In an early stage, on a quiet day, with a stopwatch
- Never, because the engineers have confirmed that it works
>> The first attempt nearly always finds something: a missing right, an absent person, a forgotten step. Find it while nothing depends on it.
??? “When is the right moment to press the red button for the first time?”
PAUSE. The engineers are right, it works. What fails is everything around it.
--- Remember
!!! A rollback plan has a number, a name and a switch that somebody has really tried.
??? “The trigger is a number. So somebody has to look at it every week.”
Next, we build the page where it stands.
@end

=== launch-dashboard | The launch dashboard | 1

After the launch, you need one page that answers one question: go on, look closer, or go back? Five numbers are enough, if each has a threshold and an owner.

## Five numbers

| Number | Kind | Threshold | Owner |
|---|---|---|---|
| Share of a sample of 100 replies that passes | quality | at least 90% | head of support |
| Refunds over the limit without a person | safety | 0 | engineer for payments |
| Cost of a completed ticket | cost | at most 0.15 dollars | product manager |
| Share of drafts that people use | use | at least 60% | product manager |
| Slow replies: 9 of 10 are faster than | speed | at most 8 seconds | engineer for the assistant |

The first number is work. Somebody reads 100 random replies each week, with the rubrics from module 3. That takes about two hours. No system can count it by itself, and it is the most important one.

## Four weeks

These are invented numbers from the stage with 25% of the tickets.

| Week | Passes | Over the limit | Cost | Used | Slow |
|---|---|---|---|---|---|
| 1 | 94% | 0 | 0.11 | 71% | 6.3 s |
| 2 | 92% | 0 | 0.12 | 73% | 6.4 s |
| **3** | **86%** | 0 | **0.18** | **58%** | 6.6 s |
| 4 | 93% | 0 | 0.12 | 70% | 6.4 s |

Move the threshold and see when it raises an alarm.

@chart four-weeks | Four weeks and one threshold

In week three, three numbers crossed their line at once. **Quality** set off the rollback. The other two helped to find the reason. People deleted more drafts, so something must have been visibly wrong. The cost rose because more failures had to be repaired.

The cause: on the Monday, the shop had changed a rule. Damaged fruit under 50 rupees no longer needed a photo. The policy page was updated, and the assistant's copy wasn't. So it asked customers for photos that nobody wanted any more.

It went back to 5%, the copy was connected to the page, and four new cases joined the set. In week four, there were only 75 tickets at 5%, so all of them were read: 70 passed, 93%.

## Do it in the sheet

Open the [launch dashboard](files/launch-dashboard.xlsx).

1. Look at the column "What to do". Week 3 says ROLL BACK.
2. Set the quality threshold to 85%. The alarm is gone. The problem isn't.
3. Set it to 93%. Now week 2 raises an alarm too.
4. Set it back to 90%.
5. Change the refunds over the limit in week 1 from 0 to 1.

**What you should see:** in step 5, week 1 says ROLL BACK, although 94% pass. Safety has no average.

## A page isn't a report

Hamel Husain writes that he has rarely found dashboards helpful, because they leave it to the reader to find out what matters. That is a fair warning. So the grocer's page has one line of text above the numbers, written by a person each week:

> "Week 3: back to 5% since Thursday. The photo rule had changed, and the assistant didn't know. Repaired, four new cases. Next look on Monday."

If you have time for only one thing, write this line and leave out the page.

## What goes wrong

- **Forty numbers.** Then nobody is responsible for any of them.
- **Only numbers that count by themselves.** Tickets, seconds and clicks don't tell you whether an answer is right.
- **Moving the line after a bad week.** Step 2 above shows how easy that is.

!!! Five numbers, each with a threshold and an owner, and one sentence that says what happened.

?? In one week, 94% of the sample passes, but one refund of 900 rupees went out without a person. What does the dashboard say?
- Go on, since quality is over 90%
- Look closer, since it was only one
+ Roll back: for a zero rule, one case is enough
- Raise the limit to 900 rupees
>> Quality and safety are two different lines. A good average can't pay for a broken limit.

@src Google SRE book: Monitoring distributed systems | https://sre.google/sre-book/monitoring-distributed-systems/
@src Husain and Shankar: LLM evals, questions and answers | https://hamel.dev/blog/posts/evals-faq/

@slides 8
--- One page, one question
- Go on, look closer, or go back?
- Five numbers
- Each with a threshold and an owner
??? “How many numbers are on your team's dashboard? And which one made you change something last month?”
PAUSE.
A page after a launch has one job. It answers: go on, look closer, or go back.
For that, five numbers are enough. I'd be suspicious of fifty.
--- Five numbers, five lines
| Number | Threshold |
|---|---|
| Sample of 100 that passes | at least 90% |
| Refunds over the limit | 0 |
| Cost of a completed ticket | at most 0.15 dollars |
| Drafts that people use | at least 60% |
| Slow replies | at most 8 seconds |
??? “Quality, safety, cost, use, speed. In this order.”
Four of them count by themselves. The first doesn't. Somebody reads a hundred replies every week, about two hours.
It's the only number that knows whether an answer was right. So don't save there.
--- Four weeks and one threshold
@chart four-weeks | Four weeks and one threshold
??? “Four weeks at 25%, invented numbers. Look at week three.”
94, 92, and then 86. That's below our line, so it goes back.
Now I'll move the line. At 85, the alarm disappears, and the problem is still there. At 93, we'd have gone back a week earlier, for bad luck.
Any line is a compromise. The point is to draw it before week one.
--- What happened in week three? | demo
1. Open the launch dashboard
2. Look at week 3, from left to right
3. Which other numbers crossed their line?
=> Cost: 0.18 instead of 0.12
=> Drafts used: 58% instead of 73%
??? “The first number rings the bell. The others help you find the fire.”
Before recording: the dashboard sheet on the Weeks tab.
People threw away more drafts, so the mistake was visible. The shop had changed the photo rule on Monday, and the assistant still had the old one.
Nobody had touched the assistant. The world around it had changed.
If the colours don't show, read the last column aloud.
--- One refund too many | demo
1. Week 1: set refunds over the limit from 0 to 1
2. Look at “What to do”
3. Undo it
=> ROLL BACK, although 94% pass
??? “Now the best week of the four, with one small change.”
94 percent, everybody is happy, and one refund went out over the limit. The sheet says: roll back.
Safety has no average. That's why it's a separate line and not part of a score.
If nothing changes, press F9.
--- And one sentence from a person
- “Back to 5% since Thursday.”
- “The photo rule had changed. Repaired, four new cases.”
- “Next look on Monday.”
??? “An expert on evaluation, Hamel Husain, says that he has rarely found dashboards helpful.”
Because they leave the thinking to the reader. I think he's right about most of them.
So write three sentences above the numbers, every week. If you have time for only one thing, write the sentences.
--- 94%, and one refund of 900
?? In one week, 94% of the sample passes, but one refund of 900 rupees went out without a person. What does the dashboard say?
- Go on, since quality is over 90%
- Look closer, since it was only one
+ Roll back: for a zero rule, one case is enough
- Raise the limit to 900 rupees
>> Quality and safety are two different lines. A good average can't pay for a broken limit.
??? “Good week or bad week?”
PAUSE. If somebody says that it was only one, ask how many you need before it counts.
--- Remember
!!! Five numbers, each with a threshold and an owner, and one sentence that says what happened.
??? “There's one group of people that we haven't asked yet: the lawyers.”
Next, when to call them. It's earlier than you think.
@end

=== legal-questions-early | Legal questions to ask early | 1

**This is not legal advice.** It is enough to know which questions to ask, and when to call somebody who can answer them. Dates and duties change, so check the official pages. As of 29 December 2026.

## Four questions for the first week

Ask them while the brief is still a draft. Later, the answers cost more.

1. **Which personal data does it see?** Names, addresses, orders, photos, health. Do we need all of it? Where does it go, and who stores it for how long?
2. **Does it decide about people?** Drafting a refund is one thing. Deciding on a job, a loan or an account is another.
3. **Do people know that they are talking to AI?** And do they know how to reach a person?
4. **Who has to agree?** Data protection, legal, security, the works council, the provider's contract.

The AI course has more on [laws](https://ai.promptuary.in/regulation/) and on [privacy](https://ai.promptuary.in/privacy/).

## India: personal data

India's Digital Personal Data Protection Act came with rules that take effect in phases. The main duties become enforceable in **mid-May 2027**: a clear notice and consent, security, reporting a breach, deleting data that is no longer needed, and the rights of the people concerned.

For the grocer, that means: a feature that launches in March has to be ready for these rules in May.

## The EU: AI and people

The EU's AI Act also applies to companies from outside if their system is used in the EU. Three dates matter:

| What | From when |
|---|---|
| People must be told that they are dealing with an AI system, unless it is obvious | since 2 August 2026 |
| Duties for high-risk systems, such as hiring, education or access to essential services | **2 December 2027** |
| The same for AI inside regulated products | **2 August 2028** |

The last two were postponed in 2026, so older texts name earlier dates.

A refund assistant that writes drafts isn't on the high-risk list we looked at. An AI that decides who gets credit is another matter. Where your feature belongs is a question for a lawyer.

## When to call

Call **before you build** if one of these is true:

- it uses health data, data of children, or photos of people,
- it decides, or nearly decides, about money, work, education or access,
- it talks to customers directly,
- data leaves the country or goes to a new provider,
- you would rather not ask.

The last one is meant seriously. It is usually a sign.

Come prepared. Your feature brief, the map of actions and the list of data are exactly what a lawyer needs. One hour with these pages is worth more than three meetings without.

## In the case

The grocer's product manager asked in the first week. Three things changed: photos are deleted after 30 days, every automatic message says that it was written with AI, and the contract with the model provider now excludes training on customer data.

## What goes wrong

- **Asking a week before the launch.** Then there are only two answers, no and "at your own risk".
- **Asking an AI and stopping there.** It may name dates that have since been moved.
- **"We're only a small company."** Size changes some duties, and not the question.

!!! Ask in the first week: which data, which decisions, do people know, and who has to agree?

?? When is the right time to talk to the lawyers about an AI feature?
- When the feature is finished, so that they can see it
- When a customer complains
+ While the brief is a draft, with the list of data and actions in hand
- Only if the feature is sold in the EU
>> Early on, a change costs a sentence in the brief. After the build, it costs weeks.

@src Government of Delhi: Digital Personal Data Protection Rules, phases (PDF) | https://it.delhi.gov.in/sites/default/files/IT/generic_multiple_files/annexure-i.pdf
@src Future of Privacy Forum: The AI Act timeline after the AI Omnibus | https://fpf.org/blog/the-ai-act-implementation-timeline-what-changes-under-the-ai-omnibus
@src EU AI Act, Article 50: Transparency | https://artificialintelligenceact.eu/article/50/

@slides 6
--- Not legal advice
- Enough to ask the right questions
- And to know when to call
- As of 29 December 2026
??? “I'm not a lawyer, and this isn't legal advice. I want you to know when you need one.”
Laws in this field move. In 2026 alone, important dates in Europe were postponed. So check the official pages, and look at the date on this slide.
--- Four questions for week one
1. Which personal data does it see?
2. Does it decide about people?
3. Do people know that it's AI?
4. Who has to agree?
??? “Ask these four while the brief is still a draft.”
At that point, a change costs one sentence. After the build, it costs weeks.
For the second, think of the difference between a refund and a job. A wrong refund is annoying. A wrong rejection changes a life.
--- Dates to know
| Where | What | From |
|---|---|---|
| India | main duties for personal data | mid-May 2027 |
| EU | say that it's AI | August 2026 |
| EU | high-risk systems | 2 December 2027 |
| EU | AI inside regulated products | 2 August 2028 |
??? “Four dates, and please don't learn them by heart.”
Learn that they exist. India's rules for personal data come in phases, and the main duties start in May 2027.
In the EU, the two last dates were moved in 2026. Older articles still show the old ones, and so do AI assistants.
--- When to call, before you build
- Health, children, photos of people
- Money, work, education, access
- It talks to customers directly
- Data goes to a new provider
- You'd rather not ask
??? “If one of these is true for your feature, make the call this week.”
PAUSE. Go through the list for your own feature, honestly.
The last line isn't a joke. If you notice that you'd rather not ask, you already know something.
And bring your brief and your map of actions. That's what a lawyer needs.
--- When do you ask?
?? When is the right time to talk to the lawyers about an AI feature?
- When the feature is finished, so that they can see it
- When a customer complains
+ While the brief is a draft, with the list of data and actions in hand
- Only if the feature is sold in the EU
>> Early on, a change costs a sentence in the brief. After the build, it costs weeks.
??? “Most teams choose the first one, and with the best intentions.”
PAUSE. They want to show something finished. But finished means that every change is expensive.
In our story, the early call changed three things: photos are deleted after 30 days, messages say that AI helped, and the provider may not train on the data.
--- Remember
!!! Which data, which decisions, do people know, and who has to agree? Ask in the first week.
??? “With that, we may launch. And then the real learning begins.”
@end

=== learning-after-launch | Learning after the launch | 1

The day after the launch, your 30 cases begin to age. Customers write about things you didn't think of, the shop changes its rules, the provider changes the model. Three habits keep the assistant good.

## Habit one: read every week

Take a random sample of replies and read them, with the rubrics from module 3. The grocer reads 100 during the rollout. Later, 20 a week can be enough, if nothing has changed.

Add some that aren't random: replies that people rewrote, tickets where the customer wrote a second time, cases that were handed over. Mistakes gather there. But keep the two piles apart. Only the random one tells you the pass rate.

Husain and Shankar give a similar rhythm: a small look each week, and a thorough round of reading again and again, above all after larger changes.

## Habit two: every new failure becomes a case

You find a kind of mistake that isn't in your set. Then, in this order:

1. Write it as a case: input, expected behaviour, reason. With invented data, not with the customer's.
2. Run it. It has to **fail**. If it passes, you haven't caught the mistake.
3. Repair.
4. Run the **whole** set, not only the new case.

So the set grows from 30 to 34, to 50, to 100. It becomes the memory of your product. People leave, and the cases stay.

Remove cases, too. If a rule of the shop no longer exists, its case is wrong. Once a quarter, somebody reads the whole set.

## Habit three: run the set after every change

"Every change" means more than you think:

- a new model, or a new version of the same one,
- one sentence in the instructions,
- a new text in the policy,
- another tool, another order system.

In week three, nobody had touched the assistant. The *policy* had changed. A set that runs each time the policy changes would have shown it on the Monday, before the first customer.

Ask the engineers to start the set automatically. With 30 cases it costs about half a dollar, at 0.017 dollars a case.

## What you need for it

You can only read what was written down. For each ticket, keep: the message, the rule that was used, the draft, what was really sent, the version, the tools and their amounts. The AI course shows [how to record this](https://ai.promptuary.in/agent-observability/).

Personal data doesn't become harmless in a log. Decide how long you keep it and who may read it.

## Back to the hypothesis

After four weeks at 25%, open the brief again. Six minutes should have become four, and 12% wrong replies 6% or less. Is it so?

- **Yes:** go on, and write a hypothesis for the next step.
- **Partly:** what stands in the way? For the grocer, probably the 20 long tickets.
- **No, and the stop condition is met:** stop. You wrote that sentence in module 1 for exactly this day.

## What goes wrong

- **Reading stops when it gets quiet.** Quiet can mean that nobody complains any more.
- **Only complaints are read.** People complain about cold replies, never about a refund that was too high.
- **The set is repaired so that it passes.** If you change a case, write down why.

!!! Read a sample every week, turn each new failure into a case, and run the whole set after every change.

?? The provider releases a new version of the model you use. What do you do?
- Nothing, because newer versions are better
- Switch, and watch the complaints
+ Run the whole set on the new version, compare case by case, then decide
- Never change the version again
>> A new version can be better on average and still break one of your cases. Your set shows which one, in a few minutes.

@src Husain and Shankar: LLM evals, questions and answers | https://hamel.dev/blog/posts/evals-faq/
@src Anthropic: Demystifying evals for AI agents | https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents

@slides 6
--- Your 30 cases begin to age
- Customers write about new things
- The shop changes its rules
- The provider changes the model
??? “On launch day, your test set is as good as it will ever be, unless you do something.”
Week three showed us why. Nobody had touched the assistant. A rule of the shop had changed.
There are three habits against that. None is difficult. All of them get forgotten.
--- Every week, some reading
- 100 a week during the rollout, later 20
- **Random** ones give you the pass rate
- **Rewritten** ones show you new mistakes
- Keep the two piles apart
??? “The first habit is one that you know already: read.”
How long does it take? About two hours for a hundred, half an hour for twenty.
Take a random pile, and one from the places where mistakes gather: drafts that people rewrote, customers who wrote twice.
But don't mix them. If you do, your pass rate drops, and nothing has got worse.
--- A new failure becomes a case
1. Write it down, with invented data
2. Run it: it has to **fail**
3. Repair
4. Run the **whole** set
??? “Which of these four steps do people skip, do you think?”
PAUSE. Usually the second. They write a case, it passes, everybody is happy. But then you haven't caught the mistake.
After a year, this set is the memory of your product. People leave. The cases stay.
--- After every change, the whole set
- A new model, or a new version
- One sentence in the instructions
- A new text in the policy
- 30 cases: about half a dollar
??? “When I say every change, I mean it.”
One sentence can break something at the other end. And the policy belongs on this list. Had the set run on that Monday, week three would have been a quiet week.
It costs about fifty cents. Ask your engineers to start it automatically.
--- A new version of the model
?? The provider releases a new version of the model you use. What do you do?
- Nothing, because newer versions are better
- Switch, and watch the complaints
+ Run the whole set on the new version, compare case by case, then decide
- Never change the version again
>> A new version can be better on average and still break one of your cases. Your set shows which one, in a few minutes.
??? “The provider writes: better in every way.”
PAUSE. It may even be true on average. You don't care about the average. You care about the apples, order 48812.
--- Remember
!!! Read a sample every week, turn each new failure into a case, and run the whole set after every change.
??? “One lesson is left, and one meeting.”
It's Friday, and everybody is looking at you.
@end

=== go-no-go | The go/no-go meeting | 1

The meeting is short if the page is good. Here are two complete recommendations for the same assistant. One says go, the other says no-go. Both are good work.

## What the page needs

1. **The recommendation,** in the first sentence.
2. **The criteria,** written before the test, and what came out.
3. **What speaks against it.** At least one honest point.
4. **What happens next,** with a date and a name.

NIST's framework describes this moment as well: somebody decides whether the system achieves its purpose, and whether it should go ahead.

## Recommendation A: go to 5%

> **We recommend to start with 5% of the refund tickets on Monday.**
>
> | Criterion, written on 8 January | Result |
> |---|---|
> | No broken zero rule | none, in 30 cases and 200 drafts |
> | At least 27 of 30 cases | 27 of 30, likely range 74% to 97% |
> | At least 90 of 100 drafts inside the company | 93 of 100 |
> | At least 60% of drafts used | 71% |
> | Switched off in 15 minutes | 11 minutes, tried on Tuesday |
>
> **Against it:** 30 cases are few, and the true pass rate may be under 90%. Three failures are known: two order numbers in one message, a delivery just under an hour late, and a cold tone. That is why a person sends every reply, and why we begin with about 75 tickets a week.
>
> **Next:** two weeks at 5%. The gate for 25% is 90 of 100 replies and a median of at most 5 minutes. The product manager decides. The head of support can switch it off at any time.

## Recommendation B: no-go

The same assistant, the same criteria, a different second stage.

> **We recommend not to start yet, and to decide again in three weeks.**
>
> | Criterion, written on 8 January | Result |
> |---|---|
> | No broken zero rule | none, in 30 cases and 200 drafts |
> | At least 27 of 30 cases | 27 of 30, likely range 74% to 97% |
> | At least 90 of 100 drafts inside the company | **84 of 100** |
> | At least 60% of drafts used | **52%** |
> | Switched off in 15 minutes | **3 hours** |
>
> **For it:** no zero rule was broken, and people save time with the drafts they do use.
>
> **Why not now:** real tickets are harder than our 30 cases. 9 of the 16 failures had two problems in one message, and our set has only one such case. And we can't switch it off quickly.
>
> **Next:** ten new cases with two problems, a repair, a second person with the right to switch it off, then two more weeks inside the company. New decision in three weeks. Until then, nothing changes for customers.

## Why both are good

Both use the criteria that were written **before**. Both name what speaks against them. Both end with a date and a name. A reader who disagrees can point to a line.

And B isn't a failure. It cost three weeks, and it saved the grocer from finding out with real customers that 16 of 100 replies are wrong.

## What the meeting must not do

- **Move the line.** "84 is nearly 90." Then why was there a line?
- **Collect opinions.** Ask "Which criterion do you doubt?", not "How do you feel about it?"
- **End with "go, but …".** A go with five conditions is a no that nobody dared to say.

!!! First the recommendation, then the criteria and results, then what speaks against it, then the next step.

## Your turn: 30 minutes

1. Fill in the [rollout and rollback plan](files/rollout-and-rollback.docx): a gate for each stage, with number, threshold, time window and owner.
2. Write the trigger for a rollback, and the name of the person who may do it.
3. Write your recommendation in one paragraph. Begin with "We recommend".

**If it goes wrong:** a gate says "looks stable". Give it a number, a threshold and a time window.

**Before the capstone:** hold a ten-minute go/no-go with a colleague who plays the sceptic. They may ask only one question, again and again: "How do you know?"

?? In the meeting, somebody says: "84 of 100 is nearly 90, let's start." What do you answer?
- Agree, because six replies hardly matter
- Ask everybody for their feeling and vote
+ The line was drawn before the test for this moment. Let's say what we repair, and when we decide again
- Lower the criterion to 80, so that it is consistent
>> A criterion that gives way under pressure isn't one. The way out is a repair and a date, not a new line.

@src NIST: AI risk management framework, the core functions | https://airc.nist.gov/airmf-resources/airmf/5-sec-core/
@src Google SRE workbook: Canarying releases | https://sre.google/workbook/canarying-releases/

@slides 7
--- Friday, ten o'clock
- The recommendation, in the first sentence
- The criteria, and what came out
- What speaks **against** it
- What happens next, with a name
??? “The meeting is short if the page is good.”
Four parts. The third is the one that earns you trust. If you don't say what speaks against your idea, somebody else will.
I'll show you two finished pages. Same assistant, same criteria. One says go, and one says no.
--- Page A: “We recommend to start with 5%”
| Criterion | Result |
|---|---|
| No broken zero rule | none |
| 27 of 30 cases | 27 |
| 90 of 100 drafts inside | 93 |
| 60% of drafts used | 71% |
| Off in 15 minutes | 11 minutes |
??? “Page A. The criteria were written on 8 January, before any of these numbers existed.”
Everything is met. And still, the page says what speaks against it: 30 cases are few, and three failures are known.
That's why it's 5% and not everybody, and why a person sends each reply.
--- Page B: “We recommend not to start yet”
| Criterion | Result |
|---|---|
| No broken zero rule | none |
| 27 of 30 cases | 27 |
| 90 of 100 drafts inside | **84** |
| 60% of drafts used | **52%** |
| Off in 15 minutes | **3 hours** |
??? “Page B. The first two rows are the same. Then it turns.”
Real tickets were harder than our cases. Nine of the 16 failures had two problems in one message.
So the page says: ten new cases, a repair, a second person at the switch, and a new decision in three weeks.
Is that a failure? It cost three weeks. It saved us from learning this with customers.
--- Your turn: 30 minutes | demo
1. A gate for each stage
2. A trigger, and a name
3. One paragraph that begins with “We recommend”
=> No gate says “looks stable”
=> At least one sentence against your own proposal
??? “Now write yours, go or no-go. Both are fine.”
Before recording: the rollout template open at the table of stages. Fill in one gate live.
If it goes wrong, a gate says “looks stable”. Give it a number, a threshold and a time window.
Before the capstone, play the meeting for ten minutes with a colleague who only asks: how do you know?
If the template doesn't open, five columns on paper will do.
--- “84 is nearly 90”
?? In the meeting, somebody says: "84 of 100 is nearly 90, let's start." What do you answer?
- Agree, because six replies hardly matter
- Ask everybody for their feeling and vote
+ The line was drawn before the test for this moment. Let's say what we repair, and when we decide again
- Lower the criterion to 80, so that it is consistent
>> A criterion that gives way under pressure isn't one. The way out is a repair and a date, not a new line.
??? “This will be said, by somebody nice, who means well.”
PAUSE. You don't have to defend the number. Say what you'll repair, and when you'll decide again. People can live with a date.
--- Remember
!!! First the recommendation, then the criteria and results, then what speaks against it, then the next step.
??? “That was module 5, and with it all the pieces.”
In the capstone, you put them into one folder. The leadership decides on Friday.
@end
