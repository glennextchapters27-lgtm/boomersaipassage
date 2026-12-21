// Stand-alone guides: each becomes /<slug>/ with its own title, answer-first lead and FAQ data.
// Plain words, short sentences, for anyone ready to go from curious to confident. Prices come from the site's tool list (checked monthly).
const say = (label, text) => `<div class="say"><b>${label}</b><span>${text}</span><button class="copy" type="button" data-say="${text.replace(/"/g, "&quot;")}">Copy</button></div>`;

module.exports = (GUMROAD) => [
{
  slug: "family-code-word",
  title: "Family Code Word: How to Stop AI Voice Scams in 5 Minutes | The Boomer's AI Passage",
  desc: "Scammers can copy a grandchild's voice with AI. A family code word stops them. How to pick one, how to use it, and what to do if a call asks for money.",
  eyebrow: "Safety · AI voice scams",
  h1: "A family code word stops AI voice scams.",
  lede: "Scammers can now copy a loved one's voice from a short video online. It sounds exactly like them. A secret word only your family knows is the simplest fix.",
  answer: "Pick a secret word with your family in person. If anyone calls in a hurry asking for money, ask for the word. No word? Hang up and call them back on the number you already have.",
  body: () => `
<h2>Why this matters now</h2>
<p>People 60 and over reported $7.7 billion lost to scams in 2025, up 59% in one year (FBI). The FBI and the FTC both warn that scammers use AI to copy a family member's voice and fake an emergency: a car crash, an arrest, a hospital bill.</p>
<h2>Set it up in 5 minutes</h2>
<ol class="steps">
<li><b>Pick the word together, in person.</b> The holidays are perfect. Never by text or email.</li>
<li><b>Make it odd.</b> Not a pet's name, birthday or street. Those are online. Try a silly pair: "purple pancake".</li>
<li><b>Agree on the rule.</b> Any call or message about money in a hurry? Ask for the word first.</li>
<li><b>No word? Hang up.</b> Call them back on the number you already have. Real family won't mind.</li>
<li><b>Practice once a year.</b> Ask "What's our word?" at the next family dinner.</li>
</ol>
${say("Send this to your family", "Help me write a short, friendly text to my family. I want us to pick a secret code word for any phone call about money, because scammers can now copy voices with AI. Keep it light, not scary.")}
${say("Got a strange call or text?", "I just got a call or message that might be a scam: [describe it, but don't share any account numbers]. What are the warning signs, and what should I do now?")}
<h2>Signs it's a scam</h2>
<ul>
<li>It's urgent. "Don't tell Mom." "I need it today."</li>
<li>They want gift cards, a wire, crypto or cash sent by courier.</li>
<li>The voice sounds right, but the story is odd.</li>
</ul>
<p>Lost money? Call your bank right away, then report it at <a href="https://www.ic3.gov" rel="noopener">ic3.gov</a> or <a href="https://reportfraud.ftc.gov" rel="noopener">reportfraud.ftc.gov</a>. The free AARP Fraud Watch Helpline is 877-908-3360.</p>
<h2>Keep everyone safe this year</h2>
<p>Our handbook puts the code word and five other safety rules on one page, ready for the fridge. <a href="/gift/">See the handbook</a>.</p>`,
  faq: [
    ["What is a family code word?", "A secret word or phrase only your family knows. If someone calls asking for money in an emergency, you ask for the word. The FBI recommends it."],
    ["Can AI really copy a voice?", "Yes. A few seconds of a video posted online can be enough. That's why a familiar voice is no longer proof."],
    ["What if they don't know the word?", "Hang up and call the person back on the number you already have. If it was real, they'll understand."]]
},
{
  slug: "set-up-ai-for-parents",
  title: "Set Up AI for Your Parents This Christmas: 6 Easy Steps | The Boomer's AI Passage",
  desc: "Home for the holidays? Spend 20 minutes setting up a free AI helper on your parents' phone: the right app, voice mode, bigger text, a scam-check habit, and a printed guide.",
  eyebrow: "For grown kids, home for the holidays",
  h1: "Set up AI for Mom and Dad in 20 minutes.",
  lede: "You're home for the holidays and they're curious. Here's exactly what to set up, so it still works after you leave.",
  answer: "Install one official AI app (ChatGPT, Claude or Gemini) on their phone, show them the microphone button, make the text bigger, save a scam-check request in their notes, and leave them a printed guide.",
  body: () => `
<h2>The 6 steps</h2>
<ol class="steps">
<li><b>Install one official app.</b> ChatGPT (by OpenAI), Claude (by Anthropic) or Gemini (by Google). Pick one, not three. Check the maker's name; copycat apps exist. Put it on their home screen.</li>
<li><b>Show them the microphone.</b> Most people over 60 find talking easier than typing. Have them ask one real question out loud while you watch.</li>
<li><b>Make the text bigger.</b> iPhone: Settings, then Display &amp; Brightness, then Text Size. Android: Settings, then Display, then Font size.</li>
<li><b>Save a scam-check habit.</b> Put the request below in their Notes app, so they can paste any suspicious text into the AI before they click.</li>
<li><b>Leave something on paper.</b> Print our <a href="/start/">Start here page</a> (free) or give <a href="/gift/">the handbook</a>.</li>
<li><b>Pick a family code word.</b> AI can copy a voice. A secret word stops the fake "emergency" call. <a href="/family-code-word/">How to set one up</a>.</li>
</ol>
<div class="cta"><a class="btn btn-gold" href="https://www.amazon.com/dp/B0HS83RQ6X" rel="noopener">Give the paperback, $12.99</a><a class="btn btn-gold" href="${GUMROAD}" rel="noopener">Instant PDF, $19</a></div>
${say("Save this in their Notes", "Is this a scam? What are the warning signs? [paste the message here, but don't click any link in it]")}
<h2>Their first three questions</h2>
${say("Something useful today", "I'm new to AI. In simple words, what are 5 useful things you could help me with this week?")}
${say("Something fun", "Who won the World Series in 1969? Tell me one fun fact about that team.")}
${say("Something personal", "Help me write a short note to my granddaughter for her birthday. She loves horses and just started 5th grade.")}
<h2>Before you leave, agree on two rules</h2>
<ul>
<li>Never type in passwords, Social Security, bank or card numbers.</li>
<li>Double-check health, money and legal answers with a real person.</li>
</ul>`,
  faq: [
    ["Which AI app is best for older parents?", "Any of the big three works. Pick the one you use, so you can help them later. ChatGPT, Claude and Gemini all have free versions and voice mode."],
    ["Does it cost anything?", "No. The free versions are plenty to start. Don't add a paid plan until they've used it for a few weeks."],
    ["How do I keep them safe from AI scams?", "Agree on the two rules above, and save a scam-check request in their Notes so they ask the AI before clicking any link."]]
},
{
  slug: "book",
  title: "Welcome, Handbook Reader: Your Free Fridge Card | The Boomer's AI Passage",
  desc: "Thanks for reading The Boomer's AI Passage handbook. Print your free fridge card, get one AI tip a week, and see this week's best AI tools for each job.",
  eyebrow: "For handbook readers",
  h1: "Welcome, reader. Here's your free fridge card.",
  lede: "Thank you for reading the handbook. Here's a little extra to keep by the phone, plus the tools we update every week.",
  answer: "Print the card below and put it on the fridge. Then add your email to get one easy AI tip a week, free.",
  body: () => `
<style>
.fridge{border:4px dashed #173462;border-radius:16px;padding:22px 26px;margin:24px 0;background:#fff}
.fridge h2{margin-top:0}.fridge ol{margin:.4em 0 1em 1.2em}.fridge li{margin:.25em 0}
.fridge .rules{border-top:2px solid #e3b35a;padding-top:10px}
.nlbox{background:#eef3fb;border:3px solid #173462;border-radius:14px;padding:18px 22px;margin:28px 0;text-align:center}
@media print{body *{visibility:hidden}#fridge,#fridge *{visibility:visible}#fridge{position:absolute;left:0;top:0;width:100%;border-color:#000}.noprint{display:none}}
</style>
<div class="fridge" id="fridge">
<h2>10 things to ask AI today</h2>
<p>Open ChatGPT, Claude or Gemini. Type or say one of these.</p>
<ol>
<li>"Write a short thank-you note to my neighbor for shoveling our walk."</li>
<li>"Plan 5 easy dinners for two this week, with one shopping list."</li>
<li>"Explain this bill in plain words." (Upload a photo. Cover account numbers first.)</li>
<li>"What questions should I ask my doctor about [your topic]?"</li>
<li>"Is this text a scam?" (Paste it. Don't click the link.)</li>
<li>"What is this plant?" (Upload a photo.)</li>
<li>"Help me write a birthday card for my granddaughter, age 9."</li>
<li>"Plan a 3-day trip to [place] for two, with easy walking."</li>
<li>"Turn these notes into a short story about my first job: [notes]."</li>
<li>"Explain [any word] like I'm smart but new to it."</li>
</ol>
<div class="rules"><p><b>Three rules:</b> Never type passwords or account numbers. Double-check health, money and legal answers with a real person. Hurry plus money means stop.</p>
<p><b>Our family code word:</b> ______________________ &nbsp; (Ask for it on any call about money.)</p>
<p><b>Free help, updated weekly:</b> boomersaipassage.com</p></div>
</div>
<p class="noprint"><button class="btn btn-gold" type="button" onclick="window.print()">Print the fridge card</button></p>
<div class="nlbox noprint"><h2>Get one AI tip a week</h2>
<p>One new thing to try in 5 minutes, the exact words to type, and a heads-up on new scams. Free. Unsubscribe anytime.</p>
<script async src="https://subscribe-forms.beehiiv.com/v3/loader.js" data-beehiiv-form="648843b3-0da9-4f16-bbc5-7b9eb105541f"></script>
<noscript><p><a href="https://boomersaipassage.beehiiv.com/subscribe">Sign up here</a></p></noscript></div>
<h2 class="noprint">What the book points you to</h2>
<ul class="noprint">
<li><a href="/picks/"><b>Our picks:</b> the best AI tool for each job</a>, checked every week. Tools change fast, so this lives here, not in the book.</li>
<li><a href="/problems/"><b>Every problem</b></a>: pick yours and get the steps and the exact words.</li>
<li><a href="/christmas-hanukkah/"><b>Christmas and Hanukkah</b></a>: card notes, the holiday letter, games for the grandkids.</li>
<li><a href="/family-code-word/"><b>Family code word</b></a>: stop AI voice scams in 5 minutes.</li>
</ul>
<div class="noprint" style="background:#fff8ea;border:3px solid #e3b35a;border-radius:14px;padding:18px 22px;margin:28px 0"><h2>Know someone who'd like a copy?</h2>
<p>It makes an easy gift for a sister, a neighbor or an old friend.</p>
<div class="cta"><a class="btn btn-gold" href="https://www.amazon.com/dp/B0HS83RQ6X" rel="noopener">Paperback, $12.99</a><a class="btn btn-gold" href="${GUMROAD}" rel="noopener">Instant PDF, $19</a></div></div>
<p class="noprint">Has the book helped you? <a href="/share/">Share your Curious to Confident story</a>.</p>`,
  faq: [
    ["I bought the handbook. Where are the tool picks?", "Right here on the website, at boomersaipassage.com/picks/. We check them every week, so they stay current. The book teaches you how to ask; the website tells you which tool to use."],
    ["Is the weekly email free?", "Yes. One short tip a week, no selling of your email, and you can unsubscribe anytime."],
    ["Can I print the fridge card?", "Yes. Tap the Print button on this page. Only the card prints."]]
},
{
  slug: "christmas-hanukkah",
  title: "How to Use AI for Christmas and Hanukkah: 14 Things to Ask (Exact Words) | The Boomer's AI Passage",
  desc: "Fourteen easy ways to let a free AI helper handle holiday busywork: Christmas card notes, a holiday letter, a Hanukkah greeting, gift lists, a dinner timeline, games for the grandkids. Copy the exact words.",
  eyebrow: "Christmas Friday, Dec 25 · Kwanzaa begins Saturday, Dec 26",
  h1: "Let AI help with Christmas and Hanukkah.",
  lede: "Keep the traditions. Let AI do the busywork. Fourteen things to ask, with the exact words to copy.",
  answer: "Open any free AI helper (ChatGPT, Claude or Gemini), copy one of the requests below, change the details, and press Enter. It answers in seconds.",
  body: () => `
<div class="example" id="example">
<span class="eyebrow">See it work, start to finish</span>
<h2>Example: warming the Christmas ham</h2>
<ol class="steps">
<li><b>Tap the green "Ask ChatGPT" button</b> below. ChatGPT opens in a new tab with the question already typed in. No account needed.</li>
<li><b>Change the details to fit you.</b> Your ham's weight, your dinner time.</li>
<li><b>Send it.</b> Tap the arrow, or press Enter. Wait a few seconds.</li>
</ol>
${say("Your question", "I have an 8-pound fully cooked spiral ham and we eat Christmas Day at 2 p.m. When does it go in the oven, at what temperature, and how do I keep it from drying out?")}
<div class="sample">
<p><b>What you'll get back (a sample; yours will be worded a little differently):</b></p>
<p><b>Put it in around 11:30 a.m.</b> A fully cooked spiral ham only needs warming. Set the oven to 325°F, set the ham cut side down in a pan, and wrap it tightly in heavy foil so it stays moist. Plan on about 10 to 18 minutes per pound, so roughly 1½ to 2½ hours for 8 pounds.</p>
<p><b>How to know it's ready:</b> a meat thermometer in the thickest part reads 140°F. Start checking after about 1 hour 20 minutes. Add the glaze in the last 15 to 20 minutes, uncovered.</p>
<p><b>Good to know:</b> a fully cooked spiral ham is also safe to serve cold. Leftovers go in the fridge within 2 hours.</p>
</div>
<p class="note">Then keep talking to it, like a person. Try: "Now make me a timeline for the side dishes, with one oven." Sample checked against <a href="https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures" target="_blank" rel="noopener">FoodSafety.gov</a> guidance.</p>
</div>
<div style="background:#fff8ea;border:3px solid #e3b35a;border-radius:14px;padding:18px 22px;margin:28px 0"><h2>A gift for the curious one in your family</h2>
<p>All of this, and 100 more things to ask, in one easy-to-read handbook. Tuck it under the tree or in a Hanukkah gift bag.</p>
<div class="cta"><a class="btn btn-gold" href="https://www.amazon.com/dp/B0HS83RQ6X" rel="noopener">Give the paperback, $12.99</a><a class="btn btn-gold" href="${GUMROAD}" rel="noopener">Instant PDF, $19</a></div>
<p class="note">Last-minute? The PDF arrives by email in seconds. Print it and put it in a card. <a href="/gift/">More about the gift →</a></p></div>
<h2>Cards and letters</h2>
${say("Christmas card notes", "Write a short, personal note for each card: [name and one thing about them, one per line]. Two sentences each.")}
${say("Family holiday letter", "Write our family holiday letter. This year: [3 or 4 bits of family news]. Warm, a little funny, under 250 words.")}
${say("Hanukkah greeting", "Write a warm Hanukkah message for my grandchildren, with a simple line about why we light the candles. Short enough for a text.")}
${say("Kwanzaa greeting", "Write a short Kwanzaa greeting for my family, with one simple line about the principle for today. Warm and brief.")}
<h2>Gifts</h2>
${say("Gift ideas", "Give me 10 gift ideas under $40 for my [grandson, age 12] who likes [soccer and video games].")}
${say("Eight nights of gifts", "Help me plan small Hanukkah gifts for 8 nights for [2 grandkids, ages 6 and 9]. Mostly under $10, a few homemade, one bigger gift on the last night.")}
${say("Gift list and budget", "Make me a simple gift list for [names] with a total budget of $[amount]. Show what's left after each gift.")}
<h2>In the kitchen</h2>
${say("Grandma's recipe card", "[Take a photo of the handwritten card and upload it.] Type out this recipe clearly, and make it for 12 people.")}
${say("Christmas dinner timeline", "We're eating Christmas dinner at 2 p.m. Make me a cooking timeline for a ham, scalloped potatoes, green beans, rolls and two pies, with one oven.")}
${say("Latkes for a crowd", "Give me an easy potato latke recipe for 10 people, and how to keep them warm and crisp while I fry the rest.")}
<h2>With the grandkids</h2>
${say("Dreidel rules", "Explain how to play dreidel in simple steps a 6-year-old can follow. What does each side mean?")}
${say("Christmas Eve games", "Suggest 5 indoor games for kids ages 6 to 12 on Christmas Eve. No screens, nothing to buy.")}
${say("A story for bedtime", "Write a short, cozy holiday bedtime story starring my grandkids [names] and our dog [name]. Five minutes to read aloud.")}
<h2>Stay safe this season</h2>
${say("Package scam check", "I got this text about a package delivery: [paste it]. Is it a scam? What should I do? Don't tell me to click any link.")}
${say("Gift card check", "Someone wants me to pay with gift cards for [what they said]. Is this a scam? What should I do? Answer in plain words.")}
<p class="note">AI can make mistakes. Check cooking times and food safety with a trusted source, and never type in account numbers or passwords. And <a href="/family-code-word/">pick a family code word</a> before the holiday scam calls start.</p>
<p>New to AI? <a href="/start/">Start here: what it is, in five minutes</a>.</p>`,
  faq: [
    ["Can AI write my Christmas card notes?", "Yes. Give it each person's name and one thing about them, and it writes a short, personal note for each. Read them over and change any words that don't sound like you."],
    ["When is Hanukkah in 2026?", "Hanukkah begins at sundown on Friday, December 4, 2026, and ends at nightfall on Saturday, December 12. Christmas is Friday, December 25."],
    ["Which AI should I use for holiday planning?", "Any of the free big three works: ChatGPT (chatgpt.com), Claude (claude.ai) or Google Gemini (gemini.google.com)."],
    ["Does it cost anything?", "No. The free versions handle everything on this page."]]
},
{
  slug: "gift",
  title: "AI Gift for Parents and Grandparents: An Easy-to-Read Handbook | The Boomer's AI Passage",
  desc: "A thoughtful Christmas gift for a parent or grandparent who's curious about AI: an easy-to-read handbook with 100 things to ask, safety rules and a gift page. Instant PDF, $19.",
  eyebrow: "Christmas gift idea",
  h1: "A gift for Mom, Dad, Grandma or Grandpa who's curious about AI.",
  lede: "Plain words. Easy-to-read type. No hype. A handbook they can keep by the chair, and a free website that stays up to date.",
  answer: "The Boomer's AI Passage handbook: an instant PDF ($19) with 100 things to ask AI, the AI word list, five safety rules and a gift page to sign. Print it or give it on a tablet.",
  body: () => `
<h2>What's inside</h2>
<ul>
<li><b>Step 0:</b> what AI is, in five minutes, with a first question to try</li>
<li><b>100 things to ask AI,</b> from easy (recipes, letters) to amazing (their life story)</li>
<li><b>The AI word list</b> in plain English, from "agent" to "vibe coding"</li>
<li><b>Five safety rules</b> that keep them away from AI scams</li>
<li><b>A gift page</b> with room for your note, signature and date</li>
</ul>
<h2>How to give it</h2>
<ol class="steps">
<li>Buy the PDF. It arrives by email right away.</li>
<li>Print it at home or at an office store (8.5 × 11), or load it on their tablet.</li>
<li>Sign the gift page. Then sit with them for ten minutes and try the first question together.</li>
</ol>
<div class="cta"><a class="btn btn-gold" href="https://www.amazon.com/dp/B0HS83RQ6X" rel="noopener">Paperback on Amazon, $12.99</a><a class="btn btn-gold" href="${GUMROAD}" rel="noopener">Instant PDF, $19</a><a href="https://www.etsy.com/shop/BoomersAIPassage" rel="noopener">Also on Etsy</a></div>\n<p>Want a real book to wrap? Choose the paperback. Need it tonight? Choose the PDF and print it.</p>
<h2>Not sure yet?</h2>
<p>Everything starts free on this website. Send them <a href="/start/">Start here</a> and see if it clicks.</p>`,
  faq: [
    ["Is this a good gift for someone who has never used AI?", "Yes. It starts from zero: what AI is, what they need (a phone, tablet or computer they already own), and the first thing to type."],
    ["Is it a printed book?", "It's an instant PDF you can print at home or at an office store, or read on a tablet. Prefer a printed copy? The paperback is on Amazon for $12.99."],
    ["How much does it cost?", "$19, one time. The AI tools it teaches have free versions."]]
},
{
  slug: "last-minute-gift",
  title: "Last-Minute Gift for Mom or Dad: Instant AI Handbook | The Boomer's AI Passage",
  desc: "Need a last-minute gift for a parent or grandparent? An instant PDF handbook that makes AI simple and safe, plus a free family code word page. Ready in minutes.",
  eyebrow: "Last-minute gift",
  h1: "A last-minute gift for Mom or Dad, ready in five minutes.",
  lede: "No shipping. No wrapping paper. Buy it, print it, sign it. Then spend ten minutes trying it together.",
  answer: "Buy The Boomer's AI Passage handbook as an instant PDF ($19). Download it right away. Print it at home or at an office store, sign the gift page, and tuck it in a card.",
  body: () => `
<h2>Why it works as a gift</h2>
<ul>
<li><b>It's about them, not the tech.</b> Letters, recipes, old photos, the grandkids.</li>
<li><b>It keeps them safe.</b> Five rules against AI scams, and the family code word.</li>
<li><b>It gives you time together.</b> The best part is sitting down and trying the first question side by side.</li>
</ul>
<h2>Three steps, tonight</h2>
<ol class="steps">
<li><b>Buy the PDF.</b> You can download it in minutes.</li>
<li><b>Print it</b> at home or at an office store (8.5 × 11). Or put it on their tablet.</li>
<li><b>Sign the gift page.</b> Add a note. Tuck it in a card.</li>
</ol>
<div class="cta"><a class="btn btn-gold" href="${GUMROAD}" rel="noopener">Instant PDF, $19</a><a class="btn btn-gold" href="https://www.amazon.com/dp/B0HS83RQ6X" rel="noopener">Paperback on Amazon, $12.99</a><a href="https://www.etsy.com/shop/BoomersAIPassage" rel="noopener">Also on Etsy</a></div>
<p>Want a real book to wrap? Check Amazon's delivery date before you buy.</p>
${say("Write the note for the card", "Help me write a short, warm note to my dad for a gift: a simple guide to using AI. Say I'd love to try it with him. Three sentences.")}
<h2>Try it together</h2>
<p>Open <a href="https://chatgpt.com" rel="noopener">chatgpt.com</a>, <a href="https://claude.ai" rel="noopener">claude.ai</a> or <a href="https://gemini.google.com" rel="noopener">gemini.google.com</a> on their phone. Type one question together:</p>
${say("A first question to share", "I'm new to AI. Help me write a short thank-you note to my family for a lovely holiday.")}
<p>Then pick a family code word while everyone is in the same room. <a href="/family-code-word/">Here's how</a>.</p>`,
  faq: [
    ["What's a good last-minute gift for a parent who is curious about AI?", "An instant PDF handbook like The Boomer's AI Passage ($19). You can download and print it the same day."],
    ["Do they need a new phone or computer?", "No. Any phone, tablet or computer from the last five years or so works. The AI tools have free versions."],
    ["Is there a printed version?", "Yes. The paperback is $12.99 on Amazon. Check the delivery date before you order."]]
},
{
  slug: "gift-for-grandparents",
  title: "Gift for Grandma or Grandpa Who Is Curious About AI | The Boomer's AI Passage",
  desc: "A thoughtful gift for a grandparent: an easy-to-read AI handbook (paperback $12.99 or instant PDF $19), plus a free way to save their stories with the grandkids.",
  eyebrow: "Gift for Grandma or Grandpa",
  h1: "A gift for Grandma or Grandpa that brings the family closer.",
  lede: "Not another sweater. A simple, easy-to-read guide to AI, so they can write to the grandkids, save old stories and stay safe from scams.",
  answer: "Give The Boomer's AI Passage handbook: a paperback on Amazon ($12.99) or an instant PDF ($19). It teaches AI in plain words, with 100 things to ask and five safety rules.",
  body: () => `
<h2>What's inside for them</h2>
<ul>
<li><b>It's about family.</b> Letters to the grandkids, old recipes, faded photos, their life story.</li>
<li><b>It's easy to read.</b> Simple words, and the exact words to type.</li>
<li><b>It keeps them safe.</b> Five rules against AI scams, and the family code word.</li>
</ul>
<div class="cta"><a class="btn btn-gold" href="https://www.amazon.com/dp/B0HS83RQ6X" rel="noopener">Paperback on Amazon, $12.99</a><a class="btn btn-gold" href="${GUMROAD}" rel="noopener">Instant PDF, $19</a><a href="https://www.etsy.com/shop/BoomersAIPassage" rel="noopener">Also on Etsy</a></div>
<p>Check Amazon's delivery date before you order the paperback. Too late to ship? The PDF downloads in minutes. <a href="/last-minute-gift/">Here's how to give it tonight</a>.</p>
<h2>Make the gift bigger: save a story together</h2>
<p>Ask one question and record the answer on a phone. The grandkids will have it for years.</p>
${say("Questions for Grandma or Grandpa", "Write 8 gentle questions my kids can ask their grandmother: about her childhood, her first job and our family's old traditions.")}
<p>More ideas: <a href="/problems/stories/">save family stories with AI</a> · <a href="/family-code-word/">pick a family code word</a>.</p>`,
  faq: [
    ["What is a good gift for a grandparent who is curious about AI?", "An easy-to-read guide like The Boomer's AI Passage. The paperback is $12.99 on Amazon, and the instant PDF is $19."],
    ["Do they need to buy anything else?", "No. The AI tools it teaches have free versions and work on the phone, tablet or computer they already have."],
    ["Is it safe for older adults?", "The handbook includes five safety rules against AI scams, including the family code word for phone calls about money."]]
},
{
  slug: "chatgpt-for-seniors",
  title: "How to Use ChatGPT: A Plain-English Guide for Seniors | The Boomer's AI Passage",
  desc: "How to start using ChatGPT in five minutes, in plain English: what you need, how to sign up for free, what to type first, and how to stay safe.",
  eyebrow: "Step-by-step guide",
  h1: "How to use ChatGPT, in plain English.",
  lede: "Five minutes, no tech skills. What you need, how to start for free, and what to type first.",
  answer: "Go to chatgpt.com on any phone, tablet or computer, type a question in the box at the bottom, and press Enter. The free version is enough to start.",
  body: () => `
<h2>What you need</h2>
<ul>
<li>The phone, tablet or computer you already own</li>
<li>Your regular internet</li>
<li>An email address, if you want it to save your chats (optional)</li>
</ul>
<h2>Start in 4 steps</h2>
<ol class="steps">
<li>Type <b>chatgpt.com</b> into your web browser. Or download the "ChatGPT" app made by OpenAI. Check the maker's name, because copycat apps exist.</li>
<li>Click in the box at the bottom.</li>
<li>Type your question in plain words, like you'd ask a helpful neighbor.</li>
<li>Press Enter. Read the answer. Ask a follow-up if you want more.</li>
</ol>
${say("Your first question", "I'm new to AI. In simple words, what are 5 useful things you could help me with this week?")}
<h2>Good things to try next</h2>
${say("Write a letter", "Help me write a polite letter to my insurance company asking why my claim was denied. Here are the details: [details]")}
${say("Explain something", "Explain what an annuity is in simple words, like you're talking to a smart friend who isn't a finance person.")}
${say("Check a message", "Is this text a scam? What are the warning signs? [paste the text, but don't click any link in it]")}
<h2>What it costs</h2>
<p>The free version handles everyday questions. Paid plans add more use and features; start free and pay only if it has helped you for a few weeks.</p>
<h2>Stay safe</h2>
<ul>
<li>Never type in your Social Security, bank or card numbers, or passwords.</li>
<li>It can be confidently wrong. Double-check anything about health, money or the law with a real person.</li>
</ul>
<p>Prefer a different helper? Claude (claude.ai) and Google Gemini (gemini.google.com) work the same way. See <a href="/picks/">our picks</a>.</p>`,
  faq: [
    ["Is ChatGPT free?", "Yes, there's a free version that handles everyday questions. Paid plans are optional."],
    ["Do I need to download anything?", "No. You can use it in your web browser at chatgpt.com. There's also an official app from OpenAI."],
    ["Is ChatGPT safe for seniors?", "It's safe to use if you follow two rules: never share passwords or account numbers, and double-check important health, money or legal answers with a real person."]]
},
{
  slug: "ai-safety",
  title: "Is AI Safe for Seniors? 5 Simple Rules | The Boomer's AI Passage",
  desc: "Is AI safe for older adults? Yes, with five simple rules: protect your numbers, double-check big answers, use official apps, start free, and spot AI scams.",
  eyebrow: "Stay safe",
  h1: "Is AI safe? Yes, with five simple rules.",
  lede: "AI helpers are as safe as any website when you follow a few habits. Here they are, plus how to spot the new AI scams.",
  answer: "Yes. Using ChatGPT, Claude or Gemini is safe if you never share passwords or account numbers, double-check health, money and legal answers, and use the official app or website.",
  body: () => `
<h2>The five rules</h2>
<ol class="steps">
<li><b>Protect your numbers.</b> Never type in your Social Security, bank or card numbers, or passwords.</li>
<li><b>Double-check big answers.</b> AI can be confidently wrong. Ask a real person about health, money or the law.</li>
<li><b>Use the official app or website.</b> Search for the name yourself rather than clicking a link someone sent you.</li>
<li><b>Start free.</b> Pay only after a tool has helped you for a few weeks.</li>
<li><b>Hurry plus money means stop.</b> If a message, call or "AI" asks for money or gift cards in a hurry, it's a scam pattern.</li>
</ol>
<h2>The new AI scams to know</h2>
<ul>
<li><b>Voice cloning:</b> a call that sounds like a grandchild in trouble. Hang up and call them back on their real number.</li>
<li><b>Deepfake videos:</b> a famous person "recommending" an investment. Real ones don't.</li>
<li><b>Fake AI apps:</b> copycats with similar names. Check who made the app before you download it.</li>
</ul>
${say("Check a suspicious message", "Is this a scam? What are the warning signs? [paste the message, but don't click any link in it]")}
<p>Free help: the AARP Fraud Watch Network helpline, 877-908-3360.</p>
<p>See the full guide: <a href="/problems/scam/">Is this text or email a scam?</a></p>`,
  faq: [
    ["Is it safe for seniors to use ChatGPT?", "Yes, if you never share passwords or account numbers and double-check important health, money or legal answers with a real person."],
    ["What is an AI voice-cloning scam?", "A scammer copies a loved one's voice from short recordings and calls asking for money in a hurry. Hang up and call the person back on the number you know."],
    ["Can AI tell me if a text is a scam?", "It can point out common warning signs. Paste the text into ChatGPT, Claude or Gemini without clicking any link, and ask."]]
}
];
