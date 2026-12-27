# How the Botiano store should look

This is the plan for botiano.com. Build it in two stages. Do not skip ahead: an App Store layout with one bot in it looks empty.

## Stage 1: now, while Anna is the only bot on sale

One page, `src/index.html`, in this order:

1. **Top bar:** the visor-b logo, the word botiano, and a "Browse the store" link.
2. **Anna, laid out like an app listing:** face icon, name, role, and a "Get, $37" button.
3. **Her honest pitch:** one headline, one short paragraph, and a row of facts ($37 once, 2 phones, offline, KJV, 7 days money back).
4. **Real screenshots** he can swipe, with the 38-second video last.
5. **What she does / What she won't do.**
6. **Buy button,** then "See everything Anna does" (her long page) and "Already bought?".
7. **"There's a bot for that. Soon.":** eight coming bots at most, each marked "Soon", with no price and no link.

## Stage 2: the full App Store look

**Start when 8 bots are ready to buy.** Ready means it passed the car wash, has its own Stripe link, and Joel approved it.

Four tabs along the bottom on a phone, along the top on a computer:

| Tab | What he sees |
|---|---|
| **Today** | One "Specialist of the week" story card, today's verse, and a row of new arrivals |
| **Specialists** | Big swipeable feature cards, then rows of bots by need, then "Shop by need" tiles |
| **Aisles** | A search box and the eight aisles, with filters for "Ready now" and "Coming soon" |
| **Mine** | The bots he owns, each with an Open button, plus "Already bought?" and "Send to my other phone" |

**The eight aisles:** Marriage and couples, Faith and prayer, Men, Women, Parenting and family, Money and work, Home and church life, Care and later life.

**A bot in a row:** square face icon with rounded corners, name, one line on what it does, and one pill on the right. The pill says the price if he can buy it, "Open" if he owns it, or "Soon" if it isn't ready.

**Every bot gets the same page,** in the Stage 1 order (items 2 to 6). Only the words, face, screenshots, price and Stripe link change.

## The look

- **Background** cream `#faf5ec`. **Text** `#2b1520`, softer text `#6d4a58`. **Buttons** maroon `#5e1f38`. **Gold** `#c9a24b` only for small touches.
- **Headlines** Cormorant Garamond, bold. **Everything else** Inter.
- **Icons** 56 px in rows, 104 px or more on a bot's own page, with rounded corners.
- Thin lines between rows. No boxes around every item, and no heavy shadows.
- Buttons at least 44 px tall. No sideways scrolling, except the screenshots, facts and feature cards.
- Check every page at 390 px wide (phone) and 1200 px (computer).

## Rules that never change

1. **No stars, reviews or sales numbers** until real buyers give them.
2. **No price or buy button** on a bot that isn't ready.
3. **No "Top charts".** Call the list "On the shelf" until there are real sales to rank.
4. **Real screenshots only,** taken from the bot itself, with a made-up name in them.
5. **One tap to buy.** Nothing to fill in before Stripe.
6. **Few words.** If a man can't tell what the bot does in five seconds, cut it.

The first drawings of the four tabs are in Joel's Claude artifacts, under "Botiano store, App Store style". Two things there are out of date: Caroline has a price (she is now "Soon"), and "Notify me" buttons need an email service, so use "Soon" instead.
