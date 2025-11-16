export default function Skills() {
  const skills = [
    {
      category: "🌐 Web Development",
      items: [
        "React.js",
        "React Router",
        "Next.js",
        "JavaScript (ES6+)",
        "TypeScript",
        "GraphQL",
        "REST APIs",
        "Redux / Redux Toolkit / Zustand",
        "React Query / TanStack Query",
        "Material-UI (MUI)",
        "Chakra UI",
        "Tailwind CSS",
        "HTML5 / CSS3",
        "Responsive & Mobile-first Design",
        "SEO Optimization & Web Vitals",
        "Accessibility (A11y)",
        "SSR / SSG (Next.js)",
        "Form Validation: Formik / React Hook Form / Yup",
        "Cross-Browser Compatibility",
      ],
    },
    {
      category: "⚡ Performance & Optimization",
      items: [
        "Rendering Optimization (memo, useCallback, useMemo)",
        "Code Splitting & Lazy Loading",
        "React Suspense & Concurrent Rendering",
        "Bundle Size Reduction & Tree Shaking",
        "Image Optimization / CDN Assets",
        "Virtualized Lists Rendering",
        "React Profiler, Flamegraphs, Web Vitals",
        "Offline-first Architecture, Background Sync",
        "Network & Caching Optimization (SWR, Cache APIs)",
        "FPS Optimization & JSI Tuning (React Native)",
      ],
    },
    {
      category: "📱 Mobile App Development",
      items: [
        "React Native (Android & iOS)",
        "Firebase (Auth, Firestore, Storage, FCM)",
        "Push Notifications & Deep Linking",
        "React Navigation (Stack, Tabs, Drawer)",
        "App Store / Play Store Deployment",
        "OTA Updates (CodePush / Expo Updates)",
        "Secure Local Storage & Offline Mode",
      ],
    },
    {
      category: "⚡ Real-Time & Chat Systems",
      items: [
        "Socket.io",
        "Pusher",
        "Real-Time Chat with Attachments",
        "Online / Offline Presence",
        "Typing Indicators",
        "WebSockets, Event-driven Updates",
      ],
    },
    {
      category: "💳 Payment Gateways",
      items: [
        "Stripe",
        "Tipsy-Stripe",
        "PayGate",
        "Razorpay",
        "Paytm",
        "Subscription Billing & Webhooks",
      ],
    },
    {
      category: "🔐 Authentication & Cloud Services",
      items: [
        "Firebase Auth",
        "Microsoft Authentication Library (MSAL)",
        "Microsoft Azure",
        "OAuth2 / JWT / Token Security",
        "Role & Permission-based Access Control",
      ],
    },
    {
      category: "🛠 Tools & Workflow",
      items: [
        "Git & GitHub",
        "VS Code",
        "Jira / Agile Scrum",
        "CI/CD (GitHub Actions)",
        "Postman / Thunder Client",
        "Vercel, Firebase Hosting, Azure App Services",
        "Monorepo Architecture (Turborepo / Nx)",
      ],
    },
    {
      category: "🧪 Testing (Optional)",
      items: [
        "Jest",
        "React Testing Library",
        "Detox / Appium (Mobile UI Testing)",
      ],
    },
  ];

  return (
    <section id="skills" className="scroll-mt-24">
      <h2 className="text-3xl font-bold">🛠 Skills</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-2 items-start">
        {skills.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 shadow-lg shadow-slate-900/40 h-auto"
          >
            <h3 className="text-lg font-semibold text-slate-100 mb-3">
              {group.category}
            </h3>
            <ul className="flex flex-wrap gap-2 text-sm">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-slate-200"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
