export interface Article {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  publishDate: string;
  ogImage?: string; // Optional. Falls back to /social-preview.jpg if not set.
  category: "Software" | "Design" | "Finance" | "Running & Training" | "Strategy";
  content: string; // HTML string
}

export const articles: Article[] = [
  // --- ARTICLE 1: AI STACK (Backdated to create cadence) ---
  {
    slug: "building-ai-apps-gemini-vercel",
    title: "How I build apps using Gemini, GitHub & Vercel",
    seoTitle: "The AI Stack: Building SaaS with Gemini & Vercel | Sheridan Jamieson",
    description: "Stop coding from scratch. A guide to the 'AI Stack' workflow that helps people ship production-ready apps in 24 hours using Gemini Pro.",
    publishDate: "2026-01-12",
    category: "Software",
    content: `
      <p class="text-xl text-slate-300 leading-relaxed mb-8">
        I'm not a developer and I've got next-to-no prior experience in coding, design, or building websites. I've also just launched four websites, three of which are functional apps, in the space of a week. Here's how I ship production-ready apps in 24 hours using the AI Stack.
      </p>

      <hr class="border-slate-800 my-8" />

      <p class="mb-6">
        Up until now, if you wanted to build digital products, you had two options. Pay someone to do it for you or take the time to learn it yourself. Now there is a new option - if you have a clear vision of what you want, you can use AI to build it for you.
      </p>
      <p class="mb-8">
        Here's my workflow detailing how I use Gemini Pro, Github, and Vercel to launch beautiful websites and web apps for virtually no cost.
      </p>

      <h2 class="text-2xl font-bold text-white mb-6">The Tools</h2>
      <div class="grid gap-4 mb-10 not-prose">
        <div class="bg-slate-800/50 p-5 rounded-xl border border-slate-700">
          <strong class="text-emerald-400 block text-lg mb-2">1. The Brain: Gemini Pro</strong>
          <p class="text-slate-400 text-sm">It digests the entire codebase to understand the architecture, then translates my plain-language instructions into production-ready code.</p>
        </div>
        <div class="bg-slate-800/50 p-5 rounded-xl border border-slate-700">
          <strong class="text-emerald-400 block text-lg mb-2">2. The Vault: GitHub</strong>
          <p class="text-slate-400 text-sm">This is where the code lives. It provides "save points" (commits) so if I break something, I can just rewind time.</p>
        </div>
        <div class="bg-slate-800/50 p-5 rounded-xl border border-slate-700">
          <strong class="text-emerald-400 block text-lg mb-2">3. The Engine: Vercel</strong>
          <p class="text-slate-400 text-sm">It connects to GitHub. Every time I save my code, Vercel automatically updates the live website in less than 30 seconds.</p>
        </div>
      </div>

      <h2 class="text-2xl font-bold text-white mb-6">The Process</h2>
      <p class="mb-6">I don't write code line-by-line. I act as the <strong>Product Manager</strong>, and Gemini acts as the <strong>Senior Engineer</strong>.</p>

      <h3 class="text-xl font-semibold text-white mt-8 mb-4">Step 1: The "Zero to One" Prompt</h3>
      <p class="mb-4">Starting is the hardest part. I don't write the initial code; I ask Gemini to do it.</p>
      
      <div class="my-6 bg-slate-900/50 border-l-4 border-emerald-500 p-6 rounded-r-xl">
        <span class="text-xs font-bold text-emerald-500 tracking-widest uppercase mb-2 block">The Prompt</span>
        <p class="italic text-slate-300">"I want to build a web app that calculates marathon splits. The website styling should be minimalist, simple and include racing themes. Please give me the code to get started. I'm not a developer so will need specific instructions. Ask questions to clarify any missing details."</p>
      </div>

      <p class="mb-6">I take that code and create the files directly in a new GitHub repository. Gemini can guide you through how to do this step by step.</p>

      <h3 class="text-xl font-semibold text-white mt-8 mb-4">Step 2: The "Context Dump"</h3>
      <p class="mb-4">Once the basic app is running, I stop guessing. For every new feature, I feed the AI my current reality. I copy the raw text of my code files from Github and paste them into Gemini with a specific instruction and an accompanying screenshot.</p>

      <div class="my-6 bg-slate-900/50 border-l-4 border-emerald-500 p-6 rounded-r-xl">
        <span class="text-xs font-bold text-emerald-500 tracking-widest uppercase mb-2 block">The Prompt</span>
        <p class="italic text-slate-300">"Here is a screenshot of the UI. I need to add a toggle switch that changes the output from Kilometers to Miles. Please provide the FULL updated code and instructions for where to copy/paste this to."</p>
      </div>

      <h3 class="text-xl font-semibold text-white mt-8 mb-4">Step 3: "Vibe Coding" (Iteration)</h3>
      <p class="mb-4">Often, the first result works logic-wise but looks broken. I don't try to debug the styling myself. I take a screenshot of the ugly button, paste the image back into Gemini, and say:</p>

      <div class="my-6 bg-slate-900/50 border-l-4 border-emerald-500 p-6 rounded-r-xl">
        <span class="text-xs font-bold text-emerald-500 tracking-widest uppercase mb-2 block">The Prompt</span>
        <p class="italic text-slate-300">"This toggle looks messy. Make it look like the button in this design reference image. Give me the updated code."</p>
      </div>

      <h3 class="text-xl font-semibold text-white mt-8 mb-4">Step 4: The Deploy (No Terminal Required)</h3>
      <p class="mb-4">This is the magic part. I don't use a command line.</p>
      <ol class="list-decimal pl-5 space-y-2 text-slate-300 marker:text-emerald-500 mb-8">
        <li>I go to my repository on GitHub.com.</li>
        <li>I open the file I want to change (e.g., <code>App.tsx</code>).</li>
        <li>I click the <strong>Pencil Icon (Edit)</strong>.</li>
        <li>I delete the old code, paste the new AI-generated code, and click <strong>"Commit Changes"</strong>.</li>
      </ol>
      <p class="mb-8">Vercel watches my repository. The moment I hit "Commit," Vercel wakes up, rebuilds the site, and 15 seconds later, the changes are live for the world to see.</p>

      <hr class="border-slate-800 my-10" />

      <h2 class="text-2xl font-bold text-white mb-6">Real World Results</h2>
      <p class="mb-4">Using this exact workflow, I built two tools that would have previously cost me thousands of dollars to outsource:</p>
      <ul class="space-y-4 mb-6">
        <li class="flex items-start gap-3">
          <span class="text-emerald-400 mt-1">➜</span>
          <span>
            <strong><a href="https://sprix.run" class="text-white hover:text-emerald-400 underline decoration-slate-600 underline-offset-4">Sprix.run</a>:</strong> 
            A complex marathon strategy calculator with PDF generation. Built in a weekend.
          </span>
        </li>
        <li class="flex items-start gap-3">
          <span class="text-emerald-400 mt-1">➜</span>
          <span>
            <strong><a href="https://spreadsheet.school" class="text-white hover:text-emerald-400 underline decoration-slate-600 underline-offset-4">Spreadsheet.School</a>:</strong> 
            A cheat sheet showcasing how to build the most common Google Sheets functions including a syntax checker to fix broken formulae. Built in 24 hours.
          </span>
        </li>
      </ul>
      <p class="mb-8">
        I later applied this same workflow to build a full <a href="/articles/building-a-coaching-platform-airtable-zapier-strava" class="text-emerald-400 hover:text-white underline decoration-slate-600 underline-offset-4">coaching platform</a>, a <a href="/articles/building-launching-owly-nz-debt-dashboard" class="text-emerald-400 hover:text-white underline decoration-slate-600 underline-offset-4">debt management app</a>, and a <a href="/articles/civic-case-for-mass-participation-running-events" class="text-emerald-400 hover:text-white underline decoration-slate-600 underline-offset-4">data-backed advocacy tool for running events</a>. If you want to see the method applied to different kinds of problems across different industries, they are all worth a read.
      </p>

      <h2 class="text-2xl font-bold text-white mb-6">Conclusion</h2>
      <p class="text-lg text-slate-300">
        You no longer have the excuse of "not being technical." If you can write clear instructions and think logically, you are a developer. The barrier to entry has never been lower. Start building (it might even be fun).
      </p>
    `
  },

  // --- ARTICLE 2: RUNNING JOURNEY ---
  {
    slug: "from-jogger-to-athlete-training-journey",
    title: "From Jogger to Athlete: My Training Journey",
    seoTitle: "How Purposeful Training Changed My Running | Sheridan Jamieson",
    description: "I used to run hard every day and never got faster. Here is how switching to purposeful training shaved 51 minutes off my marathon time.",
    publishDate: "2026-01-27",
    category: "Running & Training",
    content: `
      <p class="text-xl text-slate-300 leading-relaxed mb-8">
        I used to run hard all the time. I thought that was the only way to get faster. The reality? I never got faster, and it never felt easier. But when I stopped "just running" and started <strong>training with purpose</strong>, everything changed.
      </p>

      <hr class="border-slate-800 my-8" />

      <h2 class="text-2xl font-bold text-white mb-6">The "Grey Zone" Years (2019)</h2>
      <p class="mb-6">
        In 2019, while traveling across Europe, I made the impulsive decision to run the Budapest Marathon. At that point, I had never even run a half marathon.
      </p>
      <p class="mb-6">
        My "training" was practically non-existent by modern standards. Every week consisted of five runs, all run at the exact same medium-hard intensity. There was no structure, no variety - just an attempt to run slightly further than the week before. I didn't use gels. I didn't understand fueling. I bonked pretty much every single run.
      </p>
      <p class="mb-6">
        On marathon day, I ran to 30km (which was a miracle in itself) and pretty much walked the rest of the way. I crossed the finish line broken. A few months later, I picked up an injury and promptly fell out of love with running.
      </p>

      <h2 class="text-2xl font-bold text-white mb-6">The Turning Point (2021)</h2>
      <p class="mb-6">
        Fast forward to 2021. I saw a picture of myself and, frankly, I wasn't happy with what I was seeing. I had let my exercise habits slip - we had just welcomed our first baby, so I cut myself some slack - but I realized I needed to take action.
      </p>
      <p class="mb-6">
        Enter <strong>Coach Bennett and the Nike Run Club app</strong>. The guided runs voiced by Coach Bennett introduced me to the concept of <em>running properly</em>. For the first time, I learned the difference between easy runs, tempo runs, intervals, and long runs.
      </p>
      <p class="mb-6">
        My fitness platform was being rebuilt from the ground up, and for possibly the first time in my life, I was actually enjoying running.
      </p>

      <h2 class="text-2xl font-bold text-white mb-6">The Progression</h2>
      <p class="mb-6">Once I embraced purposeful training, the results started compounding.</p>

      <div class="grid gap-4 mb-10 not-prose">
        <div class="bg-slate-800/50 p-5 rounded-xl border border-slate-700">
          <div class="flex items-center gap-3 mb-2">
            <span class="text-2xl">📅</span>
            <strong class="text-emerald-400 text-lg">Early 2022: Palmy Marathon</strong>
          </div>
          <p class="text-slate-300">Clocked a <strong>4:09</strong>. Not the sub-4 I wanted, but a ~25-minute PB built off consistent structure.</p>
        </div>

        <div class="bg-slate-800/50 p-5 rounded-xl border border-slate-700">
          <div class="flex items-center gap-3 mb-2">
            <span class="text-2xl">📅</span>
            <strong class="text-emerald-400 text-lg">Late 2022: Rotorua Marathon</strong>
          </div>
          <p class="text-slate-300">Crossed in <strong>3:47</strong>. Ticking the sub-4 box was a glorious feeling. The result of chaining training blocks together.</p>
        </div>

        <div class="bg-slate-800/50 p-5 rounded-xl border border-slate-700">
          <div class="flex items-center gap-3 mb-2">
            <span class="text-2xl">⚡️</span>
            <strong class="text-emerald-400 text-lg">Oct 2023: Auckland Marathon</strong>
          </div>
          <p class="text-slate-300">The breakthrough: <strong>3:22:42</strong>. A well-planned peak week, fine-tuned taper, and refined fueling strategy.</p>
        </div>

        <div class="bg-slate-800/50 p-5 rounded-xl border border-slate-700">
          <div class="flex items-center gap-3 mb-2">
            <span class="text-2xl">🏆</span>
            <strong class="text-emerald-400 text-lg">May 2024: Palmy Return</strong>
          </div>
          <p class="text-white font-medium">Ran a <strong>3:18:39</strong>. 1st in my age grade and 51 minutes faster than my time on the same course two years prior.</p>
        </div>
      </div>

      <h2 class="text-2xl font-bold text-white mb-6">The Lesson (And Why I Built 'Run With')</h2>
      <p class="mb-6">
        Reflecting on that first Budapest Marathon, the ridiculous thing is that there was an aid station at 40km filled with flat Coke and lollies. I remember taking on carbs there and feeling instantly better... yet it took me another four years to truly learn the lesson of fueling!
      </p>
      <p class="mb-6">
        I realized that <strong>most runners are stuck in that 2019 phase.</strong> They are running hard, guessing their fueling, and wondering why they aren't getting faster. I wanted to bridge that gap. I wanted to take the lessons I learned - structure, fueling, and community - and make them accessible to everyone.
      </p>
      <p class="mb-6">
        The most recent proof of what purposeful training produces was a parkrun PB I turned into an <a href="/articles/18-38-parkrun-pb-interactive-race-experience" class="text-emerald-400 hover:text-white underline decoration-slate-600 underline-offset-4">interactive race experience</a> — worth a look if you want to understand what this kind of training actually feels like from the inside.
      </p>

      <div class="bg-[#D4FF00] p-8 rounded-2xl text-center my-12 transform hover:scale-[1.01] transition-transform duration-300 shadow-xl shadow-emerald-900/20">
        <h3 class="text-black font-bold text-2xl mb-4">Ready to stop guessing?</h3>
        <p class="text-black/80 text-lg mb-6 max-w-lg mx-auto">
          Run With Run Club provides the structure, the plan, and the community to take you from "jogger" to "athlete," just like I did.
        </p>
        <a href="https://runwith.club" target="_blank" class="inline-block bg-black text-white font-bold px-8 py-4 rounded-full hover:bg-slate-800 transition-colors">
          Start your journey at Run With Run Club ↗
        </a>
      </div>

      <h2 class="text-2xl font-bold text-white mb-6">What's Next?</h2>
      <p class="text-lg text-slate-300 mb-8">
        The most exciting part is that I know I'm still in the first half of this journey. I've just signed up for my next marathon, and the goalposts are moving again. Watch this space.
      </p>
    `
  },
  
  // --- ARTICLE 3: RUN WITH RUN CLUB BRAND CASE STUDY ---
  {
    slug: "case-study-run-with-run-club-brand",
    title: "Case Study: Designing a 'Digital-First' Running Brand",
    seoTitle: "Building the Run With Run Club Brand Identity | Sheridan Jamieson",
    description: "How we built a visual identity that bridges the gap between 'jogging' and 'athletics'—treating fitness coaching like a software product.",
    publishDate: "2026-02-03", 
    category: "Design",
    content: `
      <p class="text-xl text-slate-300 leading-relaxed mb-8">
        The running industry is generally split into two visual camps: the "traditional club" aesthetic (singlets, clip art, dated) or the "elite" aesthetic (Olympians, unobtainable, perfect). When building <strong>Run With Run Club</strong>, we identified a gap for a third option.
      </p>

      <hr class="border-slate-800 my-8" />

      <p class="mb-6">
        Our target audience isn't trying to make the Olympics, but they aren't just "jogging" either. They are shift workers, tradies, and busy parents who train hard but have real lives. They didn't need a cheerleader. They needed a utility brand.
      </p>
      <p class="mb-8">
        We set out to build a brand that sat at the intersection of <strong>Strava and Streetwear</strong>. Functional, bold, and unapologetically digital.
      </p>

      <h2 class="text-2xl font-bold text-white mb-6">1. The Strategy: "Tools, Not Toys"</h2>
      <p class="mb-6">
        The core value proposition of the club is <strong>Structure</strong>. We take the guesswork out of training. Therefore, the brand identity couldn't feel loose or chaotic. It had to feel engineered.
      </p>
      
      <div class="my-8 rounded-xl overflow-hidden border border-slate-700 shadow-2xl">
        <img src="/Hero.webp" alt="Run With Run Club Website Header" class="w-full h-auto" />
        <div class="bg-slate-900/80 p-4 text-sm text-slate-400 italic">
          The aesthetic is "Digital Utility." Clean lines, high contrast, zero fluff.
        </div>
      </div>

      <p class="mb-6">
        <strong>The Vibe:</strong> Technical, Industrial, Data-Driven, Street-Ready.<br>
        <strong>The Mission:</strong> "Stop training for a race you aren't being paid to run. Start training for life."
      </p>

      <h2 class="text-2xl font-bold text-white mb-6">2. Visual Identity: High-Vis Utility</h2>
      <p class="mb-6">
        We avoided the standard "blue and white" club colors. Instead, we looked to technical apparel and night-running culture. We used a deep <strong>Midnight Navy</strong> base to ground the brand, making it feel substantial and modern.
      </p>

      <div class="my-8 rounded-xl overflow-hidden border border-slate-700 shadow-2xl">
        <img src="/Colours.png" alt="Color Palette: Neon Volt and Midnight Navy" class="w-full h-auto" />
      </div>

      <p class="mb-6">
        The accent is <strong>Neon Volt (#D4FF00)</strong>. It's the color of a safety vest or a high-performance super shoe. It signals "Action" and cuts through the noise of a social media feed immediately.
      </p>

      <h2 class="text-2xl font-bold text-white mb-6">3. Typography: Industrial Function</h2>
      <p class="mb-6">
        We paired <strong>Space Grotesk</strong> (Headers) with <strong>Inter</strong> (Body).
      </p>
      <p class="mb-6">
        Space Grotesk brings the "streetwear" feel—it's bold, quirky, and feels almost brutalist. It implies that the training plans are built with precision. Inter keeps the communication clear and readable, ensuring that whether you're reading a plan on a phone or a watch, the message lands.
      </p>

      <div class="my-8 rounded-xl overflow-hidden border border-slate-700 shadow-2xl">
        <img src="/Typography.png" alt="Typography: Space Grotesk and Inter" class="w-full h-auto" />
      </div>

      <h2 class="text-2xl font-bold text-white mb-6">4. Service Design: Real Life Rules</h2>
      <p class="mb-6">
        A brand is more than a logo; it's how you communicate. Our documents don't look like medical forms; they look like technical manuals.
      </p>
      
      <div class="grid md:grid-cols-2 gap-6 my-8">
        <div class="rounded-xl overflow-hidden border border-slate-700 shadow-xl">
           <img src="/Onboard.png" alt="Onboarding Guide Header" class="w-full h-auto" />
        </div>
        <div class="flex flex-col justify-center bg-slate-800/30 p-6 rounded-xl border border-slate-700">
           <p class="text-slate-300 italic mb-4">"We explicitly include the 'Niggle Rule': If you feel sharp pain... stop. It's better to miss one run than to miss three months."</p>
           <p class="text-sm text-slate-400">This sets the tone immediately: We are partners in longevity. We respect the fact that you have a job to go to tomorrow.</p>
        </div>
      </div>

      <h2 class="text-2xl font-bold text-white mb-6">Conclusion</h2>
      <p class="text-lg text-slate-300 mb-6">
        By treating the coaching service as a brand rather than a hobby, we attracted exactly the right kind of client: people who want results without the rah-rah nonsense. The design system acts as a filter: if you want fluff, go elsewhere. If you want a plan that works, you're in the club.
      </p>
      <p class="text-lg text-slate-300 mb-8">
        The brand system you're looking at here is applied directly inside the <a href="/articles/building-a-coaching-platform-airtable-zapier-strava" class="text-emerald-400 hover:text-white underline decoration-slate-600 underline-offset-4">coaching platform I built to manage athletes</a> — if you're curious how the visual language translates into a real product, that's the next read.
      </p>
      
      <div class="bg-slate-800 p-6 rounded-xl border-l-4 border-[#D4FF00]">
        <h4 class="text-white font-bold mb-2">See the system in action</h4>
        <p class="text-slate-400 mb-4">Check out the live site to see how the visual language works in practice.</p>
        <a href="https://runwith.club" target="_blank" class="text-[#D4FF00] hover:text-white font-medium transition-colors">Visit runwith.club &rarr;</a>
      </div>
    `
  },

  // --- ARTICLE 4: 18:38 RACE EXPERIENCE ---
  {
    slug: "18-38-parkrun-pb-interactive-race-experience",
    title: "18:38 at parkrun, one kilometre at a time",
    seoTitle: "18:38 at parkrun, One Kilometre at a Time | Sheridan Jamieson",
    description: "On 27 February 2026 I ran 18:38 at Palmerston North parkrun. This is what the race felt like, kilometre by kilometre, and why I think going back through a race helps runners learn.",
    publishDate: "2026-03-07",
    ogImage: "https://5k.runwith.club/og-image.png",
    category: "Running & Training",
    content: `
      <p class="mb-6">Kia ora,</p>

      <p class="text-xl text-slate-300 leading-relaxed mb-8">On 27 February 2026 I ran 18:38 at Palmerston North parkrun, a PB by 32 seconds. The time is what Strava shows. It doesn't show what the race felt like, so I built a page that tries to: <a href="https://5k.runwith.club" target="_blank" class="text-emerald-400 hover:text-white underline decoration-slate-600 underline-offset-4">5k.runwith.club</a>.</p>

      <hr class="border-slate-800 my-8" />

      <p class="mb-8">This race came out of a few years of steady training. I wrote about that in <a href="/articles/from-jogger-to-athlete-training-journey" class="text-emerald-400 hover:text-white underline decoration-slate-600 underline-offset-4">from jogger to athlete</a>.</p>

      <h2 class="text-2xl font-bold text-white mb-6">Five kilometres, five chapters</h2>

      <p class="mb-6">The page takes you through the race one kilometre at a time, using the heart rate and GPS data from my Garmin. As you scroll, the route fills in, coloured by effort, and a heartbeat plays at the rate my heart was actually going.</p>

      <p class="mb-8">My first kilometre was 3:37. I hadn't really decided on a pace, it just settled there. My last kilometre was 3:37 too. I didn't plan that, but I like what it says about how the middle of the race held together.</p>

      <h2 class="text-2xl font-bold text-white mb-6">The 4km mark</h2>

      <p class="mb-6">The week before, I paced Lydia through her parkrun. At 4km I told her I was letting her go, and she said <em>"I don't have anything else."</em> Then she found more and finished strong.</p>

      <p class="mb-8">A week later, at the same point in my own race, I thought of that. It got me through the hardest kilometre. You won't find it in any Garmin metric, but it was a big part of the run.</p>

      <h2 class="text-2xl font-bold text-white mb-6">Why I think it matters for coaching</h2>

      <p class="mb-8">Most of us look back at a race in Garmin or Strava. That's useful, but it's mostly a table of numbers. Going back through a race kilometre by kilometre makes you connect each split to how your legs felt at the time, and that's where the learning is. I've written more about <a href="/articles/building-a-coaching-platform-airtable-zapier-strava" class="text-emerald-400 hover:text-white underline decoration-slate-600 underline-offset-4">how I run my coaching</a>.</p>

      <p class="mb-6">Have a scroll through <a href="https://5k.runwith.club" target="_blank" class="text-emerald-400 hover:text-white underline decoration-slate-600 underline-offset-4">the race</a>. Turn the sound on.</p>

      <p class="mb-6">Sheridan</p>
    `
  },

  // --- ARTICLE 5: RWRC COACHING PLATFORM ---
  {
    slug: "building-a-coaching-platform-airtable-zapier-strava",
    title: "I built a coaching platform for almost nothing. Then Strava changed the rules.",
    seoTitle: "Running a Coaching Platform After Strava's Club Data Change | Sheridan Jamieson",
    description: "How I run Run With Run Club on Airtable and a custom dashboard, what broke when Strava cut off club data in September 2026, and why I'm happy running it by hand for now.",
    publishDate: "2026-03-18",
    category: "Software",
    content: `
      <p class="mb-6">Kia ora,</p>

      <p class="text-xl text-slate-300 leading-relaxed mb-8">In March I built a proper system to run Run With Run Club. Six months later Strava switched off the data it relied on. Boo. This is what I built, what broke, and how it's running now.</p>

      <hr class="border-slate-800 my-8" />

      <h2 class="text-2xl font-bold text-white mb-6">Where it started</h2>

      <p class="mb-6">When I started coaching, each athlete got their weekly plan as a WhatsApp screenshot. They'd message back with how it went, and I'd log it in a Google Sheet. That worked fine for one or two people.</p>

      <p class="mb-8">At five athletes it was getting clunky. Five tabs, five WhatsApp threads, and no quick way to see how the week was going across the group. So I <a href="/articles/building-ai-apps-gemini-vercel" class="text-emerald-400 hover:text-white underline decoration-slate-600 underline-offset-4">spent an afternoon with Claude</a> and built something that could grow with the club.</p>

      <h2 class="text-2xl font-bold text-white mb-6">What I built</h2>

      <ul class="list-disc pl-6 space-y-2 mb-8">
        <li><strong>Airtable</strong> holds everything: athletes, the sessions I plan each week, and the runs they actually do.</li>
        <li><strong>A coach dashboard</strong> on the Run With site shows every athlete's week on one page, with what I planned next to what they did.</li>
        <li><strong>Zapier</strong> watched our Strava club and dropped each new run into Airtable within minutes.</li>
      </ul>

      <p class="mb-8">For athletes, almost nothing changed. They still get their plan on WhatsApp and still log runs on Strava. The welcome pack went from a PDF to a proper page, and the weekly plan got a <a href="/articles/case-study-run-with-run-club-brand" class="text-emerald-400 hover:text-white underline decoration-slate-600 underline-offset-4">cleaner look</a>. Everything else was on my side.</p>

      <h2 class="text-2xl font-bold text-white mb-6">What it was good at</h2>

      <p class="mb-6">On a Thursday morning I could open the dashboard and see who'd had a great week, who'd gone quiet and who'd moved their long run to Saturday. It showed a four-week completion rate for each athlete and flagged anyone who hadn't logged a run by mid-week. That's the stuff that makes coaching better, not just tidier.</p>

      <p class="mb-8">It wasn't all smooth. Runs showed up in the wrong week because of a time zone bug that shifted NZ dates back a day. Matching runs to sessions had to be rebuilt, because athletes swap days all the time and that's fine. And Strava only passed on a first name and last initial, so I still linked each run to the right athlete by hand.</p>

      <h2 class="text-2xl font-bold text-white mb-6">What changed in September</h2>

      <p class="mb-6">On 1 September 2026 Strava removed club activity data from its developer tools. The Zapier trigger that fed my dashboard stopped overnight. No new runs flowed in, and the automatic matching had nothing to match.</p>

      <p class="mb-6">Rightly or wrongly, I didn't rush to rebuild it. Now I mark each session myself as completed, partial or skipped, using what athletes tell me on WhatsApp and what I can see on Strava. With five athletes it takes a few minutes a week.</p>

      <p class="mb-8">In some ways it's easier than before, because I was still matching runs up by hand anyway. The trade-off is data quality. Time and distance don't pull through automatically and it takes more time to enter these details by hand. In my case, I decided close enough was good enough. No need to sweat the details.</p>

      <h2 class="text-2xl font-bold text-white mb-6">What I've learned</h2>

      <ul class="list-disc pl-6 space-y-2 mb-8">
        <li><strong>Don't build the core on someone else's free data.</strong> The parts I own, Airtable and the dashboard, kept working. The part I borrowed from Strava didn't.</li>
        <li><strong>A manual step isn't a failure at this size.</strong> It means I read every athlete's week properly.</li>
        <li><strong>The automation was nice, the coaching is the product.</strong> Athletes didn't notice anything change.</li>
      </ul>

      <h2 class="text-2xl font-bold text-white mb-6">Where I've landed</h2>

      <p class="mb-8">For now I'm happy with how it runs. Getting each athlete to connect their own Strava account isn't really an option for me, so I'm not chasing a rebuild. As long as the quality of coaching remains high and the database isn't a nuisance, I'm happy to continue as I am.</p>

      <p class="mb-6">If you want a plan that fits around real life, have a look at <a href="https://runwith.club" target="_blank" class="text-emerald-400 hover:text-white underline decoration-slate-600 underline-offset-4">Run With Run Club</a>.</p>

      <p class="mb-6">Sheridan</p>
    `
  },

  // --- ARTICLE 6: BUILDING AND LAUNCHING OWLY ---
  {
    slug: "building-launching-owly-nz-debt-dashboard",
    title: "I built and launched a SaaS product in two weeks using AI",
    seoTitle: "Building Owly: A SaaS Launch Story Using AI | Sheridan Jamieson",
    description: "The honest story of how I built and launched Owly — a debt dashboard for New Zealanders — in two weeks using Claude, Lovable, and Claude Code.",
    publishDate: "2026-04-13",
    category: "Software",
    content: `
    <p class="text-xl text-slate-300 leading-relaxed mb-8">
      Most "I built X with AI" posts skip the messy bits. This one won't.
    </p>

    <p class="mb-6">
      <a href="https://owly.co.nz" target="_blank" class="text-emerald-400 hover:text-white underline decoration-slate-600 underline-offset-4">Owly</a> is a debt management dashboard for New Zealanders. It helps people see all their borrowing in one place — mortgages, credit cards, car loans, hire purchase, student loans — and build a strategy to pay it off faster. It launched twelve days after I first had the idea.
    </p>

    <hr class="border-slate-800 my-8" />

    <h2 class="text-2xl font-bold text-white mb-6">The idea</h2>
    <p class="mb-6">
      It started with a simple observation. Most Kiwis have no single place to see what they collectively owe. A mortgage with one bank, a car loan with another, a credit card they've half-forgotten about, a hire purchase on something they bought three years ago. The banks only show you their own debt. There's no portfolio view.
    </p>
    <p class="mb-6">
      Quashed solved this problem for insurance — you upload your documents, it reads the key details, and suddenly you can see everything in one place. I thought the same approach could work for loans.
    </p>
    <p class="mb-8">
      The name came quickly. Owly. A wise owl who knows what you owe. The tagline wrote itself: "Know what you owe." I bought owly.co.nz within an hour of having the idea. Owen — the hand-drawn owl mascot I sketched myself — came a few days later.
    </p>

    <h2 class="text-2xl font-bold text-white mb-6">The tools</h2>
    <p class="mb-6">
      I want to be transparent about how this was built because the honest version is more useful than the polished version. If you want the simpler version of this workflow — the zero-to-one method I use for every build — I wrote it up in <a href="/articles/building-ai-apps-gemini-vercel" class="text-emerald-400 hover:text-white underline decoration-slate-600 underline-offset-4">How I build apps using Gemini, GitHub & Vercel</a>. Owly is what happens when you apply that method to something more complex.
    </p>

    <div class="grid gap-4 mb-10 not-prose">
      <div class="bg-slate-800/50 p-5 rounded-xl border border-slate-700">
        <strong class="text-emerald-400 block text-lg mb-2">Claude — the thinking partner</strong>
        <p class="text-slate-400 text-sm">My primary collaborator throughout. Not just for code — for product decisions, naming, copywriting, business model, SEO strategy, and working through edge cases I hadn't considered. The brief for Lovable, the Supabase schema, the repayment strategy logic, the email templates — all of it started as a conversation.</p>
      </div>
      <div class="bg-slate-800/50 p-5 rounded-xl border border-slate-700">
        <strong class="text-emerald-400 block text-lg mb-2">Lovable — the initial UI</strong>
        <p class="text-slate-400 text-sm">Genuinely impressive for getting from zero to something that looks real, fast. But it has a significant lock-in problem — once you enable Lovable Cloud, you can't disconnect it. I hit this wall early and had to eject entirely, connecting the codebase directly to my own Supabase project and deploying via Vercel. Worth knowing before you start.</p>
      </div>
      <div class="bg-slate-800/50 p-5 rounded-xl border border-slate-700">
        <strong class="text-emerald-400 block text-lg mb-2">Claude Code — the builder</strong>
        <p class="text-slate-400 text-sm">Handled everything after the Lovable ejection. All the complex logic — the repayment simulation engine, the interest-only loan calculations, the email alert system, the shared dashboard feature, the PWA setup. Extraordinarily capable when given precise, surgical prompts. The key lesson: tell it exactly what to change and explicitly tell it what not to touch.</p>
      </div>
      <div class="bg-slate-800/50 p-5 rounded-xl border border-slate-700">
        <strong class="text-emerald-400 block text-lg mb-2">Gemini — the cameo</strong>
        <p class="text-slate-400 text-sm">Made an appearance when Claude Code kept breaking mobile formatting. Sometimes a second opinion from a different model is the fastest path forward. Gemini's approach of making extremely targeted, surgical CSS changes without touching any logic was the pattern that finally worked consistently.</p>
      </div>
    </div>

    <h2 class="text-2xl font-bold text-white mb-6">What got built</h2>
    <p class="mb-6">In roughly two weeks, starting from nothing:</p>

    <p class="mb-4">A full debt dashboard supporting eight loan types including interest-only loans, revolving credit, and hire purchase with promo periods. Three repayment strategies — avalanche, snowball, cashflow — with an overpayment simulator that shows how much time and money you save by paying a little extra each fortnight. A debt-free date that updates when you activate a plan.</p>

    <p class="mb-4">An email alert system with four automated functions: refix date alerts at 90 and 30 days out, minimum payment warnings for credit cards going backwards, a quarterly portfolio digest, and a 30-day plan follow-up. All running on pg_cron, all deduplicated so users never get the same email twice.</p>

    <p class="mb-4">A shared read-only dashboard so you can send a link to your partner or financial adviser without them needing an account.</p>

    <p class="mb-4">A PWA so it installs on your homescreen like a native app. Owen on your homescreen.</p>

    <p class="mb-8">An SEO content hub with a credit card payoff calculator, a guide to debt repayment strategies for New Zealanders, and a full FAQ with structured data markup. A Supabase security audit confirming Row Level Security on every table. A GitHub Actions workflow that deploys Edge Functions automatically on every push to main.</p>

    <h2 class="text-2xl font-bold text-white mb-6">What I learned</h2>

    <div class="space-y-6 mb-10">
      <div class="bg-slate-800/30 p-5 rounded-xl border border-slate-700">
        <strong class="text-white block mb-2">Prompting is a skill.</strong>
        <p class="text-slate-400 text-sm">The quality of what AI produces is directly proportional to the quality of what you ask for. Vague briefs produce generic output. Specific, contextual, well-structured prompts produce things that actually work. I got significantly better at this over the two weeks.</p>
      </div>
      <div class="bg-slate-800/30 p-5 rounded-xl border border-slate-700">
        <strong class="text-white block mb-2">AI doesn't replace judgment — it amplifies it.</strong>
        <p class="text-slate-400 text-sm">Every significant product decision was still mine. Should revolving credit be treated like a credit card in the simulation? Is this the right data model for milestones? AI gave me options and analysis. I made the calls.</p>
      </div>
      <div class="bg-slate-800/30 p-5 rounded-xl border border-slate-700">
        <strong class="text-white block mb-2">Eject from lock-in early.</strong>
        <p class="text-slate-400 text-sm">Lovable is great for prototyping. It is not great for owning your own infrastructure. The moment I hit the Lovable Cloud wall I should have ejected immediately. Instead I spent two hours trying to work around it. Lesson learned.</p>
      </div>
      <div class="bg-slate-800/30 p-5 rounded-xl border border-slate-700">
        <strong class="text-white block mb-2">Mobile is harder than it looks.</strong>
        <p class="text-slate-400 text-sm">I had to explicitly fight for every mobile optimisation. AI tools default to building for desktop. The pattern that finally worked: extremely targeted, surgical CSS changes with explicit instructions not to touch any logic.</p>
      </div>
      <div class="bg-slate-800/30 p-5 rounded-xl border border-slate-700">
        <strong class="text-white block mb-2">The owl matters.</strong>
        <p class="text-slate-400 text-sm">Owen is a hand-drawn sketch I did in about ten minutes. He's not perfect — one eye is slightly bigger than the other. But he's mine, and he gives Owly a warmth and character that no AI-generated mascot could replicate. The thing that makes a product feel human is usually something a human actually made.</p>
      </div>
    </div>

    <h2 class="text-2xl font-bold text-white mb-6">What's next</h2>
    <p class="mb-6">
      Owly is in friends-and-family launch now. The next sprint will add a lump sum payment simulator, interest-only support for business loans, payment-free periods for hire purchase, and a break fee calculator for people considering breaking a fixed mortgage early.
    </p>
    <p class="mb-8">
      The longer-term vision is a lead generation platform for mortgage brokers and financial advisers — the free consumer tool funds itself through referrals when users are ready to take action. I also wrote a companion piece to this one — <a href="/articles/why-a-vcfo-built-a-debt-dashboard" class="text-emerald-400 hover:text-white underline decoration-slate-600 underline-offset-4">the vCFO angle on why this tool needed to exist</a> — if you're more interested in the problem than the build.
    </p>

    <div class="bg-slate-800 p-6 rounded-xl border-l-4 border-emerald-500 my-8">
      <h4 class="text-white font-bold mb-2">Try Owly</h4>
      <p class="text-slate-400 mb-4">Free. No bank login required. Owen will be waiting.</p>
      <a href="https://owly.co.nz" target="_blank" class="text-emerald-400 hover:text-white font-medium transition-colors">Visit owly.co.nz →</a>
    </div>

    <p class="text-sm text-slate-500 italic">
      I'm transparent about my use of AI in my work. This post was drafted with Claude based on notes from the actual build process.
    </p>
  `
  },

  // --- ARTICLE 7: WHY A VCFO BUILT OWLY ---
  {
    slug: "why-a-vcfo-built-a-debt-dashboard",
    title: "Why a vCFO built a debt dashboard in his evenings",
    seoTitle: "Why a vCFO Built Owly: A NZ Debt Dashboard | Sheridan Jamieson",
    description: "I spend my days looking at business finances. Here's why I couldn't find a single tool to help New Zealanders manage their personal debt — so I built one.",
    publishDate: "2026-04-14",
    category: "Finance",
    content: `
    <p class="text-xl text-slate-300 leading-relaxed mb-8">
      I spend my days looking at numbers. Cash flow models, loan covenants, interest coverage ratios. As a virtual CFO working with New Zealand businesses, debt is something I understand at a structural level that most people never need to.
    </p>

    <p class="mb-8">
      Which made it all the more frustrating when I went looking for a simple tool to help people in my network get on top of their personal borrowing — and couldn't find one that handled how New Zealanders actually borrow.
    </p>

    <hr class="border-slate-800 my-8" />

    <h2 class="text-2xl font-bold text-white mb-6">The problem with what exists</h2>
    <p class="mb-6">
      The banks have calculators. They show you your repayments. They don't help you pay off faster — because helping you pay off faster isn't particularly good for the bank's revenue.
    </p>
    <p class="mb-6">
      Sorted.org.nz has excellent educational content, but no portfolio view. You can't plug in all your loans and see the full picture in one place.
    </p>
    <p class="mb-6">
      The closest international equivalents — Unbury.me, Undebt.it, and Debt Payoff Planner — are solid tools built for US borrowers. They handle snowball and avalanche strategies well. None of them know what a refix date is. None of them understand that New Zealand student loans are interest-free for NZ-based borrowers. None of them have hire purchase promo periods or revolving credit as a loan type. They're built for a different market, with different products, different defaults, and different norms.
    </p>
    <p class="mb-8">
      None of the tools I found had a simple toggle between Debt Avalanche and Debt Snowball strategies. None surfaced refix date alerts. None handled hire purchase promo rates or interest-only periods in a way that made sense for how Kiwis actually borrow.
    </p>

    <p class="mb-8">So I built one.</p>

    <h2 class="text-2xl font-bold text-white mb-6">The catalyst</h2>
    <p class="mb-6">
      New Zealand's cost of living has been difficult. Interest rates have bitten hard. I kept seeing people — smart, financially engaged people — carrying debt they didn't fully understand, at rates they hadn't reviewed, with no clear strategy for paying it off faster.
    </p>
    <p class="mb-6">
      As a vCFO, I've always believed visibility is the first step to control. You can't manage what you can't see. Most New Zealanders have never seen all their debt in one place, let alone a clear figure for what it costs them every single day.
    </p>
    <p class="mb-6">
      That daily interest cost figure tends to land differently than an annual number buried in a statement. Seeing "$58 a day in interest" on your screen changes how you think about the problem.
    </p>
    <p class="mb-8">
      If you're more interested in how Owly was actually built than why, I wrote the <a href="/articles/building-launching-owly-nz-debt-dashboard" class="text-emerald-400 hover:text-white underline decoration-slate-600 underline-offset-4">full technical build story</a> separately — including the messy bits.
    </p>

    <h2 class="text-2xl font-bold text-white mb-6">What Owly actually does</h2>
    <p class="mb-6">
      Owly is a free debt dashboard for New Zealanders. You add your loans manually — no bank login, no open banking, no sharing credentials with anyone. Your data stays between you and the bird.
    </p>
    <p class="mb-6">
      Once your loans are in, Owly shows you your full debt picture in one place — mortgage, credit cards, car loans, hire purchase, student loans, revolving credit, business loans. Total debt, daily interest cost, weighted average rate, monthly repayments.
    </p>
    <p class="mb-6">
      Three repayment strategies — Avalanche (highest rate first, saves the most money), Snowball (smallest balance first, builds momentum), Cashflow (highest repayment burden first, frees up cash). An overpayment simulator shows you exactly how much time and interest you save by paying a little extra each fortnight.
    </p>
    <p class="mb-6">
      A debt-free date that updates when you commit to a plan. Automated alerts when your fixed rate is coming up for refix. Warnings when a credit card's minimum payment isn't covering the monthly interest. A shared read-only dashboard so your partner or financial adviser can see the full picture without needing an account.
    </p>
    <p class="mb-8">
      And Owen. A hand-drawn owl I sketched myself who lives on every page of the app and keeps a close eye on your debt so you don't have to. The whole thing was built using the <a href="/articles/building-ai-apps-gemini-vercel" class="text-emerald-400 hover:text-white underline decoration-slate-600 underline-offset-4">AI-first build method</a> I've been refining across several projects.
    </p>

    <h2 class="text-2xl font-bold text-white mb-6">The vCFO angle</h2>
    <p class="mb-6">
      People sometimes ask why a business finance person built a personal debt tool.
    </p>
    <p class="mb-6">
      The principles are identical. In business, the first thing I do with any new client is get a complete picture of their debt structure — what they owe, to whom, at what rate, and when it matures. Most businesses don't have this clearly documented. Neither do most households.
    </p>
    <p class="mb-6">
      The strategy follows from the visibility. Once you can see everything, the right moves become clearer. Pay the expensive debt first. Get ahead of refix dates before the bank puts you on a default rate. Don't let minimum payments quietly extend your timeline by a decade.
    </p>
    <p class="mb-8">
      These aren't complex insights. They're just not visible in the tools most people have access to. Owly is an attempt to fix that.
    </p>

    <div class="bg-slate-800 p-6 rounded-xl border-l-4 border-emerald-500 my-8">
      <h4 class="text-white font-bold mb-2">Try Owly</h4>
      <p class="text-slate-400 mb-4">Free. No bank login required. Takes about five minutes to set up.</p>
      <a href="https://owly.co.nz" target="_blank" class="text-emerald-400 hover:text-white font-medium transition-colors">Visit owly.co.nz →</a>
    </div>

    <p class="text-sm text-slate-500 italic">
      Sheridan Jamieson is a vCFO at Nurture and the founder of Owly. He is transparent about his use of AI in his work and writing.
    </p>
  `
  },
  // --- ARTICLE 8: THE CASE FOR RUNNING ---
  {
    slug: "civic-case-for-mass-participation-running-events",
    title: "The civic case for mass-participation running events",
    seoTitle: "The Civic Case for Running Events | Sheridan Jamieson",
    description: "On a council budget, closing roads for a running event looks like a cost. The numbers say it pays back in health and in visitor spending.",
    publishDate: "2026-05-07",
    category: "Strategy",
    content: `
      <p class="mb-6">Kia ora,</p>

      <p class="text-xl text-slate-300 leading-relaxed mb-8">On a council spreadsheet, closing roads for a marathon is a cost. There's traffic management, staff time and a pile of complaints. The savings from a healthier, more active city don't show up in that year's budget, so they're easy to miss.</p>

      <hr class="border-slate-800 my-8" />

      <p class="mb-8">I work with <a href="/articles/why-a-vcfo-built-a-debt-dashboard" class="text-emerald-400 hover:text-white underline decoration-slate-600 underline-offset-4">budgets for a living</a>, so this one caught my attention. On a recent episode of For the Kudos, the host was talking about road closures after the Adelaide Marathon. His view was that running events are one of the most effective public health tools a city has, and that they scale.</p>

      <h2 class="text-2xl font-bold text-white mb-6">The numbers are out there</h2>

      <p class="mb-6">The data exists. It's just buried in long health reports and medical journals. So I pulled it into one page that's easy to read and share: <a href="https://thecaseforrunning.com" target="_blank" class="text-emerald-400 hover:text-white underline decoration-slate-600 underline-offset-4">The Case For Running</a>.</p>

      <ul class="list-disc pl-6 space-y-2 mb-8">
        <li><strong>Return on investment:</strong> every $1 put into active recreation returns $2.12 in social and economic value (Sport New Zealand, 2019).</li>
        <li><strong>The cost of inactivity:</strong> physical inactivity accounts for about 4.5% of direct healthcare spending (British Journal of Sports Medicine, 2017).</li>
        <li><strong>Health:</strong> regular runners have a 45% lower risk of dying from heart disease, and live about three years longer (Journal of the American College of Cardiology, 2014).</li>
        <li><strong>Visitors:</strong> the 2025 Gold Coast Marathon brought in $65.6 million in direct economic impact, with 39,000 runners bringing more than 76,500 visitors to the city.</li>
      </ul>

      <h2 class="text-2xl font-bold text-white mb-6">A different way to read the budget line</h2>

      <p class="mb-6">Seen that way, a road closure for a run is less a cost and more an investment. It pays back in healthier people and in visitors filling local cafés, motels and shops.</p>

      <p class="mb-8">Councils, event organisers and runners all want the same thing: healthy, busy, thriving towns. Whether you're pushing for a local parkrun, running a city marathon or sitting on a council and need the numbers, <a href="https://thecaseforrunning.com" target="_blank" class="text-emerald-400 hover:text-white underline decoration-slate-600 underline-offset-4">The Case For Running</a> is free to use.</p>

      <p class="mb-6">Sheridan</p>
    `
  }
];
