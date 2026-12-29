%% Welcome | The course | amber | What you will build, and the case you will use.

=== what-you-will-build | What you will build | 1

At the end of this course, you hold one folder that answers a simple question: should this AI feature go live? It is called a launch pack, and you build it piece by piece.

## Five questions

A launch meeting for an AI feature always comes back to the same five questions. Each module answers one of them.

@diagram launch-pack | Five answers, one decision

| Question | Module | What you make |
|---|---|---|
| Is it worth building? | 1 | a feature brief with a value hypothesis |
| What may it do alone? | 2 | a map of actions, risks, controls and tests |
| Does it work well enough? | 3 | 30 test cases, with verdicts and rubrics |
| What does each task cost? | 4 | a cost sheet and a one-page memo |
| Can we stop it quickly? | 5 | stages, a dashboard and a rollback plan |

The capstone puts the pieces together and adds one page: your recommendation, go or no-go.

The order is not our invention alone. The risk framework of the US standards institute NIST also asks for a first go/no-go decision before building, and for a second look at whether the system reached its goals before it is used.

## Why a folder, and not a demo

A demo shows that something *can* work. A launch needs to know how often it works, what happens when it doesn't, and who notices. None of that is visible in a demo.

So each piece of the pack has the same three properties:

1. **It can be proved wrong.** "Customers will love it" can't. "Median handling time falls from 6 to 4 minutes" can.
2. **Somebody else can check it.** The numbers come with their source, and guesses are marked as guesses.
3. **It leads to a decision.** If no result could change what you do, leave the piece out.

## How the course works

Each module has short lessons and ends with an exercise called **Your turn**. Do the exercises. Reading about an evaluation set teaches you little. Writing case number 17 teaches you a lot.

- **One case runs through everything:** an invented online grocer and its refund requests. You meet it in the next lesson.
- **Then your own feature.** You can use the case for every exercise, but the course is worth more with a feature you really own.
- **Practice files.** Sheets with working formulas and templates to fill in are linked where you need them.
- **Slides.** Every lesson can also be shown as slides. Press Slides at the top.

The lessons take about five and a half hours. The exercises take longer, and that is where you learn most.

## One rule: no real customer data

Never put real tickets, names, addresses, order numbers or payment details into the practice files, or into a chat assistant that your company hasn't approved. Invent them. An invented ticket about broken eggs teaches the same as a real one, and nobody gets hurt when the file is shared.

!!! A launch pack turns "it looks good" into five answers that somebody else can check.

## What goes wrong

- **Collecting instead of deciding.** Forty pages that lead to no decision are worse than one page that does.
- **Filling the pack at the end.** The number you need from before the launch can't be measured after it.
- **Seeing a no-go as a failure.** If the evidence says stop, a clear stop is the best result that week.

?? Your demo went well, and a director asks: "Can we launch on Monday?" What is the best answer?
- Yes, because everybody saw that it works
- No, because AI is always too risky
+ Not yet: we don't know how often it fails, and what happens then
- Only if the engineers agree
>> A demo shows one good result. The five questions ask about the rest: value, limits, quality, cost, and a way to stop.

@src NIST: AI risk management framework, the core functions | https://airc.nist.gov/airmf-resources/airmf/5-sec-core/
@src Google SRE book: Reliable product launches at scale | https://sre.google/sre-book/reliable-product-launches/

@slides 4
--- One folder, one question
- Should this AI feature go live?
- Five answers that somebody else can check
- One page with your recommendation
??? “By the end of this course, you can walk into a launch meeting with a folder, not a feeling.”
This is for people who own an AI feature, or soon will. No code. You need a spreadsheet, and a feature you care about.
--- Five answers, one decision
@diagram launch-pack | Five answers, one decision
??? “A launch meeting always comes back to the same five questions.”
Step through them slowly. Each box is one module and one piece of work that you take away.
Stop at the last step. A good no-go counts as much as a good go, and we will really mean that in the capstone.
--- How the course works
- Short lessons, then an exercise: **Your turn**
- One invented case: a grocer and its refunds
- Sheets and templates to download
??? “Do the exercises, because that is where the learning happens.”
You can use our case for all of them. It gets better when you use your own feature.
--- One rule: no real customer data
!!! Invent every name, order and ticket. Never copy them from your company.
??? “There is only one strict rule in this course.”
The files get shared, and chat assistants may store what you type. An invented ticket about broken eggs teaches the same thing.
--- Can we launch on Monday?
?? Your demo went well, and a director asks: "Can we launch on Monday?" What is the best answer?
- Yes, because everybody saw that it works
- No, because AI is always too risky
+ Not yet: we don't know how often it fails, and what happens then
- Only if the engineers agree
>> A demo shows one good result. The five questions ask about the rest: value, limits, quality, cost, and a way to stop.
??? “Picture the director in the doorway, right after a good demo.”
PAUSE. Then show the answer, and point at the words “how often”.
@end

=== refund-case | The refund case | 1

An online grocer gets thousands of refund requests a month. Somebody has the idea that AI could answer them. This is the case for the whole course, and all of it is invented: the grocer, its customers and its numbers.

## The grocer

The grocer delivers food in several Indian cities. About 6,000 refund requests arrive each month: milk that is missing, eggs that are broken, orders that come late. Support people read each one, look up the order, check the policy, write a reply and start the refund.

It works, but it is slow and uneven. Half of the tickets take six minutes or less. A few take half an hour or more. And about one reply in eight is wrong: a refund that wasn't due, or one that was refused although it was.

## The rules of the shop

You will need these again and again, so here they are in full.

| Situation | Rule |
|---|---|
| Missing or wrong item | refund, if reported within 48 hours |
| Damaged fresh food | refund, if reported within 24 hours, with a photo |
| More than 60 minutes late | the delivery fee of 49 rupees back |
| Unopened packaged goods | can go back within 7 days |
| More than 500 rupees | a person decides |
| How it is paid | only to the original payment method, within 5 working days |

Health complaints, threats and repeated problems always go to a person.

## One idea, two products

"AI for refunds" can mean two very different things.

@diagram copilot-or-agent | The same ticket, as a copilot and as an agent

- **A copilot** reads the ticket and writes a draft. A support person checks it and presses Send.
- **An agent** reads the ticket, decides, moves the money and sends the reply. People see it afterwards, if at all.

The second saves more time. It can also give away money, or promise something the shop doesn't want to keep, before anybody notices.

That is not a theory. In 2024, a tribunal in Canada ordered **Air Canada** to pay a passenger 812.02 Canadian dollars in damages and fees. The chatbot on its website had described the rules for a discount wrongly. The airline argued that the chatbot was responsible for its own actions. The tribunal didn't accept that: a company answers for everything on its website, whether it comes from a page or from a chatbot.

## What happens in the case

1. The product manager writes a brief and measures today's work.
2. The same person decides which actions the assistant may take alone.
3. **Version 1** is tested on 30 cases. 22 pass, 8 fail.
4. After fixes, **version 2** is tested on three different models.
5. The rollout begins, in small stages, and something goes wrong in week three.
6. The leadership decides on a Friday, with your launch pack in front of them.

Refunds are in rupees. Prices of AI models are in US dollars, because the providers publish them that way.

## The files

Download them now, or one by one when a lesson needs them. Each sheet has an About tab that explains it.

| File | What it is for |
|---|---|
| [Ticket log](files/ticket-log.xlsx) | 200 tickets, and the baseline |
| [Backlog](files/backlog.xlsx) | six ideas and their scores |
| [Feature brief](files/feature-brief.docx) | an empty brief |
| [Autonomy and risk](files/autonomy-and-risk.xlsx) | actions, levels, controls, tests |
| [Evaluation set](files/eval-set.xlsx) | 30 cases, labels, rubrics |
| [Three models](files/three-models.xlsx) | version 2 on three models |
| [Cost per task](files/cost-per-task.xlsx) | the cost sheet |
| [Launch dashboard](files/launch-dashboard.xlsx) | four weeks of data |
| [Rollout and rollback](files/rollout-and-rollback.docx) | stages, gates, trigger |

!!! The same idea can be a copilot or an agent. Decide which one you mean before you talk about anything else.

?? The assistant tells a customer that a refund is due, and that is wrong. Who has to answer for it?
- The provider of the AI model
- Nobody, if the page says that AI can make mistakes
+ The shop, as for anything else on its website
- The customer, who should have read the policy
>> In the Air Canada case, the tribunal made no difference between a page and a chatbot. Plan as if every reply were signed by the company.

@src BBC: Airline held liable for its chatbot giving passenger bad advice | https://www.bbc.com/travel/article/20240222-air-canada-chatbot-misinformation-what-travellers-should-know
@src OWASP: Misinformation (LLM09:2025) | https://genai.owasp.org/llmrisk/llm092025-misinformation/

@slides 6
--- An online grocer and its refunds
- About 6,000 refund requests a month
- Half take six minutes or less, a few half an hour
- About one reply in eight is wrong
??? “Meet the grocer. It is invented, and so is every number about it.”
Milk is missing, eggs are broken, an order comes late. People read, look things up, write, and start the refund.
It works. But it is slow, and it is uneven. We will measure both in module 1.
--- The rules of the shop
| Situation | Rule |
|---|---|
| Missing or wrong item | within 48 hours |
| Damaged fresh food | within 24 hours, with a photo |
| Over 60 minutes late | delivery fee back: 49 rupees |
| More than 500 rupees | a person decides |
??? “You will meet these four rules in almost every lesson.”
Point at the two time limits, 48 and 24 hours. Mixing them up is one of the mistakes we will find later.
Then the last row. 500 rupees is the most important number in module 2. The page has two more rules.
--- One idea, two products
@diagram copilot-or-agent | The same ticket, as a copilot and as an agent
??? “AI for refunds can mean two very different things.”
First three steps: the copilot. It writes, a person sends.
Last three: the agent. It moves the money and tells the customer. Nobody has looked.
Ask which one people had in mind when they heard the idea. In a real team, half think of one and half of the other.
--- A real chatbot, a real bill
- Air Canada’s chatbot explained a discount wrongly
- The airline said the bot was responsible for itself
- The tribunal disagreed: 812.02 Canadian dollars
??? “This one isn't invented.”
It happened in 2024 in British Columbia. The passenger relied on what the chatbot said. The tribunal member wrote that it makes no difference whether information comes from a page or a chatbot.
The amount is small. The principle isn't.
--- What will happen in the case
1. A brief, and a measurement of today
2. Limits for each action
3. Version 1: 22 of 30 cases pass
4. Version 2, on three models
5. A rollout, and trouble in week three
??? “Here is the whole story, so that you always know where we are.”
Yes, something goes wrong in week three. That is on purpose. A plan is only worth something on a bad day.
One detail: refunds are in rupees, and prices of models in US dollars, because providers publish them like that.
--- Who has to answer for it?
?? The assistant tells a customer that a refund is due, and that is wrong. Who has to answer for it?
- The provider of the AI model
- Nobody, if the page says that AI can make mistakes
+ The shop, as for anything else on its website
- The customer, who should have read the policy
>> In the Air Canada case, the tribunal made no difference between a page and a chatbot. Plan as if every reply were signed by the company.
??? “The assistant has promised something wrong. Whose problem is it?”
PAUSE. The second option is popular: a line of small print. Don't build a product on it.
--- Remember
!!! The same idea can be a copilot or an agent. Decide which one you mean first.
??? “Before you go on, download the files.”
They are linked at the end of the lesson page. Open the ticket log and look around for a minute. Next, module 1 begins.
@end
