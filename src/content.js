// Every desk object maps to one section here. The prev/next buttons walk
// through them in ORDER (bottom of the file).

const GH = "https://github.com/MinhMeoNguyen0";
const BASE = import.meta.env.BASE_URL; // asset URLs stay correct under any deploy path
const RESUME = `${BASE}Minh_Nguyen_Resume.pdf`;
const DRIFT = "https://8bit-drift.vercel.app/";
const JIGSAW_SITE = "https://worldjigsaw.com/";

const chips = (list) => `<div class="chips">${list.map((s) => `<span>${s}</span>`).join("")}</div>`;

// Shields-style badge: optional link, optional text colour for light backgrounds.
const badge = (label, color, href = "", fg = "#fff") => {
  const style = `--c:${color};--fg:${fg}`;
  return href
    ? `<a class="badge" style="${style}" href="${href}" target="_blank" rel="noopener">${label}</a>`
    : `<span class="badge" style="${style}">${label}</span>`;
};

// GitHub-style pinned repo card.
const pin = (repo, lang, color, blurb) =>
  `<a class="pin" href="${GH}/${repo}" target="_blank" rel="noopener"><b>${repo}</b><span>${blurb}</span><i><u style="background:${color}"></u>${lang}</i></a>`;

// The desk mascot: a cat typing behind a laptop. Tap it (see main.js) to pet it.
const CAT = `
  <figure class="cat" id="cat" role="img" aria-label="A cat typing behind a laptop. Tap it to pet it.">
    <svg viewBox="0 0 220 190" aria-hidden="true">
      <g class="c-tail">
        <path d="M168 152 C206 152 214 112 197 84 C192 77 183 82 187 91 C198 112 192 136 166 138 Z" fill="#e8963c" stroke="#2a2623" stroke-width="3" stroke-linejoin="round" />
        <path d="M192 98 q6 -3 10 3 M196 114 q6 -3 9 2" stroke="#c8701f" stroke-width="5" fill="none" stroke-linecap="round" />
      </g>
      <g class="c-head">
        <g class="c-ear l"><path d="M62 72 L56 22 L98 52 Z" fill="#e8963c" stroke="#2a2623" stroke-width="3" stroke-linejoin="round" /><path d="M67 62 L65 38 L85 52 Z" fill="#f5b8b0" /></g>
        <g class="c-ear r"><path d="M158 72 L164 22 L122 52 Z" fill="#e8963c" stroke="#2a2623" stroke-width="3" stroke-linejoin="round" /><path d="M153 62 L155 38 L135 52 Z" fill="#f5b8b0" /></g>
        <ellipse cx="110" cy="90" rx="57" ry="47" fill="#e8963c" stroke="#2a2623" stroke-width="3" />
        <path d="M110 46 v15 M95 49 l3 12 M125 49 l-3 12" stroke="#c8701f" stroke-width="4.5" stroke-linecap="round" fill="none" />
        <ellipse cx="110" cy="106" rx="23" ry="15" fill="#fbefd8" />
        <g class="c-eyes"><ellipse cx="86" cy="88" rx="7" ry="9.5" fill="#2a2623" /><ellipse cx="134" cy="88" rx="7" ry="9.5" fill="#2a2623" /><circle cx="88.5" cy="84" r="2.6" fill="#fff" /><circle cx="136.5" cy="84" r="2.6" fill="#fff" /></g>
        <ellipse cx="70" cy="104" rx="8" ry="5" fill="#f08a8a" opacity=".45" /><ellipse cx="150" cy="104" rx="8" ry="5" fill="#f08a8a" opacity=".45" />
        <path d="M104 99 h12 l-6 7 Z" fill="#e0707a" stroke="#2a2623" stroke-width="1.5" stroke-linejoin="round" />
        <path d="M110 106 v5 M110 111 q-6 6 -13 2 M110 111 q6 6 13 2" stroke="#2a2623" stroke-width="2.2" fill="none" stroke-linecap="round" />
        <path d="M82 104 l-30 -5 M82 109 l-31 5 M138 104 l30 -5 M138 109 l31 5" stroke="#2a2623" stroke-width="1.8" stroke-linecap="round" />
      </g>
      <g class="c-laptop">
        <rect x="26" y="124" width="168" height="62" rx="7" fill="#cdd2db" stroke="#2a2623" stroke-width="3" />
        <rect x="32" y="130" width="156" height="6" rx="3" fill="#b8bdc8" />
        <text x="110" y="168" text-anchor="middle" font-family="VT323, monospace" font-size="34" fill="#2a2623">&lt;/meo&gt;</text>
        <circle cx="42" cy="176" r="4" fill="#e8a64a" stroke="#2a2623" stroke-width="1.5" /><circle cx="178" cy="176" r="4" fill="#9ff5b4" stroke="#2a2623" stroke-width="1.5" />
      </g>
      <g class="c-paw l"><ellipse cx="80" cy="125" rx="15" ry="9" fill="#fbefd8" stroke="#2a2623" stroke-width="3" /><path d="M75 123 v4 M81 122 v5 M87 123 v4" stroke="#2a2623" stroke-width="1.6" stroke-linecap="round" /></g>
      <g class="c-paw r"><ellipse cx="140" cy="125" rx="15" ry="9" fill="#fbefd8" stroke="#2a2623" stroke-width="3" /><path d="M135 123 v4 M141 122 v5 M147 123 v4" stroke="#2a2623" stroke-width="1.6" stroke-linecap="round" /></g>
      <g class="c-heart"><path d="M110 30 c-9 -12 -25 2 -11 13 l11 10 l11 -10 c14 -11 -2 -25 -11 -13 Z" fill="#e0505e" stroke="#2a2623" stroke-width="2.5" stroke-linejoin="round" /></g>
    </svg>
  </figure>`;

export const PROFILE = {
  name: "Minh Nguyen",
  role: "Software Engineer (Full Stack)",
  email: "dminhnguyen161@gmail.com",
  linkedin: "https://www.linkedin.com/in/minhnguyen161/",
  github: GH,
  resume: RESUME,
};

export const SECTIONS = [
  {
    id: "everfit",
    label: "Everfit.io",
    hint: "Software Developer · 2020 – 2025",
    title: "Everfit.io",
    kicker: "Software Developer · San Francisco, CA · 12/2020 – 03/2025",
    html: `
      <p>Worked across the full stack (React, Node.js, MongoDB, AWS) of a SaaS fitness-coaching platform over three terms.</p>
      <ol class="timeline">
        <li><b>Full Stack Intern</b><span>12/2020 – 05/2021</span></li>
        <li><b>Lead Backend Intern</b><span>05/2023 – 12/2023</span></li>
        <li><b>Software Developer</b><span>07/2024 – 03/2025</span></li>
      </ol>
      <ul>
        <li><b>React, Node.js, Redis:</b> built a content management system (Node.js REST API + React / Ant Design Pro UI) for 6,000+ client contacts, with Redis caching read-heavy responses so pages render faster.</li>
        <li><b>JWT, cross-functional delivery:</b> built Task Reminder endpoints, data models and JWT auth handling 24 time zones, then integrated them into the React interface with cross-functional teams.</li>
        <li><b>AWS EC2, S3, CI/CD:</b> deployed Node.js API services on EC2, stored client documents in S3 and wired the APIs into CI/CD pipelines to keep them up between releases.</li>
        <li><b>Node.js, Express, MongoDB:</b> built and tested a Leave Request REST API with Mongoose models and Joi validation — 500+ requests handled, processing time cut by <b>50%</b>.</li>
        <li>Led a team of 3 interns supporting backend and frontend work across three products using Agile.</li>
      </ul>
      ${chips(["React", "Node.js", "Express", "MongoDB", "Redis", "AWS EC2/S3", "JWT", "Ant Design Pro"])}
      <a class="btn" href="https://www.everfit.io/" target="_blank" rel="noopener">everfit.io ↗</a>`,
  },
  {
    id: "projects",
    label: "Projects",
    hint: "Things I've built — boot the PC",
    title: "Projects",
    kicker: "C:\\MINH\\PROJECTS> dir",
    html: `
      <article class="proj">
        <header><h3>Athena — AI Job Application Tracker</h3><span>2026</span></header>
        <p>Solo 0 → 1, human-in-the-loop AI: an agent submits jobs, TypeSafe AI scores ATS fit, and I approve each application. Self-hosted PostgreSQL 16 on Docker Compose; ATS scores are cached by input hash to skip repeat paid calls.</p>
        ${chips(["TypeScript", "Node.js", "Hono", "PostgreSQL", "React", "Docker"])}
      </article>
      <article class="proj">
        <header><h3>8-Bit Drift</h3><span>2026</span></header>
        <p>A procedural one-bit driving playground: custom physics, collisions, drifting, gear shifting and drone flight in plain HTML5 Canvas 2D. GitHub Actions runs simulation, mobile and deploy checks before every GitHub Pages publish.</p>
        ${chips(["JavaScript", "Canvas 2D", "GitHub Actions", "GitHub Pages"])}
        <div class="links"><a class="btn" href="${DRIFT}" target="_blank" rel="noopener">Play ↗</a><a class="btn ghost" href="${GH}/8-Bit-Drift" target="_blank" rel="noopener">Code ↗</a></div>
      </article>
      <article class="proj">
        <header><h3>World Jigsaw — Shared Daily Puzzle</h3><span>2026</span></header>
        <p>One jigsaw for the whole world each day: five moves per anonymous player, live previews, Undo / Confirm and short live chat. Java 21 / Spring Boot services with PostgreSQL behind a React + SVG client. The local game works; the public release is still in progress.</p>
        ${chips(["React", "TypeScript", "Java 21", "Spring Boot", "PostgreSQL", "WebSocket"])}
        <div class="links"><a class="btn" href="${JIGSAW_SITE}" target="_blank" rel="noopener">Website ↗</a><a class="btn ghost" href="${GH}/world-jigsaw" target="_blank" rel="noopener">Code ↗</a></div>
      </article>
      <article class="proj">
        <header><h3>Jevsume — ATS Resume Review</h3><span>2026</span></header>
        <p>Extracts resume text the way an applicant-tracking parser would, then a Cloudflare Worker runs typed JEV questions and composes a JevScore.</p>
        ${chips(["Cloudflare Workers", "TypeSafe AI", "Frontend"])}
        <div class="links"><a class="btn" href="https://resume.ikr.one" target="_blank" rel="noopener">Try it ↗</a><a class="btn ghost" href="${GH}/jevsume" target="_blank" rel="noopener">Code ↗</a></div>
      </article>
      <details class="older">
        <summary>Older projects</summary>
        <ul>
          <li><a href="${GH}/DailyThreadBot" target="_blank" rel="noopener">Daily Thread Poster</a> — automates daily threads for Seattle events and GitHub repos (Node.js, MongoDB, GraphQL, Cron).</li>
          <li><a href="${GH}/encrypt_webapp" target="_blank" rel="noopener">Encryption / Decryption page</a> — React front end over a Python AES service for text and file encryption.</li>
          <li><a href="${GH}/HabitTracker-Iter" target="_blank" rel="noopener">Habit Tracker</a> — an iOS habit tracker in Swift.</li>
          <li><a href="${GH}/ECommerce-BE" target="_blank" rel="noopener">Basketball e-commerce</a> — a store for a local coach's merch and programs (React, Node.js, MongoDB).</li>
        </ul>
      </details>
      <a class="btn" href="${GH}" target="_blank" rel="noopener">All repos on GitHub ↗</a>`,
  },
  {
    id: "drift",
    label: "8-Bit Drift",
    hint: "A one-bit driving playground — playable",
    title: "8-Bit Drift",
    kicker: "Procedural one-bit driving playground · 2026",
    html: `
      <p>A full-screen, two-tone driving playground with timed single-lap races and calm 8-bit music. The whole game is one standalone HTML file: plain Canvas 2D, procedural artwork and sound, with no build step, libraries or external assets.</p>
      <ul>
        <li><b>Four vehicles:</b> an automatic Compact, a five-speed manual Supercar with an H-gate, a planted F1 car with paddle shifting that never skids, and a Drone flown with two thumb sticks.</li>
        <li><b>Five maps:</b> the Daily Challenge circuit, an easy oval, a figure eight, a Temple map built around the One Pillar Pagoda (Chùa Một Cột), and a parking lot.</li>
        <li><b>Custom physics:</b> drifting, burnouts, collisions and gear shifting. Races are ranked by lap time plus a penalty for leaving the track.</li>
        <li><b>Works on phones:</b> an on-screen wheel, pedals and gear stick.</li>
        <li><b>Shipped carefully:</b> GitHub Actions runs simulation, mobile and deploy checks before every publish, and a failing check keeps the previous version live.</li>
      </ul>
      ${chips(["JavaScript", "Canvas 2D", "GitHub Actions", "Vercel", "GitHub Pages"])}
      <div class="links"><a class="btn" href="${DRIFT}" target="_blank" rel="noopener">Play ↗</a><a class="btn ghost" href="${GH}/8-Bit-Drift" target="_blank" rel="noopener">Code ↗</a></div>`,
  },
  {
    id: "jigsaw",
    label: "World Jigsaw",
    hint: "One shared puzzle, five moves each — unfinished",
    title: "World Jigsaw",
    kicker: "Five moves each. One shared puzzle. One world. · 2026",
    html: `
      <p>A shared daily jigsaw for everyone at once. A new original landscape appears every UTC midnight, each anonymous player gets five moves, and strangers slowly finish the picture together.</p>
      <ul>
        <li><b>Draft, preview, confirm:</b> other players see live previews of your moves; Undo takes them back, and only Confirm saves. A confirm is written atomically and is safe to retry if the connection drops.</li>
        <li><b>Live:</b> board updates over WebSocket and short fading chat over SSE, so a chat outage never blocks a move.</li>
        <li><b>No sign-up:</b> anonymous identities and basic rate limits, with attribution planned to be anonymised after 30 days.</li>
        <li><b>Stack:</b> a React + SVG front end, Java 21 / Spring Boot services, PostgreSQL and a separate Java chat relay, tied together by shared JSON-schema contracts.</li>
      </ul>
      <p class="muted">Status: the local game works; the public release is still unfinished — like the puzzle on my wall. worldjigsaw.com is up with a “coming soon” page.</p>
      ${chips(["React", "TypeScript", "SVG", "Java 21", "Spring Boot", "PostgreSQL", "WebSocket", "SSE", "Docker"])}
      <div class="links"><a class="btn" href="${JIGSAW_SITE}" target="_blank" rel="noopener">worldjigsaw.com ↗</a><a class="btn ghost" href="${GH}/world-jigsaw" target="_blank" rel="noopener">Code ↗</a></div>`,
  },
  {
    id: "skills",
    label: "Skills",
    hint: "What my fingers know",
    title: "Technical Skills",
    kicker: "Every key on this board, I've pressed in production",
    html: `
      <h4>Languages</h4>${chips(["Java", "TypeScript", "JavaScript (ES6+)", "HTML", "CSS", "Python", "SQL"])}
      <h4>Frontend</h4>${chips(["React.js", "Redux", "React hooks", "Vite", "Material UI", "Ant Design", "Responsive UI"])}
      <h4>Backend</h4>${chips(["Java Spring Boot", "Spring WebFlux", "JAX-RS", "Node.js", "Express", "Hono", "REST APIs", "Microservices", "OpenAPI / Swagger"])}
      <h4>Data &amp; Messaging</h4>${chips(["PostgreSQL", "Cassandra", "MongoDB", "Redis", "Apache Kafka", "Solr", "Resilience4j"])}
      <h4>Cloud &amp; DevOps</h4>${chips(["AWS (EC2, S3)", "Azure (Blob, Queue)", "Google Cloud Run", "Docker", "Kubernetes", "GitHub Actions", "Looper", "Maven", "Git"])}
      <h4>Testing &amp; Security</h4>${chips(["JUnit 5", "Mockito", "WireMock", "Jest", "Vitest", "SonarQube", "Snyk", "Agile / Scrum"])}
      <h4>AI tooling &amp; exposure</h4>${chips(["Claude Code", "Codex", "GitHub Copilot", "GraphQL", "Next.js", "Tailwind CSS", "Figma", "Three.js"])}`,
  },
  {
    id: "walmart",
    label: "Walmart Global Tech",
    hint: "Software Engineer · 2025 – Present",
    title: "Walmart Global Tech",
    kicker: "Software Engineer · Sunnyvale, CA · 04/2025 – Present",
    html: `
      <p>I build Java / Spring Boot microservices for Walmart's item-ingestion platform, which moves <b>650M+ Apache Kafka messages a day</b> across 82+ feed types into the catalog.</p>
      <ul>
        <li><b>Java 8 → 17 migration:</b> led an intake service's move, replacing deprecated APIs and core libraries for a <b>28% runtime gain</b>; fixed broken tests to 90% coverage and shipped with zero downtime.</li>
        <li><b>Java 21, Spring Boot 3.5:</b> upgraded the seller task-management service from Spring Boot 2.7, migrating javax → jakarta and aligning BOM dependencies; JUnit 5, Mockito and WireMock tests passed every stage gate.</li>
        <li><b>Kafka + Resilience4j:</b> added per-consumer circuit breakers, retries and dead-letter queues to Kafka-to-HTTP relays — open breakers apply backpressure instead of dropping messages, ending downstream lag spikes.</li>
        <li><b>REST APIs (JAX-RS, Jersey):</b> maintain seller-facing feed-status and task APIs backed by Cassandra and Solr read models, serving filtered, sorted, cursor-paginated results to Seller Center.</li>
        <li><b>CCM2 config migration:</b> consolidated legacy XML / JSON / YAML config into the central config platform across 40+ microservices, cutting config-related deployment failures by <b>35%</b>.</li>
        <li><b>Security (Snyk):</b> triaged findings with platform and security teams, upgrading dependencies and refactoring risky components — <b>150+ high-risk vulnerabilities</b> removed.</li>
      </ul>
      ${chips(["Java 17/21", "Spring Boot 3.5", "Apache Kafka", "Resilience4j", "JAX-RS", "Cassandra", "Solr", "JUnit 5", "Snyk"])}`,
  },
  {
    id: "resume",
    label: "Résumé",
    hint: "The one-page version",
    title: "Résumé",
    kicker: "Minh Nguyen · Software Engineer (Full Stack)",
    html: `
      <p>React.js · Java Spring Boot · Node.js · Kafka · PostgreSQL</p>
      <ul class="facts">
        <li><b>Now</b> Software Engineer, Walmart Global Tech</li>
        <li><b>Before</b> Software Developer, Everfit.io (3 terms)</li>
        <li><b>Research</b> Undergraduate Researcher, Denison University</li>
        <li><b>Degree</b> B.A. Computer Science, Denison University (2024)</li>
        <li><b>Based in</b> Sunnyvale, CA · H-1B visa holder</li>
      </ul>
      <div class="links">
        <a class="btn" href="${RESUME}" target="_blank" rel="noopener">Open PDF ↗</a>
        <a class="btn ghost" href="${RESUME}" download>Download</a>
      </div>`,
  },
  {
    id: "hobbies",
    label: "Off the clock",
    hint: "When I'm not coding",
    title: "Off the Clock",
    kicker: "Things that keep me alive (like this cactus)",
    html: `
      <p>My favorite part of programming is the problem-solving — that moment a solution finally clicks. When I step away from the keyboard:</p>
      <ul class="icons">
        <li><span>🎮</span>Video games — enough that I build my own (see 8-Bit Drift).</li>
        <li><span>🎥</span>Movies.</li>
        <li><span>🐕</span>Hanging out with my dog.</li>
        <li><span>📚</span>History — I can go on for hours.</li>
        <li><span>🧩</span>LeetCode every day, <a href="${GH}/LeetCode-Everyday" target="_blank" rel="noopener">for the grinders</a>.</li>
      </ul>`,
  },
  {
    id: "about",
    label: "About me",
    hint: "Who's this guy?",
    title: "Hi there 👋",
    kicker: "README.md · MinhMeoNguyen0",
    html: `
      <div class="hero">
        <div class="hero-text">
          <img class="avatar" src="${BASE}me.jpg" alt="Portrait of Minh Nguyen" onerror="this.remove()" />
          <p class="hello">I'm <b>Minh</b>,<br />alias <b>MinhMeoNguyen0</b>.</p>
        </div>
        ${CAT}
      </div>
      <p class="typer" aria-label="Full-stack software engineer. Java, Spring Boot and Kafka at Walmart. Building with AI xD.">
        <span style="--n:28;--i:0">Full-stack software engineer</span>
        <span style="--n:34;--i:1">Java · Spring Boot · Kafka @ Walmart</span>
        <span style="--n:19;--i:2">Building with AI xD</span>
      </p>
      <h4>Connect with me here:</h4>
      <div class="badges">
        ${badge("GitHub", "#181717", GH)}
        ${badge("LinkedIn", "#0A66C2", "https://www.linkedin.com/in/minhnguyen161/")}
        ${badge("Email", "#C5392B", "mailto:dminhnguyen161@gmail.com")}
      </div>
      <h4>Few things about me</h4>
      <ul class="icons">
        <li><span>💼</span>Software Engineer at <b>Walmart Global Tech</b> in Sunnyvale, building Java / Spring Boot services that move 650M+ Kafka messages a day.</li>
        <li><span>🧑‍💻</span>A full-stack engineer who likes building apps and solving both everyday and gnarly problems.</li>
        <li><span>🤖</span>Building with AI xD: a job tracker, a shared daily puzzle and a one-bit racer so far. They're all on the desk.</li>
        <li><span>🐱</span>“Meo” (mèo) is Vietnamese for cat, hence the desk mascot. Tap it.</li>
        <li><span>🎓</span>B.A. in Computer Science from Denison University, after a full-stack bootcamp in Ho Chi Minh City.</li>
        <li><span>🧩</span>LeetCode every day, and I can talk about history for hours.</li>
      </ul>
      <h4>Lovin' these since forever:</h4>
      <div class="badges">
        ${badge("Java", "#E76F00")}${badge("TypeScript", "#3178C6")}${badge("JavaScript", "#F7DF1E", "", "#1b1b1b")}${badge("Python", "#3776AB")}${badge("SQL", "#4F6D8F")}
      </div>
      <h4>Frameworks I work with ⚡</h4>
      <div class="badges">
        ${badge("Spring Boot", "#6DB33F")}${badge("React", "#20232A", "", "#61DAFB")}${badge("Node.js", "#339933")}${badge("Express", "#111111")}${badge("Hono", "#E36002")}${badge("Vite", "#646CFF")}${badge("Three.js", "#111111")}
      </div>
      <h4>Data, cloud &amp; tooling</h4>
      <div class="badges">
        ${badge("Kafka", "#231F20")}${badge("PostgreSQL", "#336791")}${badge("Cassandra", "#1287B1")}${badge("Redis", "#DC382D")}${badge("MongoDB", "#47A248")}${badge("Docker", "#2496ED")}${badge("Kubernetes", "#326CE5")}${badge("AWS", "#FF9900", "", "#1b1b1b")}${badge("GitHub Actions", "#2088FF")}${badge("Claude Code", "#D97757")}${badge("Codex", "#10A37F")}
      </div>
      <h4>My stats 🌠</h4>
      <div class="stats">
        <div class="stat"><b>650M+</b><span>Kafka messages a day on the platform I work on</span></div>
        <div class="stat"><b>28%</b><span>faster runtime after a Java 8 → 17 migration</span></div>
        <div class="stat"><b>150+</b><span>high-risk vulnerabilities removed</span></div>
        <div class="stat"><b>40+</b><span>microservices moved onto central config</span></div>
      </div>
      <h4>Pinned</h4>
      <div class="pins">
        ${pin("athena", "TypeScript", "#3178C6", "Single-user job tracker that scores jobs against my résumé, ATS-style.")}
        ${pin("world-jigsaw", "Java", "#E76F00", "Five moves each. One shared puzzle. One world. Every day.")}
        ${pin("8-Bit-Drift", "JavaScript", "#F7DF1E", "A procedural one-bit driving playground.")}
      </div>
      <p class="muted">Click around the desk — every object is a section.</p>`,
  },
  {
    id: "contact",
    label: "Contact",
    hint: "Pick up the phone",
    title: "Get in Touch",
    kicker: "Open to good engineering conversations",
    html: `
      <ul class="contact">
        <li><span>Email</span><a href="mailto:dminhnguyen161@gmail.com">dminhnguyen161@gmail.com</a></li>
        <li><span>LinkedIn</span><a href="https://www.linkedin.com/in/minhnguyen161/" target="_blank" rel="noopener">in/minhnguyen161</a></li>
        <li><span>GitHub</span><a href="${GH}" target="_blank" rel="noopener">MinhMeoNguyen0</a></li>
        <li><span>Location</span>Sunnyvale, CA</li>
      </ul>
      <div class="links"><a class="btn" href="mailto:dminhnguyen161@gmail.com">Send an email</a><a class="btn ghost" href="https://www.linkedin.com/in/minhnguyen161/" target="_blank" rel="noopener">Connect ↗</a></div>`,
  },
  {
    id: "education",
    label: "Education",
    hint: "Denison · CoderSchool · Research",
    title: "Education",
    kicker: "The books (and the cap)",
    html: `
      <article class="proj">
        <header><h3>B.A. Computer Science</h3><span>05/2024</span></header>
        <p>Denison University · Granville, OH</p>
      </article>
      <article class="proj">
        <header><h3>Undergraduate Researcher</h3><span>Summer 2022</span></header>
        <p>Denison University. Awarded the Anderson Science Scholars grant (<b>$4,900</b>) to research a nonlinear indistinguishability query — a preference-learning algorithm that identifies a user's product preferences within 20 questions, mentored by Dr. Ashwin Lall.</p>
      </article>
      <article class="proj">
        <header><h3>Full Stack Web Development Bootcamp</h3><span>08 – 12/2020</span></header>
        <p>CoderSchool · Ho Chi Minh City, VN. Took a COVID gap year, learned full-stack development and landed my first internship.</p>
      </article>`,
  },
];

const ORDER = ["about", "walmart", "everfit", "projects", "drift", "jigsaw", "skills", "education", "hobbies", "resume", "contact"];
SECTIONS.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));

export const LAMP = { id: "lamp", label: "Desk lamp", hint: "Click to toggle the light" };
