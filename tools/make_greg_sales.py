import re,html
css=open('/tmp/anna_css.css').read()
logo=open('/tmp/bm_logo.svg').read()
# Greg colours in Anna's layout: charcoal and slate instead of plum, amber instead of gold
R=[('--plum:#5e1f38','--plum:#2e3a46'),('--plum-deep:#471429','--plum-deep:#17191d'),('--cream:#faf5ec','--cream:#f4f1ea'),('--cream-2:#f4ecdb','--cream-2:#ebe5d8'),
('--gold:#c9a24b','--gold:#d9a441'),('--gold-deep:#a37f2c','--gold-deep:#a8782a'),('--ink:#472233','--ink:#23272c'),('--ink-soft:#6d4a58','--ink-soft:#5c665f'),
('--card:#fffdf8','--card:#fffdf9'),('--line:#e9dcc4','--line:#ddd5c4'),
('rgba(94,31,56,.10)','rgba(23,25,29,.10)'),('rgba(94,31,56,.06)','rgba(23,25,29,.06)'),('rgba(71,20,41,.22)','rgba(23,25,29,.26)'),
('color:#3d0f22','color:#241a04'),('rgba(201,162,75,.35)','rgba(217,164,65,.35)'),('rgba(201,162,75,.55)','rgba(217,164,65,.6)'),
('.hero{background:var(--plum)','.hero{background:var(--plum-deep)'),('#f0e3d2','#e7e2d8'),('#efe0cb','#e2dccf'),
('.msg-husband{background:#f3e3ec','.msg-husband{background:#e1e8ee'),('background:#1c0a12','background:#101114'),
('.stat-a{background:#f6e8d8}','.stat-a{background:#efe6d4}'),('.stat-b{background:#ecd9a8}','.stat-b{background:#ecd29a}'),('.stat-c{background:#e8ccd8}','.stat-c{background:#d6e0e8}'),
('.buy{background:var(--plum)','.buy{background:var(--plum-deep)'),('#e5d3ba','#d8d2c6'),('background:#2a1a24;color:#f4ead8','background:#1f2226;color:#f1ece2'),('color:#2a1a24','color:#241a04'),('color:#5b4632','color:#2b2f34')]
for a,b in R:
    assert a in css,a;css=css.replace(a,b)
css+='''
.vcard-img{max-width:440px;margin:46px auto 0;border-radius:18px;overflow:hidden;box-shadow:var(--shadow-lg)}
.vcard-img img{width:100%;height:auto}
.banks4{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:22px;max-width:560px}
.banks4 div{border-radius:16px;padding:16px 8px;text-align:center;color:#fff;font-weight:800;font-size:.95rem}
.banks4 b{display:block;font-family:"Cormorant Garamond",Georgia,serif;font-size:2rem;line-height:1;margin-bottom:4px}
.b-v{background:#3a2810}.b-v b{color:#f0bd5c}.b-f{background:#122a40}.b-f b{color:#8fc4e6}.b-s{background:#183526}.b-s b{color:#9fd9b4}.b-q{background:#262123}.b-q b{color:#e0bd6a}
.crisis{margin-top:18px;font-size:.92rem;color:#d8d2c6}
.video-phone img{width:100%;display:block;border-radius:34px;background:#101114}
@media(max-width:480px){.banks4{grid-template-columns:1fr 1fr}}
'''
BUY='https://buy.stripe.com/6oU5kF6KK8O2fRTa8FenS05'
I=dict(chat='<path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.4c-1.5 0-3-.4-4.2-1L3 20l1.2-5.1A8.4 8.4 0 1 1 21 11.5Z"/>',
voice='<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.4 5.6a9 9 0 0 1 0 12.8"/>',
timer='<circle cx="12" cy="13" r="7.5"/><path d="M12 9.8V13l2.4 1.8"/><path d="M9.8 2.8h4.4M12 5.3V2.8"/>',
map='<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
restart='<path d="M3 12a9 9 0 1 0 2.6-6.4"/><path d="M3 4v5h5"/>',
book='<path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5zM12 6.5V19"/>',
lock='<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
moon='<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
walk='<circle cx="13" cy="4" r="2"/><path d="M10 21l2-6 3 3v3M12 15l-1-5 4 2 2 3M11 10l-3 2-1 3"/>',
user='<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
sun='<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.5 12h2M19.5 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>')
def ic(k):return '<svg viewBox="0 0 24 24" aria-hidden="true">'+I[k]+'</svg>'
QA=[('The urge just hit me. What do I do right now?',["Name it plainly, out loud if you can: this is an urge, not a command. Naming it puts a small space between you and it.","Stand up and move your body to another place. An urge is tied to a chair, a bed, a room. Change the place and you weaken it.","Put the phone face down in another room, or hand it to the kitchen counter. Distance is strength in the first minute."],"There hath no temptation taken you but such as is common to man: but God is faithful, who will not suffer you to be tempted above that ye are able; but will with the temptation also make a way to escape, that ye may be able to bear it.","1 Corinthians 10:13"),
('I fell again last night.',["A fall is confessed, the path is cleared, one next step is taken, and the restart happens today, not Monday.","Use the restart flow in your Freedom tab. It walks the three steps in order and writes your next step as your task."],"Rejoice not against me, O mine enemy: when I fall, I shall arise; when I sit in darkness, the LORD shall be a light unto me.","Micah 7:8"),
('Should I tell my wife?',["She deserves the truth, and the truth deserves care in how and when it is carried to her.","Do not confess in a rush of guilt at midnight. Prepare it: with counsel from a pastor or a wise man, at a calm hour, in a safe place.","Tell the truth about the pattern and your repentance, and what you are doing about it. Truthful, not graphic; she needs honesty, not images."],None,None),
("I'm single. Won't marriage fix this?",["Singleness is not a waiting room for this war. The fight is the same, and so is the freedom.","Your distinct pressures are real: no witness at home, no one who would notice, evenings that belong to no one.","Answer them with structure: a home with rhythms, a table you share with others often, a brother who knows."],None,None),
('It always happens late at night.',["Look at your log honestly: most falls happen tired. A worn-down man has a worn-down guard.","Sleep is a freedom tool, not a luxury. An earlier bed has saved more men than a stronger promise."],"It is vain for you to rise up early, to sit up late, to eat the bread of sorrows: for so he giveth his beloved sleep.","Psalm 127:2")]
e=html.escape
qa=''.join('<details class="qa"><summary>'+e(q)+'</summary><div class="qa-a"><div class="qa-who">Greg</div>'+''.join('<p>'+e(p)+'</p>' for p in ps)+(('<p class="qa-v">\u201c'+e(v)+'\u201d ('+r+', KJV)</p>') if v else '')+'</div></details>' for q,ps,v,r in QA)
body=f'''<body>

<!-- 1. Top bar -->
<header class="topbar">
  <div class="wrap topbar-in">
    <div style="display:flex;align-items:center;gap:10px"><a href="/" aria-label="Botiano" style="display:flex;align-items:center;flex:none">{logo}</a><div class="brand">Greg <span>·</span> Porn-Freedom Specialist</div></div>
    <a class="btn btn-gold" href="{BUY}">Get Greg — $27</a>
  </div>
</header>

<!-- 2. Hero -->
<section class="hero">
  <div class="wrap hero-in">
    <div>
      <h1><span class="line">WALK FREE.</span><span class="line">ONE DAY</span><span class="line">AT A TIME.</span></h1>
      <p class="hero-sub">Greg helps you win the hardest minutes, and rise the same day if you fall.</p>
      <div class="hero-btns">
        <a class="btn btn-gold" href="{BUY}">Get Greg — $27</a>
        <a class="btn btn-outline" href="#does">See what he does</a>
      </div>
    </div>
    <div class="hero-photo">
      <img src="/greg/app/assets/face-greg.webp" alt="Greg, the Porn-Freedom Specialist" width="512" height="512">
    </div>
  </div>
  <div class="ticker">
    <div class="wrap ticker-in">
      <span>Works offline</span><i>·</i>
      <span>No account</span><i>·</i>
      <span>No subscription</span><i>·</i>
      <span>Yours to keep</span><i>·</i>
      <span>Nothing leaves your phone</span>
    </div>
  </div>
</section>

<!-- 3. Sample chat -->
<section>
  <div class="wrap split">
    <div>
      <h2 class="h-big">ASK HIM.<br>HE ANSWERS.</h2>
      <p class="lede">A taste of Greg, right here.</p>
    </div>
    <div class="chat-card">
      <div class="chat-label">A sample chat</div>
      <div class="msg msg-husband">
        <span class="who">You</span>
        The urge just hit me. What do I do right now?
      </div>
      <div class="msg msg-anna">
        <span class="who">Greg</span>
        Name it: this is an urge, not a command. Stand up and change rooms. Put the phone face down in the kitchen. Start Urge Help and give me five minutes. “God is faithful, who will not suffer you to be tempted above that ye are able.” 1 Corinthians 10:13
      </div>
    </div>
  </div>
</section>

<!-- 4. See him at work -->
<section class="demo" id="watch">
  <div class="wrap split">
    <div>
      <h2 class="h-big">SEE HIM<br>AT WORK.</h2>
      <p class="lede">When the urge hits, one big button opens Urge Help: five minutes, with paced steps for the moment itself. Stand up, phone face down, breathe. The wave rises, peaks and falls.</p>
      <p class="lede">This is the real Greg: open his link, add him to your Home Screen. No account, nothing to install from a store.</p>
      <div class="hero-btns">
        <a class="btn btn-gold" href="{BUY}">Get Greg — $27</a>
      </div>
    </div>
    <div>
      <div class="video-phone">
        <img src="/greg/assets/greg-screen-urge.webp" alt="Greg's five-minute Urge Help timer on a phone" loading="lazy">
      </div>
      <p class="demo-caption">Urge Help, the real screen.</p>
    </div>
  </div>
</section>

<!-- 5. Three soft cards -->
<section style="padding-top:0">
  <div class="wrap">
    <h2 class="h-big centre">STRAIGHT. PRIVATE. <span class="gold">ALWAYS THERE.</span></h2>
    <div class="cards3">
      <div class="soft-card">
        <div class="icon-badge">{ic('timer')}</div>
        <h3>He walks you through it</h3>
        <p>Five minutes of Urge Help, step by step, at the moment it matters.</p>
      </div>
      <div class="soft-card">
        <div class="icon-badge">{ic('restart')}</div>
        <h3>He helps you rise</h3>
        <p>After a fall: confess, clear the path, one next step. The same day.</p>
      </div>
      <div class="soft-card">
        <div class="icon-badge">{ic('lock')}</div>
        <h3>He stays private</h3>
        <p>No account, no server. Nothing you tell him leaves your phone.</p>
      </div>
    </div>
  </div>
</section>

<!-- 6. What Greg does -->
<section class="does" id="does">
  <div class="wrap">
    <h2 class="h-big centre">WHAT GREG DOES</h2>
    <div class="tiles">
      <div class="tile"><div class="icon-badge">{ic('chat')}</div><h3>Chat</h3><p>Type your question. He answers straight, with Scripture.</p></div>
      <div class="tile"><div class="icon-badge">{ic('voice')}</div><h3>His voice</h3><p>Turn it on and he reads his answers aloud, in a man's voice.</p></div>
      <div class="tile"><div class="icon-badge">{ic('timer')}</div><h3>Urge Help</h3><p>A five-minute timer with paced steps for the moment itself.</p></div>
      <div class="tile"><div class="icon-badge">{ic('map')}</div><h3>Trigger Map</h3><p>Your states, times, places and devices, mapped while calm.</p></div>
      <div class="tile"><div class="icon-badge">{ic('restart')}</div><h3>Clean Restart</h3><p>Confess, clear the path, one next step. The same day.</p></div>
      <div class="tile"><div class="icon-badge">{ic('book')}</div><h3>Verses and facts</h3><p>A verse, a fact, a survey and a quote every day, with feeds to swipe.</p></div>
    </div>
  </div>
</section>

<!-- 7. A verse to carry -->
<section>
  <div class="wrap">
    <h2 class="h-big centre">A VERSE FOR THE HARD MINUTE</h2>
    <p class="lede" style="margin:14px auto 0;text-align:center">Every verse turns into a card you can save or share with a brother.</p>
    <div class="vcard-img"><img src="/greg/assets/greg-verse-card.webp" alt="A card with 1 Corinthians 10:13 from the King James Version" width="1080" height="1350" loading="lazy"></div>
  </div>
</section>

<!-- 8. He knows your hours -->
<section style="padding-top:0">
  <div class="wrap split">
    <div>
      <h2 class="h-big">HE KNOWS<br>YOUR HOURS.</h2>
      <p class="lede">Map them once, while you are calm: the states, times, places and devices where you fall.</p>
      <p class="lede">Then the dangerous hour is not a surprise. Greg keeps your plan in front of you, and your days walked, counted honestly if you want them counted.</p>
    </div>
    <div class="dates-visual">
      <div class="date-card"><div class="icon-badge">{ic('moon')}</div><div><h3>Late at night</h3><p>Phone charges in the kitchen</p></div></div>
      <div class="date-card"><div class="icon-badge">{ic('walk')}</div><div><h3>Tired after work</h3><p>A walk before any screen</p></div></div>
      <div class="date-card"><div class="icon-badge">{ic('user')}</div><div><h3>Alone at home</h3><p>Text a brother first</p></div></div>
    </div>
  </div>
</section>

<!-- Questions -->
<section class="cmp-sec" id="questions">
  <div class="wrap">
    <h2 class="h-big">QUESTIONS<br>MEN ASK.</h2>
    <p class="lede">The questions men fighting this ask, in our own words. Tap one. The answer is Greg's own, straight from the app.</p>
    <div class="qa-list">{qa}</div>
  </div>
</section>

<!-- Scripture and banks -->
<section class="cmp-sec" style="padding-top:0">
  <div class="wrap">
    <h2 class="h-big">THE WORD,<br>IN EVERY ANSWER.</h2>
    <p class="lede">Greg's answers carry verses from the King James Bible. On his home screen, a verse, a fact, a survey and a quote greet you every day, with full feeds to swipe through when you need more.</p>
    <div class="vq-demo"><span>&ldquo;I made a covenant with mine eyes; why then should I think upon a maid?&rdquo;</span><b>Job 31:1</b><em>Share</em></div>
    <div class="banks4"><div class="b-v"><b>132</b>Verses</div><div class="b-f"><b>30</b>Facts</div><div class="b-s"><b>12</b>Surveys</div><div class="b-q"><b>54</b>Quotes</div></div>
  </div>
</section>

<!-- Compare -->
<section class="cmp-sec">
  <div class="wrap">
    <h2 class="h-big">WHAT HELP<br>USUALLY COSTS.</h2>
    <p class="lede">Men who want freedom already pay for help. Here is what it costs, and what you get.</p>
    <div class="cmp">
      <div class="cmp-row cmp-head"><span>Option</span><span>What it costs</span><span>The catch</span></div>
      <div class="cmp-row"><span>Counselling</span><span>Often $100 or more a session</span><span>Vital when it is serious. A lot for the daily fight.</span></div>
      <div class="cmp-row"><span>Accountability software</span><span>About $9 to $19 a month</span><span>Watches and blocks. A subscription that never ends.</span></div>
      <div class="cmp-row"><span>Recovery apps</span><span>About $90 to $150 a year</span><span>Online, with an account. Most are not built on Scripture.</span></div>
      <div class="cmp-row cmp-anna"><span>Greg</span><span>$27, once</span><span>Made for the moment itself. Scripture in his answers. Private, offline, yours to keep.</span></div>
    </div>
    <p class="cmp-note">Typical US prices from public app store listings and counselling cost guides, December 2026. Greg is not a counsellor, and he works well beside a filter; he does not replace one.</p>
  </div>
</section>

<!-- Receipt -->
<section class="cmp-sec" style="padding-top:0">
  <div class="wrap split">
    <div>
      <h2 class="h-big">THE SUBSCRIPTION<br>PILE.</h2>
      <p class="lede">This is what a man who means well can end up paying, every year. Each one is a good idea. Each one renews.</p>
      <p class="lede"><b>How many are you still paying for?</b></p>
      <p class="lede">Greg is paid for once. He answers the moment you ask, walks you through the urge, and hands you the verse.</p>
    </div>
    <div class="rc">
      <div class="rc-top">One year of help</div>
      <div class="rc-row"><span>Recovery program app, yearly</span><span>$90</span></div><div class="rc-row"><span>Accountability app, yearly</span><span>$89</span></div><div class="rc-row"><span>Christian app blocker, yearly</span><span>$40</span></div>
      <div class="rc-row rc-tot"><span>Every year</span><span>$219</span></div>
      <div class="rc-row rc-anna"><span>Greg: once, and he answers back</span><span>$27</span></div>
      <div class="rc-note">Typical yearly prices from public app store listings, December 2026.</div>
    </div>
  </div>
</section>

<!-- Private -->
<section class="cmp-sec" style="padding-top:0">
  <div class="wrap split">
    <div>
      <h2 class="h-big">A BOT<br>YOU OWN.</h2>
      <p class="lede">Most help lives on someone else's computer. Greg lives on your phone. Download once. Private forever. He works wherever you are, signal or not.</p>
    </div>
    <ul class="priv">
      <li><b>No account.</b> No email, no password, no sign-up.</li>
      <li><b>No server reading your chats.</b> Your questions are answered on your phone, not sent to a company.</li>
      <li><b>Your record stays with you.</b> Check-ins, your trigger map and your days walked never leave your phone.</li>
      <li><b>A quiet name.</b> On your Home Screen he is simply “Greg”.</li>
      <li><b>You own it.</b> Pay once. No subscription to cancel.</li>
    </ul>
  </div>
</section>

<!-- What Greg is not -->
<section class="cmp-sec" style="padding-top:0">
  <div class="wrap split">
    <div>
      <h2 class="h-big">WHAT GREG<br>IS NOT.</h2>
      <p class="lede">Straight answers start with straight limits.</p>
    </div>
    <ul class="priv">
      <li><b>Not a filter.</b> He cannot block websites or watch your screen. If you want that, use a filter alongside him.</li>
      <li><b>Not an accountability partner.</b> He keeps pointing you to a brother, a pastor and your wife, in the right measure.</li>
      <li><b>Not a counsellor.</b> He gives self-help and Scripture companionship. He does not diagnose or treat anything.</li>
      <li><b>Never a hiding place.</b> He will not help you hide wrongdoing. If a minor, coercion or abuse is involved, he stops and points you to real help.</li>
    </ul>
  </div>
</section>

<!-- 8. Stat band -->
<section class="stats">
  <div class="wrap stats-in">
    <h2 class="h-big">EVERYTHING HE KNOWS, IN ONE APP.</h2>
    <div class="stat-grid">
      <div class="stat stat-a"><div class="num">55</div><div class="lbl">Topics he knows</div></div>
      <div class="stat stat-b"><div class="num">132</div><div class="lbl">Verses to carry</div></div>
      <div class="stat stat-c"><div class="num">5</div><div class="lbl">Minutes of Urge Help</div></div>
      <div class="stat stat-d"><div class="num">0</div><div class="lbl">Accounts needed</div></div>
    </div>
  </div>
</section>

<!-- 9. How it works -->
<section>
  <div class="wrap">
    <h2 class="h-big centre">YOURS IN THREE TAPS</h2>
    <div class="steps">
      <div class="step"><div class="step-num">1</div><h3>Pay</h3><p>$27, once.</p></div>
      <div class="step"><div class="step-num">2</div><h3>Open</h3><p>Open your link in Safari or Chrome.</p></div>
      <div class="step"><div class="step-num">3</div><h3>Add to Home Screen</h3><p>iPhone: tap Share, then Add to Home Screen. Android: one tap.</p></div>
    </div>
  </div>
</section>

<!-- 10. Phone finale -->
<section class="finale">
  <div class="wrap">
    <h2 class="h-big centre">GREG, ON YOUR PHONE</h2>
    <div class="finale-grid">
      <div class="feat-col">
        <div class="feat">Works offline</div>
        <div class="feat">No subscription</div>
      </div>
      <div class="phone">
        <div class="phone-screen">
          <img class="p-face" src="/greg/app/assets/face-greg.webp" alt="Greg's portrait" width="512" height="512">
          <div class="p-name">Greg</div>
          <div class="p-role">Porn-Freedom Specialist</div>
          <div class="p-tiles">
            <div class="p-tile">{ic('chat')}Chat</div>
            <div class="p-tile">{ic('timer')}Urge Help</div>
            <div class="p-tile">{ic('map')}Trigger Map</div>
            <div class="p-tile">{ic('restart')}Restart</div>
            <div class="p-tile">{ic('book')}Verses</div>
            <div class="p-tile">{ic('sun')}Daily Walk</div>
          </div>
        </div>
      </div>
      <div class="feat-col">
        <div class="feat">Updates free</div>
        <div class="feat">Nothing leaves your phone</div>
      </div>
    </div>
  </div>
</section>

<!-- 11. Buy -->
<section class="buy" id="buy">
  <div class="wrap">
    <div class="b-name">Greg</div>
    <div class="b-role">Porn-Freedom Specialist</div>
    <p class="b-price">$27 — once. No subscription.</p>
    <a class="btn btn-gold btn-big" href="{BUY}">Buy Greg — $27</a>
    <p class="b-small">Yours to keep, on two phones. 7-day money-back guarantee.</p>
    <p style="margin-top:14px"><a href="/greg/app/?restore=1" style="color:#e7e2d8;text-decoration:underline;font-weight:700">Already bought? Open Greg here</a></p>
    <p class="crisis">If you are thinking about harming yourself, call or text 988 now (US). Greg is not a crisis service.</p>
  </div>
</section>

<!-- 12. Footer -->
<footer>
  <p>Greg <span>·</span> Porn-Freedom Specialist</p>
  <nav class="f-links"><a href="/greg/policies/#privacy">Privacy</a> · <a href="/greg/policies/#terms">Terms</a> · <a href="/greg/policies/#refunds">Refunds</a> · <a href="mailto:support@botiano.com">support@botiano.com</a></nav>
  <p class="f-co">Botiano is a product of KnowHoly LLC, Kentucky.</p>
</footer>

<script defer src="/_vercel/insights/script.js"></script>
</body>
</html>
'''
head='''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<title>Greg — Porn-Freedom Specialist</title>
<meta property="og:type" content="website">
<meta property="og:site_name" content="Botiano">
<meta property="og:title" content="Meet Greg, the Porn-Freedom Specialist">
<meta property="og:description" content="Urge help in the moment, a trigger plan, and a clean restart after a fall. Scripture in his answers. Private, offline, $27 once.">
<meta property="og:url" content="https://www.botiano.com/greg/">
<meta property="og:image" content="https://www.botiano.com/greg/assets/greg-share.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="description" content="Greg is a private Scripture companion for Christian men who want freedom from pornography. On your phone. $27, once.">
<meta name="theme-color" content="#17191d">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Nunito+Sans:opsz,wght@6..12,400;6..12,600;6..12,700;6..12,800&display=swap" rel="stylesheet">
<style>'''+css+'''</style>
</head>
'''
open('./src/greg/index.html','w',encoding='utf-8').write(head+body)
print('ok',len(head+body))
