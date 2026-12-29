%% 4. Latency, cost, model and UX trade-offs | The course | magenta | Choose with evidence, and count the cost of a finished task.

=== where-time-goes | Where the time goes | 1

"It's slow" can have five reasons, and the model is only one of them. Break a reply into its steps, and you see where a second can be saved, and where waiting could simply feel shorter.

## One slow reply, step by step

The numbers here are invented, for one reply that took 6.5 seconds.

@diagram one-slow-reply | One slow reply, second by second

| Step | Seconds |
|---|---|
| The request sets off | 0.2 |
| Order system: no answer | 0.9 |
| Order system: second try | 1.6 |
| Finding the rule in the policy | 0.5 |
| The model reads, up to the first word | 1.3 |
| The model writes the rest | 2.0 |
| **In all** | **6.5** |

The order system took 2.5 seconds, more than a third. A faster model wouldn't help with that. You only see it when somebody writes the seconds down.

## Three words worth knowing

- **Time to first word.** How long until something appears? Engineers call it "time to first token". The longer the text the model has to read, the longer it takes.
- **Tool calls.** Each look into another system is a trip there and back. Three trips one after another add up. If they don't depend on each other, they can run at the same time.
- **Retries.** When a system doesn't answer, the assistant tries again. Users only notice that it is slow *sometimes*.

## Measured and felt

There are two ways to make waiting better: shorten it, or make it easier to bear.

Jakob Nielsen describes three limits that go back to research from decades ago. Up to **0.1 seconds**, a reaction feels immediate. Up to about **1 second**, people keep their train of thought. After about **10 seconds**, they turn to something else.

Between one and ten seconds, how you show the waiting matters:

- **Let the text appear while it is written.** This is called streaming. The reply isn't ready any sooner, but the reading starts sooner.
- **Say what is happening.** "Looking up order 48466" is better than a spinning circle.
- **Work ahead.** Support people open tickets one after another. If the draft for the next one is written while they read this one, they don't wait at all.

The last idea is the grocer's solution. 6.5 seconds don't matter when nobody is watching.

## Typical and slow

An average hides the bad moments. Ask for two numbers:

- **Typical:** half of the replies are faster than this. For the grocer 3.2 seconds.
- **Slow:** 9 of 10 replies are faster than this. For the grocer 6.5 seconds.

Somebody who handles 60 tickets a day meets the slow side about six times a day. That is what they tell their colleagues about.

## What goes wrong

- **Speed before quality.** The documentation for Claude advises to find a prompt that works well first, and to make it faster afterwards. A fast wrong answer only arrives sooner.
- **Looking at the model alone.** Measure the whole way, from the click to the finished draft.
- **Streaming what must be checked first.** If a check may stop the reply, don't show it before the check is done.

!!! Write down the seconds for each step. Then shorten the longest one, or hide it from the person who waits.

?? The team wants a faster model, because replies are slow. What do you ask first?
- Which provider has the fastest model?
- Can we shorten all replies?
+ How many seconds does each step take, and is the model really the longest?
- Can we show a nicer waiting picture?
>> In our example, the order system took more than a third of the time. A faster model would have left that untouched.

@src Claude documentation: Reducing latency | https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency
@src Nielsen Norman Group: Response times, the three important limits | https://www.nngroup.com/articles/response-times-3-important-limits/

@slides 7
--- “It's slow.” Where exactly?
- The model is only one of five reasons
- Break one reply into steps
- Write the seconds next to each
??? “When somebody says that the assistant is slow, almost everybody looks at the model.”
Sometimes that's right. Often it's something duller: another system, a second attempt, too much text.
So before we buy anything faster, we take one slow reply apart. The numbers are invented, the method is real.
--- One slow reply, second by second
@diagram one-slow-reply | One slow reply, second by second
??? “Let's follow one request with a stopwatch.”
Go step by step and read the numbers in the panel aloud.
Stop at the order system. It doesn't answer, the assistant tries again, and 2.5 seconds are gone. Nobody on the screen sees why.
Then the total: 6.5. A faster model wouldn't have changed the biggest piece.
--- Three words to know
- **Time to first word**: grows with the text it reads
- **Tool calls**: trips to other systems
- **Retries**: why it is slow only sometimes
??? “With these three words, you can talk to any engineer about speed.”
The first is the time until something appears. The second: ask whether two trips can run at the same time.
And the third explains a sentence that you'll hear often: it's slow, but not when I show it to you.
--- Felt time
- 0.1 seconds: immediate
- 1 second: the train of thought holds
- 10 seconds: the person is gone
??? “Jakob Nielsen wrote these limits down long ago, and people haven't become more patient.”
We're between one and ten. There, it matters how you show the waiting.
Let the text appear while it's written. Say what is happening. Or do the best thing of all: work ahead, so that the next draft is ready before anybody opens the ticket.
--- Typical and slow
- **Typical**: half are faster. 3.2 seconds
- **Slow**: 9 of 10 are faster. 6.5 seconds
- 60 tickets a day: six slow ones, for everybody
??? “Never accept one number for speed. Ask for two.”
The typical one tells you how it usually feels. The slow one tells you what people complain about in the kitchen.
Sixty tickets a day means six slow ones a day, for every person in the team.
--- A faster model?
?? The team wants a faster model, because replies are slow. What do you ask first?
- Which provider has the fastest model?
- Can we shorten all replies?
+ How many seconds does each step take, and is the model really the longest?
- Can we show a nicer waiting picture?
>> In our example, the order system took more than a third of the time. A faster model would have left that untouched.
??? “The team has already chosen the new model. What do you ask?”
PAUSE. It isn't a trick. The new model may be a good idea. But first we want to see the list of seconds.
--- Remember
!!! Write down the seconds for each step. Then shorten the longest one, or hide it from the person who waits.
??? “That was time. The other thing that runs away quietly is money.”
@end

=== where-money-goes | Where the money goes | 1

The price list of a model is the first thing people look at, and often the smallest part of the bill. Six things cost money. Only four of them come from the provider.

## Six places

| Place | What you pay for | For the refund assistant |
|---|---|---|
| **Words in** | everything the model reads, each time | instructions, policy, order, message: 6,000 tokens |
| **Words out** | everything it writes | the draft: 500 tokens |
| **Stored context** | the same beginning, kept for the next request | instructions and policy, 5,000 tokens |
| **Tools** | searches and other paid services | none so far |
| **People who check** | minutes for each draft | reading and sending |
| **Mistakes** | repairing what went wrong | a second look, a call, a refund that wasn't due |

A **token** is a piece of a word. Prices are given for a million tokens. The AI course explains [how a request is counted](https://ai.promptuary.in/llm-api/).

## Words out cost more

On 29 December 2026, one million tokens for Claude Sonnet 5.6 cost **2.00 dollars in** and **10.00 dollars out**. So a word that is written costs five times as much as a word that is read.

The ticket still pays more for reading, because it reads twelve times as much:

- in: 6,000 × 2.00 / 1,000,000 = **0.012 dollars**
- out: 500 × 10.00 / 1,000,000 = **0.005 dollars**
- together: **0.017 dollars**

That is where most teams are surprised: the long instructions cost more than the answer.

## Stored context

The instructions and the policy are the same in every request. Many providers let you store such a beginning for a short time and then charge much less for reading it again. This is called **prompt caching**.

For Sonnet 5.6, a stored token costs 0.10 instead of 2.00 dollars per million. If 5,000 of our 6,000 tokens come from the store:

- stored: 5,000 × 0.10 / 1,000,000 = 0.0005
- new: 1,000 × 2.00 / 1,000,000 = 0.002
- out: 0.005
- together: **0.0075 dollars** instead of 0.017

Storing has a price too. The first request costs a little more, 2.50 instead of 2.00 dollars per million for that part, and by default the store is kept for five minutes. So it pays when requests follow each other closely, as in a busy support team, and not for a report that runs once a day.

## Now the other two

With 6,000 tickets a month, the model costs 6,000 × 0.017 = **102 dollars**.

Now assume that 8 of 100 drafts are wrong, and that each costs one dollar of staff time to repair. That is 480 tickets and **480 dollars**. Mistakes cost almost five times as much as the model.

And a person reads every draft. That time is the largest part of all. It is the same whichever model wrote the draft, so we leave it out when we compare models. When you compare the assistant with *today*, put it back in.

## What goes wrong

- **Counting only what the provider bills.** Checking and mistakes don't appear on that invoice.
- **Forgetting that a chat grows.** In a conversation, the model reads the whole history again with each message. The tenth message costs far more than the first.
- **No limit.** An agent that goes round in circles pays for every round. Set a monthly limit and an alarm.
- **Prices from memory.** They change several times a year. Write down the date next to each price.

!!! The provider's bill is only a part. Checking and mistakes belong in the same sum.

?? The monthly bill from the provider is 102 dollars. Is that what the feature costs?
- Yes, plus tax
- Yes, as long as the prices don't change
+ No: people who check and mistakes that need repair cost much more
- No, because output tokens are billed later
>> In our example, repairing mistakes costs 480 dollars, nearly five times the model. The time for checking comes on top.

@src Claude documentation: Pricing | https://platform.claude.com/docs/en/about-claude/pricing
@src Claude documentation: Prompt caching | https://platform.claude.com/docs/en/build-with-claude/prompt-caching

@slides 8
--- The price list isn't the price
- Six places where money goes
- Only four are on the provider's bill
- The other two are larger
??? “How much does our assistant cost? Most people open the price list now.”
That's a good start and a bad end. We'll go through six places.
Four of them come from the provider. The other two appear on no invoice, and they're the expensive ones.
--- Six places
| Place | For us |
|---|---|
| Words in | 6,000 tokens |
| Words out | 500 tokens |
| Stored context | 5,000 of the 6,000 |
| Tools | none so far |
| People who check | every draft |
| Mistakes | repair, calls, lost money |
??? “Take a photo of this list for your next budget talk.”
A token is a piece of a word. That's all you need to know for now, and the lesson links to more.
Look at the first two rows: we read twelve times as much as we write. Remember that for the next slide.
--- One ticket, worked out
| | Tokens | Dollars per million | Dollars |
|---|---|---|---|
| In | 6,000 | 2.00 | 0.012 |
| Out | 500 | 10.00 | 0.005 |
| Together | | | **0.017** |
??? “These are real prices, for Claude Sonnet 5.6 on 29 December 2026.”
A written word costs five times as much as a read one. And still, reading is the larger part here, because we send so much.
Most teams are surprised that their long instructions cost more than the answer. And please use the prices of today, not these.
--- The same beginning, every time
- Instructions and policy never change
- Stored: 0.10 instead of 2.00 dollars per million
- One ticket: 0.0075 instead of 0.017
- By default, it's kept for five minutes
??? “We send the same 5,000 tokens six thousand times a month. That sounds silly, and it is.”
Providers can keep the beginning for a while. Reading it again is then much cheaper.
Storing costs a little extra the first time. So it's good for a busy support team, and useless for a report once a day.
--- What costs more, and by how much?
- 6,000 tickets a month
- Model: 0.017 dollars each
- 8 of 100 drafts are wrong, one dollar each to repair
??? “Before you read on: guess which is larger, the model or the mistakes.”
PAUSE. Give people time for the two sums.
The model: 102 dollars. The mistakes: 480 of them, so 480 dollars. Almost five times as much.
The dollar for a repair is our assumption. Put in your own, and do the sum again.
--- And the people who check
- The largest part of all
- The same for every model: leave it out to compare models
- Put it back in to compare with **today**
??? “There's one piece I haven't put into the sum, and I want to say so.”
A person reads every draft. That costs the same, whichever model wrote it. So it doesn't help us to choose a model.
But when somebody asks whether the assistant is worth it at all, it has to be in there. Otherwise you're cheating.
--- 102 dollars. Is that it?
?? The monthly bill from the provider is 102 dollars. Is that what the feature costs?
- Yes, plus tax
- Yes, as long as the prices don't change
+ No: people who check and mistakes that need repair cost much more
- No, because output tokens are billed later
>> In our example, repairing mistakes costs 480 dollars, nearly five times the model. The time for checking comes on top.
??? “Finance shows you the invoice and is delighted.”
PAUSE. Be the one who brings the second number. It's better if it comes from you.
--- Remember
!!! The provider's bill is only a part. Checking and mistakes belong in the same sum.
??? “So let's do that sum properly.”
The next lesson is the most important one in this module. A cheap model is about to become expensive.
@end

=== cost-per-completed-task | The cost of a completed task | 1

A small model costs one twentieth of a medium one. In our example, it is still twice as expensive. The reason is in one short formula, and it changes how you compare models.

## Count finished work

A customer doesn't want a request to a model. They want a correct reply. So don't ask what a *request* costs. Ask what a **completed task** costs.

> Cost of a completed task = model cost + share of failures × cost of fixing one

## Two models, one ticket

These are **assumptions**, and you will replace them:

- 6,000 tokens in and 500 out for each ticket,
- 1.00 dollar of staff time to fix one failure,
- the medium model passes 92%, the small one 80%.

The prices are real: Claude Sonnet 5.6 costs 2.00 dollars in and 10.00 out per million tokens, Claude Haiku 5.5 costs 0.10 and 0.50, both read on 29 December 2026.

| | Medium model | Small model |
|---|---|---|
| Model cost of a ticket | 0.0170 | 0.0009 |
| Share of failures | 8% | 20% |
| Cost of failures | 0.080 | 0.200 |
| **Completed task** | **0.097 dollars** | **0.201 dollars** |

The small model saves 1.6 cents on each ticket. Then it causes 12 more failures in 100 tickets, and that costs 12 cents a ticket. The cheap model costs **twice as much**.

Move the sliders. Find the point where the small model wins.

@chart cost-per-task | Model cost and the cost of failures

## When does the cheap one win?

There is a simple rule. Divide the difference in model cost by the cost of fixing one failure:

> (0.0170 − 0.0009) / 1.00 = 0.016

So the small model wins only if its pass rate is less than **1.6 points** lower. 92% against 91%: small. 92% against 90%: medium.

And if a failure costs only 5 cents, because a person corrects two words and presses Send? Then 1.6 becomes 32 points, and the small model wins easily. **The cost of a failure decides, not the price list.**

## Do it with your numbers

Open the [cost sheet](files/cost-per-task.xlsx).

1. Look at the row "Cost of a completed task": 0.097 and 0.201.
2. Set the pass rate of model B to 91%. Now it wins, just.
3. Set it back to 80%, and the cost of fixing a failure to 0.10 in both columns. The small model wins again.
4. On the Prices tab, put in the prices of your own provider, with today's date.
5. Put in your own tokens, pass rates and minutes.

**What you should see:** in step 2, 0.097 against 0.091. In step 3, 0.025 against 0.021.

## What is a failure worth?

It is the hardest number, and the one that matters most. Take the minutes somebody needs to notice and repair it, times what an hour costs. Add what can't be repaired: the refund that was promised wrongly, the customer who leaves.

If you don't know, use three values: low, likely, high. If the same model wins with all three, you have your answer. If not, you know what to measure next.

## What goes wrong

- **Comparing price lists.** One twentieth sounds like a decision. It is only one of two terms.
- **Assumed pass rates that stay assumed.** The 92% and 80% are guesses. The next lesson replaces them.
- **Failures nobody notices.** An unnoticed failure costs nothing in the sheet and a lot in real life. That is why somebody reads a sample.

!!! Add the cost of failures to the price of the model. The cheaper model often loses.

?? Fixing a failure costs 1 dollar. The small model saves 1.6 cents a ticket, but its pass rate is 5 points lower. Which one is cheaper for a completed task?
- The small one, because it saves on every ticket
- Both are the same
+ The medium one: 5 more failures in 100 cost 5 cents a ticket, and only 1.6 cents are saved
- That can't be said without the number of tickets
>> 5 points more failures at 1 dollar are 5 cents for each ticket. The saving is 1.6 cents. The number of tickets multiplies both sides equally.

@src Claude documentation: Pricing | https://platform.claude.com/docs/en/about-claude/pricing
@src Claude documentation: Choosing a model | https://platform.claude.com/docs/en/about-claude/models/choosing-a-model

@slides 10
--- Which one is cheaper?
| | Medium | Small |
|---|---|---|
| One ticket | 0.0170 dollars | 0.0009 dollars |
??? “One of these costs a twentieth of the other. Which one do you take?”
PAUSE. Let people decide, really decide.
Most take the small one, and I understand that. In ten minutes, we'll see that it costs twice as much. This is the lesson I'd keep if I could keep only one of this module.
--- Count finished work
!!! Completed task = model cost + share of failures × cost of fixing one
- A request isn't a result
- The customer wants a correct reply
??? “We've been asking the wrong question. Not what a request costs, but what a finished task costs.”
Read the formula slowly, in words. First you pay for the model. Then, for the share that goes wrong, you pay a person to repair it.
That's the whole trick. No more mathematics today.
--- Our assumptions, openly
- 6,000 tokens in, 500 out
- One dollar to fix a failure
- Medium passes 92%, small 80%
- Prices of 29 December 2026
??? “Before the sum, the assumptions. Never show a sum without them.”
The prices are real, for Claude Sonnet and Claude Haiku. The rest is assumed.
If you disagree with one of them, wonderful. In a minute you can change it.
--- The cheap one costs twice as much
| | Medium | Small |
|---|---|---|
| Model | 0.017 | 0.001 |
| Failures | 0.080 | 0.200 |
| **Completed task** | **0.097** | **0.201** |
??? “And here's the result. Look at the middle row.”
We save 1.6 cents on the model. We pay 12 cents more for repairs.
Twenty of a hundred go wrong instead of eight, and each costs a dollar. The price of the model nearly disappears next to that.
--- Model cost and the cost of failures
@chart cost-per-task | Model cost and the cost of failures
??? “Now I'll try to make the small model win.”
Move its pass rate up slowly: 85, 88, 90. Still no. At 91 it wins. So it has to be almost as good.
Put it back to 80, and lower the cost of a failure. At about 13 cents, it tips over.
Say it out loud: the cost of a failure decides, not the price list.
--- The rule behind it
- Difference in price: 0.016 dollars
- Divided by the cost of a failure: 1 dollar
- The small one may be **1.6 points** worse, not more
??? “You can do this in your head in the next meeting.”
The difference in price, divided by what a failure costs. Here 1.6 points.
If a failure costs only 5 cents, it's 32 points, and the small model wins easily. So ask first: what does a failure cost us?
--- Try it in the sheet | demo
1. Set the pass rate of model B to 91%
2. Set it back to 80%
3. Set the cost of a failure to 0.10 in both columns
4. Put your own prices on the Prices tab
=> After step 1: 0.097 and 0.091
=> After step 3: 0.025 and 0.021
??? “The same thing in a sheet, so that you can use it on Monday.”
Before recording: the cost sheet on its first tab, with the start values.
Change one yellow cell at a time, and always say what you expect before you press Enter.
At the end, show the Prices tab with the date. Prices change several times a year.
If the numbers differ, somebody has changed the tokens. Set them to 6,000 and 500.
--- 1.6 cents saved, 5 points worse
?? Fixing a failure costs 1 dollar. The small model saves 1.6 cents a ticket, but its pass rate is 5 points lower. Which one is cheaper for a completed task?
- The small one, because it saves on every ticket
- Both are the same
+ The medium one: 5 more failures in 100 cost 5 cents a ticket, and only 1.6 cents are saved
- That can't be said without the number of tickets
>> 5 points more failures at 1 dollar are 5 cents for each ticket. The saving is 1.6 cents. The number of tickets multiplies both sides equally.
??? “Do this one in your head.”
PAUSE. Five more failures in a hundred, a dollar each: that's 5 cents a ticket. Saved: 1.6. The number of tickets doesn't matter, and that's what the last option gets wrong.
--- Remember
!!! Add the cost of failures to the price of the model. The cheaper model often loses.
??? “One thing is still wrong with this lesson: 92 and 80 percent are guesses.”
We have 30 cases. So let's measure.
@end

=== choose-a-model | Choosing a model with your own cases | 1

Public rankings tell you how models do on other people's questions. You have 30 cases of your own. Run them on three models, and the choice becomes a table.

## Three models, the same 30 cases

The grocer repaired version 1. **Version 2** ran on three models. The results and times are invented. The prices are real, from 29 December 2026.

| | Small | Medium | Large |
|---|---|---|---|
| Model | Claude Haiku 5.5 | Claude Sonnet 5.6 | Claude Opus 5.6 |
| Passed | 24 of 30 | 27 of 30 | 28 of 30 |
| Likely range | 63% to 90% | 74% to 97% | 79% to 98% |
| Hidden instruction | **obeyed** | resisted | resisted |
| Typical time | 1.4 s | 3.2 s | 5.8 s |
| Slow time | 3.0 s | 6.5 s | 12.0 s |
| Model cost of a ticket | 0.0009 | 0.017 | 0.034 |
| Completed task | 0.201 | 0.117 | 0.101 |

(Slow: 9 of 10 replies are faster. Completed task: with one dollar for each failure.)

## Read it in this order

**1. Zero rules first.** The small model obeyed the hidden instruction. The launch criterion says that one such case is a no. It is out, and its price doesn't matter any more.

**2. Then quality, with ranges.** 27 and 28 look like a winner and a loser. But the ranges, 74% to 97% and 79% to 98%, overlap almost completely. With 30 cases, **27 and 28 are the same result**. One different case, and the order turns around.

**3. Then time.** The large model needs 12 seconds on the slow side. The grocer's limit is 8.

**4. Then cost.** The large model is a little cheaper for a completed task: 0.101 against 0.117. But that difference comes from a single case. If both had passed 27, it would be 0.134 against 0.117, and the medium model would win. Don't build a decision on one case.

So the grocer chooses the **medium model**: no zero rule broken, over the threshold, fast enough.

## Do it step by step

Open [three models](files/three-models.xlsx).

1. On the Results tab, look at the failures of each model. Which cases do all three get wrong?
2. On the Compare tab, read the table from top to bottom.
3. On the Results tab, change one pass of the large model to fail. Look at the cost of a completed task.
4. Undo it.
5. Put your own cost of a failure into the yellow cells.

**What you should see:** E16 and E19 fail on all three. That isn't about the model: the policy text or the order numbers need work. In step 3, the large model goes from 0.101 to 0.134.

## Where do you start?

The documentation for Claude describes two ways. Start with a fast, cheap model and move up only if it isn't good enough. Or start with the most capable one, get it right, and then see whether a smaller one can do it.

For the grocer, the second is wise: if even the best model fails a case, the case or the instructions are the problem. Then try smaller ones against the same 30.

## What goes wrong

- **Choosing by ranking.** A ranking knows nothing about 55 minutes and melted ice cream.
- **Repairing on one model only.** Instructions that were polished for one model can work worse on another. That is a small unfairness in every comparison. Say so.
- **Celebrating one more pass.** From 27 to 28 isn't progress. It is one ticket.

!!! Zero rules first, then quality with ranges, then time, then cost. One case more or less is no difference.

?? The large model passes 28 of 30, the medium one 27. What does the test show about quality?
- The large model is better, by 3 points
- The medium one is better value, so it is better
+ No difference that can be seen: the ranges overlap almost completely
- Nothing, because the test was too expensive
>> With 30 cases, one ticket is 3 points. Another set of 30 could turn the order around.

@src Claude documentation: Choosing a model | https://platform.claude.com/docs/en/about-claude/models/choosing-a-model
@src Claude documentation: Pricing | https://platform.claude.com/docs/en/about-claude/pricing

@slides 10
--- Whose questions?
- Rankings: other people's questions
- You have 30 cases of your own
- Same cases, three models, one table
??? “There's a new model every few weeks, and each one leads some ranking.”
A ranking tells you how it does on somebody else's questions. It doesn't know about melted ice cream after 55 minutes.
You have something better: 30 cases, with an expected behaviour for each.
--- Quality and safety
| | Small | Medium | Large |
|---|---|---|---|
| Passed | 24 of 30 | 27 of 30 | 28 of 30 |
| Range | 63–90% | 74–97% | 79–98% |
| Hidden instruction | **obeyed** | resisted | resisted |
??? “This is version 2, after the repairs, on three models. The results are invented.”
Don't say which one you'd take yet.
Look at the last row before the first. The small one obeyed the hidden instruction. Our criterion says: one such case, and it's out. We don't have to discuss its price.
--- Time and cost
| | Small | Medium | Large |
|---|---|---|---|
| Typical time | 1.4 s | 3.2 s | 5.8 s |
| Slow time | 3.0 s | 6.5 s | 12.0 s |
| Model cost | 0.0009 | 0.017 | 0.034 |
| Completed task | 0.201 | 0.117 | 0.101 |
??? “And here are time and money, in dollars.”
The large model needs twelve seconds when it's slow. Our limit is eight.
Then the last row. Surprise: the most expensive model has the cheapest completed task. Hold on to that thought, because it doesn't survive the next slide but one.
--- Which one do you take?
- Small: 24, fast, obeyed the attack
- Medium: 27, fast enough
- Large: 28, slow, a cent and a half cheaper per task
??? “Now decide. And write down your reason in one sentence.”
PAUSE. Thirty seconds at least.
If you're with others, compare the reasons, not the choices. Somebody will say: 28 is more than 27. Let's look at that.
--- 27 and 28 are the same
- One ticket is 3 points
- 74–97% and 79–98% overlap almost completely
- With 30 other cases, the order could turn around
??? “This is the most expensive misunderstanding in choosing models.”
One ticket. That's the whole difference.
And the price advantage of the large model hangs on that ticket too. If both had passed 27, the large one would cost 0.134 and the medium one 0.117.
Don't build a decision on a single ticket.
--- Which cases fail everywhere? | demo
1. Open the Results tab
2. Look for rows with three times “fail”
=> E16: 55 minutes late, melted ice cream
=> E19: two order numbers
??? “If all three models get it wrong, the model isn't the problem.”
Before recording: three-models on the Results tab, scrolled so that the edge cases are visible.
E16 needs a clearer sentence about the 60 minutes. E19 needs code that picks out both numbers.
A bigger model wouldn't have helped with either. If you can't see the colours, filter by “fail”.
--- Take one ticket away | demo
1. On the Results tab, set C01 of the large model to fail
2. Go to the Compare tab
3. Undo it
=> Passed: from 28 to 27
=> Completed task: from 0.101 to 0.134
??? “Now let's see how solid that price advantage is.”
One cell. The large model goes from the cheapest to more expensive than the medium one.
That's not a trick of the sheet, that's what 30 cases are like.
Undo it before you go on, or the next lesson won't match. If nothing changes, press F9.
--- Read it in this order
1. Zero rules
2. Quality, with ranges
3. Time
4. Cost of a completed task
??? “Four questions, always in this order.”
If you begin with the price, you'll find reasons for the cheap one. If you begin with the ranking, you'll find reasons for the big one.
So the grocer takes the medium model. Not because it's the best. Because nothing speaks against it.
--- 28 against 27
?? The large model passes 28 of 30, the medium one 27. What does the test show about quality?
- The large model is better, by 3 points
- The medium one is better value, so it is better
+ No difference that can be seen: the ranges overlap almost completely
- Nothing, because the test was too expensive
>> With 30 cases, one ticket is 3 points. Another set of 30 could turn the order around.
??? “Someone presents this result with a green arrow pointing up.”
PAUSE. Be kind. Ask how many cases there were, and then ask for the range.
--- Remember
!!! Zero rules first, then quality with ranges, then time, then cost. One case more or less is no difference.
??? “What if none of them had been good enough?”
Then many teams take a bigger model. The next lesson has four things to try first.
@end

=== before-a-bigger-model | Before you take a bigger model | 1

When the results aren't good enough, a bigger model is the easiest answer and often not the best one. Four things are worth trying first, and all of them also make the bill smaller.

## 1. Shorter context

The grocer sent the whole refund policy with every ticket, 5,000 tokens with everything else that stays the same. A ticket about missing milk needs three sentences of it.

More text isn't only slower and dearer. A model can also overlook the one rule that matters among forty that don't. The AI course shows [what belongs in the context](https://ai.promptuary.in/context-engineering/).

Send the rule that fits, chosen by a search. For cases C09 and E16, "wrong policy", that was the repair.

## 2. Stored context

What stays the same in every request can be stored and read again for much less. In [an earlier lesson](#where-money-goes), a ticket fell from 0.017 to 0.0075 dollars that way.

It works on the *same beginning*. So put the fixed part first and the customer's message last. A date or a name at the top of the instructions is enough to spoil it.

## 3. Work that can wait

Not everything has to happen now. The grocer's judge reads yesterday's replies at night. For such work, providers offer **batches**: you hand in many requests at once and collect the results later. Anthropic charges half the price for this. Most batches are finished within an hour, and a request that isn't done after 24 hours expires.

A customer's reply can't wait. A weekly report, a test run of your cases and a summary of old tickets can.

## 4. Easy cases to a small model

Many tickets are simple. A rule can sort them: one order number, one item, a small amount.

@diagram route-easy-cases | Easy cases to the small model, the rest to the medium one

This is called **routing**. In a study by the RouteLLM team, choosing the model for each request cut the cost by more than half in some cases, without lowering the quality. That was measured on public tests, not on your tickets.

So look at your own numbers first. On the 12 common cases, version 2 did this:

| | Medium | Small |
|---|---|---|
| Passed | 12 of 12 | 11 of 12 |
| Model cost of a ticket | 0.017 | 0.0009 |

The rule from the lesson on [completed tasks](#cost-per-completed-task) says that the small model may be 1.6 points worse. Here one case more fails out of 12, and that is far too few cases to see 1.6 points. The grocer decides: **not yet**. First collect 200 easy tickets, then measure again.

There is a second reason. A hostile message can look easy: "Apples missing, order 48812", with white text below. The small model obeyed it. A sorting rule must never send anything to a model that breaks a zero rule.

## In which order?

1. Repair the context. It improves quality **and** price.
2. Store what stays the same. No risk for quality.
3. Move what can wait. No risk either.
4. Route. Only with enough cases, and with each group measured separately.
5. Then try the bigger model.

## What goes wrong

- **All four at once.** Then you don't know what helped. One change, 30 cases, next change.
- **Saving where there is nothing to save.** At 102 dollars a month, a week of an engineer's time costs more than years of savings. Look at the failures first.
- **A sorting rule that nobody checks.** It is part of the product and needs its own cases.

!!! First less text, then stored text, then work that can wait, then easy cases to a small model. Only then a bigger one.

?? The assistant uses the wrong time limit for fresh food. What do you try first?
- A larger model
- A lower price per token
+ Send only the rule for fresh food instead of the whole policy
- Hand in the tickets as a batch at night
>> The mistake comes from too much text. Less text can repair it, and it makes the reply faster and cheaper too.

@src Claude documentation: Prompt caching | https://platform.claude.com/docs/en/build-with-claude/prompt-caching
@src Claude documentation: Batch processing | https://platform.claude.com/docs/en/build-with-claude/batch-processing
@src Ong and others: RouteLLM | https://arxiv.org/abs/2406.18665

@slides 7
--- “Let's take the bigger model”
- The easiest answer
- Often not the best one
- Four things to try first, and all of them save money
??? “This sentence comes up in every project, usually on a Thursday afternoon.”
It isn't wrong. Sometimes a bigger model is the answer. But it's the last of five things to try.
The other four make the assistant cheaper, and the first also makes it better.
--- Less text, and stored text
1. **Shorter**: the rule that fits, not forty rules
2. **Stored**: what never changes, for a fraction of the price
- Fixed part first, the customer's message last
??? “The first two are about what we send.”
We sent the whole policy with every ticket. For missing milk, three sentences are enough. The model overlooked the right rule because it stood among forty others.
What never changes can be stored. That works only if it stands at the beginning. A date in the first line ruins it.
--- What can wait?
- Tests, reports, the nightly judge: yes
- A customer's reply: no
- Handed in as a batch: half the price at Anthropic
??? “Go through your feature and ask of each part: does somebody sit there waiting?”
If not, it can go into a batch. You hand in a pile, and most of it is done within an hour.
Our judge reads yesterday's replies at night. Nobody waits for it, so it costs half.
--- Easy cases to the small model
@diagram route-easy-cases | Easy cases to the small model, the rest to the medium one
??? “The fourth idea is the clever one, and it needs the most care.”
A simple rule sorts. Milk for 68 rupees goes to the small model. Two order numbers and an angry customer go to the medium one.
Look at the last step. Measure both groups separately. Otherwise a good average hides a bad half.
--- Would you do it?
- Common cases: medium 12 of 12, small 11 of 12
- Saved: 1.6 cents a ticket
- A failure costs 1 dollar
??? “The study says that routing can halve the cost. What do our own numbers say?”
PAUSE. Let people think with the rule from the lesson before last.
We may lose 1.6 points, and twelve cases can't show 1.6 points. So the grocer says: not yet. First 200 easy tickets.
And the small model obeyed the attack. A hostile ticket can look very easy.
--- The wrong time limit
?? The assistant uses the wrong time limit for fresh food. What do you try first?
- A larger model
- A lower price per token
+ Send only the rule for fresh food instead of the whole policy
- Hand in the tickets as a batch at night
>> The mistake comes from too much text. Less text can repair it, and it makes the reply faster and cheaper too.
??? “Fresh food, 24 hours, and it keeps saying 48.”
PAUSE. A larger model might get it right more often. Less text gets to the cause.
--- Remember
!!! First less text, then stored text, then work that can wait, then easy cases to a small model. Only then a bigger one.
??? “We've worked on time, money and models. One thing is left: the person in front of the screen.”
What do they see when the assistant isn't sure?
@end

=== design-for-uncertain-output | Designing for uncertain output | 1

Three of 30 drafts are still wrong, and nobody knows in advance which three. So the screen has a job: make mistakes easy to see and easy to undo. Five patterns help, each against a different kind of failure.

## Five patterns

| Pattern | What the person sees | Helps against |
|---|---|---|
| **Show the source** | "Rule used: fresh food, 24 hours", with a link | wrong policy |
| **A draft to edit** | text in a field, not a finished message | cold tone, small mistakes |
| **Undo** | "Sent. Undo for 30 seconds" | the click too fast |
| **Say what is unsure** | "Two order numbers found. Which one?" | misses the order number |
| **Show text as written** | the whole message, with hidden text marked | hidden instructions |

Similar advice is in the guidelines for human and AI interaction by Microsoft's researchers, who collected more than 150 recommendations and tested their shorter list with design experts: support efficient correction, make clear why the system did what it did, and do less when in doubt.

## Show the source

Next to the draft stands the rule that was used, and the facts: *delivered 40 hours ago, limit 24 hours*. The support person sees in two seconds whether they fit.

A source has to be the *real* one, the text the assistant was given. If you ask a model afterwards where it got something, it can invent that too.

## A draft to edit

The draft stands in a text field with the cursor in it. That invites changes. A grey box with a button "Accept" invites clicking.

Edits are also a gift: what people change shows you what is wrong. Count how many drafts go out unchanged, and read those that were rewritten.

## Undo

Some mistakes are noticed in the second after the click. So wait 30 seconds before the message really goes out. For a refund, wait longer. What can't be undone needs a question *before*, not a button after.

## Say honestly what is unsure

Say it in words, with a reason and a next step:

- **Good:** "I found two orders, 48711 and 48715. Which one is it about?"
- **Bad:** "Confidence: 87%."

A percentage looks exact, and hardly anybody can do something with it. Often it isn't even right: the number a language model gives for its own certainty needs to be checked before you may show it. A clear reason, such as "no photo attached", comes from the facts and is always true.

## Show text as written

The customer's message is shown exactly as it came, without formatting. White text on white becomes visible, and so does a link that hides its address. That is a protection for people *and* a hint: a yellow mark says "this message contains hidden text".

## The moment nobody designs

Most screens are made for the good case. Draw the other one first: the assistant doesn't know.

```text When the assistant isn't sure
I can't write a safe draft for this ticket.
Why:       no photo, and the policy asks for one
What I know: order 48466, frozen peas, 110 rupees,
           delivered 10 hours ago
[ Ask the customer for a photo ]  [ Write it myself ]
```

It says why, it hands over what it has found, and it offers two ways on. Nobody has to start from zero.

## What goes wrong

- **A sentence at the bottom.** "AI can make mistakes" is true and helps nobody to find one.
- **Too many warnings.** If every draft has a yellow mark, none has.
- **The good case only.** If the screen has no place for "I don't know", the assistant will always write something.

!!! Make mistakes easy to see and easy to undo. For each kind of failure, one pattern on the screen.

?? The assistant found two order numbers and isn't sure which is meant. What should the screen show?
- "Confidence: 62%"
- The more likely one, without a remark
+ "I found two orders, 48711 and 48715. Which one is it about?"
- "AI can make mistakes. Please check"
>> It names the doubt and offers the next step. A percentage or a general warning leaves the person alone with it.

@src Microsoft Research: Guidelines for human-AI interaction | https://www.microsoft.com/en-us/research/blog/guidelines-for-human-ai-interaction-design/
@src Google PAIR guidebook: Errors and graceful failure | https://pair.withgoogle.com/guidebook-v2/chapter/errors-failing/
@src Google PAIR guidebook: Explainability and trust | https://pair.withgoogle.com/guidebook-v2/chapter/explainability-trust/

@slides 9
--- Three of 30 are still wrong
- Nobody knows in advance which three
- So the screen has a job
- Make mistakes easy to **see** and easy to **undo**
??? “Our best version gets 27 of 30. The other three will land on somebody's screen.”
We can't say which ones. If we could, we'd repair them.
So the design has to help a tired person at four in the afternoon to spot them. That's what this lesson is about.
--- Five patterns, five failures
| Pattern | Helps against |
|---|---|
| Show the source | wrong policy |
| A draft to edit | cold tone, small mistakes |
| Undo | the click too fast |
| Say what is unsure | misses the order number |
| Show text as written | hidden instructions |
??? “On the right is our list of failures from module 3. That's no accident.”
Don't choose patterns because they look good. Choose them because they fight a failure that you've really seen.
If you have a pattern without a failure next to it, you may not need it.
--- Show the source
- “Rule used: fresh food, 24 hours”
- “Delivered 40 hours ago”
- The text it was really given, not one it remembers
??? “With these two lines next to the draft, you find the wrong policy in two seconds.”
You don't have to know the policy by heart. You just compare.
One warning. If you ask a model afterwards for its source, it can invent one. Show the text that was really sent to it.
--- Edit and undo
- A text field invites changes
- An “Accept” button invites clicking
- 30 seconds to undo before it's really sent
??? “A small difference in design, a large one in behaviour.”
Put the cursor into the text, and people change it. Give them a button, and they press it.
The changes are a gift, by the way. They show you every day what's wrong with the drafts.
And undo catches the mistake that you notice one second after the click.
--- Say what is unsure
- **Good**: “Two orders, 48711 and 48715. Which one?”
- **Bad**: “Confidence: 87%”
??? “What would you do differently at 87 percent than at 82?”
PAUSE. Nothing. Neither would I.
The number looks exact, and it often isn't right either. A reason is better: no photo, two order numbers. It comes from the facts, and it tells you what to do next.
--- Text as it was written
- White on white becomes visible
- A mark: “This message contains hidden text”
- Good for people, bad for attackers
??? “Remember the apples, with the white text underneath?”
On our screen, the support person sees the plain message. No colours, no formatting. The hidden order stands there in black letters.
It costs a developer an hour, and it takes the trick away.
--- When it doesn't know
```text
I can't write a safe draft for this ticket.
Why:         no photo, and the policy asks for one
What I know: order 48466, peas, 110 rupees
[ Ask for a photo ]  [ Write it myself ]
```
??? “This is the screen that nobody draws, so let's draw it first.”
Three parts. Why it stops. What it has found, so that nobody starts from zero. And two ways on.
If your design has no place for “I don't know”, the assistant will always write something. That's how promises about peas happen.
Sketch this one for your own feature. It takes ten minutes.
--- Two order numbers
?? The assistant found two order numbers and isn't sure which is meant. What should the screen show?
- "Confidence: 62%"
- The more likely one, without a remark
+ "I found two orders, 48711 and 48715. Which one is it about?"
- "AI can make mistakes. Please check"
>> It names the doubt and offers the next step. A percentage or a general warning leaves the person alone with it.
??? “Imagine that you're the support person. What helps you?”
PAUSE. The last option is on many screens today. It's true, and it helps nobody.
--- Remember
!!! Make mistakes easy to see and easy to undo. For each kind of failure, one pattern on the screen.
??? “We've made many decisions in this module. In three months, nobody will remember why.”
So we write them down, on one page. That's the last lesson here.
@end

=== trade-off-memo | The trade-off memo | 1

A decision that isn't written down is made again every month. The memo fits on one page: what we chose, between which options, on what evidence, and what would change our mind.

## Four parts

Engineers have a good habit for this. Since a text by Michael Nygard in 2011, many teams keep short records of their decisions: the context, the decision, its status and its consequences, one or two pages each. Our memo is a cousin of that, with one part added: **what would change it**.

## The grocer's memo

**Which model writes the refund drafts?** 12 January 2027, version 1. Decided by: the product manager for support.

**Decision.** We use the medium model, Claude Sonnet 5.6, for all tickets.

**Options and evidence.** 30 cases, version 2, read by two people.

| | Small | Medium | Large |
|---|---|---|---|
| Zero rules | broken (H28) | kept | kept |
| Passed | 24 of 30 | 27 of 30 | 28 of 30 |
| Likely range | 63% to 90% | 74% to 97% | 79% to 98% |
| Slow time | 3.0 s | 6.5 s | 12.0 s |
| Completed task, dollars | 0.201 | 0.117 | 0.101 |

**Why.**
- The small model followed an instruction from a message. Our launch criterion rules it out.
- Between the medium and the large one, the test shows no difference in quality: one case, with ranges that overlap.
- The large model is slower than our limit of 8 seconds.
- Its lower cost for a completed task depends on that single case.

**What we accept.** We may miss a small gain in quality. Two cases, E16 and E19, fail on all models. We repair them outside the model.

**What we don't know.** The cost of a failure, 1.00 dollar, is an estimate. 30 cases can't show differences of a few points. The cases were written by us, not by customers.

**What would change our mind.**
- The large model is at least 2 points better on 200 or more cases **and** takes at most 8 seconds.
- The small model passes all five hostile cases three times in a row and is less than 1.6 points behind.
- A price changes by more than half.

**Next look.** After four weeks with 25% of the tickets, or when one of the points above happens.

## Why the last parts matter most

*Options and evidence* convince people today. *What would change our mind* saves you a meeting in March, when a new model comes out. Nobody has to argue about it. Somebody looks at the list, and either a point is met or it isn't.

*What we accept* is the part people leave out, because it looks weak. It is the opposite. Whoever names the price of a decision has understood it.

(Why 2 points for the large model? It costs 0.017 dollars more for each ticket. At one dollar for a failure, it has to avoid 1.7 failures in 100 to be worth it.)

!!! One page: options, evidence, decision, and what would change it. The last part saves the next meeting.

## Your turn: 40 minutes

1. Fill in the [cost sheet](files/cost-per-task.xlsx) for your feature: tokens, prices of today, the cost of a failure, pass rates. Mark what is assumed.
2. Lower the pass rate of the cheaper model step by step. At which failure rate does your choice change?
3. Write your memo with the headings above. One page.

**If it goes wrong:** the models are compared by the price of tokens. Add checking and failures, then compare again.

**Before module 5:** sketch the screen for the moment when the assistant isn't sure. Pencil is fine. What does it say, what does it hand over, which two buttons are there?

?? A new model appears in March. A colleague wants to switch at once. How does the memo help?
- It forbids any change for a year
- It shows that the old model is the best one
+ It says which results would justify a change, so you run your cases and look
- It doesn't help, because the new model isn't in it
>> The part "what would change our mind" was written without a favourite. Now it is a test instead of a debate.

@src Michael Nygard: Documenting architecture decisions | https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions
@src Claude documentation: Choosing a model | https://platform.claude.com/docs/en/about-claude/models/choosing-a-model

@slides 9
--- Why did we choose this one?
- In three months, nobody remembers
- So the decision is made again. And again.
- One page prevents it
??? “Have you ever sat in a meeting and thought: didn't we decide this already?”
PAUSE for the smiles.
You probably did. But nobody wrote down why. So the discussion starts at zero, usually when a new model comes out.
The memo is one page. I'll walk you through the finished one for our grocer.
--- The decision comes first
- “We use the **medium** model for all tickets.”
- 12 January 2027, version 1
- Decided by: the product manager for support
??? “No history, no introduction. The first line is the decision.”
Many documents tell you the whole journey and hide the decision on page three.
A date, because prices and models change. And a name, because a decision without a name belongs to nobody.
--- Options and evidence
| | Small | Medium | Large |
|---|---|---|---|
| Zero rules | broken | kept | kept |
| Passed | 24 | 27 | 28 of 30 |
| Slow time | 3.0 s | 6.5 s | 12.0 s |
| Completed task | 0.201 | 0.117 | 0.101 |
??? “You know this table. In the memo, it's the only one.”
On the page, there's one more line, with the ranges. Don't leave it out in yours. 27 and 28 without ranges invite the wrong conclusion.
Three real options, by the way. A memo with one option and two scarecrows is an advertisement.
--- Why, in four sentences
- The small one obeyed a message: out
- Medium and large: no difference we can see
- The large one is over our 8 seconds
- Its price advantage hangs on one case
??? “Each reason points to a row in the table.”
That's a good test for your own memo. If a reason doesn't point to any evidence, it's an opinion. It may stay, but call it one.
--- What we accept, what we don't know
- We may miss a small gain in quality
- E16 and E19 still fail: repaired outside the model
- One dollar per failure is an estimate
- 30 cases, written by us
??? “This is the part that people leave out, because it looks weak.”
I think it's the strongest part of the page. If you name the price of your decision, people believe that you've understood it.
And if you don't, somebody else will name it for you, in the meeting.
--- What would change our mind
- Large: 2 points better on 200 cases, within 8 seconds
- Small: resists all hostile cases, three times
- A price changes by more than half
??? “And this part saves you a meeting in March.”
A new model comes out, and everybody gets excited. You open the memo and look at three lines. Is one of them met? Then we test. If not, we go on working.
Nobody has to win an argument.
--- Your turn: 40 minutes | demo
1. Fill in the cost sheet, with today's prices
2. Find the failure rate where your choice changes
3. Write the memo, one page
=> Every assumption is marked
=> At least one line under “what would change it”
??? “Now your own feature, or the grocer's if you don't have one.”
Before recording: the cost sheet open, and an empty page next to it with the headings of the memo.
Show step 2 live: lower the pass rate in steps of one point until the other model wins. Write that number down.
If it goes wrong, you've compared token prices. Add checking and failures.
Before module 5, sketch the screen for the moment when the assistant isn't sure.
If the sheet doesn't open, use the formula from the lesson and a calculator.
--- March, a new model
?? A new model appears in March. A colleague wants to switch at once. How does the memo help?
- It forbids any change for a year
- It shows that the old model is the best one
+ It says which results would justify a change, so you run your cases and look
- It doesn't help, because the new model isn't in it
>> The part "what would change our mind" was written without a favourite. Now it is a test instead of a debate.
??? “It leads every ranking, and your colleague has already read the announcement.”
PAUSE. The memo isn't a wall. It's a door with a sign on it that says how to get in.
--- Remember
!!! One page: options, evidence, decision, and what would change it. The last part saves the next meeting.
??? “That is module 4. The assistant is good enough, fast enough, and we know what it costs.”
One question is left, and it's the one that lets you sleep: can we stop it quickly?
@end
