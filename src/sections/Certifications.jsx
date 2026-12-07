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
    "category": "Foundations",
    "issuer": "Anthropic",
    "width": 800,
    "height": 586
  },
  {
    "title": "AI Capabilities and Limitations",
    "image": "/images/certifications/anthropic/ai-capabilities-and-limitations.webp",
    "url": "https://academy.claude.com/verify/bcaa315693964b70cd42c2a89d61c081",
    "category": "Foundations",
    "issuer": "Anthropic",
    "width": 800,
    "height": 586
  },
  {
    "title": "Building Effective Human-Agent Teams (Beta)",
    "image": "/images/certifications/anthropic/building-effective-human-agent-teams.webp",
    "url": "https://academy.claude.com/verify/31626626e89977c457bad71ea0370de9",
    "category": "Foundations",
    "issuer": "Anthropic",
    "width": 800,
    "height": 586
  },
  {
    "title": "Claude Code in Action",
    "image": "/images/certifications/anthropic/claude-code-in-action.webp",
    "url": "https://academy.claude.com/verify/0e48e9c60e601d5c58084cbf33b49f46",
    "category": "Development",
    "issuer": "Anthropic",
    "width": 800,
    "height": 586
  },
  {
    "title": "Introduction to Model Context Protocol",
    "image": "/images/certifications/anthropic/introduction-to-model-context-protocol.webp",
    "url": "https://academy.claude.com/verify/3714b381029aee11759f78a982347319",
    "category": "Development",
    "issuer": "Anthropic",
    "width": 800,
    "height": 586
  },
  {
    "title": "Model Context Protocol: Advanced Topics",
    "image": "/images/certifications/anthropic/model-context-protocol-advanced-topics.webp",
    "url": "https://academy.claude.com/verify/fcf98dc7f110ef1676b6ed4cfeff3afe",
    "category": "Development",
    "issuer": "Anthropic",
    "width": 800,
    "height": 586
  },
  {
    "title": "Deploying Claude Enterprise with Confidence: The Five Decisions That Shape Your Rollout",
    "image": "/images/certifications/anthropic/deploying-claude-enterprise-with-confidence.webp",
    "url": "https://academy.claude.com/verify/96b9da8850b3464d1e42e624b5c976c3",
    "category": "Automation",
    "issuer": "Anthropic",
    "width": 800,
    "height": 586
  },
  {
    "title": "Tool Use with the Messages API",
    "image": "/images/certifications/anthropic/tool-use-with-the-messages-api.webp",
    "url": "https://academy.claude.com/verify/65f95036f12d0b508a3693c1a3974608",
    "category": "Development",
    "issuer": "Anthropic",
    "width": 800,
    "height": 586
  },
  {
    "title": "Introduction to Evals",
    "image": "/images/certifications/anthropic/introduction-to-evals.webp",
    "url": "https://academy.claude.com/verify/11e18bba6de5e3c29e94d0efcaee891c",
    "category": "Development",
    "issuer": "Anthropic",
    "width": 800,
    "height": 586
  },
  {
    "title": "Introduction to Claude Cowork",
    "image": "/images/certifications/anthropic/introduction-to-claude-cowork.webp",
    "url": "https://academy.claude.com/verify/dd344430b58d65d765a2beb0d747a735",
    "category": "Automation",
    "issuer": "Anthropic",
    "width": 800,
    "height": 586
  },
  {
    "title": "Claude 101",
    "image": "/images/certifications/anthropic/claude-101.webp",
    "url": "https://academy.claude.com/verify/1cf3737bb1e381db8d0b310e0d1eab96",
    "category": "Foundations",
    "issuer": "Anthropic",
    "width": 1024,
    "height": 750
  },
  {
    "title": "Claude Code 101",
    "image": "/images/certifications/anthropic/claude-code-101.webp",
    "url": "https://academy.claude.com/verify/bffc0498391fb1a14774c6270c99bbe4",
    "category": "Development",
    "issuer": "Anthropic",
    "width": 1024,
    "height": 750
  },
  {
    "title": "Claude Platform 101",
    "image": "/images/certifications/anthropic/claude-platform-101.webp",
    "url": "https://academy.claude.com/verify/3a731b98a7098cb88f3c2ff121869576",
    "category": "Development",
    "issuer": "Anthropic",
    "width": 1024,
    "height": 750
  },
  {
    "title": "Introduction to Claude Tag",
    "image": "/images/certifications/anthropic/introduction-to-claude-tag.webp",
    "url": "https://academy.claude.com/verify/5c9963498f12ed1f5c9d76f63cb0ef0d",
    "category": "Automation",
    "issuer": "Anthropic",
    "width": 1024,
    "height": 750
  },
  {
    "title": "AI Fluency for Builders",
    "image": "/images/certifications/anthropic/ai-fluency-for-builders.webp",
    "url": "https://academy.claude.com/verify/99f8961fd0a9198187f55faf7539c5c6",
    "category": "Development",
    "issuer": "Anthropic",
    "width": 1024,
    "height": 750
  },
  {
    "title": "AI Fluency for Creative Work",
    "image": "/images/certifications/anthropic/ai-fluency-for-creative-work.webp",
    "url": "https://academy.claude.com/verify/b7bf2eccf5395c56df0cc74c8252242f",
    "category": "Foundations",
    "issuer": "Anthropic",
    "width": 1024,
    "height": 750
  },
  {
    "title": "AI Fluency for Educators",
    "image": "/images/certifications/anthropic/ai-fluency-for-educators.webp",
    "url": "https://academy.claude.com/verify/41d4a14d6449d08e3d71395018554eee",
    "category": "Foundations",
    "issuer": "Anthropic",
    "width": 800,
    "height": 586
  },
  {
    "title": "AI Fluency for pK-12 Educators",
    "image": "/images/certifications/anthropic/ai-fluency-for-k-12-educators.webp",
    "url": "https://academy.claude.com/verify/5b3a056ef1f76d3ba24e17d97a53f3bd",
    "category": "Foundations",
    "issuer": "Anthropic",
    "width": 800,
    "height": 586
  },
  {
    "title": "AI Fluency for Nonprofits",
    "image": "/images/certifications/anthropic/ai-fluency-for-nonprofits.webp",
    "url": "https://academy.claude.com/verify/44329e2f9f1b052cf0b16314a7c6b24b",
    "category": "Automation",
    "issuer": "Anthropic",
    "width": 800,
    "height": 586
  },
  {
    "title": "AI Fluency for Small Businesses",
    "image": "/images/certifications/anthropic/ai-fluency-for-small-businesses.webp",
    "url": "https://academy.claude.com/verify/cf38fb3180bc216a8570995d60039327",
    "category": "Automation",
    "issuer": "Anthropic",
    "width": 800,
    "height": 586
  },
  {
    "title": "AI Fluency for Students",
    "image": "/images/certifications/anthropic/ai-fluency-for-students.webp",
    "url": "https://academy.claude.com/verify/adbee752717dff18ab605807101bb20f",
    "category": "Foundations",
    "issuer": "Anthropic",
    "width": 800,
    "height": 586
  },
  {
    "title": "Claude with Amazon Bedrock",
    "image": "/images/certifications/anthropic/claude-with-amazon-bedrock.webp",
    "url": "https://academy.claude.com/verify/ad228f3c4acb23f22ca4ab54e128d661",
    "category": "Development",
    "issuer": "Anthropic",
    "width": 800,
    "height": 586
  },
  {
    "title": "Teaching AI Fluency",
    "image": "/images/certifications/anthropic/teaching-ai-fluency.webp",
    "url": "https://academy.claude.com/verify/8f1bdff8b04b062f24b4887b3dc6900e",
    "category": "Foundations",
    "issuer": "Anthropic",
    "width": 800,
    "height": 586
  },
  {
    "title": "Get Started with Codex",
    "image": "/images/certifications/openai/get-started-with-codex.webp",
    "url": "https://oaiacademy.credential.net/f2a00f67-8f1a-4cd3-a5cf-ab7063f1494b#acc.8m9JIK5v",
    "category": "Development",
    "issuer": "OpenAI Academy",
    "width": 400,
    "height": 400
  },
  {
    "title": "Use Case Discovery and Solution Scoping",
    "image": "/images/certifications/openai/use-case-discovery-and-solution-scoping.webp",
    "url": "https://oaiacademy.credential.net/659f086f-f833-4c51-97c7-c40bd54c6133#acc.OblTrA8Q",
    "category": "Automation",
    "issuer": "OpenAI Academy",
    "width": 400,
    "height": 400
  },
  {
    "title": "AI Foundations",
    "image": "/images/certifications/openai/ai-foundations.webp",
    "url": "https://oaiacademy.credential.net/f12fce48-9ea0-4073-b5c1-f9bdb958faf6#acc.nU3gyMJl",
    "category": "Foundations",
    "issuer": "OpenAI Academy",
    "width": 400,
    "height": 400
  },
  {
    "title": "Introduction to Generative AI",
    "image": "/images/certifications/google/introduction-to-generative-ai.webp",
    "url": "https://www.skills.google/public_profiles/edf9da36-7210-4058-aa4f-8eb7e724068a/badges/30040961",
    "category": "Foundations",
    "issuer": "Google Cloud",
    "width": 850,
    "height": 735
  },
  {
    "title": "Machine Learning Operations (MLOps) for Generative AI",
    "image": "/images/certifications/google/mlops-for-generative-ai.webp",
    "url": "https://www.skills.google/public_profiles/edf9da36-7210-4058-aa4f-8eb7e724068a/badges/30041093",
    "category": "Development",
    "issuer": "Google Cloud",
    "width": 842,
    "height": 745
  }
];
const categories = ["All", "Anthropic", "OpenAI Academy", "Google Cloud", "Foundations", "Development", "Automation"];

const Certifications = () => {
  const [category, setCategory] = useState("All");
  const sectionRef = useRef(null);
  const visible = credentials.filter((credential) =>
    category === "All" || credential.category === category || credential.issuer === category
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
          <h2 id="certifications-heading" className="font-semibold md:text-5xl text-3xl">AI Certifications &amp; Credentials ({credentials.length})</h2>
          <p className="max-w-2xl text-white-50">{credentials.length} AI certifications and credentials from Anthropic, OpenAI Academy, and Google Cloud, covering AI development, integration, automation, evaluation, and responsible AI adoption.</p>
        </div>
        <div className="certification-gallery mt-10">
          <div className="flex flex-wrap justify-center gap-3" role="group" aria-label="Filter credentials by provider or topic">
            {categories.map((item) => (
              <button key={item} type="button" aria-pressed={category === item}
                onClick={() => setCategory(item)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${category === item ? "border-white bg-white text-black" : "border-black-200 bg-black-100 text-white-50 hover:border-white"}`}>
                {item}
              </button>
            ))}
          </div>
          <p className="mt-4 text-center text-sm text-white-50" aria-live="polite">{visible.length} of {credentials.length} credentials</p>
          <div className="grid grid-cols-1 gap-4 mt-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {visible.map((credential) => (
              <article key={credential.image} className="card-border flex min-w-0 flex-col rounded-xl p-4 transition-colors hover:border-blue-50">
                <a href={credential.url} target="_blank" rel="noopener noreferrer" className="block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" aria-label={`Verify credential: ${credential.title} (opens in a new tab)`}>
                  <img src={import.meta.env.BASE_URL + credential.image.slice(1)}
                  alt={`${credential.issuer} badge: ${credential.title}`}
                  width={credential.width} height={credential.height} loading="lazy" decoding="async"
                  className="w-full h-48 object-contain rounded-lg" />
                </a>
                <h3 className="mt-4 text-lg font-semibold">{credential.title}</h3>
                <p className="mt-1 mb-4 text-sm text-white-50">{credential.issuer}</p>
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
