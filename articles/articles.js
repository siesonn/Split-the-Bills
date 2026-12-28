/* Every article on the site, newest first. The first one gets the big card.
   How to add one is in README.md. The words are the approved versions, so get a change approved before making it here. */
/* The labeled article at the top of the list. The label comes off by itself after the "until" day. For no featured article, write null. */
const FEATURED = {slug: 'christmas-morning', label: 'Our December pick', until: '2026-12-31'};
const ARTICLES = [
{
 slug: 'who-takes-care-of-you',
 gentle: true, // no calculator joke
 topic: 'On your own', picture: 'rockers', panel: 'blush',
 title: `Who takes care of you when you’re old?`,
 summary: `If you don’t have a partner or kids, people love to ask who’ll take care of you someday. Here’s what care costs, who gets to decide things if you can’t, and what you can set up now.`,
 short: [
  `Having kids doesn’t guarantee that somebody will take care of you. In one study of older parents who needed care, fewer than half had gotten any from their grown children in the past month.`,
  `Medicare doesn’t pay for most long-term care, and that surprises a lot of people. In 2025, help at home typically cost $35 an hour.`,
  `Whatever your age, pick one person who can make medical decisions if you can’t, ask them, and put it in writing. It’s usually free.`,
 ],
 body: `
Say you’re at a barbecue, and you mention that you don’t have kids, or that you aren’t planning on a husband. Somebody says, “But who’s going to take care of you when you’re old?”

It’s a rude thing to ask over a paper plate. It’s also a fair question, and one that plenty of women have asked themselves at two in the morning. So we looked up what we could.

## Kids aren’t a guarantee

The person at the barbecue is assuming that people with children are all set. Researchers looked at about 2,400 Americans 65 and older who needed help because of their health and had at least one grown child. In the past month, about 45% had gotten any care from their children. And about half of the parents in the study, whether or not their kids helped, had needed help with something and gone without it.

That doesn’t mean their kids are awful. Some live far away, some have jobs and little kids of their own, and some are 70 themselves. And plenty of grown children do a huge amount. But even people with children need a plan for getting old.

A lot of people are getting older without kids. In 2018, 15.2 million Americans who were 55 or older had no children, which is about one in six people that age. And in 2023, 31% of women 65 and older were living alone.

> Even people with children need a plan for getting old.

## How much help will you need?

Nobody can tell you, but the averages help. The federal government says that somebody turning 65 today has almost a 70% chance of needing some long-term care. That doesn’t always mean a nursing home. Long-term care includes things like help with a shower or getting dressed. About one in five people will need it for more than five years. On average, women need it for 3.7 years, which is longer than men need it.

Most of that care happens at home, and a lot of it is unpaid. The person doing it may be a wife, a husband, a daughter or a friend. If you live alone, you may have to pay for more of it, so it’s worth knowing the prices.

## What it costs

In a 2025 survey, the typical price for someone to come to your house and help was $35 an hour. Assisted living was $6,200 a month. A shared room in a nursing home was $315 a day, which is about $115,000 a year.

Medicare, the government health insurance most people get at 65, doesn’t pay for most of that. If you need medical care from nurses or therapists after a hospital stay, Medicare may cover up to 100 days in a nursing home. After the first 20 days, though, you’d pay part of the bill yourself, which is $217 a day in 2026. Medicare doesn’t pay when all you need is somebody to help you bathe, eat and get dressed.

Medicaid is a different program, for people with a low income and very little saved. It’s the main coverage for more than 60% of the people living in nursing homes. The rules are different in every state.

Those numbers are scary, and we’re not going to tell you to skip lattes until you have $115,000. If you’re in your 30s or 40s, our advice is boring. Put something in a retirement account whenever you can, even if it’s small. If you’re in your 50s, you could get a price on long-term care insurance, which helps pay for this kind of care, while you’re healthy. It’s expensive. In 2026, one insurance industry group put it at about $4,450 a year for a single woman who’s 60. Ask if the price can go up later, and talk it over with somebody who isn’t selling it.

## Who decides if you can’t

Picking someone to make your medical decisions matters at any age, because accidents happen at 35, too.

If you can’t speak for yourself and you haven’t picked anybody, state law picks for you. It usually starts with a spouse, then adult children, then your parents, then your brothers and sisters. Some states let a close friend do it, and some don’t. If you’re single, it could be your mother, who still thinks you’re allergic to strawberries. It could be a brother you haven’t talked to since 2019, while your best friend, who knows exactly what you’d want, sits in the waiting room.

You can fix that with a form. It’s called a health care proxy in some states and a medical power of attorney in others. It says who can make medical decisions for you when you can’t. The person you pick can be a friend. You don’t need a lawyer for it in most places, and hospitals, doctors’ offices and senior centers often have the form for free. In 2017, researchers reported that only about a third of adults under 65 had put any of their medical wishes in writing, with this form or a similar one.

Ask the person first. Tell them what you’d want and what you wouldn’t, give them a copy, and give your doctor one, too. Pick a backup in case your friend is on a plane.

There’s a separate paper for money, called a durable power of attorney. It lets someone pay your bills if you can’t. That person could empty your bank account, so choose very carefully, and see a lawyer for this one and for your will. Laws differ by state. If you don’t have anybody you’d trust with it, ask the lawyer about professionals who do this for a living.

## How some women are handling it

Judith Graham, a reporter for KFF Health News, talked in 2024 to people who are aging on their own. Michelle Wallace, who was 75, is divorced, has no children, and has a brother and two sisters who live far away. She joined groups for people in the same position and made two friends who are “like sisters.” She also has a deal with another friend, who lives a few blocks away, that they’ll help each other out whenever one of them needs it.

Linda Camp, who was 73, needed surgery on both eyes. A former coworker drove her, a new friend took her to the checkup, and an 81-year-old neighbor downstairs was ready to come up if she called. “All kinds of connections have value,” she said.

No one person had to do everything for Camp. Three people each took on a small part.

Some women share a house. In Denver, Susan Beese, 79, couldn’t afford a one-bedroom anymore. She rents the lower level of a house that belongs to Shirley Jennett, 89, for $800 a month, and she helps with the garden and the trash. Beese called it “a lifesaver.” About 55 organizations around the country help people find a housemate like that.

There are also groups called villages, where older neighbors pay dues and help each other with rides, light bulbs and company. When Brookings wrote about them in 2015, the dues averaged about $600 a year. And some police and sheriff’s departments will call you every day. In Sun City, Arizona, an automated call asks if you’re okay, and if you don’t pick up, they send somebody to the house.

## What you can do now

If you’re 35, fill out the health care form, name who gets your retirement account if you die, and be the friend who shows up. The friends you help now may be the ones who help you when you’re 75.

If you’re 50, look at your home. Think about the stairs, the bathtub and whether you could get to a grocery store if you couldn’t drive. See the lawyer. Ask your friends what they plan to do when they’re old. Some of them are wondering, too, even the married ones, because women tend to live longer than their husbands.

If you’re 65 or older, call the Eldercare Locator at [800-677-1116](tel:18006771116). It’s a free government service that can tell you what’s available near you. If you haven’t done the health care form yet, do that, too.

And at the next barbecue, when somebody asks who’s going to take care of you, you can say you’ve already done the paperwork. Then ask them if they have.
`,
 sources: [
  `[Journals of Gerontology, on care older parents get from their children, 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC9122660)`,
  `[US Census Bureau, on older Americans without children, 2021](https://www.census.gov/library/stories/2021/12/no-kids-no-care-childlessness-among-older-americans.html)`,
  `[Pew Research Center, on older adults who live alone, 2025](https://www.pewresearch.org/short-reads/2025/12/04/a-smaller-share-of-older-us-adults-live-alone-today-than-in-1990/)`,
  `[Administration for Community Living, how much care you’ll need](https://acl.gov/ltc/basic-needs/how-much-care-will-you-need)`,
  `[CareScout, 2025 Cost of Care Survey](https://investor.genworth.com/news-events/press-releases/detail/1054/carescout-releases-2025-cost-of-care-survey-results)`,
  `[Medicare.gov, nursing home care](https://medicare.gov/coverage/nursing-home-care)`,
  `[Medicare.gov, what a short nursing home stay costs in 2026](https://www.medicare.gov/coverage/skilled-nursing-facility-care)`,
  `[Medicare.gov, long-term care](https://medicare.gov/coverage/long-term-care.html)`,
  `[KFF, nursing homes and Medicaid](https://www.kff.org/medicaid/5-key-facts-about-nursing-facilities-and-medicaid/)`,
  `[InsuranceNewsNet, on what long-term care insurance costs in 2026](https://insurancenewsnet.com/oarticle/new-2026-study-reveals-long-term-care-insurance-costs-can-differ-by-thousands-of-dollars-among-leading-insurers)`,
  `[Merck Manual, who decides if you haven’t chosen anyone](https://www.merckmanuals.com/home/special-subjects/legal-and-ethical-issues/default-surrogate-decision-making)`,
  `[National Council on Aging, on advance directives](https://ncoa.org/article/advance-directives-what-are-they-and-when-should-you-create-one)`,
  `[NPR, on how many people fill out these papers, 2017](https://www.npr.org/sections/health-shots/2017/08/02/540669492/many-avoid-end-of-life-care-planning-study-finds)`,
  `[KFF Health News, Judith Graham on aging alone, 2024](https://montanaindependent.substack.com/p/going-it-alone-older-americans-living)`,
  `[KFF Health News, on older adults sharing homes, 2026](https://kffhealthnews.org/aging/golden-girls-home-sharing-older-adults-colorado-pennsylvania/)`,
  `[Brookings, on villages, 2015](https://www.brookings.edu/articles/how-villages-help-seniors-age-at-home/)`,
  `[WSMV, on daily check-in calls in Arizona, 2026](https://www.wsmv.com/2026/10/15/ru-ok-older-adults-living-alone-arizona-get-daily-check-in-calls/)`,
 ],
},
{
 slug: 'single-mom-dating',
 topic: 'Dating', picture: 'heel', panel: 'olive',
 title: `Why is dating so hard when you’re a single mom?`,
 summary: `Single moms who want to date have to find the time, a babysitter and somebody who likes the idea of dating a mom. Here’s what the research says, and what single mothers have said about it themselves.`,
 short: [
  `A night out can cost a single mom more than $100 before she’s bought a drink, because somebody has to watch the kids.`,
  `More than a third of single people looking for a relationship say they probably or definitely wouldn’t get into one with somebody who’s raising kids. It helps to find out early whether you’re talking to one of them.`,
  `In a study of 319 moms who were divorcing, the ones who got into a good relationship felt better than they had before. The ones in a bad relationship felt worse than the moms who stayed single.`,
 ],
 body: `
In 2026, the average babysitter in the US charged about $30 an hour for two kids. If you leave the house at six and get home at ten, that’s around $120, and you haven’t paid for parking or dinner. If you spent those four hours listening to somebody explain cryptocurrency, you’ve paid $120 for that.

More than seven million families in this country are headed by a single mother. Some of those moms are divorced or widowed, some were never married, and some decided to have a baby by themselves. Plenty of them aren’t interested in dating at all right now. This is for the ones who are, and who keep wondering why it’s so much work. The quotes are from single mothers who’ve written or spoken publicly about their lives, and one who was interviewed for a study.

## There isn’t much time

Dasha Koshkina, a divorced mom in London with a six-year-old, wrote, “If I’m lucky, I get one free evening a week.” That’s one evening for a date, a friend, the laundry or sleep.

How much time you get depends a lot on who else is around to help. If your kids spend every other weekend with their other parent, you have some nights you can plan on. If they don’t, every date starts with finding a sitter or asking your mother for another favor. Jill Inderstrodt, who left her husband when their baby was 11 weeks old, wrote in Slate that she didn’t have a night alone until her daughter was three and started sleeping over at her father’s place.

And even when you’ve got a sitter, a kid can get a fever at 5:15, and you have to cancel on somebody who may not believe you.

## Some people don’t want to date a mom

In a Pew Research Center survey published in 2020, 36% of single people who were looking for a relationship said they probably or definitely wouldn’t get into one with somebody raising kids from another relationship. For people under 40, it was 42%.

That’s their choice, and it’s better to hear it before you’ve paid a sitter. Some parents don’t mention their kids in their dating profile. In a 2023 eharmony survey done outside the US, 64% of single parents on dating sites hadn’t mentioned their kids, and the most common reason was worrying that children would be seen as baggage. But some moms who write about dating would rather have it out in the open. Katie Bingham-Smith, who has three kids, wrote, “I am always upfront.” Koshkina called her son “the fastest, most honest filter for the wrong men.”

And there are people who’ll be glad to meet you. In a study in Norway, researchers interviewed single parents who used dating apps. One mom of two, a 36-year-old they called Liv, had figured nobody would want “a tired single mother of two.” Then she joined an app. “But there were plenty!” she said.

## Single moms can get judged more than single dads

In one study that Jill Inderstrodt described in her Slate article, people read a short story about a single parent settling a fight between two kids. The story was the same for everybody, except that half of them read about Lisa and half read about Tim. They thought Lisa was the worse parent, less responsible and less moral. She’d done exactly what Tim did.

Jamilah Lemieux, the author of a book about being a Black single mother, told NPR that being one is “not a death sentence.” She also wrote that, in private, she’d “felt like a failure for becoming a single mom.” So if you feel guilty getting dressed up for a date, some of that guilt may come from how other people see single moms.

> You don’t need to grab the first person who’s fine with you having kids.

## Will dating hurt the kids?

You may have asked yourself this one already. Researchers in the US followed 316 mothers with kids in elementary school for two years after they filed for divorce. When the moms started seeing someone or broke up, it had little direct effect on how the kids behaved. The researchers didn’t know how much the kids had been told about the dating, though. And all of these moms were divorcing, so we can’t say it’s the same for everyone.

Most single parents say they’d take their time introducing the kids. In a survey of 747 of them, only about 15% said they’d involve their kids from the start of a relationship. Most wanted to wait until the relationship was serious. There isn’t a number of months that’s been proven to be right, and you know your own kids.

Be careful about what strangers can learn, too. Keep your kids’ faces, names, ages and school out of your profile and your early conversations. Most people on dating apps are there to date, but researchers who study child abuse have warned that some abusers use the apps to look for single parents. If somebody you’ve just met is very interested in your children, or in a hurry to meet them, stop seeing that person.

## Is it worth it?

It depends on who you meet. Some of the same researchers also looked at how the moms were doing. They surveyed 319 of them every month for up to two years. The ones who got into a good relationship felt better than they had before. The ones in a bad relationship felt worse than the moms who stayed single.

So you don’t need to grab the first person who’s fine with you having kids. Bingham-Smith said single mothers “have no room to settle.”

If the cost is what’s stopping you, make the first date cheaper and shorter. Have coffee on your lunch break, or talk on the phone after bedtime before you pay anybody $30 an hour. Trade babysitting with another mom, so you each get a night out. And if you’d rather spend your one free evening asleep by 8:30, that counts as a good night.
`,
 sources: [
  `[UrbanSitter, babysitting rates in 2026](https://www.urbansitter.com/babysitting-rates/)`,
  `[Federal Reserve Bank of St. Louis, one-parent families with a mother, 2026](https://fred.stlouisfed.org/series/OPFWCUMO)`,
  `[Dasha Koshkina, why dating as a single mom feels like a second job, 2026](https://dashakoshkina.substack.com/p/why-dating-as-a-single-mom-feels)`,
  `[Slate, Jill Inderstrodt on dating as a single mother, 2023](https://slate.com/human-interest/2023/04/healthy-dating-single-mother-advice.html)`,
  `[Pew Research Center, what daters say, 2020](https://www.pewresearch.org/social-trends/2020/08/20/personal-experiences-and-attitudes-of-daters/)`,
  `[eharmony, single parents on dating profiles, 2023](https://eharmony.co.uk/labs/dating-for-single-parents)`,
  `[Scary Mommy, Katie Bingham-Smith on dating as a single mother](https://www.scarymommy.com/dating-single-mother)`,
  `[Social Sciences, single parents in Norway on dating apps, 2026](https://www.mdpi.com/2076-0760/15/7/471)`,
  `[NPR, Jamilah Lemieux on being a Black single mother, 2026](https://www.npr.org/2026/03/10/nx-s1-5742752/my-family-is-enough-jamilah-lemieux-on-being-a-black-single-mother)`,
  `[Journal of Child and Family Studies, mothers’ dating and children’s behavior](https://pmc.ncbi.nlm.nih.gov/articles/PMC11620120)`,
  `[PsyPost, how single parents date, 2016](https://www.psypost.org/study-reveals-dating-behaviors-single-parents-united-states/)`,
  `[RAINN, safer dating online and in person](https://rainn.org/2025/06/16/tips-for-safer-dating-online-and-in-person/)`,
  `[Malwarebytes, on the Childlight report about dating apps, 2025](https://www.malwarebytes.com/blog/news/2025/04/child-predators-are-lurking-on-dating-apps-warns-report)`,
  `[Journal of Marriage and Family, dating and mothers’ well-being after divorce](https://pmc.ncbi.nlm.nih.gov/articles/PMC5061053)`,
 ],
},
{
 slug: 'only-paycheck',
 gentle: true, // no calculator joke
 topic: 'Money', picture: 'box', panel: 'blush',
 title: `What happens when your only paycheck stops?`,
 summary: `When you live on one paycheck and lose your job, all of your pay stops. Here’s what to do first, how much unemployment pays, and how to get a little ready ahead of time.`,
 short: [
  `File for unemployment the same week you lose your job. It usually won’t cover all your bills, and waiting to file can cost you money.`,
  `If you had health insurance through work, you generally have 60 days after it ends to sign up for a new plan.`,
  `A lot of people don’t have three months of savings. Even a small amount helps, and so does deciding now which friend or relative you’d call first.`,
 ],
 body: `
It’s a Tuesday, and there’s a meeting on your calendar that wasn’t there yesterday, with your manager and somebody from HR. Twenty minutes later you’ve been laid off, and you’re sitting in your car with a folder of paperwork in your lap, trying to remember what day the rent comes out.

Losing a job is awful for anybody. A lot of couples need both of their paychecks, and they’d be in trouble, too. But when a couple loses one of two paychecks, there’s still some money coming in. When you live on one income and that income stops, there’s no other paycheck, and the rent is still due.

## The first week

File for unemployment right away, in the state where you worked. In many places you’re paid starting from the week you file, not the week you lost your job, so a week spent feeling terrible on the couch can be a week you don’t get paid for. Feel terrible on the couch after you’ve filed. The first payment often takes two or three weeks to show up.

You can generally get unemployment if you were laid off. If you quit, or you were fired for something you did wrong, it’s harder. When you’re not sure, apply anyway and let the state decide.

If your company hands you an agreement to sign in exchange for severance pay, take it home and read it. You don’t have to sign it in the room. If you’re 40 or older and the agreement asks you to give up your right to bring an age discrimination claim, federal law gives you at least 21 days to think it over.

## What unemployment pays

In the middle of 2026, the average payment in the US was about $491 a week, which works out to a little over $2,100 a month before taxes. Yes, they tax it. That’s only an average. Yours depends on what you earned and which state you worked in, so it could be a lot lower or higher. Most states pay for up to 26 weeks, but 17 stop sooner, and some stop at 12.

Not everybody who’s out of work gets unemployment. In the middle of 2026, only about one in four unemployed people were collecting it. Some had already used up their weeks, some didn’t qualify, and some were put off by how complicated applying is. You should still apply. If you’re turned down, you can appeal, and the letter that turns you down usually gives the deadline.

> When you live on one income and that income stops, there’s no other paycheck, and the rent is still due.

## Your health insurance

Health insurance comes with a deadline, and it’s an easy one to miss in a month like this. If your insurance came through your job, you may be able to keep the same plan for a while through something called COBRA, but you have to pay your share and your employer’s share, too. In 2026, the average job-based plan covering one person cost $9,804 a year, and the worker paid about $1,672 of that. So you could go from paying around $140 a month to paying over $800, in the same month that you stopped getting paid.

Check [healthcare.gov](https://www.healthcare.gov/) before you sign up for COBRA. Losing your coverage lets you sign up for a new plan outside the usual season, and you have 60 days from the day your old coverage ends to do it. The price depends on what you expect to earn for the year, and the same application will tell you if you qualify for Medicaid. Some married people can join a spouse’s plan instead. If you don’t have a spouse’s plan to join, that 60-day deadline matters even more, so put the last day on your calendar.

## Which bills to call about

Call before you miss a payment, because you’ll have more choices then. Start with your rent or your mortgage. If you rent, ask your landlord about a payment plan and look up rent help where you live. If you have a mortgage, call the company you pay it to and ask what they offer for people who’ve lost a job. A housing counselor approved by the government can help with either one, usually for free or close to it.

Then call about the car, the credit cards and the student loans. Turn off automatic payments that could empty your account, and pay those by hand for a while. For food, utilities and anything else, you can call [211](tel:211), which connects you with help near you.

It’s a horrible afternoon of phone calls, and nobody’s in the next room to make half of them. If you have a friend who’s good on the phone, ask her to come sit with you.

## How long it might take

In November 2026, half of the people looking for work had been at it for about 12 weeks or longer, and more than a quarter had been looking for 27 weeks or longer. Those people were still looking, so the numbers can’t tell you how long your own search will take. But they’re a good reason to call about your bills in the first week and not wait until the third month.

## If it hasn’t happened yet

You’ve heard that you’re supposed to have three to six months of expenses saved. In a 2025 survey by the Federal Reserve, 55% of adults had three months set aside for an emergency, and 30% said they couldn’t cover three months even by borrowing or selling something. In a different survey from late 2023, 51% of people who weren’t married or living with a partner were worried about covering even one month if they lost their main income, compared with 35% of people who were married or living with a partner.

It’s harder to save when one person is paying for the whole apartment. Think of the last time something went wrong, like a flat tire and a tow, and what it cost you. Try to save that much first, a little at a time.

Some of the ways to get ready are free. Write down what you’d need each month if you paid for only the rent, food, the lights, your phone and getting around. You may not like the number, but it helps to know it. Save copies of your pay stubs and your benefits paperwork somewhere that isn’t your work computer, because you may be locked out of that computer the day you’re laid off. And decide now who you’d call first, because you probably won’t feel like thinking about it when you’re sitting in your car with that folder.

Then find out what would happen if you got too sick or hurt to work. Disability insurance pays part of your income when that happens. In 2026, only 44% of workers at private companies could get short-term coverage through their job, so look in your benefits and see if you have it. If you don’t, you can look into buying your own while you’re well, though it can be expensive and some health problems may not be covered. Social Security has disability benefits as well, but there’s generally a wait of five full months, and the problem has to be serious enough to keep you from working for a year or more. A broken leg that heals in a few months wouldn’t count.

## If it happened today

There are three things to do before you go to bed. File for unemployment, find out what day your health insurance ends, and call somebody you trust and tell them what happened. The rest can wait until tomorrow morning.
`,
 sources: [
  `[Consumer Financial Protection Bureau, what to do after losing a job](https://www.consumerfinance.gov/consumer-tools/unexpected-job-loss)`,
  `[Money Crashers, job loss deadlines](https://www.moneycrashers.com/job-loss-deadlines-first/)`,
  `[US Equal Employment Opportunity Commission, on severance agreements](https://www.eeoc.gov/node/130190)`,
  `[Center on Budget and Policy Priorities, how many weeks unemployment lasts](https://www.cbpp.org/research/economy/how-many-weeks-of-unemployment-compensation-are-available)`,
  `[US Department of Labor, unemployment insurance data, third quarter of 2026](https://oui.doleta.gov/unemploy/data_summary/SummaryTables.pdf)`,
  `[Marketplace, on who collects unemployment, November 2026](https://www.marketplace.org/story/2026/11/11/do-jobless-claims-paint-an-accurate-picture-of-the-labor-market)`,
  `[HealthCare.gov, if you lose insurance through your job](https://www.healthcare.gov/have-job-based-coverage/if-you-lose-job-based-coverage/)`,
  `[KFF, 2026 Employer Health Benefits Survey](https://www.kff.org/health-costs/2026-employer-health-benefits-survey/)`,
  `[Federal Reserve Bank of St. Louis, how long people are unemployed, November 2026](https://fred.stlouisfed.org/release/tables?eid=3142&rid=50)`,
  `[US Bureau of Labor Statistics, employee benefits, March 2026](https://www.bls.gov/news.release/ebs2.nr0.htm)`,
  `[Congressional Research Service, Social Security disability insurance](https://www.everycrsreport.com/reports/IF10506.html)`,
  `[Federal Reserve, savings in 2025](https://www.federalreserve.gov/publications/2026-economic-well-being-of-us-households-in-2025-savings-investments.htm)`,
  `[Bankrate, on singles and emergency savings](https://bankrate.com/banking/singles-struggling-to-save-for-emergency-fund)`,
 ],
},
{
 slug: 'start-over-after-divorce',
 gentle: true, // no calculator joke
 topic: 'On your own', picture: 'house', panel: 'olive',
 title: `How do you start over after a divorce?`,
 summary: `The first year on your own after a marriage ends can be lonely, expensive and full of paperwork. Here’s what usually happens, what to take care of first, and what gets better.`,
 short: [
  `Money usually drops after a divorce, and it usually drops more for women. It helps to work out early what you’ll be living on.`,
  `Divorce papers don’t take your name off a shared credit card or loan, and they may not change who gets your life insurance. You have to make those changes yourself.`,
  `In one large study, women’s happiness fell sharply when they separated and was back to where it had been in about three to four years.`,
 ],
 body: `
When the writer Laura Wheatman Hill got divorced in 2020, she bought a house in Portland, Oregon, and lived alone for the first time in her life. The first night and the first weekend without her kids had, in her words, “many tears, little sleep.” A few years later she wrote about that same house and said, “I feel at peace.”

There were years between the crying and the peace, and people tend to skip those years when they promise you’ll be fine. You probably will be. In the meantime, everything around the house is your job, including remembering which day the trash goes out.

## The money is going to look different

Researchers at the University of Michigan followed baby boomers for decades and found that women’s family income fell by almost half after a divorce. Men’s fell too, by a lot less. For people who divorced after 50, another study found that women’s standard of living dropped 45%, and men’s dropped 21%.

You’re now paying for a whole home on one income, and if you earned less or worked fewer hours while you were married, it may be a small one.

So before you decide whether you can keep the house, add up what it costs to live there for a month by yourself, including the repairs. People often want to hold on to the house because everything else is changing, which makes sense, but you still have to be able to pay for it every month.

## The paperwork to do first

Start with anything that has both of your names on it. A divorce decree can say your ex has to pay the credit card, but the bank didn’t sign your divorce decree. As long as your name is on the account, a debt collector can come to you. Pay off and close shared cards if you can, and ask the lender what it would take to get your name off a loan.

If your health insurance came through your ex’s job, you can lose it when the divorce is final. You may be able to stay on the same plan for up to 36 months through COBRA, but the plan has to be told about the divorce, and the deadline can be as short as 60 days. Don’t assume your ex did it. Call and check. With COBRA, you’d pay the full price yourself, so compare it with a plan of your own on [healthcare.gov](https://www.healthcare.gov/). Losing your ex’s insurance lets you sign up there, but that has a 60-day deadline, too.

Then look at the places where you once wrote down your spouse’s name, like your will, your life insurance, your retirement account and the emergency contact at your doctor’s office. Check your divorce papers first, in case you agreed to keep any of them the same, and change the rest. Ask at work to update your tax withholding form, too, because you may be filing as single now.

If you were married for at least 10 years, keep a copy of your marriage certificate and your divorce papers. Once you’re 62, if you haven’t remarried, you may be able to collect Social Security based on your ex’s work if it’s more than you’d get from your own. If you’ve been divorced for at least two years, you can apply even if your ex hasn’t.

> A divorce decree can say your ex has to pay the credit card, but the bank didn’t sign your divorce decree.

## You may lose some friends, too

Couples have couple friends, and some of them won’t know what to do with you now. A small study in the Netherlands followed 104 people for 12 years after they divorced. Most of them lost people from their circle soon after, and about half never made up for all of those losses.

That’s sad, but it’s worth knowing how common it is, so you don’t decide you did something wrong when a friend goes quiet. It’s also a good reason to call the friends who are yours. Pick one, tell her which evenings are the hardest, and ask if she’d come over for one. People want to help and usually have no idea what to do, so give them a day and a time.

## Living in a quiet house

If you went from your parents’ house to roommates to a marriage, you may never have lived alone. If you have kids, it may only be quiet on the nights they’re gone, and those can be the strange ones. You might not know what you like for dinner when nobody else gets a vote. The first few weeks, dinner may be cereal, and that’s fine.

It can help to change something about the place, even if it’s only which side of the bed you sleep on. Learn where the water shuts off before you need to know. Find one neighbor you could text. Laura Wheatman Hill, the writer with the house in Portland, broke her weed wacker trying to reload it, and a neighbor showed her how to do it with the next one.

## Do you have to date?

No, and you don’t have to get married again, either. In a Pew Research Center report from 2014, 54% of divorced or widowed women said they didn’t want to marry again, compared with 30% of divorced or widowed men. Some women finish a marriage and find out they like having the remote to themselves.

But plenty of people do hope to meet somebody, and there’s nothing foolish about wanting that again. If you haven’t been on a first date since 1995, dating has changed a lot, and you’ll probably feel ridiculous for a while. The writer Amy Brown, who was deciding whether to date again after 35 years, put it this way: “Dating in 2024 is worlds away from 1988.”

Nobody can tell you the right number of months to wait. A decent sign, in our opinion, is that you’re curious about the person across the table and you aren’t only hoping they’ll make the house less quiet.

## Does it get better?

On average, it seems to. A study in Australia looked at 1,462 women who had separated. Their satisfaction with life dropped sharply around the separation, and it was back to where it had been in about three to four years. That’s an average, so yours could be faster or slower, and it doesn’t mean you’ll be miserable until then.

Three or four years is longer than your friends are likely to tell you. But if it’s been eight months and you’re still crying in the car, you aren’t behind. If you’re feeling worse as the months go by instead of better, tell your doctor or a counselor.

This week, pick one account that still has both your names on it and ask what it takes to change that. Then call one friend.
`,
 sources: [
  `[Apartment Therapy, Laura Wheatman Hill on living alone after divorce](https://www.apartmenttherapy.com/marriage-ended-life-lessons-37541071)`,
  `[University of Michigan, what divorce does to women’s and men’s income](https://psc.isr.umich.edu/news/research-shows-economic-consequences-of-divorce-in-the-us-vary-by-gender-race-and-ethnicity/)`,
  `[Journals of Gerontology, the economic cost of divorce after 50](https://pmc.ncbi.nlm.nih.gov/articles/PMC8599059/)`,
  `[Consumer Financial Protection Bureau, debt after a divorce](https://www.consumerfinance.gov/ask-cfpb/i-am-divorced-and-getting-calls-about-a-debt-that-is-no-longer-my-responsibility-under-the-divorce-decree-or-property-settlement-agreement-can-a-debt-collector-try-to-collect-this-debt-from-me-en-1413)`,
  `[US Department of Labor, a guide to COBRA](https://www.dol.gov/agencies/ebsa/about-ebsa/our-activities/resource-center/publications/workers-guide-health-benefits-cobra)`,
  `[California Courts, what to do after your divorce is final](https://selfhelp.courts.ca.gov/divorce/after-divorce-is-final)`,
  `[Social Security Administration, benefits for divorced spouses](https://www.ssa.gov/blog/en/posts/2026-10-27.html)`,
  `[Vrije Universiteit Amsterdam, friends and family after divorce](https://research.vu.nl/en/publications/network-dynamics-in-the-long-term-period-after-divorce/)`,
  `[Pew Research Center, who wants to remarry, 2014](https://www.pewresearch.org/social-trends/2014/11/14/four-in-ten-couples-are-saying-i-do-again/)`,
  `[Amy Brown, on dating again after 35 years](https://amybrown.substack.com/p/do-i-want-to-date-again-after-35)`,
  `[Journal of Happiness Studies, life satisfaction after separation](https://link.springer.com/article/10.1007/s10902-024-00853-5)`,
 ],
},
{
 slug: 'ceiling-fan',
 topic: 'On your own', picture: 'fan', panel: 'blush',
 title: `Why is that ceiling fan still on your wish list?`,
 summary: `If you can’t put it up yourself, you have to pay somebody, trust a stranger or go without. A lot of women quietly go without.`,
 short: [
  `When you live alone and can’t do a home project yourself, you can pay someone, try it anyway or skip it. Skipping it is free, so a lot of things never get bought.`,
  `Men aren’t born knowing how to put up a shelf. Somebody usually showed them, and boys may get more chances to learn.`,
  `Feeling uneasy about being home alone with a repairman you’ve never met is reasonable, and there are ways to make it easier.`,
 ],
 body: `
You find a ceiling fan online that you love. It’s on sale, and your bedroom is hot from May to September. You put it in your cart, and then you think about how it would get from the box to the ceiling, so you move it to your wish list and close the tab.

Maybe you’re pretty handy, and you put your own dresser together. Maybe you don’t own a drill. Either way, a ceiling fan has wires, and it weighs a lot, and it goes over the bed. So you buy a floor fan instead.

## Don’t men just know how to do this?

It can look that way. Somebody’s husband disappears into the garage and comes back with the right drill bit, and nobody remembers him ever taking a class.

He probably did get lessons, though. They just looked like holding the flashlight for his dad. When researchers in New Zealand interviewed 30 homeowners about their projects, it was mostly the men who’d been expected to learn from their fathers. The women often learned from a parent, too, but they’d had fewer chances. It’s a small study, but it fits with a 2025 survey of about 1,000 American parents by a home warranty company, where 17% admitted that they teach their sons more about home repair than they teach their daughters.

Plenty of men can’t hang a ceiling fan, either, and most of them aren’t fixing things every day. On an average day in 2025, about 3.5% of men in the US did any repairs, decorating or upkeep inside their homes. For women it was about 2.5%.

What a woman with a partner often has is a second person in the house. Say they want to hang a heavy mirror. Maybe he knows how, or she does and he holds it while she marks the wall, or they look it up and argue about it. And if they have to hire someone, there may be two paychecks to cover it and another person at home when the doorbell rings.

## What it costs to have somebody do it

Small jobs can cost a surprising amount, because you’re paying for someone to show up as well as for the work. One national price guide says many handymen have a minimum charge of $75 to $200. The same guide puts swapping a light fixture at $65 to $175, and putting up shelves at $150 to $500.

For a ceiling fan, the labor usually runs $100 to $300 if there’s already one there to replace. If there’s never been a fan in that spot, you may need new wiring, and then the whole thing can cost $400 to $1,000, including the fan. So a fan that was $120 on sale can end up costing you several times that.

> The fan was on sale. Getting it onto the ceiling wasn’t.

## Letting a stranger in

Then there’s the part that isn’t about money. You’re home by yourself, and a man you’ve never met is coming over. He’ll see your bedroom and how your place is laid out, and he may figure out that nobody else lives there. He’s almost certainly there to hang the fan and get to his next job. You still might text a friend his name and the time he’s supposed to leave.

A home builder surveyed about 900 women in 2023. Of the ones who’d worked with contractors, 27% said they aren’t comfortable being home alone with one, and 30% had asked somebody to be there while the work got done. We don’t know how often something bad really happens, because we didn’t find solid numbers. Most people who do this work are just doing their jobs, and it’s also true that women have been hurt by someone they let in to fix something. So it makes sense if you don’t relax until he’s gone.

Now you’re paying for the job, and you may be using up a favor as well, because you’re asking a friend to come sit on your couch while a man drills into the ceiling.

## Or you could try it yourself

Sometimes this goes great. You watch a video three times, borrow a level, and the shelf goes up straight, and you make everybody who comes over look at it.

Other times you end up with a big hole in the wall where the shelf was supposed to go. In a survey of 1,000 homeowners by Angi, a company that makes money when you hire a pro, 78% said they’d had at least one home project go wrong. About half of those mistakes needed a professional to fix, and the average repair came to $1,171. That’s men and women, with partners and without. But when you live alone, the bill for the mistake is all yours, and so is the hole.

Some jobs aren’t worth guessing at. If it involves wiring and you haven’t been trained, hire an electrician. A ceiling fan also has to hang from a special electrical box in the ceiling that’s made to hold its weight, and the box that’s holding up your light now may not be strong enough.

## So it stays on the list

We looked for a study that counted how many single women want something done at home and don’t do it, and we couldn’t find one. That surprised us, because single women own a lot of homes. In 2022 it was around 20 million, which was more than single men owned.

We’d bet the number is high. It’s also easy to miss, because nobody can see the fan you didn’t buy. People who come over don’t know that the mirror has been leaning on the wall for two years because it’s too heavy to hang, or that you bought a lamp because you had no way to put up the light you wanted over the table. It can look like you haven’t gotten around to decorating. What really happened is that you thought about the money, and the stranger, and the chance of wrecking the wall, and decided you could live without it.

One mirror on the floor isn’t a tragedy. But when so many nice things take a second person to put up, you can end up going without things you wanted, even when you could afford to buy them.

## Getting something off the list

If you rent, start with your landlord, because some of this may be their job and you may need permission for the rest.

Write down every little job you’ve been putting off, and have them all done in one visit. If there’s a $150 minimum, you’ll get more for it with a few small jobs than with one curtain rod. Ask for the price of the whole list before anybody comes over.

Look up the going price before you call a handyman or a repair company, and say that’s about what you expect to pay. In one study, callers asked repair shops for a price on the same car repair. Women who said they had no idea what it should cost were quoted about $20 more than men who said the same thing. When callers named a price they expected to pay, the difference between men and women went away. That was cars, so we can’t promise it works for curtain rods, but it’s a free thing to try.

Ask the women you know who they use. If a friend has hired somebody and liked their work, we’d trust that more than a hundred online reviews. You can also look for a handywoman, and some repair companies are run by women. If you find someone through a website or an app, ask the site whether the person who’s coming to your house has had a background check. Some sites only check the owner of the repair company, and not the worker they send.

For bigger jobs, look up the contractor’s license with your state or county, ask for proof of insurance, get the price in writing, and don’t pay for the whole job up front.

If you’d rather not be alone, trade with a friend, so you sit at her place when she has work done and she sits at yours. If nobody can come, get the worker’s full name ahead of time, tell a friend when he’s coming and call her while he’s there. Keep your phone on you.

You don’t have to tell the worker you live alone, and if he makes you uncomfortable you can say something’s come up and ask him to leave. You don’t need to have a good reason. If you feel like you’re in danger, get out and call 911.

And if you want to learn, start with something that has no wires in it, like a shelf or a curtain rod. Some towns have a tool library, where you can borrow a drill the way you’d borrow a book, and there are repair classes for women in places like Chicago and Baltimore.

Then go back and look at the fan. You may still decide it isn’t worth it, and the floor fan will be fine. But you wanted a cooler bedroom, and that’s a perfectly good thing to spend your own money on.
`,
 sources: [
  `[Rosie Cox, men, women and home improvement in New Zealand, 2015](https://www.researchgate.net/publication/276124029_Materials_skills_and_gender_identities_men_women_and_home_improvement_practices_in_New_Zealand)`,
  `[Frontdoor, survey of parents on teaching kids home repair, July 2025](https://www.frontdoor.com/blog/lifestyle/survey-how-parents-teach-their-kids-diy-in-a-digital-age)`,
  `[US Bureau of Labor Statistics, household activities by sex, 2025](https://www.bls.gov/charts/american-time-use/activity-by-hldp.htm)`,
  `[HomeGuide, handyman prices](https://homeguide.com/costs/handyman-prices)`,
  `[HomeGuide, ceiling fan installation cost, January 2026](https://homeguide.com/costs/ceiling-fan-installation-cost)`,
  `[Lombardo Homes, women and home improvement, 2023](https://lombardohomes.com/women-and-diy-2023)`,
  `[Angi, Home Oops Report, 2026](https://www.angi.com/articles/americas-home-oops-report.htm)`,
  `[Hunter Fan, what a ceiling fan rated box is](https://support.hunterfan.com/hc/en-us/articles/360042381353-What-is-a-ceiling-fan-rated-electrical-box-)`,
  `[Pew Research Center, homes owned by single women and men, June 2023](https://www.pewresearch.org/short-reads/2023/06/12/single-women-own-more-homes-than-single-men-in-the-us-but-that-edge-is-narrowing/)`,
  `[Harvard Business School, on what women are quoted for car repairs](https://hbswk.hbs.edu/item/for-women-especially-it-pays-to-know-what-car-repairs-should-cost)`,
  `[USA Today, on service workers who hurt customers at home, July 2022](https://ca.news.yahoo.com/house-calls-turn-deadly-cable-090134650.html)`,
  `[WTHR, on background checks by home service websites](https://www.wthr.com/article/news/investigations/13-investigates/what-to-know-online-services-refer-home-contractors-angi-homeadvisor-background-check-felon-certified/531-4beab2c1-4fcd-4161-868d-7a2a65cc8e5e)`,
  `[Angi, on who its background checks cover](https://www.angi.com/faq/what-does-background-check-cover/)`,
  `[Federal Trade Commission, how to avoid a home improvement scam](https://consumer.ftc.gov/how-avoid-home-improvement-scam)`,
  `[Dwell, on repair workshops led by women, July 2026](https://www.dwell.com/article/women-led-repair-workshops-387296fa)`,
  `[Scripps News, on tool libraries](https://www.scrippsnews.com/life/money/mastering-your-money/tool-libraries-are-filling-an-important-need-in-communities-across-the-us)`,
 ],
},
{
 slug: 'man-or-bear',
 gentle: true, // no calculator joke
 note: `This article talks about sexual assault and violence. Support is listed at the end.`,
 topic: 'Dating', picture: 'bear', panel: 'olive',
 title: `Man or bear? Let’s actually talk about it.`,
 summary: `Why so many women picked the bear, what the numbers say, and what the question gets wrong.`,
 short: [
  `Asked if they’d rather run into a strange man or a bear in the woods, a lot of women pick the bear, because they can’t tell by looking which men are dangerous.`,
  `The danger to women is real, but it usually comes from somebody they know, and the question only asks about a stranger.`,
  `Most men aren’t the problem, and a man who speaks up when his friend is out of line can help.`,
 ],
 body: `
In April 2024, a TikTok account posted a video of women being asked which they’d rather run into if they were alone in the woods, a man they didn’t know or a bear. Nearly all of them said the bear. “Bear,” one of them answered. “Man is scary.”

The video took off, and people argued about it for weeks. A lot of women said, “Well, obviously.” A lot of men were insulted, and you can see why, because it isn’t fun to come in second to an animal that eats out of dumpsters.

## Most women didn’t pick the bear

The women in that video weren’t typical. When the polling company YouGov asked people in Britain the same question a few weeks later, 42% of women picked the man, 31% picked the bear, and the rest didn’t pick either one. In the US, 31% of women went with the bear, too.

That’s still nearly a third of women, and among British women under 30 it was more than half. Then YouGov changed the stranger in the woods to a woman, and only 9% of British women wanted the bear. So what worried most of the women who picked the bear was that the stranger was a man.

## Would you really be safer with the bear?

Nobody can tell you. You’ve walked past thousands of men you didn’t know, and nearly all of them just kept walking. You’ve probably never walked past a bear, so there’s no fair way to compare the two.

We don’t think many women were working out the odds, anyway. They were telling people what they’re afraid of, and some of it was about how people treat a woman after she’s been attacked. “No one’s gonna ask me if I led the bear on,” one woman wrote online. Another said that if a bear attacked her and she lived, everybody would believe her.

## What women are afraid of

When Gallup asked American adults in 2023 whether they’d be afraid to walk alone at night near their homes, 53% of women said yes, and so did 26% of men.

Women have reasons for that. In the most recent national survey by the Centers for Disease Control and Prevention, about one in five women (21%) said that somebody had raped them or tried to at some point in their lives. About 3% of men said the same, and they deserve to be believed just as much.

Men have plenty to be afraid of, too, and they’re murdered far more often than women are. The difference is in who does it. In 2021, about 34% of the women who were murdered were killed by a husband, a boyfriend or another partner, or by an ex. For men it was about 6%.

## It usually isn’t a stranger

The man in the question is somebody you’ve never met, and that’s what we think it gets wrong. In an earlier round of the same government survey, 56% of women who’d been raped said it was done by somebody they knew but weren’t in a relationship with, like a friend or a coworker, and 39% said it was a partner or an ex. Only 12% said it was a stranger. (That adds up to more than 100% because some women had been raped by more than one person.)

That’s harder to talk about than a man in the woods, because the man who did it may be somebody people like, and they may not want to believe he did. It also means that telling women not to walk home alone doesn’t protect them from most of this.

## Most men aren’t the danger

Researchers surveyed 1,642 American college men, some in the early 1990s and some around 2010, about what they’d done since they were 14. About 11% described doing something that counts as rape.

So nearly nine out of ten hadn’t. But 11% is still a lot of men. When a woman meets a man she doesn’t know, she can’t tell by looking whether he’s safe. If he turns out to be dangerous, she didn’t miss something she should have seen. What he does is his fault.

> When a woman meets a man she doesn’t know, she can’t tell by looking whether he’s safe.

## If you’re a man and this stings

It would sting us, too. But a woman who picks the bear isn’t talking about you, because she’s never met you. You don’t have to talk her out of it, and it probably wouldn’t work if you tried.

What you can do is make yourself easier to trust. If you ask a woman out and she’d rather meet you there than have you pick her up, say that sounds good. If she says no to anything, stop, and don’t ask again to see if the answer changed. And when one of your friends says something ugly about a woman, or keeps bothering somebody at a bar, tell him to knock it off. He may listen to you when he wouldn’t listen to her.

## So, man or bear?

We’re hoping for a walk in the woods where the bear is the only thing a woman has to think about. The National Park Service says to make some noise as you go, because most bears will stay out of your way if they hear you coming. They don’t want to run into us, either.

## If you need support

What happened to you wasn’t your fault, whether it was last night or 30 years ago. If someone checks your phone or computer, use a device they can’t get to. In the US, you can reach:

- **National Sexual Assault Hotline (RAINN):** call [800-656-4673](tel:18006564673), text [HOPE to 64673](sms:64673?&body=HOPE), or chat at [rainn.org](https://rainn.org/help-and-healing/hotline/). Open 24/7.
- **National Domestic Violence Hotline:** call [800-799-7233](tel:18007997233), text [START to 88788](sms:88788?&body=START), or chat at [thehotline.org](https://www.thehotline.org/). Open 24/7.
- **In danger right now:** call [911](tel:911).
`,
 sources: [
  `[TODAY, on the man or bear video, 2024](https://www.today.com/today/amp/rcna149611)`,
  `[Yahoo Life, on what women said about the question, April 2024](https://www.yahoo.com/lifestyle/man-bear-hypothetical-sparks-conversation-021728031.html)`,
  `[YouGov, Would Britons rather be stuck in a forest with a man or a bear?, May 2024](https://yougov.com/en-gb/articles/49458-would-britons-rather-be-stuck-in-a-forest-with-a-man-or-a-bear) (includes the US figure)`,
  `[Gallup, Personal safety fears at three-decade high, 2023](https://news.gallup.com/poll/544415/personal-safety-fears-three-decade-high.aspx)`,
  `[CDC, National Intimate Partner and Sexual Violence Survey, sexual violence brief, 2023/2024 data](https://www.cdc.gov/nisvs/media/pdfs/sexualviolence-brief.pdf)`,
  `[CDC, National Intimate Partner and Sexual Violence Survey, report on sexual violence, 2016/2017 data](https://stacks.cdc.gov/view/cdc/124625/cdc_124625_DS1.pdf)`,
  `[Bureau of Justice Statistics, Female murder victims and victim-offender relationship, 2021](https://bjs.ojp.gov/female-murder-victims-and-victim-offender-relationship-2021)`,
  `[Swartout and colleagues, Trajectory analysis of the campus serial rapist assumption, 2015](https://nij.ojp.gov/library/publications/trajectory-analysis-campus-serial-rapist-assumption)`,
  `[National Park Service, staying safe around bears](https://www.nps.gov/subjects/bears/safety.htm)`,
 ],
},
{
 slug: 'worst-date',
 gentle: true, // no calculator joke
 note: `This article talks about sexual assault, violence and suicide. Support is listed at the end.`,
 topic: 'Dating', picture: 'cup-phone', panel: 'blush',
 title: `The worst thing that could happen on a date`,
 summary: `Men and women picture very different worst dates, and it’s time we talked about why.`,
 short: [
  `When men and women picture a first date going badly, they’re often picturing very different things.`,
  `Many women do some planning to stay safe before a date, and the person they’re meeting usually has no idea.`,
  `Plenty of dates are fine. Being careful is something a lot of women do with everybody, including the men they’re excited to meet.`,
 ],
 body: `
There’s an old joke about first dates. You ask a man what’s the worst thing that could happen, and he says she could go to the bathroom and never come back. You ask a woman, and she says she could be the one who never comes back.

People laugh, and then they think about her answer and stop.

## The joke has been around a while

In 1982, the writer Margaret Atwood described a real conversation that sounds a lot like it. She’d asked a man she was friends with why men feel threatened by women, and he said they’re afraid women will laugh at them. Then she asked some women who were students why they feel threatened by men, and they said they’re afraid of being killed.

That was more than 40 years ago. You can now meet a man on your phone, see his job, his height and his dog, and share your location with three friends while you eat dinner with him. We share our location because we’re still worried about the same thing.

## If you were the last woman on earth

For about a year, people have been passing around a newer question online. You wake up one day, and every other woman is gone, and only the men are left. What do you do? Men get asked it the other way around, where one man wakes up in a world full of women.

We’re going by two writers who read through a lot of the replies and described them. Many of the men had fun with it. They talked about money and sex and how they’d be doing humanity a favor, and one man said he’d need to start working out, because he’d have so many jars to open.

The women’s answers were much darker, and the next few lines touch on suicide, so skip to the next heading if you need to. The women talked about hiding, or dressing as a man, or finding one safe man who’d protect them. Many said they wouldn’t want to live through it.

These are comments from the internet, so they can’t tell you what most people think. But it was the same question with the men and women switched, and a lot of the men described a party while a lot of the women described trying to stay safe.

If that question was hard to read about, the support list at the end has people you can talk to right now.

## What she did before she got there

In 2019, YouGov asked Americans if they regularly do things to avoid being sexually assaulted, and 61% of women said yes. Most of the men, 60%, said they don’t. Of the women who do, 64% tell somebody where they’re going to be, 68% keep their phone where they can get to it, and 73% stay alert to what’s going on around them.

So a man may show up for coffee thinking about whether his shirt is wrinkled. The woman he’s meeting may have picked that place because it’s always crowded, driven herself so she could leave when she wanted to, and texted his name and picture to a friend from the parking lot. She’d have done that no matter who he was, and she probably won’t mention it.

## Is it really that risky?

Plenty of dates end with nothing worse than a boring story about somebody’s fantasy football team. But women aren’t imagining the risk, either.

In a 2019 survey, Pew Research Center gave single people who were looking to date a list of six ways a date might treat you badly, like touching you in a way that made you uncomfortable or spreading rumors about your sex life, and asked if any of them had happened. 65% of the women had been through at least one. So had 50% of the men, which is also far too many.

It happens online, too. In a 2022 Pew survey, 56% of women under 50 who’d used a dating site or app said somebody there had sent them a sexual message or picture they didn’t ask for, and 11% said somebody had threatened to hurt them physically.

The Centers for Disease Control and Prevention asks adults what they’ve been through over their whole lives. In its latest survey, about one in three women (34%) said a partner or an ex had been sexually or physically violent with them or had stalked them. About one in six men (17%) said so, too. Those numbers cover a whole life, including marriages, so they aren’t the odds for one dinner.

## “But not all men are like that”

No, they aren’t, and we don’t think most men would hurt a woman they went out with. Lots of men walk their friends to the car and wait until it starts, and they’d be sick about it if somebody hurt a friend of theirs.

But if you’re a man and a woman tells you she’s careful on first dates, she isn’t accusing you of anything. She’s telling you something about her life, and she’s probably hoping you won’t argue with it. You could say, “That makes sense. Is there anything that would make this easier?” If she tells you something would help, do it.

## Before you go out with somebody new

If you’re the one who wants to be careful, pick the place yourself, or at least agree on somewhere with other people around. Get there and home on your own, tell a friend where you’ll be and who with, and leave when you want to leave. You can say you have an early morning. You can also just say you’re going home.

None of that is a guarantee, and if somebody hurts you, it won’t be because you forgot to text a friend. The person who did it is responsible, and nobody else is.

> If somebody hurts you, it won’t be because you forgot to text a friend.

If you’re the one she’s meeting, suggest somewhere public before she has to ask. Don’t press her for her address or insist on driving her home. When she says she’s ready to go, tell her you had a nice time and let her go, and if you’d like to see her again, you can text her tomorrow.

## Back to the joke

It would be nice if the man’s answer were everybody’s answer, and the worst thing that could happen on a first date was sitting there by yourself with two plates of pasta, slowly working out that your date isn’t in the bathroom anymore. That’s a terrible night, but you’d get home, and by the weekend your friends would be asking you to tell the story again.

## If you need support

You don’t need to be sure what to call what happened to you, and it doesn’t matter how long ago it was. If someone checks your phone or computer, use a device they can’t get to. In the US, you can reach:

- **National Sexual Assault Hotline (RAINN):** call [800-656-4673](tel:18006564673), text [HOPE to 64673](sms:64673?&body=HOPE), or chat at [rainn.org](https://rainn.org/help-and-healing/hotline/). Open 24/7.
- **National Domestic Violence Hotline:** call [800-799-7233](tel:18007997233), text [START to 88788](sms:88788?&body=START), or chat at [thehotline.org](https://www.thehotline.org/). Open 24/7.
- **988 Suicide and Crisis Lifeline:** [call](tel:988) or [text](sms:988) 988, or chat at [988lifeline.org](https://988lifeline.org/). Open 24/7.
- **In danger right now:** call [911](tel:911).
`,
 sources: [
  `[Quote Investigator, Men fear women will laugh at them; women fear men will kill them, 2025](https://quoteinvestigator.com/2025/04/06/fear-laugh/)`,
  `Maria Cassano, What would you do if you were the last woman alive?, Substack, November 2026 (not linked, because it describes suicide in detail)`,
  `YourTango on the same question, December 2026 (not linked, for the same reason)`,
  `[YouGov, Most women say they regularly take steps to avoid being sexually assaulted, 2019](https://yougov.com/en-us/articles/22754-women-safety-sexual-assault-awareness)`,
  `[Pew Research Center, Dating has gotten harder, August 2020](https://www.pewresearch.org/social-trends/2020/08/20/nearly-half-of-u-s-adults-say-dating-has-gotten-harder-for-most-people-in-the-last-10-years/)`,
  `[Pew Research Center, The experiences of US online daters, February 2023](https://www.pewresearch.org/internet/2023/02/02/the-experiences-of-u-s-online-daters/)`,
  `[CDC, National Intimate Partner and Sexual Violence Survey, intimate partner violence brief, 2023/2024 data](https://cdc.gov/nisvs/media/pdfs/intimatepartnerviolence-brief.pdf)`,
 ],
},
{
 slug: 'still-want-somebody',
 topic: 'Being single', picture: 'suitcase', panel: 'olive',
 title: `Is it okay to still want somebody?`,
 summary: `You can like your life and still hope to meet someone. Here’s what the research says about wanting a partner, and how to keep hoping without settling.`,
 short: [
  `Yes. Plenty of single women are happy that way, and plenty are hoping to meet someone. Some are both at once.`,
  `In one survey, 38% of single women were looking for a relationship or dates. Among single women under 40, it was about six in ten.`,
  `Wanting a partner isn’t the same as being afraid to be single. The fear is what’s been linked to settling for less.`,
 ],
 body: `
Yes, it’s okay. You could stop reading here and go have lunch.

But wanting a partner can be a strange thing to admit right now. In 2025, Vogue ran an article asking whether it’s embarrassing to have a boyfriend, and a lot of people had opinions about it. Billie Bhatia, a writer who was 35 and had always been single, answered it in her newsletter. She said she’d loved her job, her friends and her life in her twenties and hadn’t thought about dating much. Then she started wanting a relationship. “I want someone to care for and love,” she wrote, “and someone to care and love for me back.” And a little later, “So call me embarrassing for wanting a boyfriend, I’m ok with it.”

Whatever a single woman says about wanting a partner, somebody has a comment. If you say you’re happy alone, somebody’s aunt thinks you’re covering something up. If you say you’d like to meet someone, a friend tells you that you don’t need anybody. She means it kindly, and she’s right. You don’t need anybody. You can still want somebody.

## How many single women are looking

In a Pew Research Center survey published in 2020, 38% of single women said they were looking for a relationship or dates. Among single women under 40, it was about six in ten. Among single women 40 and older, most said they weren’t looking.

Pew also reported in 2025 that among single adults under 50 who’d never been married, around six in ten hoped to get married someday.

So a room full of single women has some who are done with dating, some who are looking hard, and some who’d say yes if the right person sat down next to them. None of them is wrong.

## Does wanting somebody make you unhappy?

We can’t say it does, but the two seem to be connected. Researchers asked about 3,000 single adults how much they wanted a partner and how satisfied they were with their lives. The ones who wanted a partner more were less satisfied, on average, and the link was strongest for people over about 48.

The study can’t say whether wanting a partner makes people less satisfied or being less satisfied makes them want a partner. Maybe wanting something you don’t have wears on you, or maybe people who are struggling wish they had someone to help. The survey was also done during the pandemic, so the answers might be different in an ordinary year.

We’ve [written before](https://splitthebills.org/single-and-miserable) that single women are happier being single, on average, than single men are, and that’s still true. But if you’re sad about being single on a Sunday night, an average won’t help much. You can like your life and still wish you had someone to share it with.

> You don’t need anybody. You can still want somebody.

## Wanting somebody and settling are different

Researchers at the University of Toronto studied people who were afraid of being single. The more afraid they were, the more willing they were to settle for less. Some stayed with a person who didn’t make them happy. Some wanted to date a person they could already tell wasn’t very nice. This was true of both men and women.

That study was about fear, which isn’t the same as hoping. We think that if you’re hoping, you can have an okay date, go home and say no thanks. If you’re scared of being single, saying no thanks is probably a lot harder.

So when you’re deciding whether to see someone again, ask yourself if you’re hoping or if you’re scared. Would you want to spend a Saturday with this person if you weren’t lonely? If you had to describe them to a friend, would you leave something out? You don’t have to be perfectly happy alone before you’re ready to date. It does help to know you can say no to someone who isn’t right for you.

## What to do while you’re hoping

People will tell you that it’ll happen when you stop looking. Nobody says that about a job.

If you want to meet someone, it’s fine to try. Tell your friends you’re open to being introduced, and tell them what you’re looking for. Go to things where the same people come back every week. Use an app if you can stand it, and delete it for a while when you can’t.

And try not to put off the rest of your life until you meet someone. Maybe you’ve been putting off good sheets, or having people over for dinner, or a trip, until you have a partner. Do one of them this year. If it’s the trip and you meet somebody later, you’ll have a story to tell them. If you don’t, you’ll still have taken the trip.

We don’t know if you’ll meet someone. Anybody who promises that you will is guessing, and so is anybody who says it’s too late. But you can want somebody, say so out loud, and have a good life in the meantime.
`,
 sources: [
  `[Billie Bhatia, “Am I embarrassing now for wanting a boyfriend?”, 2025](https://billiebhatia.substack.com/p/to-be-honest-am-i-embarrassing-now)`,
  `[Pew Research Center, a profile of single Americans, 2020](https://www.pewresearch.org/social-trends/2020/08/20/a-profile-of-single-americans/)`,
  `[Deseret News, on Pew’s 2025 numbers about who hopes to marry](https://www.yahoo.com/news/articles/majority-single-u-adults-under-163922010.html)`,
  `[PsyPost, on wanting a partner and life satisfaction](https://www.psypost.org/the-desire-to-have-a-romantic-partner-is-associated-with-lower-life-satisfaction-but-more-so-in-older-adults/)`,
  `[University of Toronto, on the fear of being single](https://utoronto.ca/news/bad-relationships-and-fear-being-single)`,
 ],
},
{
 slug: 'just-friends',
 topic: 'Dating', picture: 'trivia', panel: 'blush',
 title: `Can men and women just be friends?`,
 summary: `A lot of the time, yes. Here’s what the research says about friendships between men and women, and what happens when one friend wants more and the other one doesn’t.`,
 short: [
  `A lot of the time, yes. In a 2021 survey, more than half of Americans who had a close friend said at least one was of the opposite gender.`,
  `In a study of 88 pairs of college friends, the men tended to think their female friends were more attracted to them than the women really were. The women tended to guess too low about how attracted their male friends were to them.`,
  `Falling for a friend isn’t wrong. Pushing after the friend has pulled away is. And if a friend fell for you, being nice to him doesn’t mean you led him on.`,
 ],
 body: `
In the 1989 movie When Harry Met Sally, Harry tells Sally that men and women can’t be friends, because the man will always want to sleep with the woman. Then they become friends for years, and it looks like he’s wrong, and then they get married. So the movie isn’t much help.

Real life has better examples. You may have a male friend you’ve never kissed and never wanted to. He helped you carry a couch up two flights of stairs and complained the whole way. Nobody writes a movie about the two of you, because nothing happens. You just like each other.

## Plenty of people have a friend like this

In a 2021 survey of about 2,000 American adults, 58% of the people who had a close friend said they had one of the opposite gender. That was 63% of men and 53% of women. The survey didn’t ask whether anybody was attracted to anybody.

When researchers in Wisconsin asked people what they liked about these friendships, the most common answers were hearing how the opposite sex thinks, having someone to talk to and get advice from, and having company. Very few said that attraction was one of the good parts. About a third brought it up as something that made the friendship harder.

So attraction does come up, and it can be a nuisance. That’s a long way from saying that men and women can’t be friends.

## You may not be seeing the same friendship

The same researchers brought in 88 pairs of college friends, one man and one woman in each, and asked them separately how attracted they were to each other. On average, the men were somewhat more attracted to their friends than the women were. The men also thought their friends were more interested in them than they really were. The women made the opposite mistake and guessed too low.

They were college students, and in the same research, older adults were less attracted to their friends than younger ones were. These are also averages, so they can’t tell you what your friend is thinking. Still, the mismatch may help explain how one friend can think the friendship is turning into something more while the other one is just enjoying it.

## When he starts wanting more

Say you’re on a trivia team with a man you’ve been friends with forever. He knows history, you know music, and neither of you knows any sports. Then he starts texting you good night. He saves you the chair next to his. The two of you used to go home when trivia was over, and now he wants to know what you’re doing after, and who with.

So you back up a little. You take longer to answer, and you sit across the table. A friend who’s paying attention would notice and give you some room. He notices and moves closer. He signs up for your Saturday pottery class, and he wants to know if he did something wrong.

He didn’t do anything wrong by having feelings. People can’t always help that, and plenty of couples do start out as friends. In a set of studies from Canada and the US, mostly of students, about two-thirds of the people asked said their relationship began that way. So it isn’t strange for somebody to hope. But you backed away, and he decided that your backing away was a problem for him to fix.

## You didn’t lead him on

If this has happened to you, you’ve probably gone back over everything you ever said, looking for the thing that gave him the idea. In a study of nearly 150 college students who wrote about one-sided love, the ones who’d turned somebody down often felt guilty and blamed themselves. They also thought they’d made it clear that they weren’t interested, while the students who’d been turned down said they hadn’t gotten the message.

It’s also harder to say no than the person asking may realize. Researchers at Cornell surveyed graduate students about unwanted romantic attention, and the people doing the asking tended not to realize how uncomfortable the other person was.

You laughed at his jokes because they were funny. You remembered his birthday because he was your friend. Being nice to a friend doesn’t mean you want to date him, and you don’t owe anybody a date for it.

> Being nice to a friend doesn’t mean you want to date him.

## Can the friendship be saved?

Sometimes. A researcher named Michael Motley, who went through hundreds of interviews with college students, found that these friendships usually end after one person says how they feel and the other one doesn’t feel the same. The ones that lasted had something in common. The person with the feelings said that they could handle being just friends and that the friendship mattered, and then they stopped bringing up the feelings. The two of them went back to doing what they’d always done.

In other words, he has to stop trying. You can’t do that part for him.

If you want to give the friendship a chance, tell him plainly, once, because a hint can be missed. You could say, “I like being your friend, and I’m never going to want more than that. I need the texts at night to stop.” You don’t have to be mean, and you don’t have to make up a boyfriend.

Then watch what he does. If he gives you room and he’s a little awkward for a few weeks, that’s a good sign. If he argues, keeps showing up, or acts hurt until you comfort him, that’s a good reason to end the friendship. You can also end it any time you want, for any reason. If he won’t leave you alone after you’ve told him to, save the messages and tell someone you trust.

If it does end, you can miss who he was before all this and still not want him back in your life. People may tell you that you should be flattered, but you lost a friend, and now nobody on the trivia team knows any history.

## What about friends with benefits?

Some friends do add sex to the friendship, and if you both want the same thing, that’s your business. It’s just hard to guess how it’ll turn out. Researchers surveyed 192 people who had a friend with benefits and checked back about a year later. About a quarter were still doing it. Another 28% had gone back to being only friends, 15% had become a couple, and 31% weren’t anything to each other anymore.

Most of them didn’t end up with what they’d said they wanted at the start. If you’re hoping it’ll turn into a relationship, we think you should tell him early on. And if you can’t tell what the two of you are, that’s a different article, and [we wrote it](https://splitthebills.org/situationship).

## So can you have a man in your life who’s only a friend?

Yes. You may want one, too. Maybe you like how he sees things, or you grew up with brothers, or he’s just the funniest person you know. Wanting a man around doesn’t mean you secretly want to date him.

We can’t give you a test that tells you which friendships will stay just friendships. But in a small study of college students, the people who called the other person “just friends” or said they were like a brother or sister tended to be happier with the friendship than people who described it as romantic. That doesn’t prove the label makes the friendship better. Our guess is that it’s easier when you both think you’re in the same kind of friendship.

In our opinion, a good one looks a lot like your other friendships. He’s glad when you meet someone. You can tell him no, about a movie or anything else, and he doesn’t need to talk about it for a week. You see him in a group and by yourselves, and neither one feels like a date. If something changes for one of you, you can say it out loud, and the other one listens.

And if you’ve already lost a friend because he wanted more, the next man who’s nice to you at trivia may not be after anything. He may only want somebody who knows music.
`,
 sources: [
  `[Survey Center on American Life, the state of American friendship, 2021](https://www.americansurveycenter.org/research/the-state-of-american-friendship-change-challenges-and-loss/)`,
  `[Bleske-Rechek and others, attraction in friendships between men and women, 2012](https://bleske-rechek.com/April%20Website%20Files/Bleske-Rechek%20et%20al.%202012%20Benefit%20or%20Burden.pdf)`,
  `[Stinson and others, on couples who started as friends, 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8892041)`,
  `[Psychology Today, on the people who turn someone down, 1993](https://psychologytoday.com/ie/articles/199309/and-you-think-youve-got-it-bad)`,
  `[Cornell University, on how hard it is to turn someone down, 2018](https://www.news.cornell.edu/stories/2018/05/research-explores-blind-spots-workplace-suitors)`,
  `[Psychology Today, on friends with benefits a year later, 2023](https://www.psychologytoday.com/blog/the-myths-of-sex/202306/what-happens-to-friends-with-benefits-over-time)`,
  `[PsyPost, on what friends with benefits wanted and what they got, 2020](https://www.psypost.org/longitudinal-study-suggests-friends-with-benefits-relationships-work-out-best-for-those-hoping-to-transition-to-friendship)`,
  `[Sexuality and Culture, how friends describe their friendships](https://link.springer.com/10.1007/s12119-016-9387-5)`,
  `[Phys.org, on staying friends after unreturned feelings, 2009](https://phys.org/news/2009-01-unrequited-friends.html)`,
 ],
},
{
 slug: 'surgery-ride-home',
 topic: 'On your own', picture: 'clipboard', panel: 'olive',
 title: `Who takes you home from surgery when you’re single?`,
 gentle: true, // it's about being sick and alone, so no joke about bills after it
 summary: `The hospital wants the name of the person driving you home. Here’s why they ask, and what you can do if you don’t have a name to give them.`,
 short: [
  `If you’re being put to sleep or sedated, most places want an adult to take you home, and an Uber driver usually doesn’t count.`,
  `If you don’t have anybody, say so as soon as the surgery is scheduled. There may be options, and they’re much harder to set up the morning of.`,
  `Being home sick by yourself is hard too, and there are a few things you can get ready before you catch anything.`,
 ],
 body: `
You’re on the phone scheduling a small surgery, the kind where you go home the same day. The woman from the surgery center has been through your insurance and your allergies, and then she asks for the name and phone number of the person who’ll be driving you home. She says it like everybody has one.

Maybe you do have a few people you could call. Now you’re working out which of them could miss a day of work, and who has little kids, and who already helped you move in the spring. You haven’t asked anybody yet and you already feel like you owe them dinner.

> The surgery center asks who’s driving you home, like everybody has a person for that.

## Why they want a person

They aren’t being nosy. The drugs that put you to sleep or make you drowsy can stay in your body for hours, even when you feel fine. You can be confused or unsteady on your feet, and your judgment may be off for up to a day. The advice for that first day is not to drive, cook, drink or make any big decisions. One medical group in Britain also tells patients to stay off social media and not to shop online, so somebody there has clearly seen things.

That’s why a taxi or an Uber usually won’t do. The driver can get you to your building, but they aren’t going to walk you to your bed or notice if something’s wrong an hour later.

For outpatient surgery centers, there’s also a federal rule. Patients have to leave with a responsible adult unless their doctor makes an exception for that patient. Hospitals and doctors’ offices set their own policies, and some also want somebody to stay with you overnight, so ask the place that’s doing your surgery.

## If you don’t have a somebody

Some people live a plane ride from their family. Some moved for a job last year and know their coworkers and the guy at the coffee shop. Some have outlived the person who’d have driven them home without being asked.

When there’s nobody to take you home, the surgery can be canceled or moved to another day. We couldn’t find a good count of how often that happens, or how many people never schedule it in the first place because they know what the question will be.

Having nobody to take you home doesn’t always have to mean a canceled surgery. The Mayo Clinic set up a program that let some patients leave without an escort, after staff checked that they were ready. Researchers later compared thousands of patients, some who’d left alone and some who’d left with somebody. Within four days, about 1% of each group had an unplanned trip back into the hospital. That was one hospital system with its own careful process, so it doesn’t mean you can skip the ride. It does mean that a place can plan for patients who come alone, if it decides to.

## Feeling like an inconvenience

Even when there is somebody, asking can be the worst part. You’re asking them to get up at five in the morning, sit in a waiting room with a TV they can’t turn down, drive you home and then stay while you sleep. If you’re used to handling everything yourself, you might honestly rather have the surgery without the anesthesia.

A married person has to ask, too. But they usually get to ask somebody who already lives there. You have to call someone up and ask for a whole day, and maybe a night.

The law helps married people more here. If the surgery is serious enough, a federal law lets many workers take time off to care for a husband or wife without losing their job. It doesn’t cover your best friend, so she’d be using a vacation day to watch you sleep.

If you’re worried about being a bother, you’re probably less of one than you think. In a set of experiments published in 2022, the people asking thought they’d be more of a bother than they were, and the people helping felt better about it than the askers expected. Those were mostly small favors, like taking a photo for a stranger, and not a day in a surgery center. Still, think about how you’d feel if a friend asked you for a ride home from surgery. You’d probably be glad they called.

It can also help to split the day up between a few people. One person can drive you there, another can bring you home and a third can stay for the evening, so nobody has to give up a whole day. Just check that the surgery center is fine with that.

## What people do when there’s nobody to ask

Tell the surgeon’s office early, when you’re picking the date. You could say, “I live alone and I don’t have anyone who can take me home. What do your other patients do?” Ask if they have a social worker or a nurse who helps with this, and whether you could stay longer or overnight. If you can, call your insurance and find out what you’d have to pay for that night.

Also ask if they can do the surgery by numbing only the part of your body they’re working on. If you’re awake and you haven’t been given anything to make you drowsy, you may not need someone to take you home.

You can also pay somebody. Home care agencies will send a person to take you there, wait, bring you home and get you settled. In 2025, the typical price for that kind of help in the US was $35 an hour. At that rate, six hours would be about $210, and having someone stay a full 24 hours would be about $840. Some companies charge more than that, and Medicare generally doesn’t pay for it. Check with the surgery center first that they’ll accept a paid helper, and give them the helper’s name ahead of time.

There’s some free help as well, though a lot of it is for older people. The Eldercare Locator, at [800-677-1116](tel:18006771116), is a government service that helps older adults and their families find what’s near them. Some volunteer groups will drive you and help you in and out of your house, often for free. If you’re younger, try your doctor’s office first, and then a church or another house of worship near you, since some have volunteers who do this.

Please don’t make up a name to get through the phone call, or say someone’s waiting at home when nobody is. The staff plan your care around that answer, so they need to know if you’ll be alone that night in case something goes wrong.

## The first few days

Before you go in, put whatever you’ll need where you can reach it without bending or climbing. Fill the prescriptions early if they’ll let you. Buy food you can eat without cooking, and put a long charging cord by the bed. Then ask one person to call or text you at certain times, and decide together what they’ll do if you don’t answer.

If you’re worried that living alone means you won’t heal as well, there’s some good news. In a study of 769 people who had a hip or knee replaced, the ones who lived alone didn’t have noticeably more problems than the ones who lived with somebody. They were more likely to stay an extra night in the hospital, they used more nursing help at home, and most of them had a friend or relative within 15 miles. So they lived alone, but they still had help.

## And then there’s the regular flu

When you catch the flu, nobody calls ahead to ask who’ll be taking care of you. You just wake up at 3 a.m. with your teeth chattering, and the medicine is in the bathroom, and the bathroom might as well be in Ohio.

This is when it would be really nice to have somebody. They wouldn’t have to do much. They could bring you a glass of water and a box of tissues, and put a hand on your forehead, and ask if you’re okay. When you live alone, you get your own water, and if you have a dog it still needs to go out, and the trash still has to be at the curb by seven. You’re at your weakest and you’re also the whole staff.

We don’t have a study that makes being sick and alone any better. What you can do is pack a sick-day box while you’re well, with medicine that isn’t expired, a thermometer, tissues, soup and something with electrolytes in it. Keep it by the bed when you’re sick. Have groceries delivered if you can afford to, and let the laundry sit.

And tell somebody you’re sick, even if you don’t need anything. Try “I’ve got the flu and I’m by myself, so can you check on me tonight?” It’s a small thing to ask, and it means somebody will notice if you get worse. If you have trouble breathing, pain or pressure in your chest that won’t go away, or you’re confused or too weak to stand up, call 911. You wouldn’t be bothering them.

And when you’re better, tell a friend who lives alone that if she ever needs surgery, she can give your name when the surgery center asks who’s driving her home. She may have been dreading that question, too.
`,
 sources: [
  `[Harvard Health, Do you need a medical escort?, January 2024](https://www.health.harvard.edu/healthy-aging-and-longevity/do-you-need-a-medical-escort)`,
  `[Royal College of Anaesthetists, caring for someone after an anesthetic or sedation](https://www.rcoa.ac.uk/node/21196)`,
  `[Code of Federal Regulations, discharge from surgery centers](https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-416/subpart-C/section-416.52)`,
  `[Martin and others, Mayo Clinic patients who left without an escort, 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC6132205)`,
  `[US Department of Labor, who family leave covers](https://www.dol.gov/agencies/whd/fact-sheets/28f-fmla-qualifying-reasons)`,
  `[Chicago Booth Review, Don’t be afraid to ask for help](https://www.chicagobooth.edu/review/dont-be-afraid-ask-help)`,
  `[Stanford, on asking for help, 2022](https://news.stanford.edu/stories/2022/09/asking-help-hard-people-want-help-realize)`,
  `[CareScout, 2025 Cost of Care Survey](https://investor.genworth.com/news-events/press-releases/detail/1054)`,
  `[Savvy Senior, finding help getting home from a procedure, October 2023](https://www.reviewjournal.com/livewell/savvy-senior-how-to-find-help-getting-home-from-a-medical-procedure-2924642/)`,
  `[Eldercare Locator](https://eldercare.acl.gov)`,
  `[American Academy of Orthopaedic Surgeons, joint replacement patients who live alone, 2017](https://www.eurekalert.org/news-releases/828236)`,
  `[CDC, caring for someone who has the flu](https://www.cdc.gov/flu/takingcare/caring-for-someone.html)`,
 ],
},
{
 slug: 'shop-for-one',
 topic: 'Money', picture: 'celery', panel: 'blush',
 title: `Why is it so hard to shop for one?`,
 summary: `America has hundreds of stores for buying in bulk, and we couldn’t find one grocery chain built for people who live alone. Here’s what that costs you.`,
 short: [
  `Nearly three in ten American households are one person living alone, but the bigger package is still usually the better price.`,
  `Buying big only saves you money if you can afford the big pack this week, you have somewhere to keep it and you’ll use it all.`,
  `In a study of three American cities, smaller households threw away more food per person. We don’t think that’s because people who live alone are careless. We think it’s hard for one person to finish a bag of salad meant for four.`,
 ],
 body: `
You’re making soup, and the recipe needs two stalks of celery. The store sells celery by the bunch. You stand there holding it, and you already know how this ends, because the last bunch went limp in the bottom drawer of your fridge and you threw most of it out.

So you have two choices. You can buy the whole bunch and throw most of it away in two weeks, or you can put it back and make soup without celery. People who live alone make that choice over and over in the same trip, with the bread and the spinach and the family pack of chicken.

Meanwhile, across town, there’s a warehouse store like Costco where you can buy mayonnaise by the gallon. There’s a whole kind of store for people who need a lot. Why isn’t there one for people who need a little?

## Plenty of people are shopping for one

In 2025, 39.7 million American households were one person living alone, according to the Census Bureau. That’s 29% of all households, up from 20% in 1975. Not all of them are single, since some have a partner who lives somewhere else, but that’s still a lot of kitchens with one person to feed.

Stores for buying in bulk grew up during the same years. Price Club, one of the first warehouse clubs, opened in an old airplane hangar in San Diego in 1976. Now there are hundreds of stores like it. Costco alone had 634 in the US by late 2025. We looked for an American grocery chain built for people who live alone, and we couldn’t find one. Corner stores and dollar stores do sell small sizes, but you can’t always get a fresh vegetable there.

## Why the small size costs more

The small size usually costs more for what you get. Two economists looked at prices across American stores and found that this was true for about nine in ten kinds of groceries. For the typical item that isn’t food, like paper towels or detergent, a package twice as big cost about 30% less for each roll or ounce. Say six rolls of toilet paper cost $6, which is $1 a roll. At that discount, a pack of twelve would cost about $8.40, which is 70 cents a roll. The discount on food was a bit smaller, but it was there, too.

Most people can find room for twelve rolls. But the packs at a warehouse store can be a lot bigger than that, and you need somewhere to keep them. Two incomes can often pay for a bigger place, with a garage or a basement or a spare room. One income often pays for a smaller one. So the people who can afford a bigger place often pay less for toilet paper, too, and the person in the small apartment often pays more for every roll.

Why does the small package cost more for what you get? We’d guess it’s partly because every package has to be filled, shipped and put on a shelf, and a package half the size probably isn’t half the work. As for why there aren’t more small packages to begin with, a supermarket consultant who was asked about it said stores aim for a certain price on each package. So with something like ground beef, the store starts with the price and fills the package to match, whether or not that’s an amount one person would eat.

> The people who can afford a bigger place often pay less for toilet paper, too.

## What it costs you

Even the government says food costs more per person when you live alone. The Department of Agriculture puts out sample grocery budgets, and in those, a person who lives alone needs about 9% more for food than a person who shares a kitchen with one other adult. (Our singles tax calculator says 8%. It’s the same gap. Living alone costs about 9% more than sharing, so sharing costs about 8% less than living alone.)

Buying in bulk could win some of that back, if you had the money for the big pack this week and a place to put it. But if you live in a one-bedroom apartment, there may be nowhere to keep forty-eight rolls of toilet paper except behind the couch. You could freeze the extra chicken, but a small freezer fills up fast. And the warehouse clubs charge a yearly membership fee, which you’d be paying by yourself.

Food has another problem, which is that it goes bad. A giant tub of spinach isn’t a bargain if you throw most of it away.

That leaves you doing a lot of planning that nobody sees. You buy the family pack of chicken on Sunday, and now you have to use it all before it goes bad. So it’s chicken on Monday and Tuesday, and by Wednesday you’re trying to think of a new way to eat chicken. If you love leftovers, this works pretty well. Some people really don’t like them, and we won’t try to talk them into it. Eating the same chili five nights in a row because it was cheaper to make a whole pot isn’t everybody’s idea of a good week.

## What ends up in the trash

For a 2017 report, researchers had 613 households in Nashville, Denver and New York keep track of what they threw away. In all three cities, smaller households wasted more food for each person living there. A smaller study in Sweden had 37 households write down what they wasted. Of all the food they threw away, about 8% was tossed because the package was too big to finish, and another 21% had gone bad after it was opened. That study’s authors said smaller packages could be better for the planet, even though they use more packaging, because less food would be wasted.

It adds up to money, too. The Environmental Protection Agency estimates that wasted food costs the average American $728 a year. That’s everybody, not only people who live alone. And when food rots in a landfill, it gives off methane, a gas that warms the planet. The agency says more than half of the methane that escapes from our landfills comes from food.

We’re not saying single people are the problem. Every kind of household throws out food. But if you’ve ever felt guilty about the celery, remember that you’re not the one who decided the store would only sell it by the bunch.

## South Korea sells groceries for one

In South Korea, more than a third of households are one person, and stores have been paying attention for years. By 2012, one big supermarket chain was selling small packs of meat, vegetables and fruit for 990 won, which was a little under a dollar. Stores there have sold watermelon by the half and the quarter, too. In 2017, a department store in Seoul opened a supermarket section where everything was packed for people who live alone.

American stores do some of this, but you have to hunt for it. There are single salmon fillets, little cups of rice and tuna in a pouch, and they often cost more for what you get. So the food for one exists. It’s just scattered around a store that’s mostly set up for bigger households.

## Who the store is set up for

This part is our opinion. We think the size of a package tells you who the store expects to buy it. When the hot dog buns come in eights and the recipe on the pasta box says “serves six,” they were made with a family or a group in mind. Nobody means anything by it. But if every package and recipe seems to be for somebody else, cooking a real dinner just for yourself can start to feel like too much trouble, and you have a bowl of cereal instead.

In America, buying a lot is seen as being smart with money. Buying a little can look like you’re not planning ahead, when you may be the person in the store who planned the hardest.

## What helps a little

We can’t build you a grocery store for one, but some things do help. If your store has a salad bar, see if it has chopped celery, because you can take just a scoop. The person at the meat counter or the fish counter will usually sell you one of something if you ask. If your store has bins where you scoop your own rice or nuts, you can buy half a cup. When you’re comparing sizes, look for the small print on the shelf tag that gives the price per ounce, because it’ll show you how much you’d really save on the big one. Then you can decide if you’d really finish it before it goes bad.

If you have a friend who also lives alone, split the big pack. You each take half the chicken and half the toilet paper, and nobody has to live with forty-eight rolls behind the couch.

And some weeks you’ll buy the whole bunch of celery, use two stalks and throw out the rest. That doesn’t make you wasteful. It was the only size they sold.
`,
 sources: [
  `[US Census Bureau, families and living arrangements, December 2025](https://www.census.gov/newsroom/press-releases/2025/families-and-living-arrangements.html)`,
  `[EBSCO, on the first Price Club](https://www.ebsco.com/research-starters/history/price-club-introduces-warehouse-club-concept/)`,
  `[Wikipedia, Costco (number of warehouses, November 2025)](https://en.wikipedia.org/wiki/Costco)`,
  `[Bauner and Hossain, Less is More Expensive, 2025](https://mallickhossain.com/files/BulkBuyingCogCosts.pdf)`,
  `[AOL, Why aren’t more groceries packaged for single people?](https://www.aol.com/why-aren-t-more-groceries-192759038.html)`,
  `[USDA food plans, May 2026](https://fns-prod.azureedge.us/sites/default/files/resource-files/cnpp-costfood-3levels-may2026.pdf)`,
  `[Natural Resources Defense Council, food waste in three cities, 2017](https://www.nrdc.org/sites/default/files/food-waste-city-level-report.pdf)`,
  `[Karlstad University, on packaging and food waste, 2020](https://www.kau.se/en/news/new-study-larger-food-packages-leads-more-food-waste)`,
  `[Environmental Protection Agency, on what wasted food costs](https://www.epa.gov/land-research/food-waste-research)`,
  `[Environmental Protection Agency, on methane from food in landfills](https://epa.gov/land-research/quantifying-methane-emissions-landfilled-food-waste)`,
  `[The Korea Herald, on people living alone in South Korea](https://www.koreaherald.com/article/10970005)`,
  `[The Korea Times, on stores and single-person households, March 2013](https://www.koreatimes.co.kr/economy/20130303/single-person-households-on-the-rise)`,
  `[Korea JoongAng Daily, Groceries for one, June 2017](https://www.koreajoongangdaily.com/business/groceries-for-one/11004260)`,
  `[Food Dive, on smaller portions for solo shoppers](https://www.fooddive.com/news/food-companies-shrink-portions-to-target-solo-consumers/556085/)`,
 ],
},
{
 slug: 'friends-with-your-ex',
 topic: 'Dating', picture: 'dog', panel: 'olive',
 title: `Can you really be friends with your ex?`,
 gentle: true, // it has a hotline note, so no joke about bills after it
 summary: `Some exes do make good friends. But the person who broke up with you doesn’t get to decide that for both of you.`,
 short: [
  `Some exes do stay friends. In a 2022 poll of American adults, a little more than half of the people who had an ex said they were friends with at least one of them.`,
  `Staying in touch may be harder on you while you’re still hurting. In a small study of college students, the ones who stayed in touch with an ex took longer to stop feeling the love and the sadness.`,
  `Being friends takes two people. If somebody ends the relationship, you can end the contact, and you don’t have to be angry at them to do it.`,
 ],
 body: `
You’re standing in his kitchen, and he’s just told you he doesn’t want to be with you anymore. He’s being nice about it. You’re trying to remember where you left your phone charger so you can go home and cry, and he says, “But we’ll still be friends, right?” He says it as casually as if he were checking who’s bringing the potato salad to a cookout.

You might nod, because you want to get out of that kitchen. Then a few weeks later you’re finally having a decent day, and your phone buzzes. He’s sent you a picture of a dog he saw at the park, and he’s written, “Looks just like your dog!” He probably thinks he’s being friendly, and now you’re thinking about him again and it’s only ten in the morning.

So do you have to be friends with him? No. But since some people really do pull it off, we looked at when it works, when it doesn’t and why he may want it more than you do.

## Some exes are good friends

When a polling company called YouGov asked 1,000 American adults about this in 2022, 17% of the people who had an ex said they were friends with all of them. Another 37% were friends with some of them, and 44% weren’t friends with any. Women were more likely than men to say they weren’t friends with any of their exes, 49% to 38%.

A couple of studies give hints about who stays friends. In one, the exes who’d been happiest together were the likeliest to stay friends afterward. An older study found it was more common between people who’d been friends before they ever dated. That makes sense to us, because they have something to go back to. If the two of you met on a date, you don’t. You’d be starting a new friendship, with somebody who just broke your heart.

## Why somebody might want to stay friends

Researchers at the University of Kansas asked people why they’d stayed friends with an ex and sorted the answers into four groups. Some people trusted their ex and didn’t want to lose the support. Some had practical reasons, like children or money. Some were trying to be polite, and some still had feelings. People who’d stayed friends because they trusted their ex tended to feel good about it. People who’d stayed because they still had feelings for their ex tended to feel worse.

It also seems to matter who did the leaving. In the YouGov poll, people were asked to imagine both sides of a breakup. If they’d ended it, 37% said they’d want to stay friends and 29% said they wouldn’t. If their ex had ended it, it was close to even: 31% said they’d want to stay friends and 34% said they wouldn’t. So the person who leaves may like the idea of being friends a bit more than the person who got left.

This part is only our opinion, but we think offering to be friends can make leaving easier. If you say yes, then he isn’t the bad guy, and he still gets to hear how your job interview went. He may mean it kindly. But he gave up being your boyfriend, and he’s asking to keep the parts he liked. Somebody can decide to break up with you. They can’t decide that you’ll be friends.

> Somebody can decide to break up with you. They can’t decide that you’ll be friends.

## Does staying in touch make it harder?

For a study published in 2005, researchers had 58 college students who’d just been through a breakup keep a diary of their feelings for four weeks. On the days they saw or talked to their ex, they felt more love and more sadness, and people who stayed in contact got over both more slowly. The researchers were careful to say they couldn’t tell whether talking to an ex made people feel worse, or whether people called their ex because they already felt bad.

A later study followed 122 adults who’d recently separated from a husband, wife or partner. Among the ones who didn’t have children together, those who spent more time with their ex were more upset about the separation when the researchers checked back two months later. That study was small, too, and it can’t prove that seeing their ex was the reason.

So nobody can promise you’ll feel better if you stop answering. But if you feel worse every time his name comes up on your phone, that’s reason enough.

## You can say no

Some people will tell you it’s more mature to stay friends. We don’t agree. When he decides he doesn’t want to be with you, that’s his decision, and you have to live with it. Whether he still hears how you’re doing, who you’re seeing and what you did this weekend is your decision, and he has to live with that.

You can say it nicely if you’d like to. “I’d rather not stay in touch. Please don’t text me anymore” is polite, and it’s hard to misunderstand. You don’t owe him a reason. Or skip the speech and block his number. If you run into him at the grocery store, you can nod and keep going, or you can get very interested in the yogurt until he’s gone.

If you have children together, or a lease, or a job at the same place, you may not be able to stop talking completely. You can still keep the conversation to what time he’s picking up the kids, or the electric bill, or work.

If you’ve told him to stop and he keeps contacting you, save the messages before you block him, and tell somebody you trust. If he scares you, tell somebody you trust right away. You don’t have to ask him to stop first. In the US, you can also call the National Domestic Violence Hotline at [1-800-799-7233](tel:18007997233) or [text START to 88788](sms:88788?&body=START), any time of day, and it’s free and confidential.

And if you’re the one who left, you can offer to be friends once. If the answer is no, or if there isn’t an answer, leave them alone, even if you see a dog at the park that looks just like theirs.

## If you might want to be friends later

You may feel differently in a year. Some people do, and they end up at each other’s weddings. If you’re not sure, you could ask yourself how you’d feel if he called to tell you he’d met somebody. If you could be happy for him and then go back to your lunch, you may be ready to be friends. If you’d need to lie down, it’s too soon.

And if you never want to be friends, that’s fine as well. You already have friends, and none of them broke up with you in a kitchen.
`,
 sources: [
  `[YouGov, Do Americans stay friends with their exes?, October 2022](https://yougov.com/en-us/articles/44073-do-americans-stay-friends-with-their-exes-poll)`,
  `[Can We Be (and Stay) Friends?, study of friendship after a breakup, 2011](https://www.researchgate.net/publication/51739530_Can_We_Be_and_Stay_Friends_Remaining_Friends_After_Dissolution_of_a_Romantic_Relationship)`,
  `[Griffith and others, Staying friends with ex-romantic partners, 2017](https://onlinelibrary.wiley.com/doi/abs/10.1111/pere.12197)`,
  `[Medical Daily, on the University of Kansas study](https://www.medicaldaily.com/can-exes-be-friends-4-reasons-why-ex-couples-survive-post-breakup-421177)`,
  `[Sbarra and Emery, on emotions after a breakup, 2005](http://mural.uv.es/sosaco/The%20emotional%20sequelae%20of%20nonmarital%20relationship.pdf)`,
  `[O’Hara and others, on contact with an ex after a separation, 2020](https://www.researchgate.net/publication/341140549_Contact_With_an_Ex-Partner_Is_Associated_With_Psychological_Distress_After_Marital_Separation)`,
  `[National Domestic Violence Hotline](https://www.thehotline.org/)`,
 ],
},
{
 slug: 'dating-apps',
 topic: 'Dating', picture: 'slots', panel: 'blush',
 title: `Are dating apps built to keep you single?`,
 summary: `We read the dating companies’ reports, the lawsuits and the research to see what’s proven, what isn’t and who pays for it all.`,
 short: [
  `A dating app can lose members by doing its job. Match Group, which owns Tinder and Hinge, gets nearly all its money straight from the people who use its apps. Bumble, a separate company, tells its investors that one risk to its business is members finding a relationship and leaving.`,
  `Paying does get you seen by more people. The apps say so themselves. Whether it gets you better matches is a different question, and we couldn’t find proof.`,
  `Some people think the apps hide your good matches, or save them until you try to quit. We found no solid evidence that they do, but we can’t see how the matching works from the inside, so we can’t rule it out.`,
 ],
 body: `
You’re scrolling TikTok or Instagram, and a video comes up from somebody who says they used to work at one of the big dating apps. They’re spilling the company’s secrets, and they say the app was never built to find you a partner. It was built to keep you single and swiping, and the best matches are saved for people who pay. If you’ve ever spent a Sunday night on a dating app, going through one photo after another of a man holding up a fish he caught, you probably believed it before the video was over.

We wanted to know how much of that is true. We can’t check whether the people in those videos really worked there or what they saw, so we looked at what the companies tell their investors, how the lawsuits turned out and what researchers have found.

## Who pays the bills

Match Group owns Tinder, Hinge and OkCupid, among others. In 2025 it brought in about $3.5 billion, and roughly 98% of that came straight from users. That was around 14 million paying customers spending about $20 a month each. Ads were a very small slice.

Most people don’t pay, though. When Pew Research Center, which runs big national surveys, asked in 2022, 35% of Americans who’d dated online said they’d ever paid for it. So most people are using it for free, and the ones who pay are covering the bill for everybody else.

Living on what your members pay puts a dating app in an odd spot. Most businesses do better when you’re happy with what you bought. If a shoe store sells you a pair you love, you’ll probably go back there for the next pair. But if a dating app finds you somebody you love, you’ll probably both delete it. The company can lose two members because it did a good job. Bumble, a dating app company that isn’t part of Match Group, brings this up in its annual report, in the part that lists what could hurt the business. One thing on the list is members leaving because they found a meaningful relationship and don’t need the apps anymore.

> When a dating app finds you somebody you love, it can lose two members at once.

That doesn’t prove anybody is keeping you single on purpose. Dentists make money from cavities, and most of them still tell you to floss. A business can make money from your problem without trying to give you one. But it does mean that what’s good for the app and what’s good for you aren’t always the same, and you should know that before you hand over your card number.

## What the companies say

The companies say they want you to meet someone and leave. Hinge’s slogan is “designed to be deleted,” and its founder has said the company grows faster when people get on more dates, because they tell their friends. That’s a fair argument, since nobody recommends an app that never worked for anyone.

In 2024, six people sued Match Group in federal court in California, saying its apps were built like games to be addictive, and that they turn users into “gamblers” who keep going back for the next little reward. Match Group called the suit “ridiculous.” It said it doesn’t make its money from ads or from how much time people spend on the apps, and that it works to get people on dates and off the apps. The judge sent it to arbitration, which is a private process outside of court, because users had agreed to that in the fine print. The case ended in December 2025 without any court deciding who was right.

The Federal Trade Commission, the government agency that goes after companies for misleading customers, had a different complaint. It sued Match Group in 2019 over Match, the company’s older dating website. It said the site promised six free months to people who didn’t “meet someone special” but didn’t make all the conditions clear, and that subscriptions were too hard to cancel.

The agency also complained about emails. When somebody wrote to you on the site and you weren’t a paying member, you got an email saying that somebody was interested. The agency said the company used those emails to sell subscriptions, even though many of the messages came from accounts the company had already flagged as likely fraud. A judge threw that part out in 2022. Federal law protects websites from being sued over what other people write on them, and the judge said this complaint was really about the messages, which were written by people using the site and not by the company.

Match Group agreed to pay $14 million in 2025 to settle the rest and didn’t admit doing anything wrong. That case was about advertising and billing, not about how the apps choose who you see.

## What people on the inside have said

We looked for a former employee who’d put their name to the claim that the matching is rigged, somewhere other than a social media clip, and we didn’t find one. The Observer, a British newspaper, did quote one former Match Group employee, who wasn’t named, saying, “All they care about is revenue, finding as many ways as possible to lure people to a paid feature.” That’s one person’s view, and it’s about selling extras more than about matching. And as we said earlier, Match Group says it works to get people on dates and off its apps.

Two people at the top have talked publicly about how the apps feel to use. Jonathan Badeen, who co-founded Tinder, told an HBO documentary in 2018 that the app has “game-like elements” and that it works kind of like a slot machine, because you’re excited to see who the next person is. And in 2025 the new head of Match Group wrote to his staff that “too often, our apps have felt like a numbers game rather than a place to build real connections.” He said this leaves people with “the false impression that we prioritize metrics over experience.” In other words, he thinks people have the wrong idea that the company cares more about its numbers than about what it’s like to use the apps.

## Do you get better matches if you pay?

You get more attention, and the apps are open about that. Tinder sells something called a Boost, which it says makes you one of the top profiles in your area for 30 minutes. If you pay for its Platinum plan and you like somebody, Tinder says they’ll see your like before the ones from people who don’t subscribe. Hinge says its top plan moves your profile up in other people’s feeds and puts the people it thinks you’ll like near the top of yours. That also means that when you don’t pay, somebody who does may be cutting in front of you.

Hinge is still only guessing who you’ll like, though, and we didn’t find anything showing that paying turns into better matches. In the 2022 Pew survey we mentioned earlier, 58% of people who’d paid said their experience was positive, compared with 50% of people who hadn’t. That’s a small difference, and it could be that people who pay are just trying harder.

## What about when you try to quit?

A lot of people swear that the minute they went to cancel, somebody wonderful turned up. We couldn’t find a study, a court ruling or a company document that shows the apps do this. It could still be happening, but for now it’s a story people tell, and we’d love for somebody to test it. It’s also possible that once you’ve decided to quit, you look a lot harder at the last few people the app shows you.

We didn’t find proof about quitting, but we did find one case of an app fooling people about their matches, and the company wrote about it itself. OkCupid gives any two people a score for how well it thinks they’d get along. In 2014 it said it had taken some people with a score of only about 30% and told them it was 90%, to see what would happen. They sent more first messages when they thought they were a good match. OkCupid said it gave everyone the real number afterward, and that every website runs experiments on its users.

## What researchers have found

Match Group tells investors that its algorithms, the formulas behind its apps, are among its trade secrets. That means they’re kept private, so researchers mostly have to work from the outside. One study looked at more than 240,000 people on a dating platform in Asia and found that the platform recommended popular people more often. The researchers then worked out what would happen if everyone got recommended evenly. The company would make less money, and people would get fewer matches. So in that case, showing popular people more often was good for the company and got its users more matches, too.

In 2024, an economist used math to work out how a dating company might behave, without looking inside a real app. The answer was less flattering to the companies. On paper, a dating company with no competition could make more money by showing people worse matches, because they’d keep looking longer. The math can’t tell you whether any real app does that.

## Should you delete it?

We’re not going to tell you to. In 2022, one in ten Americans with a partner had met them on a dating site or app, and for partnered people under 30 it was one in five. You probably know some of them, and you may have been to the wedding.

Our advice is to treat it like any other business that wants your money. Decide ahead of time what you’ll spend and when you’ll stop, and put the renewal date in your calendar so it doesn’t sneak up on you. If you’ve found somebody you like talking to, get off the app and go have a coffee with them somewhere public. And if nobody’s writing back this month, try not to take it as a grade. An app picked who you saw and who saw you, and it hasn’t told you exactly how.
`,
 sources: [
  `[Match Group, fourth quarter and full year 2025 results](https://mmx.prnewswire.com/media/2876204/Match_Group_Q4_2025_Results.pdf?p=pdf)`,
  `[Match Group, annual report for 2025 (Form 10-K)](https://s203.q4cdn.com/993464185/files/doc_financials/2025/q4/MTCH-10-K-2025-12-31-Final-1.pdf)`,
  `[Bumble Inc., 2025 annual report](https://s202.q4cdn.com/372973788/files/doc_financials/2025/ar/Bumble-Inc-Annual-Report-2025.pdf)`,
  `[Pew Research Center, key findings about online dating in the US, February 2023 (surveyed July 2022)](https://www.pewresearch.org/short-reads/2023/02/02/key-findings-about-online-dating-in-the-u-s/)`,
  `[Fortune, interview with Hinge founder Justin McLeod, January 2024](https://fortune.com/2024/01/18/hinge-ceo-justin-mcleod-interview-attractiveness-score-algorithm-rose-jail/)`,
  `[NPR, on the lawsuit against Match Group, February 2024](https://www.npr.org/2024/02/14/1231513991/tinder-hinge-match-group-lawsuit)`,
  `[Colorado Technology Law Journal, on dating app lawsuits, 2026](https://ctlj.colorado.edu/wp-content/uploads/2026/09/02_CDT_24_2_text_Walker.pdf)`,
  `[Fortune, on the FTC settlement, August 2025](https://fortune.com/2025/08/13/match-group-ftc-14-million-settlement-deceptive-advertising/)`,
  `[Frankfurt Kurnit, on the judge’s 2022 ruling in the FTC case](https://fkks.com/passle-post/court-says-section-230-immunity-bars-certain-ftc-false-advertising-claims-against-match-com/)`,
  `[The Observer, in the Taipei Times, on how dating apps work, November 2024](https://www.taipeitimes.com/News/feat/archives/2024/11/05/2003826393)`,
  `[TechCrunch, on the HBO documentary Swiped, September 2018](https://techcrunch.com/2018/09/11/i-watched-hbos-tinder-shaming-doc-swiped-so-you-dont-have-to/)`,
  `[Fortune, on Match Group’s open letter to employees, March 2025](https://fortune.com/2025/03/14/match-group-spencer-rascoff-dating-apps-numbers-game-hinge-tinder-open-letter-employees)`,
  `[Tinder, What is Boost?](https://www.help.tinder.com/hc/en-us/articles/115004506186)`,
  `[Tinder, What are Priority Likes?](https://www.help.tinder.com/hc/en-us/articles/360046802931)`,
  `[Hinge, subscription and purchase benefits](https://help.hinge.co/hc/en-us/articles/38014282744595-Subscription-and-Purchase-Benefits)`,
  `[OkCupid, We Experiment on Human Beings, July 2014 (saved copy)](https://gwern.net/doc/psychology/okcupid/weexperimentonhumanbeings.html)`,
  `[Carnegie Mellon, on popularity bias in dating apps, November 2023](https://www.cmu.edu/tepper-news/news/stories/2023/november/popularity-bias-dating-apps.html)`,
  `[Gieselmann, (Mis-)Matchmaker, working paper, November 2024](https://cz.cerge-ei.cz/pdf/events/papers/JMP_Mismatchmaker.pdf)`,
 ],
},
{
 slug: 'somebody-better',
 topic: 'Dating', picture: 'stove', panel: 'olive',
 title: `Is somebody better just a swipe away?`,
 summary: `When a dating app can always show you somebody new, is it harder to stick with somebody good? Here’s what the research can and can’t tell you.`,
 short: [
  `In experiments, people who looked through a lot of dating profiles got pickier as they went. In a separate small study, people who chose from 24 profiles were a little less happy with their pick a week later than people who chose from 6.`,
  `Nobody has shown that dating apps make people unable to commit. A large American survey, done mostly before swiping took over, found no clear difference in breakups between couples who met online and couples who didn’t. A newer study of 50 countries did find somewhat less commitment among people who met online, but it didn’t test why.`,
  `Women and men both sometimes keep in touch with somebody else, just in case. If you think someone is only holding onto you until they find somebody better, you can ask, and you can leave.`,
 ],
 body: `
Say you’ve been seeing somebody for six weeks and it’s going well. You laugh a lot, he remembered your sister’s name, and nobody has been weird about money. Then he has to go away for work. You text him from home to say you hope the trip goes great, and he sends back a heart. What you don’t know is that he’s in the airport bathroom, sitting on the toilet with a dating app open, and he only stopped swiping through other women long enough to answer you.

Or it’s you. You like him, and nothing is wrong. But you still have the app, and last night you were on your couch with the TV on, looking at other men.

It takes almost no effort to look for somebody else now. You can do it in line for a sandwich, at a restaurant or at a stoplight, though please don’t do it at a stoplight. Hily, which is a dating app itself, asked 1,700 younger Americans about this, and around one in four Gen Z daters and one in five millennials said they swipe on the toilet. An older survey in Britain, from 2018, gave separate numbers for men and women: 30% of the men said they swiped on the toilet, compared with 18% of the women. So the man in the airport bathroom has company, and some of it is in the women’s room.

People check their dating apps on dates, too. In the Hily survey, 14% of the Gen Z daters and 18% of the millennials said they’d checked a message from one match while they were out with somebody else.

When people mostly met through friends, family, work or church, they could run out of single people to meet. On an app, there’s usually another person to look at. So does having that many people to choose from make it harder to settle on one of them?

## What a lot of choice does to you

Having a lot of choice does seem to make people pickier. Researchers in the Netherlands had people go through photos of possible dates one at a time and say yes or no to each. The longer they went on, the more they said no. On average, people were about 27% less likely to say yes to the last photo than to the first. It didn’t happen to everybody in the same way, and in one of their three experiments only the women got pickier.

Another team looked at whether people stayed happy with the person they picked. They gave college students who were interested in online dating either 6 profiles or 24 and asked them to pick one person. Right after choosing, both groups were about equally happy with their pick. A week later, the students who’d chosen from 24 were a little less happy with theirs. Some of the students had also been told they could change their minds, and the least happy were the ones who had that choice and 24 profiles to pick from.

That sounds a lot like the man at the airport, who had plenty of people to choose from and could still change his mind. But only 99 students were included in the results, most of them were women, and none of them had met the person they picked. It’s one thing to wonder if you picked the right profile, and another to wonder about somebody you’ve been seeing for six weeks.

## Whether it keeps people from committing

Nobody has proved that it does. A Stanford sociologist used a survey that followed American couples from 2009 to 2015, and he couldn’t find a clear difference in how often they broke up based on whether they’d met online or some other way. Among straight couples, the ones who’d met on dating sites even seemed to get married sooner. But most of those answers came in before swiping took over, so they can’t settle the question for the apps people use today.

A newer study of people in 50 countries found that those who’d met their partner online reported somewhat less commitment, on average, than those who’d met in person. The researchers said too much choice could be one reason, but they didn’t test that. They also said it’s too early to decide that a relationship is worse because it started online.

It’s also possible that the app isn’t what makes people less committed, and that some of them keep looking because they already weren’t sure. In a set of studies from the 1980s, long before anybody swiped, the more committed people were to their partners, the less appealing they tended to find attractive strangers. Our guess is that some people who can’t stop looking aren’t that sure about the person they’re with, and the app is an easy place to go with that feeling.

## The one on the back burner

Some people keep an extra person in the background, just in case, and researchers have a name for that. They call the extra person a back burner, like the pot you keep warm at the back of the stove while you cook something else up front. It’s somebody you keep in touch with because you might want something with them someday, even though you haven’t committed to them.

Men and women both do this. In one survey of 374 people, men reported having more back burners than women did, but women had them, too. In another study, mostly of people around 20, about 56% of those in a committed relationship said they had one.

Researchers don’t agree on whether it’s a sign of trouble. In that first survey, there was no link between keeping in touch with a back burner and how committed people were to their partners. A later one, of 263 adults who weren’t college students, found that the people with more back burners tended to be less committed. Neither answer is much comfort if you’ve just found the texts on your partner’s phone.

Or maybe you’re not worried about somebody in the background. You’re the one they’re dating, and you’re worried it’s only for now. They like you and they see you every Friday, and they’d still leave tomorrow if the next best thing came along. If it never does, they’ve got you, so waiting doesn’t cost them anything. We couldn’t find any numbers on how many people are doing that, and we doubt many of them would admit it on a survey.

## Does it make people disposable?

We think it can feel that way, and this next part is our opinion. On an app, a person is a few photos and a couple of sentences, and you say no to them with the same thumb you use to skip a song. If you do that to forty people before bed, it can be easy to forget that each of them picked out those photos and hoped somebody would like them. And you’re one of the forty on somebody else’s phone.

People did this to each other before there were apps, of course. You could be talking to somebody at a party and catch them looking past you to see who else had come in. Now they can look past you from the couch, while you’re sitting right next to them.

There will always be somebody better at something. Somebody is taller or funnier or makes a better lasagna, and you could spend years finding them all. But the person in a new profile hasn’t had a chance to annoy you, or disappoint you, or let you down, or show you who they really are. The person you’re seeing has already been tired and wrong and late, and you know what they’re like when that happens. A stranger can easily look better than that, until you get to know them, too. None of this means you should stay with somebody who isn’t right for you. It just isn’t a fair contest when one of the two is only a profile.

> The person in a new profile hasn’t had a chance to annoy you, or let you down, or show you who they really are.

## If you’re wondering about them, or about yourself

If you’re the one still looking, notice when you do it. If you only open the app when you’re bored, you may just need a game on your phone. If you open it every time the two of you get closer, or after every small disagreement, that’s worth thinking about before somebody gets hurt. Either way, if the person you’re seeing thinks you’ve stopped looking and you haven’t, tell them.

If you think you’re the one being held onto for now, you can ask, “Are you still on the apps?” It’s a normal question once you’ve been seeing each other for a while. Some people just never got around to deleting them, and some will be relieved you brought it up. If they say they want to keep their options open, believe them. That’s a fair thing to want, and you can decide not to be one of the options.

And if you both decide you’re done looking, go out to dinner, delete the apps together, and then order dessert.
`,
 sources: [
  `[Hily, on where people swipe the most](https://hily.com/data/survey-heres-where-people-swipe-most/)`,
  `[Global Dating Insights, on the Once and YouGov survey of swiping in the UK, October 2018](https://www.globaldatinginsights.com/news/once-and-yougov-collaborate-on-uk-swiping-survey/)`,
  `[Pronk and Denissen, A Rejection Mind-Set: Choice Overload in Online Dating, 2020](https://journals.sagepub.com/doi/10.1177/1948550619866189)`,
  `[D’Angelo and Toma, There Are Plenty of Fish in the Sea, Media Psychology, 2017](https://catalinatoma.weebly.com/uploads/8/4/8/5/84856566/dangelotoma_in_press__--_there_are_plenty_of_fish_in_the_sea.pdf)`,
  `[Rosenfeld, Marriage, Choice, and Couplehood in the Age of the Internet, 2017](https://web.stanford.edu/~mrosenfe/Rosenfeld_Couplehood_and_Internet.pdf)`,
  `[Meeting partners online in 50 countries, Telematics and Informatics, 2025](https://www.sciencedirect.com/science/article/pii/S0736585325000711)`,
  `[Johnson and Rusbult, Resisting Temptation, 1989](https://faculty.wcas.northwestern.edu/eli-finkel/documents/27_JohnsonRusbult1989_JournalOfPersonalityAndSocialPsychology.pdf)`,
  `[Dibble and Drouin, on keeping in touch with back burners, 2014](https://digitalcommons.hope.edu/faculty_publications/1233/)`,
  `[Dibble, Banas and others, on back burners among adults, 2021](https://researchrepository.parkviewhealth.org/informatics/45/)`,
  `[Psychology Today, on why people hold onto back burners, August 2021](https://www.psychologytoday.com/us/blog/love-digitally/202108/why-so-many-people-hold-onto-back-burner-relationships)`,
 ],
},
{
 slug: 'where-to-meet',
 topic: 'Dating', picture: 'places', panel: 'blush',
 title: `Where are you supposed to meet someone now?`,
 summary: `Being set up by people you trust sounds safer than the apps, so we checked whether it works out any better.`,
 short: [
  `Being introduced by friends or family doesn’t seem to lead to noticeably happier couples than meeting some other way. The differences in the studies we found were small.`,
  `The friend who sets you up knows the man as a friend or a cousin. She may have no idea what he’s like to date, or what he hasn’t told her.`,
  `We couldn’t find a place to meet people that comes with a guarantee. Go wherever you mind least, and ask more questions once you’re there.`,
 ],
 body: `
If you’ve had it with the apps, the obvious next move is to let the people who love you find somebody. It makes a lot of sense. Your coworker has a cousin, and he has a job and a nice laugh, and your coworker isn’t going to send you out with somebody awful when she has to share a printer with you on Monday. So you go, and you’ve put on the good earrings, and it can still go every bit as badly as anything you ever found on your phone.

That’s confusing, because this was supposed to be the careful way to do it. So where are you supposed to meet someone?

## Plenty of people still get introduced

The old way hasn’t disappeared. When Pew Research Center asked in 2019, 32% of American adults with a partner said they’d met through friends or family, which was more than any other answer. That counts everybody with a partner, including people who met decades ago. Among couples who’d been together less than three years it was close to a tie, with 28% meeting online and 27% through friends or family.

## Whether it works out better

It doesn’t seem to, at least not by much. One big study surveyed more than 19,000 Americans who got married between 2005 and 2012 and asked the ones who were still married how satisfied they were with the marriage, on a 7-point scale. People who met through friends averaged 5.47, and people who met in a bar or club averaged 5.39, so all that vetting was worth less than a tenth of a point. The ones who met online came out a little higher, at 5.64, but you should know that a dating site, eHarmony, paid for the survey, and the lead researcher was one of its advisers.

Then in 2025, a study of 6,646 people in 50 countries found the opposite about meeting online. Couples who’d met in person were a bit happier, though that difference was small, too. And a Stanford sociologist who has studied how couples meet for years wrote with his colleagues that once people are in a relationship, how they met doesn’t determine how good it is or how long it lasts.

There’s a catch in all of this, which is that these studies are about people who ended up together. They can’t tell you how many bad dinners came first, or whether your friends’ picks waste less of your time than an app does. We looked for a study that counted, and we didn’t find one.

## What your friend can and can’t tell you

The Stanford sociologist and his colleagues do point out that when friends and family introduced people, somebody you trusted had checked him out and was vouching for him, and we think that counts for something. It’s harder to be rude to a woman when she knows your aunt.

But your coworker knows her cousin as a cousin. She knows he shows up for birthdays and helped somebody move. She’s never been on a date with him or waited three days for him to answer a text, and there may be things he hasn’t told the family, because people don’t usually bring those up while passing the potatoes. She might also know something and not mention it, thinking it’s his to tell.

> Your coworker can tell you he’s a good cousin. She can’t tell you whether he’ll be a good boyfriend.

She also wants it to work out. Researchers at Duke and Harvard found that matching people up makes the matchmaker happier, so somebody’s having a nice time either way. And if it goes badly, you may feel you can’t say so, since he’s her cousin and you like her.

People shade the truth wherever they meet, and it isn’t only men who do it. A University of Kansas researcher asked more than 5,000 people on a matchmaking site how likely they’d be to lie to a date about things like their age, their past relationships and what they were looking for. Men admitted to a bit more of it overall, but women did it, too. The researcher said the amount of lying was quite small, and that the same things that shape dating in person shape it online.

If you’re the one doing the setting up, say what you don’t know. “He’s lovely to work with, and I have no idea what he’s like as a boyfriend” is a very useful sentence. And let your friend tell you honestly how it went.

## Does anybody want something serious?

A lot of people say so. In a report on a 2025 survey of unmarried Americans ages 22 to 35, 83% of women and 74% of men said one reason to date is to find a serious relationship. The report is mostly about people who expect to get married someday, so that probably pushes the numbers up.

If you’ve ever had trouble telling what somebody wants from you, Pew’s 2019 numbers might help. They cover single adults of all ages who were looking. Only 28% wanted nothing but a committed relationship and 20% wanted nothing but casual dates. The other half, 53%, were open to either one. Women were more likely than men to want only a commitment, 36% to 22%. So when a man says he’s seeing where things go, he may be telling you the truth, although it’s not much use to you if you already know where you’d like to go.

## So where do you go?

We’d love to hand you an address. The closest thing we found is that a lot of couples say they were friends first. Researchers in Canada put together seven groups of people, almost 1,900 in all, and about two-thirds said their relationship had started as a friendship. Many of them were college students, they were going from memory, and nobody defined “friendship” for them, so take it as a rough number.

It does fit with something we believe anyway, which is that it helps to see a person more than once with nothing riding on it. A choir will do, or a trivia team, or the same dog park at the same time every day. You can learn a lot about a man by watching him lose at trivia. And if nobody there turns out to be for you, you still had somewhere to be on Tuesday.

If somebody wants to set you up, let them, but ask a few questions first. Does he know what you’re looking for? Does he know he’s being set up? You could also ask her what she’d want to find out first if she were the one going out with him. Then ask him what he’s looking for yourself, early on. And even if he comes highly recommended, meet him somewhere public and tell a friend where you’ll be, the same as you would with a stranger, because he still is one.

## What we make of it

If you did it the careful way and it still went badly, we don’t think you did anything wrong, and we don’t think everybody out there is a liar. Our guess is that how you meet somebody matters less than people hope. Some people aren’t looking for anything lasting right now, and that’s fine as long as they say so. We can’t tell you where the good ones are, and we did look. But if you’ve had enough of the apps and the cousins for now, take a few months off. The cousins will keep.
`,
 sources: [
  `[Pew Research Center, dating and relationships report, August 2020 (surveyed October 2019)](https://www.pewresearch.org/wp-content/uploads/sites/20/2020/08/PSDT_08.20.20.dating-relationships.full_.report.pdf)`,
  `[Cacioppo and others, marriages that began online and offline, PNAS, 2013](https://pmc.ncbi.nlm.nih.gov/articles/PMC3690854)`,
  `[Australian National University, on couples who met online in 50 countries, 2025](https://reporter.anu.edu.au/all-stories/couples-who-meet-online-less-happy-in-love-study-shows)`,
  `[PsyPost, on the same 50-country study](https://www.psypost.org/couples-who-meet-offline-tend-to-have-more-satisfying-relationships/)`,
  `[Rosenfeld, Thomas and Hausen, how couples meet, PNAS, 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6731751)`,
  `[Duke, on why matchmaking makes people happy, 2014](https://today.duke.edu/2014/02/matchmakingrelease)`,
  `[ScienceDaily, on the University of Kansas study of lying and online dating, 2010](https://www.sciencedaily.com/releases/2010/03/100303131703.htm)`,
  `[Institute for Family Studies and Wheatley Institute, The Dating Recession, February 2026](https://ifstudies.org/report-brief/state-of-our-unions-2026-the-dating-recession)`,
  `[Pew Research Center, A profile of single Americans, August 2020](https://www.pewresearch.org/social-trends/2020/08/20/a-profile-of-single-americans/)`,
  `[Stinson and others, on friends who become couples, 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8892041)`,
 ],
},
{
 slug: 'dating-after-loss',
 topic: 'Dating', picture: 'frame', panel: 'olive',
 gentle: true, // about grief: no calculator joke, no 'Made me laugh'
 next: ['christmas-morning', 'never-wanted-kids'], // not the lighter dating articles
 title: `Dating again after your partner has died`,
 summary: `He isn’t your ex, you may always love him, and you can still fall for someone new.`,
 short: [
  `You can still love someone who died and fall for someone new. In one study of women who’d remarried after being widowed, most still felt connected to their first husbands.`,
  `The man who died isn’t your ex. You didn’t break up, and that’s as true for a boyfriend or a fiancé as it is for a husband.`,
  `It can be hard on the new person, too. We think talking about it beats acting like there’s nothing to talk about.`,
 ],
 body: `
It might come up over the second drink. He tells you about his divorce, and he’s funny about it, and you hear about the lawyers and the sofa and who got the dog. Then he asks about you, and you have about four seconds to decide whether to say that the last man you loved died. If you do, the table goes quiet and he says he’s sorry, and you find yourself telling him it’s okay, which it isn’t, because now you feel bad for him, too. If you don’t, you drive home feeling like you left somebody out.

We’ll say “he” for the person you lost and for the new one, but it’s the same if either of them is a woman.

## He isn’t your ex

An ex is somebody you’re not with anymore because one of you left, or you both agreed it was over. When your partner dies, you haven’t broken up. You were together, and you may well still love him, and then a perfectly nice person across the table calls him your ex. Most people don’t mean anything by it, and it’s probably the only word they had handy, but it’s the wrong one. On the grief site What’s Your Grief, a reader called a man’s late wife his ex, and Litsa Williams, who writes for the site, answered, “She is not his ‘ex’ wife, as you describe her. She is his wife who has died.”

It can be harder to explain if you weren’t married. There’s no word like “widow” for you if it was your boyfriend or your fiancé who died, so people may not understand how much you lost, or they’ll ask how long the two of you were together, as if there’s a minimum. Grief experts talk about disenfranchised grief, which is grief that other people don’t really acknowledge, and What’s Your Grief includes losing an unmarried partner on its list of examples. You can say “my late boyfriend” or “my late fiancé,” or you can just say his name.

## Loving two people

People used to be told that grieving meant letting go. By 2004, experts had started to question that advice, and the American Psychological Association’s magazine reported that grief counseling should help people keep a healthy bond with the person who died.

Keeping that bond doesn’t seem to stop people from building a life with someone new. Researchers in Israel interviewed 29 women who’d been widowed young, most of them by war, and had married again. More than 30 years after their first husbands died, 22 of the women still kept up a connection to them, and most of those women said their second husbands accepted it. One described feeling close to both men, and said she didn’t want to give up on either of them. It’s a small study of women in long second marriages, so it can’t tell you how your third date is going to go, but we found it comforting.

> You can love someone new without taking anything away from the man you lost.

Some women seem to manage this easily and others really struggle, and plenty are probably fine until a certain song comes on in the grocery store. Some don’t want to date at all. In a 2019 Pew Research Center survey, 74% of widowed single adults said they weren’t looking for a relationship or dates. If you are looking, that’s just as normal, and nobody gets to tell you it’s too soon or that you should have started by now.

## It can be hard on the new man, too

Think about it from his side of the table. When a woman talks about her ex-husband, the new man hears what was wrong with the guy, probably in detail. When she talks about a man who died, he’ll probably hear mostly the good things, and he could easily wonder how he measures up. You may not be comparing them at all. You might just be telling a story about a trip you took, the way he tells you about his, but he may hear it as a comparison.

It isn’t only men who feel this way. Another Israeli study interviewed 30 women whose partners were widowers, and they talked about wondering whether he’d pick them or his first wife if he had the choice. “I’ll always be the second wife,” one said. Some needed to hear their partner say he loved them, and one said she felt secure because hers kept showing her he did. We didn’t find a study that asked men who date widows, but we’d guess a lot of them feel the same.

Our opinion is that it’s a different love, because he’s a different man, and by now you’re a different woman, too. Loving someone and losing him is part of who you are, and the new man can’t really get to know you and skip that part.

## Having to pretend

You can complain about an ex-husband all through dinner and nobody minds. Say one fond thing about a man who died, though, and people start studying the menu. A sudden death or a long illness, either one makes people nervous, and plenty of them are scared of saying the wrong thing. If you’re the one grieving, you can often tell. In a 2022 survey in the UK, a third of people said they’d often avoided talking about their loss because it would make others uncomfortable.

So we suspect a lot of women quietly edit. You put the pictures in a drawer, and the story about the trip becomes a story about a trip you took with “a friend,” and you act as if that part of your life never happened so the new relationship will have a chance. We don’t think it’s fair that anyone should have to do that. Nobody owes the whole story to a first date, but keeping it up for months is a lot to ask of yourself, and he’d be getting to know you with a big piece missing.

One of the remarried widows in the Israeli study had kept her grief from her second husband for years. When she finally told him, he cried, and they went to the cemetery together. She said she felt guilty but also very relieved, and she thought he was relieved, too.

## What might help

You don’t have to tell the whole story on a first date, and you never have to explain how he died. You could say, “My partner died, and I’d love to tell you about him sometime, but right now I want to hear about your dog.” If somebody calls him your ex, it’s fine to say, “He’s not my ex. We were together when he died.”

Once things are more serious, tell the new man what you need, like that the picture is staying on the shelf, or that a couple of days a year are going to be hard. Tell him how you feel about him, too, in plain words, because he may be wondering and not want to ask. Another of those women said she’d decided that if she ever remarried, it would be to a man she could talk to about her first husband.

And if the grief is making it hard to get through your days, whether you’re dating or not, a grief counselor can help with that.

## If you’re the one dating her

Ask her what his name was, and what he was like. You don’t need to say anything wise. If you’re feeling second best, tell her so, because she can’t reassure you about something she doesn’t know is bothering you. That will go a lot better than asking her to put the pictures away.

You might find out that you can’t be with someone who still loves the man she lost, and if so, tell her kindly and tell her soon. But she already knows you’re not him, and she came to dinner with you anyway.
`,
 sources: [
  `[Dekel and Shorer, on continuing bonds in remarried widows’ marriages, 2022](https://www.racheldekel.com/uploads/4/4/6/5/44658145/dekelshorer2022.pdf)`,
  `[Study of women whose partners are widowers, Frontiers in Psychology, 2022](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2022.870467/full)`,
  `[American Psychological Association, Monitor on Psychology, on grief, November 2004](https://www.apa.org/monitor/nov04/grief.html)`,
  `[Pew Research Center, A profile of single Americans, August 2020 (surveyed October 2019)](https://www.pewresearch.org/social-trends/2020/08/20/a-profile-of-single-americans/)`,
  `[What’s Your Grief, on dating a widow or widower](https://whatsyourgrief.com/dating-a-widow-or-widower-faqs/)`,
  `[What’s Your Grief, 64 examples of disenfranchised grief](https://whatsyourgrief.com/64-examples-of-disenfranchised-grief/)`,
  `[Marie Curie, on fear of upsetting others when talking about grief, March 2022](https://www.mariecurie.org.uk/media/press-releases/a-third-of-people-in-uk-fear-upsetting-others-talking-about-grief)`,
  `[Sue Ryder, on not knowing what to say, February 2020](https://www.sueryder.org/news/JustSaySomething)`,
 ],
},
{
 slug: 'wrong-men',
 topic: 'Dating', picture: 'taco', panel: 'blush',
 title: `Why do you keep picking the wrong men?`,
 summary: `People love to ask a single woman what she’s doing wrong, so we looked up how well anybody can pick.`,
 short: [
  `When dating doesn’t work out, people like to ask the woman what she did wrong. Research suggests it’s very hard for anybody to tell ahead of time who’ll work out.`,
  `About seven in ten online daters say it’s very common for people on the apps to lie to look better, so you’re often choosing with bad information.`,
  `You may have a type, and it’s worth knowing what it is. You still aren’t responsible for what somebody hid from you.`,
 ],
 body: `
You’ve just told the story of the latest one, who was great for about two months and then wasn’t, and somebody puts down her fork and asks you, very kindly, what it is about you that keeps choosing the wrong men.

The person asking has often been off the market for a long time. She met somebody in a college dining hall and married him, and she has never had to judge a stranger by six photos and a line about tacos. You say something polite. Then you’re mad about it the whole drive home, and for about a week you keep thinking of better answers.

## Why people ask

Most of them probably don’t mean it as an insult. Psychologists call this habit the correspondence bias, which is when we see how something turned out for a person and decide it’s because of who she is, even when her situation explains it just fine. Your friend sees five men who didn’t work out and only one of you, so you look like the thing they have in common.

But dating has changed a lot since your friend was doing it. In 1995, about 2% of straight couples in the US had met online, and by 2017 it was 39%. Over the same years, the share who met through friends fell from 33% to 20%. When a friend set you up, somebody had already spent a few barbecues with the guy and could tell you he was sweet, or that he still owed everyone money. On an app, you’re the first one to check.

As for whether women get asked this more than men do, we couldn’t find a study that counted. The closest one asked 286 single people over 36, in the US and Canada, what they thought other people say about singles. The women said single women get called “high maintenance” and “bitter,” and in one of the study’s two surveys, the men said single women get called “picky,” too. The men said single men get called “immature” and “slobby.” The women saw more unfairness aimed at single women, but when people were asked how they’d been treated themselves, there wasn’t a clear difference between women and men. So single men may be getting a version of this question at their own family dinners.

## You can only pick from what you’re shown

In a 2019 Pew Research Center survey, 71% of people who’d dated online said it’s very common for people on those sites to lie about themselves to seem more desirable. An older study went and checked. Researchers compared 80 online daters in New York City with their own profiles, and 81% had fudged their height, their weight or their age. Both women and men did it, and most of the fibs were small.

Most of us could forgive half an inch of height. The trouble is that you can’t check the important things with a tape measure. You find out whether a man is kind when he’s tired, or whether he meant it when he wrote “looking for something serious,” by spending time with him, and until then you’re going on what he told you.

## The experts can’t do it, either

In 2017, researchers had people fill out questionnaires on more than 100 traits and preferences and then sent them on four-minute speed dates. They gave all of it to a computer to see if it could work out who would click with whom. It could tell who was generally popular, but it couldn’t predict which two people would especially want each other. Even the lead researcher was surprised that it couldn’t do that part at all.

It doesn’t get much easier once you’re dating, at least at first. Another study asked more than 800 people to look back on their past relationships from the day they met, and the short ones and the long ones looked nearly the same in the beginning. The differences tended to show up weeks or months in. So if it took you two months to see that he wasn’t right for you, you weren’t being slow. It takes most people a while.

> If it took you two months to see that he wasn’t right for you, you weren’t being slow. It takes most people a while.

## Is any of it you?

Some of it might be, and we’d be lying if we skipped this part.

Women do seem to be a little harder to please, or clearer about what they want, depending on who’s telling it. Among people who told Pew in 2019 that dating had been difficult, 56% of women said a major reason was finding someone who met their expectations, compared with 35% of men. But even more of those women, 65%, said a major reason was finding someone who wanted the same kind of relationship they did, and we wouldn’t call that picky.

People also have types. A study of 332 people in Germany found that somebody’s current partner tended to have a personality like their ex’s, more than you’d expect by chance. It wasn’t a huge effect, and having a type isn’t necessarily bad. But the researchers did suggest that if you keep running into the same problems, you might ask whether you keep going for the same personality.

That’s a fair thing to think about on your own time. Did something bother you on the third date, and did you talk yourself into ignoring it? Is it the same fight every time with a different person? If so, that’s useful, and a good friend or a therapist can help you sort through it. If he lied to you, though, that was his decision. And if somebody hurt you or scared you, please don’t let anyone tell you that you picked it.

## For the next dinner

You don’t have to answer the question. If you’d like to, you could say, “I had the same information you would’ve had,” or you could hand over your phone and let her pick the next one, which tends to end the conversation or make it a lot more fun.

And if you’re the one who’s tempted to ask, try “That’s disappointing, what happened?” and then listen to the whole story. Please don’t bring up your neighbor’s son unless you’ve actually met him.

You went out with some people and gave it a fair try, and it didn’t work out. That’s how dating goes for nearly everyone, right up until it does work out, or until you decide you’d rather be home.
`,
 sources: [
  `[Gilbert and Malone, The Correspondence Bias, Psychological Bulletin, 1995](https://scholar.harvard.edu/files/danielgilbert/files/gilbert__malone_correspondence_bias.pdf)`,
  `[Rosenfeld, Thomas and Hausen, how couples meet, PNAS, 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6731751)`,
  `[“Cat Ladies” and “Mama’s Boys,” study of stereotypes of single women and men, 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10860362/)`,
  `[Pew Research Center, The virtues and downsides of online dating, 2020](https://www.pewresearch.org/internet/2020/02/06/the-virtues-and-downsides-of-online-dating/)`,
  `[Toma, Hancock and Ellison, Separating Fact From Fiction, 2008](https://socialmedialab.sites.stanford.edu/sites/g/files/sbiybj22976/files/media/file/toma-pspb-separating-fact-from-fiction.pdf)`,
  `[Association for Psychological Science, on Joel, Eastwick and Finkel’s speed dating study, 2017](https://www.psychologicalscience.org/news/releases/romantic-matches-are-hard-to-predict.html)`,
  `[UC Davis, on short-term and long-term relationships, 2018](https://www.ucdavis.edu/news/long-term-and-short-term-relationships-initially-indistinguishable)`,
  `[Pew Research Center, Personal experiences and attitudes of daters, 2020](https://www.pewresearch.org/social-trends/2020/08/20/personal-experiences-and-attitudes-of-daters/)`,
  `[Park and MacDonald, on dating a type, PNAS, 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6600925)`,
  `[University of Toronto, on the same study](https://www.eurekalert.org/news-releases/745026)`,
 ],
},
{
 slug: 'never-wanted-kids',
 topic: 'Being single', picture: 'lunch', panel: 'olive',
 title: `You never wanted kids. Then your friends had them.`,
 summary: `What it’s like to never want kids, and to miss your friends once they have them.`,
 short: [
  `A lot of women never want kids, and the share of childless adults who say they don’t want any has doubled since 2002.`,
  `After a wedding or a baby, friends usually do see less of each other. It makes sense to be sad about that, even while you’re picking out the shower gift.`,
  `One study found that moms were in touch with friends more often again once the first kid was about five.`,
 ],
 body: `
When your friend tells you she’s pregnant, you scream, because of course you do. You want to know when she’s due and whether her mother knows yet and what she’s really been drinking at dinner since October. It’s great news. Then a little later, maybe in the car, it occurs to you that this is the person you call when you’re hungry and free in five minutes, and you won’t be able to do that for a good long while.

## Some women just don’t want kids

We mean women who never wanted them, which is a very different thing from wanting them and not being able to, or running out of time. If that’s what happened to you, we’re sorry, and feel free to skip down a bit.

If you’ve known since you were about nine that you didn’t want to be anybody’s mother, you’ve probably had to explain it to a surprising number of people, some of them at work. They say you’ll change your mind, or it’s different when it’s your own, or you just haven’t met the right person yet.

More people do say it out loud now. In 2002, 14% of American adults without children said they didn’t want any, and by 2023 it was 29%. There’s often no big story behind it, either. When the Pew Research Center asked women under 50 who don’t expect to have kids about their major reasons, 64% said they just don’t want to.

That answer can really bother people, and one researcher measured how much. In a 2017 study, 197 college students read about a married person who either had two kids or had decided not to have any. They felt more moral outrage toward the one who’d decided against it, meaning anger, disapproval and disgust, and they figured that person had a less fulfilling life. It was a small study at one university, so we wouldn’t hang the whole country on it, but anybody who’s said “I don’t want kids” at a baby shower will recognize the look.

Women report more of the pressure, too. Pew asked adults 50 and older without children whether they’d felt pushed by society to have them when they were younger, and 42% of the women said yes, at least sometimes, compared with 27% of the men.

When nothing else works, people bring up regret, usually with a warning about being old and alone. Researchers in Michigan checked on that one. They compared people 70 and older, and the ones who’d never wanted children didn’t have any more regret about their lives than the parents did.

## Then your friends start having them

She used to be able to meet you for lunch with five minutes’ notice. Now the two of you are looking at a Thursday three weeks away, for half an hour, somewhere near her house, and there’s a decent chance she’ll cancel that morning because the baby has a fever or was up all night. You write back that it’s completely fine, and it is, because who gets mad at a baby? But you were already dressed, and you’d been looking forward to it since the beginning of the month, and now you’re eating a sandwich over the sink.

A wedding can do this too, only more quietly. Researchers in Switzerland who followed people for years found that women were in touch with their friends about 28% less after they moved in with a partner or got married, and men about 23% less. A second study, using the same survey, found that contact with friends drops after a baby as well.

When you’re single, a friend like that tends to hold a lot of jobs. She’s your emergency contact and your plus-one, and she’s the only person who knows the entire saga with your boss, so you really feel it when she gets busy. Women who have babies around the same time at least end up at the same playground. You won’t be joining them there in a couple of years, and you can be completely sure you don’t want kids and still feel left out when your friends are all at the playground.

> You can be completely sure you don’t want kids and still feel left out when your friends are all at the playground.

## We’d call it grief

Grief may sound like a big word when she texted you a picture of the baby’s foot an hour ago. We couldn’t find a study on it, so this is only our opinion. But you had something you loved, the easy version of this friendship where nobody needed a calendar, and it’s gone at least for now.

It’s also hard to say to anyone. Nobody wants to be the person who made somebody else’s baby about herself, so you keep it to yourself and end up feeling guilty on top of sad. We don’t think it makes you jealous or selfish. You’re glad she got the life she wanted and you miss her, and most days you’ll probably feel some of each.

## What might help

She may well be missing you, too. In a 2024 survey of 265 parents, about two-thirds said being a parent sometimes or frequently felt isolating and lonely. So tell her you miss her, which goes over a lot better than telling her she’s always busy.

It also helps to quit holding out for a proper lunch. Bring the sandwiches to her house, or ride along to the pharmacy, or sit on the floor and talk while she folds shirts the size of a napkin. Keep asking her to things even when you’re pretty sure she’ll say no, because one of these days she’ll be able to come, and it’s nice to still be asked.

And tell her what’s going on with you. It’s easy to decide your news is too small to compete with a newborn, and then six months go by and she has no idea you changed jobs. In the meantime, see more of whoever is still free at noon. It was a lot to ask one friend to be your lunch date, your plus-one and your emergency contact, even before the baby.

If you’re the one with the baby, and you’re reading this during a nap, call your friend and ask how she’s doing. Then let her go on for a while.

## Does it get better?

Some of it does. In that second Swiss study, mothers did end up with fewer friends. But women who’d had their first child around the usual age were in touch with friends more often again as the child got older, starting at about five. And when Pew asked adults 50 and older without children how not having kids had affected their friendships with people who do, 73% said it hadn’t made a difference either way.

Not every friendship makes it, and we won’t pretend otherwise. But at some point that baby goes to kindergarten, and your friend has a free morning and nobody to have lunch with, and you’re the one she used to call.
`,
 sources: [
  `[Michigan State University: More U.S. nonparents never want children (2025)](https://msutoday.msu.edu/news/2025/04/msu-study-finds-number-of-us-nonparents-who-never-want-children-is-growing)`,
  `[Pew Research Center: The experiences of U.S. adults who don’t have children (2024)](https://www.pewresearch.org/social-trends/2024/07/25/the-experiences-of-u-s-adults-who-dont-have-children/)`,
  `[Pew Research Center: Relationships and caregiving among adults without children (2024)](https://www.pewresearch.org/social-trends/2024/07/25/relationships-and-caregiving-among-adults-without-children/)`,
  `[Ashburn-Nardo: Parenthood as a moral imperative? Sex Roles (2017)](https://link.springer.com/10.1007/s11199-016-0606-1)`,
  `[Neal and Neal: Childfree adults in Michigan, PLOS ONE (2023)](https://pmc.ncbi.nlm.nih.gov/articles/PMC10075426)`,
  `[Kalmijn: Age, marriage, parenthood and social contacts (2012)](https://matthijskalmijn.nl/onewebmedia/Kalmijn%20-%20ALCR%20-%20Life%20course%20changes%20and%20networks.pdf)`,
  `[Rözer, Poortman and Mollenhorst: The timing of parenthood and social contact, Demographic Research (2017)](https://www.demographic-research.org/volumes/vol36/62/36-62.pdf)`,
  `[Ohio State University: Loneliness among parents (2024)](https://wexnermedical.osu.edu/mediaroom/pressreleaselisting/new-survey-finds-loneliness-epidemic-runs-deep-among-parents)`,
 ],
},
{
 slug: 'christmas-morning',
 topic: 'On your own', picture: 'tree', panel: 'blush',
 gentle: true, // no joke about bills after the 988 note
 title: `Waking up alone on Christmas morning`,
 summary: `The day can turn out fine, but the first hour is quiet, and it’s okay to say so.`,
 short: [
  `You can like your life and still have a hard time with Christmas morning, especially the first hour of it.`,
  `About 40 million American homes have one person in them, so a lot of people are making coffee for one.`,
  `Nothing here will fix the morning, but there are some decent ways to spend it.`,
 ],
 body: `Around 7:40 on Christmas morning you wake up, and the house sounds exactly the way it did yesterday. Nobody’s jumping on the bed or arguing about who gets to open the first present. You may have a tree, because you like a tree, and there may be one gift under it that’s for the cat, who doesn’t know what day it is. Then you pick up your phone and everybody you’ve ever met is in matching pajamas.

The rest of the day might be lovely. Maybe you’re due at your sister’s for dinner, or there’s a movie you’ve been waiting to see. None of that does much for you at 7:40.

## Why the first hour is the hard one

Most holiday advice is about filling up the day, so people tell you to volunteer, or host a dinner, or take yourself somewhere. That’s good advice for noon. But if you grew up with Christmas, a lot of the magic was in the waking up, because somebody had stayed up late making it happen for you, or you were the one staying up late to make it happen for them. When you live alone, you’re in charge of the Christmas magic, and you haven’t even had breakfast.

> When you live alone, you’re in charge of the Christmas magic, and you haven’t even had breakfast.

How hard the morning is also depends on why you’re waking up alone. If you used to share this morning with someone who has died, the quiet can feel enormous. If your kids are at their dad’s until two, you’re sitting in a living room that’s ready for them and they aren’t in it. And you can have lived alone for years, and mostly love it, and still get caught off guard once a year in your robe. We don’t think that says anything about whether you picked the right life.

## Other people’s mornings are mixed, too

In September 2026, Pew Research Center asked more than 5,000 American adults about the holidays. Most of them, 89%, called the season joyful, and a quarter called it sad. Two-thirds said they felt some of both, good and bad, so some of those people in the matching pajamas are having a complicated morning themselves.

And there are a lot of quiet houses out there. The Census Bureau counted 39.7 million one-person homes in 2025, which is 29% of all the households in the country. Some of those people have company coming at ten and some of them don’t.

## Do your own traditions help?

You’ve probably been told to make your own traditions, so we looked up whether that works. Researchers surveyed people about how they’d spent Christmas, New Year’s Eve and Easter, and the ones who had family rituals tended to enjoy the holiday more. Rituals that people did alone were rare, and they weren’t linked to enjoying it more.

So if you’ve ever made yourself the fancy cinnamon rolls and felt about the same afterward, you didn’t do it wrong. They’re good cinnamon rolls, but they can’t ask you how you slept. Those findings are averages, too, and only a small number of people in the research did something alone. If you love your traditions, keep them. We’d just feel funny promising you they’ll do the trick.

## A few ways to spend it anyway

Put something under the tree for yourself. In a December 2026 YouGov poll, 52% of women celebrating Christmas said they’d buy themselves a gift, so go ahead and wrap it and act surprised. It might help to leave your phone alone for the first hour, since the pajama pictures will still be there at nine. When you do pick it up, text somebody. Researchers have found that people enjoy hearing from someone more than the sender expects, especially when it comes as a surprise.

You could also get Chinese food and go to a movie, which Jewish Americans turned into a Christmas tradition of their own generations ago, partly because the Chinese restaurants were open when almost nothing else was. Or send your own holiday card. NPR talked to single people in 2024 who mail out cards starring themselves, their trips and their pets, and your cat probably has a good side.

Going back to sleep counts, too. It’s a day off and nobody’s going to wake you up.

## If you know someone who’s alone that morning

Inviting her to dinner is lovely and you should do it, but dinner’s at four. Text her at eight. “Merry Christmas, are you up?” is plenty. If there’s room on your couch, ask her to come for the presents and stay for the ham, and if she says she’d rather be home, believe her.

As for that first hour, it does pass, usually around the time the coffee kicks in and somebody calls and the cat decides the box is better than the present. After that it might turn into a great day, or it might be a Friday with ham.

Merry Christmas from Split the Bills.

*If today feels heavier than quiet, you don’t have to sit with it by yourself. In the US, you can [call](tel:988) or [text](sms:988) 988 any time, day or night. It’s free, and you can call just because you need someone to talk to.*`,
 sources: [
  `[Census Bureau, families and living arrangements, December 2025](https://www.census.gov/newsroom/press-releases/2025/families-and-living-arrangements.html)`,
  `[Pew Research Center, How Americans Feel About the Holidays, December 2026](https://www.pewresearch.org/religion/2026/12/03/how-americans-feel-about-the-holidays/)`,
  `[Sezer and others, Family Rituals Improve the Holidays, 2016](https://www.journals.uchicago.edu/doi/10.1086/688495)`,
  `[YouGov, on buying yourself a Christmas gift, December 2026](https://yougov.com/en-us/articles/56207-christmas-self-gifting-what-americans-plan-to-buy-for-themselves)`,
  `[American Psychological Association, on reaching out to friends, 2022](https://www.apa.org/news/press/releases/2022/07/friends-enjoy-being-reached)`,
  `[HISTORY, on Jewish Americans and Chinese food at Christmas](https://www.history.com/articles/jews-chinese-food-christmas-immigrants-new-york)`,
  `[NPR, on single people sending holiday cards, December 2024](https://www.npr.org/2024/12/19/nx-s1-5231604/single-women-christmas-cards-holidays)`,
  `[988 Lifeline](https://988lifeline.org/)`,
 ],
},
{
 slug: 'who-throws-the-party',
 topic: 'Being single', picture: 'bookcase', panel: 'blush',
 title: `Who throws the party when you’re single?`,
 summary: `You’ve been to every wedding, shower and first birthday, and nobody brought a cake when you built the bookcase.`,
 short: [
  `Weddings and babies come with a party built in. Promotions, degrees, first homes and bookcases mostly don’t.`,
  `Single women show up for everybody else’s big days, and it’s fair to want somebody to show up for theirs.`,
  `Go ahead and ask for the party. And if you have a single friend, throw her one before she has to ask.`,
 ],
 body: `The instructions for the bookcase had a drawing of two people building it, and she was only one person. She got the box up two flights of stairs by herself, one step at a time, apologizing to a neighbor the whole way. She laid out all 46 screws. She put one shelf in backward, swore under her breath, and took it out again. Three hours later it was standing, and it was straight, and it had books on it, and she looked around for somebody to show.

There was nobody there.

## You’ve been to a lot of parties

Think about the last few years. You’ve probably done engagement parties and bridal showers, and weddings you had to fly to, and the baby shower game where you guess the size of the bump. You’ve been to a first birthday for a person who slept through it and a graduation in full sun on metal bleachers. You brought something from the registry every time, and you were truly happy for them.

It isn’t cheap, either. The Knot asked 1,000 American adults, and going to one wedding in 2024 cost guests an average of $610, or $1,680 if they had to fly.

Single people do a lot of this showing up. One study of national surveys found that people who had always been single were more connected to their friends, neighbors, parents and siblings than married people were, and that included giving help as well as getting it.

## Nobody makes a registry for a promotion

There’s no invitation or gift table when you finish the degree or pay off the car. There’s no party when you sign the divorce papers and finally sleep through the night, or when you make it through your first year as a widow, and those might be the hardest things you ever do.

Or take buying a home on one paycheck, which plenty of women pull off. In the National Association of Realtors’ 2026 report, single women were 25% of first-time home buyers and single men were 12%. A couple gets a toaster for getting married, and a woman who buys a whole house gets a “congrats!” and a mortgage.

> A couple gets a toaster for getting married, and a woman who buys a whole house gets a “congrats!” and a mortgage.

*Sex and the City* covered this back in 2003. Somebody walks off with Carrie’s $485 shoes at a friend’s baby shower, and the friend thinks that’s a silly amount to spend on shoes. So Carrie adds up what she’s spent on that friend’s engagement, wedding and babies, and it comes to more than $2,300. Then she announces that she’s marrying herself and she’s registered for the shoes. She gets them, and we’ve been thinking about it ever since.

## Why it happens

We’re not mad at the bride, and your friends aren’t ignoring you on purpose. Weddings and babies come with instructions. Somebody picks a date and somebody makes a list, and everyone knows what to do. Nobody knows what to do with “I got my license to practice nursing” or “I can finally afford my own place,” so they text you a heart and get on with their day.

If you live with someone, there’s at least a person across the kitchen who hears it first, although whether that person looks up from their phone is another article. When you live alone, you can get the best news of your year and end up telling the dishwasher.

That’s a shame, because telling people does something. Researchers have found that people feel better on days they share good news, and not only because the news was good. It helps even more when the other person gets excited with them.

## Getting yourself a party

You may have to ask, which is annoying, and we think you should do it anyway. Be specific: “I got the promotion and I want to celebrate. Dinner on the 14th. I’m picking the place.” Put a friend in charge of the cake so you aren’t planning the whole party yourself. It helps to call it something, too, because people know how to come to a housewarming or a Paid It Off Party, or even a bookcase unveiling if there are snacks.

Your friends may be happier to do this than you think. Stanford researcher Xuan Zhao found that people underestimate how willing others are to help, and how good it feels to be the one helping.

If you’d really rather celebrate alone, that’s fine too. Get the good takeout and use the nice glass.

## If you love a single woman

Don’t wait for her to plan it, because she’s planned plenty. Ask her what she’s proud of lately, and then do something about the answer. Put her big days in your calendar, like the interview, the closing date and the first day of the new job. Send her flowers sometime when nobody has died or broken up with her. And offer to hold the other end of the bookcase.

About that bookcase, by the way. In one well-known experiment, people were willing to pay 63% more for an IKEA storage box they’d put together themselves than for the same box already built, and they liked it more, too. So if you made something this year, and it can be a shelf or a career or a life that finally feels like yours, take a picture and send it to somebody who’ll make a fuss. You can mention that you’re accepting cake.`,
 sources: [
  `[The Knot, average wedding guest cost](https://www.theknot.com/content/wedding-guest-cost)`,
  `[Bella DePaulo in Psychology Today, on Sarkisian and Gerstel’s 2015 study of single people’s connections](https://psychologytoday.com/za/blog/living-single/201509/single-and-lonely-the-truth-may-be-exactly-the-opposite)`,
  `[National Association of Realtors, takeaways from the 2026 Profile of Home Buyers and Sellers](https://www.nar.realtor/news/economists-outlook/top-10-takeaways-from-nars-2026-profile-of-home-buyers-and-sellers)`,
  `[TIME, on the Sex and the City episodes that hold up](https://partners.time.com/7289901/sex-and-the-city-episodes-age-well)`,
  `[IMDb, A Woman’s Right to Shoes](https://www.imdb.com/title/tt0698609/plotsummary)`,
  `[Gable and others, What Do You Do When Things Go Right?, 2004](https://pubmed.ncbi.nlm.nih.gov/15301629/)`,
  `[University of Rochester Medical Center, on sharing good news](https://www.urmc.rochester.edu/behavioral-health-partners/bhp-blog/february-2024/good-news-sharing-and-responding)`,
  `[Stanford, Asking for help is hard, but people want to help more than we realize, 2022](https://news.stanford.edu/stories/2022/09/asking-help-hard-people-want-help-realize)`,
  `[Zhao and Epley, on underestimating people’s willingness to help, Psychological Science, 2022](https://journals.sagepub.com/doi/10.1177/09567976221097615)`,
  `[Norton, Mochon and Ariely, The IKEA Effect: When Labor Leads to Love](https://dash.harvard.edu/server/api/core/bitstreams/7312037d-2473-6bd4-e053-0100007fdf3b/content)`,
 ],
},
{
 slug: 'situationship',
 topic: 'Dating', picture: 'toothbrushes', panel: 'olive',
 title: `Are you in a situationship?`,
 summary: `You have a toothbrush at their place and no idea what you are: a kind but honest guide to the situationship.`,
 short: [
  `A situationship is more than friends and less than official, and nobody wants to be the one to bring it up.`,
  `They’re common. In a 2024 poll, about two in five American adults said they’d been in one.`,
  `If you’re both happy with it, enjoy it. If you’re quietly waiting for it to turn into something else, you’re better off asking.`,
 ],
 body: `You have a toothbrush at their place. You know their coffee order and their work drama and the name of their childhood dog, and you’ve met the roommate. You even went to a wedding together, and in the pictures you’re labeled “and friend.” So what are you, exactly?

If your stomach dropped a little just now, pull up a chair.

## What counts as one

Merriam-Webster calls it an informal romantic or sexual relationship that the people in it haven’t formally defined or committed to. The word has been around since at least the 2000s, though people were probably doing this long before anyone named it.

Casual dating is a little different, because there you both know it’s casual. In a situationship you’re doing all the relationship things and nobody will say the word relationship.

## You might be in one if

- You’ve practiced saying “so, what are we?” in the shower.
- You introduce them by their first name only, then change the subject.
- Plans get made the same day, usually after 9 p.m.
- They talk about next summer, but you’re not in it.
- Your friends have stopped asking and started exchanging looks.
- You’ve read one text out loud to three different people, looking for clues.

If you said yes to three or more, you might be in one, and plenty of other people have been, too. YouGov asked about 1,100 American adults in January 2024, and 39% said they’d been in a situationship. Among adults under 35 it was half. You can’t pin it all on the apps, either, because more than half of the people who’d been in one said it started in person.

## Why smart people stay

Well, the good parts are good. You have company, and inside jokes, and somebody to text when a stranger on the bus is eating a whole rotisserie chicken.

There’s hope in it, too. In one small study of young adults, many saw their situationship as a possible road to a real relationship. The lead researcher called it “relationship purgatory,” which is rude but fair. And asking feels risky, because as long as you don’t ask where this is going, nobody can tell you it isn’t going anywhere.

> As long as you don’t ask where this is going, nobody can tell you it isn’t going anywhere.

## When it stops being funny

A lot of the time, one person wants a relationship more than the other one does. In a 2026 study, researchers interviewed 14 young adults in Australia, and a common story was one person caring more and trying harder. That happens in official couples as well. In a US study of 315 unmarried couples, about a third had one partner who was clearly more committed than the other.

People assume it’s always the man holding back, and sometimes it is. In a US study of 120 couples living together, the man was clearly less committed in 29% of them, and the woman was in 17%. The Australian researchers found that the less invested person had more of the power, whether that was the man or the woman. So we’re not going to hand you a villain. It could be him or it could be her, and once in a while, friend, it’s you.

The not knowing wears on people, too. In a lab study of dating couples, people who weren’t sure their partner was committed had a bigger rise in a stress hormone during a hurtful conversation than people who felt more sure.

## How to ask

Pick a calm moment, which midnight usually isn’t, and do it in person if you can. Then say what you want in one breath: “I like you, and I want this to be a relationship. Do you?” After that you have to stop talking, and you’ll hate it.

If they say yes, great, buy them a toothbrush to keep at your place. If they say no, that’s going to hurt, but at least you know, and you can stop reading texts out loud to your coworkers. The tricky one is “I’m not ready for a label, but I really like what we have.” We’d take that as a no for now. It may be a kind no, and you still get to decide whether “for now” works for you.

And if you don’t want a relationship either, say so. Plenty of people like to keep things light. Just make sure you’ve both agreed to that out loud, and that it isn’t only you being a good sport.

## If it ends

This may be the worst part, because there’s no breakup when you were never “together.” Nobody brings you soup. One person in the Australian study said you feel like you can’t even be heartbroken, because you weren’t in a relationship.

Of course you can be heartbroken. You lost someone you cared about, and nobody ever filed the paperwork. Psychologists have a name for loss without closure, which is ambiguous loss, and a Cleveland Clinic psychologist’s advice includes naming what you’re going through, leaning on your people and being kind to yourself. If it stays heavy, a therapist can help.

As for whether you’re single, we can’t tell you. But if you’d have to check with somebody else before you answered, that conversation is probably overdue. And if you’re paying your whole rent and buying all your own groceries, you’re already doing the work of being single, and somebody else has a free drawer at your place.`,
 sources: [
  `[YouGov, Half of 18- to 34-year-old Americans have been in a situationship, January 2024](https://yougov.com/en-us/articles/48492-half-of-18-to-34-aged-americans-have-been-in-a-situationship)`,
  `[Merriam-Webster, Situationship](https://www.merriam-webster.com/slang/situationship?dir=a&lang=en_us)`,
  `[Word Spy, Situationship](https://wordspy.com/words/situationship)`,
  `[Anderson and Phillips, All the Feels, None of the Labels, Societies, 2026](https://www.mdpi.com/2075-4698/16/2/42)`,
  `[PsyPost, on Langlais and others’ study in Sexuality & Culture, 2025](https://www.psypost.org/2025/08/new-psychology-research-reveals-why-people-stay-in-situationships-231188)`,
  `[Study of uneven commitment in 315 unmarried couples](https://pmc.ncbi.nlm.nih.gov/articles/PMC6408959)`,
  `[Rhoades, Stanley and Markman, on commitment in couples living together](https://pmc.ncbi.nlm.nih.gov/articles/PMC3377181)`,
  `[Priem and Solomon, on uncertainty and stress in dating couples, Personal Relationships, 2011](https://pmc.ncbi.nlm.nih.gov/articles/PMC3113611)`,
  `[Cleveland Clinic, Ambiguous Loss and Grief](https://health.clevelandclinic.org/ambiguous-loss-and-grief)`,
 ],
},
{
 slug: 'marry-your-best-friend',
 topic: 'Money', picture: 'rings', panel: 'blush',
 title: 'Should you marry your best friend for the tax break?',
 summary: 'We ran the 2026 tax numbers on marrying your best friend, and the answer may annoy you both.',
 short: [
  `Marriage doesn’t hand everyone a tax break. If you and your friend earn about the same, the savings can be exactly zero.`,
  `The big winner is a couple where one person earns most of the money, and a single person can’t get that deal at any price.`,
  `Marrying a friend is a real marriage, with real debts and a real divorce. Talk to a lawyer before you talk to a caterer.`,
 ],
 body: `Every group of single friends gets here eventually, usually late at night in the spring, right after somebody has opened their tax return. One of you says, “We should just marry each other,” and everyone laughs, and then it goes quiet for a second because you’re all doing math.

We did the math for you.

## Is the tax break real?

For some couples it is. Married couples who file together get a standard deduction of $32,200 for 2026, and a single person gets $16,100. The lower tax brackets are twice as wide for couples, too.

That sounds like a great deal until you remember that two single people already get two deductions and two sets of brackets. Getting married lets you share them, and sharing only helps if one of you isn’t using all of yours.

## Let’s marry some imaginary friends

These examples are federal income tax only, for 2026, with the standard deduction and no kids unless we say so.

Say you each earn $60,000. Single, you’d pay $5,020 each, or $10,040 together, and married you’d pay $10,040. You got married for the tax break, you saved nothing, and now you have to agree on towels.

> You got married for the tax break, you saved nothing, and now you have to agree on towels.

If one of you earns $90,000 and the other earns $30,000, it gets better. Single, you’d pay $12,390 between you, and married you’d pay $10,040, which saves you $2,350 a year.

It can also go the other way. Say you each earn $60,000, and one of you is a single mom with one child at home. She’s probably filing as head of household, which has a bigger deduction. Leaving out child tax credits, the two of you would pay $8,968 unmarried and $10,040 married, so the wedding costs you $1,072 a year before anyone has bought a cake.

Real couples are split, too. The Congressional Research Service says that in 2023, 53% of married couples filing together paid less because they were married, and 37% paid more. The further apart your paychecks are, the better your odds.

## Are single people getting ripped off?

We have an opinion on this one. Take a person who earns $100,000 and lives alone. She owes about $13,170. A married couple with one $100,000 paycheck owes about $7,640. It’s the same money coming in, and she pays $5,530 more.

That couple is two people living on one paycheck, and it’s only fair to say so. But some single people support a parent or a kid, too, and when they do get a tax break for it, it’s smaller than the married couple’s. Nobody’s landlord takes half off the rent for being one person, either.

It’s been going on a long time. In 1948, Congress started letting married couples be taxed as if each of them had earned half the money, and after that a couple could owe up to 42% less than a single person in a similar situation. Congress brought the gap down in 1969 but didn’t close it.

Other countries do it another way. By one count, 29 of the 38 countries in the OECD, a group of mostly wealthy nations, tax each person on their own, married or not. We’d like to hear more about that, because we don’t think your tax bill should depend on whether somebody proposed.

## Marriage changes more than your taxes

In 2004, the Government Accountability Office counted 1,138 places in federal law where being married can make a difference. Social Security is a big one. A husband or wife may be able to collect on the other’s work record, including after a death, and a best friend of 40 years can’t.

Then there’s the hospital. If you can’t speak for yourself, state law usually puts a spouse at the front of the line to make medical decisions, and while some states let a close friend step in, it’s often only after family. Health insurance works about the same way, since many jobs will cover a spouse and far fewer have a box for “best friend.”

## Before you order the cake

You don’t have to be in love to get a marriage license, but there are some things we’d want our own friends to know first.

- The law can get touchy about it. One legal scholar warns that if friends marry mainly to get a benefit, an agency or a judge could call it a sham. Marrying to get around immigration law is a federal crime, with up to five years in prison.
- When you file together, each of you is responsible for the whole tax bill, even after a divorce.
- In community property states like California and Texas, you can both be responsible for certain debts either of you takes on while you’re married.
- Ending it takes a legal divorce, or in some cases an annulment, and until then you generally can’t file as single.
- One of you might fall in love with somebody else, and then your best friend is also your ex-wife.

## What you can do without a wedding

You can set up a lot of this on paper. Look into a health care proxy, a power of attorney, a will, and a written agreement if you share a home, and name each other as beneficiaries where you can. None of it lowers your taxes, but it does settle who the hospital calls.

Some friends really do want to build a life together, and some of them get married and they’re happy. If that’s you two, see a lawyer and a tax professional first, because we’re a website with opinions.

So, should you? If you want your best friend to be your family, that’s a lovely reason to marry her. Saving $0 on your taxes isn’t. And if you stay single, please don’t decide you’re bad with money because your tax bill is bigger. You’re shopping in a store that only gives coupons to couples.`,
 sources: [
  '[IRS, Revenue Procedure 2025-32, tax brackets and standard deductions for 2026](https://www.irs.gov/pub/irs-drop/rp-25-32.pdf)',
  '[IRS, Publication 504, Divorced or Separated Individuals](https://www.irs.gov/publications/p504)',
  '[IRS, Publication 555, Community Property](https://www.irs.gov/pub/irs-pdf/p555.pdf)',
  '[IRS, Publication 971, Innocent Spouse Relief](https://www.irs.gov/publications/p971)',
  '[Congressional Research Service, Marriage Penalties and Bonuses in the Federal Tax Code, July 2026](https://www.everycrsreport.com/reports/R49020.html)',
  '[Government Accountability Office, Income Tax Treatment of Married and Single Individuals, 1996](https://www.govinfo.gov/content/pkg/GAOREPORTS-GGD-96-175/html/GAOREPORTS-GGD-96-175.htm)',
  '[Government Accountability Office, Defense of Marriage Act: Update to Prior Report, 2004](https://gao.gov/products/gao-04-353r)',
  '[Roosevelt Institute, It’s Time to End Joint Tax Filing, June 2025](https://rooseveltinstitute.org/publications/its-time-to-end-joint-tax-filing/)',
  '[Social Security Administration, Benefits for Surviving Spouses, October 2026](https://www.ssa.gov/blog/en/posts/2026-10-29.html)',
  '[Merck Manual, Default Surrogate Decision Making](https://www.merckmanuals.com/home/special-subjects/legal-and-ethical-issues/default-surrogate-decision-making)',
  '[Consumer Financial Protection Bureau, on a spouse’s debts](https://www.consumerfinance.gov/ask-cfpb/am-i-responsible-to-pay-off-the-debts-of-my-deceased-spouse-en-1467)',
  '[Nausica Palazzo in The Conversation, on the legal risks of platonic marriages, 2021](https://theconversation.com/friends-are-saying-i-do-but-might-not-understand-the-legal-risks-of-their-platonic-marriages-160514)',
  '[US Code, 8 U.S.C. 1325, marriage fraud](https://www.law.cornell.edu/uscode/text/8/1325)',
 ],
},
{
 slug: 'lavender-marriage',
 topic: 'Money', picture: 'cake', panel: 'olive',
 title: 'What’s a lavender marriage, and why is it back?',
 summary: 'It once helped gay and lesbian people stay safe, and now it’s on TikTok as a way to split the rent.',
 short: [
  `A lavender marriage used to mean a man and a woman marrying to hide that one or both of them were gay or bisexual.`,
  `Online, people now use it for a marriage built on friendship and shared bills instead of romance.`,
  `People did the first kind to stay safe, and they talk about the second kind mostly because of rent, so it’s worth knowing which one you mean.`,
 ],
 body: `You may have seen the videos. A woman is fed up with dating and her gay best friend is fed up with his landlord, and they look at each other, and then at the price of a one-bedroom, and one of them says, “Lavender marriage?”

It’s funny, and we get it. But the phrase was around long before TikTok, and back then nobody was joking.

## How it started

For most of the last century, being openly gay could cost you your job, your family and your safety. So some gay, lesbian and bisexual people married someone of the opposite sex. Sometimes the other person knew, and sometimes both of them were gay and protecting each other. The idea was that from the outside it would look like any other marriage.

Hollywood is the famous example. Starting in the 1920s, studios put morality clauses in contracts, so an actor could lose their pay over a scandal. The studios wanted their stars to look straight, and a wedding helped. The film star William Haines was told to give up his partner and marry a woman, and he said no. It ended his movie career, and he stayed with the man he loved. Historians say a lot of the other Hollywood stories are rumor, so we’re not going to guess about anyone here.

It wasn’t only movie stars, either. In the 1950s, the US government went looking for gay and lesbian employees and pushed them out, in what’s now called the Lavender Scare. An estimated 7,000 to 10,000 federal workers were fired or resigned. If you were a typist in 1953 with a secret, a wedding ring might have been the reason you still had a desk.

In families and countries where it still isn’t safe to be out, people marry for cover today.

## What people mean by it now

Around the fall of 2024, the phrase took off with younger people online and picked up a new meaning. In this version, two people get married, or talk about it, to share a home, bills and company. There’s no romance and often no secret, and some of the people posting about it are straight. One TikTok user even announced an app to match people up.

If you’ve dated lately or paid rent lately, you can probably guess why. Somebody online called it a “recession indicator,” and we laughed, and then we thought about our electric bills.

## Is it okay to use the word?

People don’t all agree, including the people whose history it is.

Riese, who co-founded the queer site Autostraddle, wrote that the new version is about getting by, and that it treats the symptoms but not the disease, which is “the astronomical cost of being single.” A writer in The Advocate said the term can oversimplify relationships that were also about friendship, parenting and chosen family. And one gay man who married a straight woman told Business Insider he doesn’t want the label at all, because it sounds like a marriage of convenience, and theirs is love.

Some people also use it as a jab, to hint that somebody’s husband must be gay. Please don’t. It can put a real person at risk, and it isn’t clever anyway.

Our take is that if you mean “I want to marry my friend and share the bills,” you can just say that. If you do say “lavender marriage,” know what it cost the people who needed one.

## Would it even save you money?

Less than you’d think, at least on taxes. If you both earn about the same, [getting married may not lower your federal tax by a dollar](#marry-your-best-friend). The real savings are in sharing a home, and you can do that with a lease and a person who does their dishes.

> The real savings are in sharing a home, and you can do that with a lease and a person who does their dishes.

If you’re serious about it, have the boring conversations first, like who owns what, and what happens if one of you falls in love or wants out. Then see a lawyer, because the law won’t care that it started as a joke.

There’s nothing silly about wanting company and a safe home and somebody to call from the emergency room. People have always found ways to get those things, including people who weren’t allowed to look for them openly. We just wish it didn’t take a wedding to afford an apartment.`,
 sources: [
  '[HISTORY, on Hollywood’s lavender marriages](https://www.history.com/articles/hollywood-lmarriages-gay-stars-lgbt)',
  '[Wikipedia, Lavender marriage](https://en.wikipedia.org/wiki/Lavender_marriage) (for William Haines and the 1920s contracts)',
  '[National Park Service, The Lavender Scare](https://www.nps.gov/articles/000/lavender-scare.htm)',
  '[Autostraddle, on the new definition of lavender marriage, October 2024](https://www.autostraddle.com/new-definition-gay-lavender-marriage/)',
  '[Daily Dot, What is a lavender marriage?, March 2025](https://www.dailydot.com/culture/lavender-marriage-gen-z/)',
  '[The Advocate, on lavender marriages, love and safety](https://www.advocate.com/news/lavender-marriages-love-safety)',
  '[Business Insider on AOL, A gay man and a straight woman got married](https://www.aol.com/gay-man-straight-woman-got-044602606.html)',
  '[IRS, Revenue Procedure 2025-32, tax brackets and standard deductions for 2026](https://www.irs.gov/pub/irs-drop/rp-25-32.pdf)',
 ],
},
{
 slug: 'why-single',
 topic: 'Being single', picture: 'phone', panel: 'blush',
 title: 'Why are you single? Let’s look at the data.',
 summary: 'Everyone has a theory about why you’re single, so we checked what the research says.',
 short: [
  `Women are single for all kinds of reasons. Millions are divorced or widowed, and millions never married.`,
  `Most single women told Pew they weren’t looking. The top reasons people gave were having other priorities and liking being single.`,
  `Some of it isn’t a choice at all, and pretending otherwise doesn’t help anybody.`,
 ],
 body: `Somebody is going to ask you this at a wedding, and they’ll tilt their head when they do it. “So why are you single?” You could fake a phone call, or you could give them the data, which takes longer and is much worse for the mood.

## It depends what they mean by single

About 69 million women in the US aren’t married, according to the Census Bureau’s 2025 numbers. Roughly 40 million of them have never been married, about 17 million are divorced and about 12 million are widowed. Some of them live with a partner, but most don’t.

So a person who asks why you’re single might be asking about your dating life, or they might be asking about your divorce, or about a funeral. Anybody about to bring it up over the shrimp might want to think about that first.

## A lot of women aren’t looking

In 2022, Pew Research Center asked single adults whether they wanted a relationship or casual dates, and only 35% of single women said yes, compared with 50% of single men. Age matters, too. In Pew’s 2019 survey, 71% of single women 40 and older weren’t looking, and for men that age it was 42%.

When Pew asked why, the top two answers, from men and women together, were having more important priorities (47%) and liking being single (44%). Some people did say they thought nobody would be interested in them, and men were about twice as likely as women to say that, 26% to 12%.

## Yes, somebody studied “too picky”

In a 2020 study, researchers gave 647 single Americans a long list of possible reasons for being single and asked how much each one applied, then sorted the answers into 18 main reasons. “I am too picky” got the highest average score, and women scored higher on it than men. They also scored higher on being afraid of getting hurt.

Before your aunt has that framed, she should know that these were online volunteers rating themselves, so it tells you what people believe about their own lives and can’t tell you what’s actually causing what. It also depends on what you call picky. For some women, picky means “he must be six feet tall,” and for others it means “he must own a bed frame.” We don’t think the bed frame women should have to apologize.

> For some women, picky means “he must be six feet tall,” and for others it means “he must own a bed frame.”

## Dating got harder, too

In 2019, 47% of US adults told Pew that dating had gotten harder in the past 10 years, and just 19% said easier. Among the people who said harder, women were twice as likely as men to point to physical and emotional risk.

They have their reasons. Of single women who were looking, 65% said a date had done at least one of six harassing things Pew asked about, and so did 50% of single men who were looking. Everybody could stand to behave better.

## And some of it is money

You’ve probably heard that women got too educated to find a husband. A 2026 working paper by three economists found something close to the opposite. They compared women born in 1930 with women born in 1980, and for college graduates, the share married in midlife slipped from about 78% to 71%. For women without a four-year degree, it dropped from about 79% to 52%.

The researchers’ explanation is that jobs and earnings got worse for many men without degrees, and that it mostly hurt the marriage prospects of women without degrees. You can’t fix that with a better profile picture.

## So what do you say at the wedding?

The true answer might be that you chose this, or that you didn’t choose it at all, or that you’re still looking and you’d like to have one normal conversation with a person who asks you a question back. You don’t owe anybody the long version over a buffet. We like “I’m single because I’m not in a relationship,” said very pleasantly, on your way back to the shrimp.`,
 sources: [
  '[US Census Bureau, American Community Survey 2025, table B12002](https://data.census.gov/table/ACSDT1Y2025.B12002)',
  '[Pew Research Center, 5 facts about single Americans, February 2023](https://www.pewresearch.org/short-reads/2023/02/08/for-valentines-day-5-facts-about-single-americans/) (surveyed July 2022)',
  '[Pew Research Center, A profile of single Americans, August 2020](https://www.pewresearch.org/social-trends/2020/08/20/a-profile-of-single-americans/) (surveyed October 2019)',
  '[Pew Research Center, Dating has gotten harder, August 2020](https://www.pewresearch.org/social-trends/2020/08/20/nearly-half-of-u-s-adults-say-dating-has-gotten-harder-for-most-people-in-the-last-10-years/)',
  '[Apostolou, O and Esposito, Singles’ reasons for being single, Frontiers in Psychology, 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7218110)',
  '[Chambers, Goldman and Winkelmann, Bachelors Without Bachelor’s, NBER Working Paper 35179, 2026](https://www.nber.org/papers/w35179) and its [NBER Digest summary](https://www.nber.org/digest/202607/evolving-gender-disparities-college-enrollment-and-marriage-patterns)',
 ],
},
{
 slug: 'single-and-miserable',
 topic: 'Being single', picture: 'egg', panel: 'blush',
 title: 'Are single women miserable? We checked.',
 summary: 'What psychology says about being single, including the parts nobody puts on a mug.',
 short: [
  `In a study of nearly 6,000 singles, women were happier being single than men were.`,
  `Married people do score a little higher on life satisfaction, but many of them were already happier before the wedding.`,
  `Some single people are lonely and some are having a great time, and which one you are depends on a lot more than a ring.`,
 ],
 body: `In the movies, you can tell a woman is single because it’s raining and she’s eating ice cream out of the container next to a cat and one sad lamp. To us that sounds like a pretty good night in. But people do seem to believe that single women are miserable, so we went and looked.

## Single women are doing better than single men

Researchers at the University of Toronto pooled 10 sets of survey data, nearly 6,000 single adults in all. Compared with single men, single women were happier with being single, more satisfied with their lives and more satisfied with their sex lives. They also wanted a partner less.

You should know, though, that the gaps in life satisfaction and sexual satisfaction were small. The bigger gap was in how people felt about being single. The average age was also about 32, and nobody was asked whether they were divorced or widowed, so it doesn’t speak for everyone.

The researchers can’t say for sure why women come out ahead. One idea is that women tend to have more support outside a romantic relationship. In a 2024 Pew survey, 54% of women said they’d be very likely to turn to a friend for emotional support, compared with 38% of men, so be nice to your group chat.

## But aren’t married people happier?

On average they are, a little. One US study looked at people’s marriage histories from 18 to 60, and those who’d been married nearly the whole time were more satisfied later in life than people who’d stayed single and people who’d been in and out of marriages. The researchers called the differences “relatively small,” and the lifelong singles did about as well as the in-and-out group.

That still leaves the question of whether getting married is what did it. A study that followed more than 24,000 people in Germany found that people who married and stayed married were already more satisfied than people who didn’t marry, and that was true well before the wedding. The boost from marriage itself was about a tenth of a point on an 11-point scale, which is a lot of centerpieces for a tenth of a point.

The same study looked at people who lost a spouse. Their satisfaction dropped, and most gradually came back near where they’d been. If you’re somewhere in the middle of that, take all the time you need.

## Single people don’t all feel the same way

Psychologists have also sorted singles by attachment style, which is roughly how comfortable you are getting close to people. Across two studies, about 22% were secure. They tended to be happy being single, with good relationships that weren’t romantic and more satisfaction with life overall.

The other 78% fell into less secure groups. People who worried a lot about rejection tended to have a harder time being single. People who kept everyone at a distance were the least interested in a relationship, but they also had fewer close friends and less sense of meaning. The researchers point out that attachment can change, though, and they also note that being in an unhappy relationship is linked to worse outcomes than being single.

## Okay, but what about lonely?

Sometimes, yes. Pew found that adults who aren’t married are among the most likely to feel lonely all or most of the time. If you’re lonely, you haven’t failed at being single. You’d like some company, and so would most people.

Plenty of single people do have company, though. A study of two big US surveys found that people who’d always been single were the most likely to see and swap help with friends, neighbors, parents and siblings.

Being scared of ending up single can cost you as well. In a 2013 study, people with a stronger fear of being single were more willing to stay in unhappy relationships and to show interest in less caring partners. Men and women were about equally scared.

## So, are we miserable?

Some of us are, some days, and so are some married people, who also have to negotiate what to watch.

Having people you can call seems to matter a lot, and so does whether you’d honestly trade the life you’ve got for a relationship that makes you unhappy. If loneliness is sitting on you most days, tell a friend or talk to a professional. You’d want your friend to tell you.`,
 sources: [
  '[Hoan and MacDonald, study of gender differences in singlehood, Social Psychological and Personality Science](https://pmc.ncbi.nlm.nih.gov/articles/PMC12178563/)',
  '[Pew Research Center, Men, women and social connections, January 2025](https://www.pewresearch.org/social-trends/2025/01/16/men-women-and-social-connections/) (surveyed September 2024)',
  '[Purol and colleagues, Loved and lost or never loved at all?, Journal of Positive Psychology, 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC8654342)',
  '[American Psychological Association on Lucas and colleagues, 2003](https://www.apa.org/news/press/releases/2003/03/married-happy)',
  '[The Conversation, Would you be happy as a long-term single?, 2024](https://theconversation.com/would-you-be-happy-as-a-long-term-single-the-answer-may-depend-on-your-attachment-style-227595)',
  '[Psychology Today on Sarkisian and Gerstel, 2015](https://psychologytoday.com/gb/blog/living-single/201509/single-and-lonely-the-truth-may-be-exactly-the-opposite)',
  '[University of Toronto on Spielmann and colleagues, 2013](https://www.eurekalert.org/news-releases/829899)',
 ],
},
{
 slug: 'independent-or-tired',
 topic: 'On your own', picture: 'key', panel: 'olive',
 title: 'Independent, or just tired?',
 summary: 'Doing it all yourself is a skill, and it’s fair to ask when it stops helping.',
 short: [
  `Independence is a real strength, and for a lot of women it’s also what happens when there’s one name on the lease.`,
  `“Hyper-independence” is all over the internet, but the research on it is brand new and thin.`,
  `There’s better research showing that people who lean on others tend to feel better, and that people are more willing to help than we expect.`,
 ],
 body: `At some point you’ve carried a couch up the stairs by yourself, and killed the bug, and argued with the landlord, and zipped up the back of a dress using a coat hanger and spite. People see that and tell you how strong you are, and they’re right. You’d also like to lie down.

## Women had to fight for this

Until 1974, no federal law stopped a lender from turning a woman down because she was a woman, or because of whether she was married. Many women couldn’t get a credit card in their own name. The Equal Credit Opportunity Act, signed that October, made that illegal, and there are plenty of women around who remember what it was like before. So if a woman’s a little proud of paying her own way, let her be.

A lot of women also never set out to be independent. They got divorced, or lost someone, or looked around one day and noticed that nobody else was going to call the plumber. They got good at it because somebody had to.

## About that word, “hyper-independence”

You’ve seen the posts that say if you hate asking for help, it’s a trauma response, and that’s why you’re single. We’d slow down on that one.

Researchers have described hyper-independence as relying only on yourself to an extreme, avoiding support and seeing help as weakness. But a questionnaire built to measure it came out only in 2025. When another team tested a version with 200 university students in Indonesia that same year, they called it reliable, but their own results suggested it may measure more than one thing.

So nobody can diagnose you with it by looking at your life, or your ring finger. Painful experiences can teach a person not to count on anyone, and that’s true for some women. We don’t buy it as the reason every single woman is single.

## What we do know about leaning on people

There’s better research on this part. In three studies of college students, people who were more willing to turn to others when things got emotional also tended to report better well-being. One of those studies covered the US, Russia, Turkey and South Korea, and when it came to leaning on family and friends, the pattern was the same in all four. It can’t prove that leaning on people causes the good feeling, but it doesn’t look like weakness to us.

There’s also a finding with a great name, the dependency paradox. In a 2007 study of couples, people whose partners were there for them when they needed it were more self-sufficient, not less. That study was only about couples, but it does make you wonder about the idea that needing someone makes you needy.

## People say yes more than you think

In a set of studies from 2008, people asking for help guessed too low about how likely others were to say yes, sometimes by as much as half. Newer research with more than 2,000 people in the US found that we also overestimate how put out helpers will feel, and underestimate how good helping makes them feel. So while you’re typing “no worries if not!” for the fourth time, your friend may be perfectly happy to drive you to the airport.

> While you’re typing “no worries if not!” for the fourth time, your friend may be perfectly happy to drive you to the airport.

## Is it working for you?

There’s no score here, but these are good questions to be honest about:

- When I turn down help, is it because I don’t want it, or because I don’t want to owe anybody?
- If I had the flu for a week, who would know?
- Do my friends know when I’m struggling, or do they find out later as a funny story?
- Am I doing this alone because I like it, or because I stopped asking?

If you like your answers, wonderful, and enjoy your quiet house. If one of them stung a little, ask somebody for one small thing this week, like a ride or a second opinion or a hand with the other end of the couch. And if not trusting people comes from something that hurt you, a therapist can help with that far better than anything you’ll find by scrolling.

You can pay every bill yourself and still let someone pick you up at the airport. The rent, unfortunately, stays the same either way.`,
 sources: [
  '[Gerald R. Ford Presidential Library, Equal Credit Opportunity, October 2024](https://ford.blogs.archives.gov/2024/10/28/equal-credit-opportunity)',
  '[Study testing a hyper-independence scale with students in Indonesia, Research and Evaluation in Education, 2025](https://journal.uny.ac.id/index.php/reid/article/view/90977)',
  '[Ryan and colleagues, On the interpersonal regulation of emotions, 2005](https://selfdeterminationtheory.org/wp-content/uploads/2014/04/2005_RyanLaGuardiaSolkyChirkKim.pdf)',
  '[Feeney, The dependency paradox in close relationships, Journal of Personality and Social Psychology, 2007](https://pubmed.ncbi.nlm.nih.gov/17279849/)',
  '[Flynn and Lake, If you need help, just ask, Journal of Personality and Social Psychology, 2008](https://www.gsb.stanford.edu/index.php/node/361261)',
  '[Zhao and Epley, Surprisingly happy to have helped, Psychological Science, 2022](https://journals.sagepub.com/doi/10.1177/09567976221097615)',
 ],
},
];
