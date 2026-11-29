import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const credentials = [
  {
    "title": "AI Fluency: Framework and Foundations",
    "image": "/images/certifications/anthropic/ai-fluency-framework-foundations.webp",
    "url": "https://academy.claude.com/verify/c846770a1d1cfc213ef832bf59ddf802",
    "category": "Foundations"
  },
  {
    "title": "AI Capabilities and Limitations",
    "image": "/images/certifications/anthropic/ai-capabilities-and-limitations.webp",
    "url": "https://academy.claude.com/verify/bcaa315693964b70cd42c2a89d61c081",
    "category": "Foundations"
  },
  {
    "title": "Building Effective Human-Agent Teams (Beta)",
    "image": "/images/certifications/anthropic/building-effective-human-agent-teams.webp",
    "url": "https://academy.claude.com/verify/31626626e89977c457bad71ea0370de9",
    "category": "Foundations"
  },
  {
    "title": "Claude Code in Action",
    "image": "/images/certifications/anthropic/claude-code-in-action.webp",
    "url": "https://academy.claude.com/verify/0e48e9c60e601d5c58084cbf33b49f46",
    "category": "Development"
  },
  {
    "title": "Introduction to Model Context Protocol",
    "image": "/images/certifications/anthropic/introduction-to-model-context-protocol.webp",
    "url": "https://academy.claude.com/verify/3714b381029aee11759f78a982347319",
    "category": "Development"
  },
  {
    "title": "Model Context Protocol: Advanced Topics",
    "image": "/images/certifications/anthropic/model-context-protocol-advanced-topics.webp",
    "url": "https://academy.claude.com/verify/fcf98dc7f110ef1676b6ed4cfeff3afe",
    "category": "Development"
  },
  {
    "title": "Deploying Claude Enterprise with Confidence: The Five Decisions That Shape Your Rollout",
    "image": "/images/certifications/anthropic/deploying-claude-enterprise-with-confidence.webp",
    "url": "https://academy.claude.com/verify/96b9da8850b3464d1e42e624b5c976c3",
    "category": "Automation"
  },
  {
    "title": "Tool Use with the Messages API",
    "image": "/images/certifications/anthropic/tool-use-with-the-messages-api.webp",
    "url": "https://academy.claude.com/verify/65f95036f12d0b508a3693c1a3974608",
    "category": "Development"
  },
  {
    "title": "Introduction to Evals",
    "image": "/images/certifications/anthropic/introduction-to-evals.webp",
    "url": "https://academy.claude.com/verify/11e18bba6de5e3c29e94d0efcaee891c",
    "category": "Development"
  },
  {
    "title": "Introduction to Claude Cowork",
    "image": "/images/certifications/anthropic/introduction-to-claude-cowork.webp",
    "url": "https://academy.claude.com/verify/dd344430b58d65d765a2beb0d747a735",
    "category": "Automation"
  }
];
const categories = ["All", "Foundations", "Development", "Automation"];

const Certifications = () => {
  const [category, setCategory] = useState("All");
  const sectionRef = useRef(null);
  const visible = credentials.filter((credential) =>
    category === "All" || credential.category === category
  );

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(".certification-gallery", { y: 24, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.7, ease: "power2.out",
      scrollTrigger: { trigger: sectionRef.current, start: "top 85%", once: true }
    });
  }, { scope: sectionRef });

  return (
    <section id="certifications" ref={sectionRef} className="section-padding scroll-mt-28" aria-labelledby="certifications-heading">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-5 text-center">
          <p className="hero-badge !whitespace-normal">Continuous Learning &amp; Professional Development</p>
          <h2 id="certifications-heading" className="font-semibold md:text-5xl text-3xl">AI Certifications &amp; Credentials</h2>
          <p className="max-w-2xl text-white-50">Ten Anthropic Claude Academy course completion badges in AI foundations, application development, model integration, evaluations, and enterprise automation.</p>
        </div>
        <div className="certification-gallery mt-10">
          <div className="flex flex-wrap justify-center gap-3" role="group" aria-label="Filter credentials by category">
            {categories.map((item) => (
              <button key={item} type="button" aria-pressed={category === item}
                onClick={() => setCategory(item)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${category === item ? "border-white bg-white text-black" : "border-black-200 bg-black-100 text-white-50 hover:border-white"}`}>
                {item}
              </button>
            ))}
          </div>
          <p className="mt-4 text-center text-sm text-white-50" aria-live="polite">{visible.length} of {credentials.length} credentials</p>
          <div className="grid grid-cols-1 gap-6 mt-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((credential) => (
              <article key={credential.url} className="card-border flex min-w-0 flex-col rounded-xl p-4 transition-colors hover:border-blue-50">
                <img src={import.meta.env.BASE_URL + credential.image.slice(1)}
                  alt={`Claude Academy course completion badge: ${credential.title}`}
                  width="800" height="586" loading="lazy" decoding="async"
                  className="w-full h-auto rounded-lg" />
                <h3 className="mt-4 text-lg font-semibold">{credential.title}</h3>
                <p className="mt-1 mb-4 text-sm text-white-50">Anthropic</p>
                <a href={credential.url} target="_blank" rel="noopener noreferrer"
                  className="mt-auto self-start text-sm font-semibold text-white-50 underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                  Verify credential <span aria-hidden="true">↗</span>
                  <span className="sr-only">: {credential.title} (opens in a new tab)</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
