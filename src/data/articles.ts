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

  // --- ARTICLE 7: WHY IT'S WORTH KNOWING WHAT YOU OWE (replaces the April vCFO article) ---
  {
    slug: "why-its-worth-knowing-what-you-owe",
    title: "Why it's worth knowing exactly what you owe",
    seoTitle: "Why It's Worth Knowing Exactly What You Owe | Sheridan Jamieson",
    description: "Your debt costs you something every day, and it's hard to see when it's spread across lenders. Here's why one clear picture helps, and a free tool I built for it.",
    publishDate: "2026-12-18",
    category: "Finance",
    content: `
      <p class="mb-6">Kia ora,</p>
      <p class="text-xl text-slate-300 leading-relaxed mb-8">Could you say what your debt costs you each day? For a lot of people it's hard to work out. The mortgage sits with one bank, the car loan with another, and the credit card balance moves every month. Nobody shows you the whole picture.</p>
      <p class="mb-8">Here's why it's worth working out.</p>
      <hr class="border-slate-800 my-8" />

      <h2 class="text-2xl font-bold text-white mb-6">Interest is a daily cost</h2>
      <p class="mb-8">Interest is easy to ignore when it's a yearly rate. As a daily figure it's harder to look past. A $500,000 mortgage at 5% costs about $68 a day in interest. A $5,000 credit card balance at 20.95% costs nearly $3 a day, weekends included.</p>
      <h2 class="text-2xl font-bold text-white mb-6">Small extra payments add up</h2>
      <p class="mb-6">On that $5,000 card, paying $150 a month takes over four years to clear it and costs about $2,560 in interest. Paying $300 a month clears it in 20 months and costs about $960. That's about $1,600 less interest for $150 a month more.</p>
      <p class="mb-8">The order you pay things off matters too. Paying the highest rate first saves the most interest. Paying the smallest balance first gets a loan gone sooner, which keeps some people going. Either beats spreading extra payments thinly across everything.</p>
      <h2 class="text-2xl font-bold text-white mb-6">Dates catch people out</h2>
      <p class="mb-8">A lot of debt changes on a date. When a fixed mortgage rate ends and you don't choose a new one, most banks move you onto their floating rate. Interest-free hire purchase deals often finish with a high rate on whatever's left. A date you didn't see coming can cost more than a small difference in rates.</p>
      <h2 class="text-2xl font-bold text-white mb-6">Debt makes more sense next to what you own</h2>
      <p class="mb-8">Owing $400,000 means something different when there's a house, KiwiSaver and savings behind it. Seeing your debt next to what you own shows whether you're moving forward overall, not just paying things down.</p>
      <h2 class="text-2xl font-bold text-white mb-6">Getting it all in one place</h2>
      <p class="mb-6">You can do all of this in a spreadsheet. I wanted something simpler for myself, so I built Owly. The idea came from Quashed, which puts all your insurance in one place, and I wanted the same for loans.</p>
      <p class="mb-6"><a href="https://owly.co.nz" target="_blank" class="text-emerald-400 hover:text-white underline decoration-slate-600 underline-offset-4">Owly</a> is free and doesn't connect to your bank. You type in your loans, investments and assets, and it shows what your debt costs each day, when each loan will be paid off, and what extra repayments would change. It also warns you before a fixed rate ends. About half of the people using it have a mortgage, and Kiwis are tracking tens of millions of dollars in it.</p>
      <p class="mb-6">Owly is mine, so I'm biased. It also isn't financial advice: if you'd like someone to look at your situation properly, talk to a licensed financial adviser.</p>
      <p class="mb-8">Whatever you use, the first step is the same: write down everything you owe in one place. If you try Owly, I'd love to hear what's missing.</p>
      <p class="mb-6">Ngā mihi,<br />Sheridan</p>
    `
  },

  // --- ARTICLE 6: BUILDING OWLY WITH AI (rewritten Dec 2026, same address) ---
  {
    slug: "building-launching-owly-nz-debt-dashboard",
    title: "What building Owly with AI has actually been like",
    seoTitle: "Building Owly With AI: What Worked and What Broke | Sheridan Jamieson",
    description: "I've spent 2026 building Owly with AI doing the coding. Here's how I work with it, what broke along the way, and what's still my call.",
    publishDate: "2026-12-18",
    category: "Software",
    content: `
      <p class="mb-6">Kia ora,</p>
      <p class="text-xl text-slate-300 leading-relaxed mb-8">I launched Owly to friends and family in April. I've worked on it all year since, and it's grown from a debt tracker into a free dashboard for debt, investments and net worth. AI writes nearly all of the code. I'm a finance person, not a developer, so this is what that's actually been like.</p>
      <hr class="border-slate-800 my-8" />

      <h2 class="text-2xl font-bold text-white mb-6">How it started</h2>
      <p class="mb-6">The idea came from Quashed, which puts all your insurance in one place. I wanted the same for my loans, and I couldn't find anything that did it the way I wanted.</p>
      <p class="mb-8">I started in Lovable because it gets something on screen fast. It also locks you in once you use its own cloud, so I moved Owly to my own database on Supabase and hosting on Vercel early on. Since then Claude Code has done the building.</p>
      <h2 class="text-2xl font-bold text-white mb-6">How I work with it</h2>
      <p class="mb-6">I use Claude to think things through and plan, and Claude Code to make the changes. Before it builds anything, it shows me a plan and waits for my OK. I keep each change small and specific, and I tell it what not to touch as well as what to change.</p>
      <p class="mb-8">Everything goes to a preview site first, and it has to build without errors before it goes live. When a change needs the database updated, I have it remind me, because I run those myself.</p>
      <h2 class="text-2xl font-bold text-white mb-6">What broke</h2>
      <p class="mb-6">Plenty, and usually in ways I didn't expect.</p>
      <p class="mb-6">Mobile layouts were the first fight. AI tools build for a desktop screen by default, and I had to ask for every mobile fix on purpose.</p>
      <p class="mb-6">In August I lost time to a build error that made no sense. The copy of the code I was working on was older than a change I'd merged that morning. Now I check it's up to date before starting anything.</p>
      <p class="mb-8">Later I found database changes that were recorded as done but had never actually run. Fixing that meant checking each one against the real database. The lesson I took: a record saying something happened isn't proof that it did.</p>
      <h2 class="text-2xl font-bold text-white mb-6">What's still my call</h2>
      <p class="mb-6">AI has brought my vision to life by doing the coding and helping with research and analysis. But the decisions have been mine: what Owly is for, who it's for, and what it leaves out. Keeping it manual entry, with no bank login, was a deliberate choice.</p>
      <p class="mb-6">Real users have been the other big input. I've had a lot of great feedback, from struggles finding their way around to feature requests, and a fair bit of what's changed this year came from that.</p>
      <p class="mb-8">Owen, the owl, started as a sketch of mine. The versions you see in Owly now were made with an AI image tool.</p>
      <p class="mb-6">If you're thinking about building something with AI, I'm happy to chat. And if you want to see where Owly has got to, I've written about <a href="/articles/why-its-worth-knowing-what-you-owe" class="text-emerald-400 hover:text-white underline decoration-slate-600 underline-offset-4">why it's worth knowing exactly what you owe</a>.</p>
      <p class="mb-6">Ngā mihi,<br />Sheridan</p>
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

      <p class="mb-8">I work with <a href="/articles/why-its-worth-knowing-what-you-owe" class="text-emerald-400 hover:text-white underline decoration-slate-600 underline-offset-4">budgets for a living</a>, so this one caught my attention. On a recent episode of For the Kudos, the host was talking about road closures after the Adelaide Marathon. His view was that running events are one of the most effective public health tools a city has, and that they scale.</p>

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
