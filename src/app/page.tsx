import { Section, PublicationItem } from "@/components/Section";
import { SofubiTrigger } from "@/components/SofubiTrigger";
import { assetPath } from "@/lib/asset-path";
import { CollapsibleNewsList } from "@/components/CollapsibleNewsList";
import { news, publications } from "./data";
import Image from "next/image";
import { GraduationCap, Github, Linkedin, Twitter, FileText, ExternalLink } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen max-w-2xl mx-auto px-6 pt-24 pb-16 sm:px-8 sm:pt-28">
      <a href="#main" className="skip-link font-sans">
        Skip to content
      </a>
      <nav className="fixed top-0 left-0 right-0 z-10" aria-label="Main">
        <div className="max-w-2xl mx-auto px-6 sm:px-8 py-3 bg-white/95 backdrop-blur-sm border-b border-[#e5e5e5] font-sans text-sm">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
            <a href="#about" className="text-[#666] hover:text-[#1a1a1a] transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-2">About</a>
            <a href="#research" className="text-[#666] hover:text-[#1a1a1a] transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-2">Research</a>
            <a href="#news" className="text-[#666] hover:text-[#1a1a1a] transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-2">News</a>
            <a href="#publications" className="text-[#666] hover:text-[#1a1a1a] transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-2">Publications</a>
            <a href="#awards" className="text-[#666] hover:text-[#1a1a1a] transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-2">Awards</a>
            <a href="#services" className="text-[#666] hover:text-[#1a1a1a] transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-2">Services</a>
          </div>
        </div>
      </nav>

      <main id="main">
      <header className="mb-20 flex flex-col items-center gap-6 sm:flex-row sm:items-start">
        <div className="shrink-0">
          <Image
            src="/avatar.png"
            alt="Xinrui Fang"
            width={120}
            height={120}
            className="object-cover aspect-square border border-[#e5e5e5]"
            priority
            unoptimized
          />
        </div>
        <div className="min-w-0 flex-1 text-center sm:text-left">
        <h1 className="font-sans text-2xl font-semibold tracking-tight mb-2">
          Xinrui Fang
        </h1>
        <p className="font-sans text-[#666] text-sm mb-1">
          PhD Student
        </p>
        <p className="font-sans text-[#666] text-sm mb-1">
          The University of Tokyo
        </p>
        <p className="font-sans text-sm">
          <a href="mailto:xinrui.fang@iis-lab.org" className="text-[#1a1a1a] underline decoration-[#ccc] underline-offset-2 hover:decoration-[#1a1a1a] transition-colors">xinrui.fang (at) iis-lab.org</a>
        </p>
        </div>
      </header>

      <Section id="about" title="About Me">
        <p className="mb-4">
          I am a 3rd year PhD student, specializing in Human-Computer Interaction
          (HCI) at the University of Tokyo, under the supervision of{" "}
          <a href="https://iis-lab.org/member/koji-yatani/" target="_blank" rel="noopener noreferrer" className="text-[#1a1a1a] underline decoration-[#999] underline-offset-2 hover:decoration-[#1a1a1a]">Prof. Koji Yatani</a>. 
          My research is supported by{" "}
          <a href="https://www.jsps.go.jp/english/e-pd/index.html" target="_blank" rel="noopener noreferrer" className="text-[#1a1a1a] underline decoration-[#999] underline-offset-2 hover:decoration-[#1a1a1a]">JSPS DC Fellowship</a>
          {" "}and{" "}
          <a href="https://www.u-tokyo.ac.jp/en/academics/spring_gx.html" target="_blank" rel="noopener noreferrer" className="text-[#1a1a1a] underline decoration-[#999] underline-offset-2 hover:decoration-[#1a1a1a]">SPRING GX Fellowship</a>.
          Previously I was working in the
          Rakuten Group Inc. as an Application Engineer for 2 years. Before
          that, I received my master degree from the Keio University under the
          supervision of <a href="https://lclab.org/people/yutasugiura" target="_blank" rel="noopener noreferrer" className="text-[#1a1a1a] underline decoration-[#999] underline-offset-2 hover:decoration-[#1a1a1a]">Prof. Yuta Sugiura</a>, and recieved my bachelor degree from the
          Dalian University of Technology.
        </p>
        <p className="mb-4">
        I enjoy making coffee, working out, and playing console games in my free time. I also enjoy collecting{" "}
          <SofubiTrigger /> art.
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-6">
          <a href="https://scholar.google.com/citations?user=ere6gk4AAAAJ&hl=en" target="_blank" rel="noopener noreferrer" aria-label="Google Scholar" className="flex items-center gap-1.5 text-[#666] hover:text-[#1a1a1a] transition-colors font-sans text-sm no-underline rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-2">
            <GraduationCap size={18} strokeWidth={2} />
            <span>Google Scholar</span>
          </a>
          <a href="https://github.com/Xinrui-Fang" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="flex items-center gap-1.5 text-[#666] hover:text-[#1a1a1a] transition-colors font-sans text-sm no-underline rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-2">
            <Github size={18} strokeWidth={2} />
            <span>GitHub</span>
          </a>
          <a href="https://www.linkedin.com/in/xinrui-fang/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex items-center gap-1.5 text-[#666] hover:text-[#1a1a1a] transition-colors font-sans text-sm no-underline rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-2">
            <Linkedin size={18} strokeWidth={2} />
            <span>LinkedIn</span>
          </a>
          <a href="https://x.com/Tony_Fang_" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" className="flex items-center gap-1.5 text-[#666] hover:text-[#1a1a1a] transition-colors font-sans text-sm no-underline rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-2">
            <Twitter size={18} strokeWidth={2} />
            <span>X</span>
          </a>
          <a href={assetPath("/xinrui-fang.pdf")} target="_blank" rel="noopener noreferrer" aria-label="CV" className="flex items-center gap-1.5 text-[#666] hover:text-[#1a1a1a] transition-colors font-sans text-sm no-underline rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-2">
            <FileText size={18} strokeWidth={2} />
            <span>CV</span>
          </a>
        </div>
      </Section>

      <Section id="research" title="Research Interests">
        <p>
          <strong>Human-Computer Interaction:</strong> My PhD research focuses on
          understanding and fostering critical engagement in scholarly
          communication with AI. More broadly, my research explores how AI is reshaping human thinking and well-being, 
          and how we can design AI to augment human cognition and promote well-being.
        </p>
        <div className="my-6 flex justify-center" aria-hidden>
          <div className="w-40 border-t border-dashed border-[#ccc] sm:w-52" />
        </div>
        <div className="mx-auto w-[82%] sm:w-[78%]">
          <Image
            src={assetPath("/research-interest.png")}
            alt="Illustration of researchers and AI collaborating on reading, writing, and inquiry"
            width={1200}
            height={675}
            className="block h-auto w-full"
            unoptimized
          />
          <div className="relative mt-2 h-14 font-sans text-xs text-[#666] sm:h-12 sm:text-sm">
            {/* Centers match character clusters in the illustration (~13.5% / 53% / 88%) */}
            <div className="absolute left-[13.5%] flex -translate-x-1/2 flex-col items-center text-center">
              <a
                href="https://doi.org/10.1145/3706599.3719883"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 whitespace-nowrap text-[#666] no-underline hover:text-[#1a1a1a] hover:underline"
              >
                CHI EA &apos;25
                <ExternalLink size={11} strokeWidth={2} aria-hidden className="opacity-70" />
                <span className="sr-only">(opens in new tab)</span>
              </a>
              <span className="mt-0.5 text-center text-[0.85em] leading-snug text-[#999]">
                <span className="whitespace-nowrap sm:hidden">
                  Explore Citation
                  <br />
                  Practice
                </span>
                <span className="hidden whitespace-nowrap sm:inline">
                  Explore Citation Practice
                </span>
              </span>
            </div>
            <div className="absolute left-[53%] flex -translate-x-1/2 flex-col items-center text-center">
              <a
                href="https://doi.org/10.1145/3742413.3789069"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 whitespace-nowrap text-[#666] no-underline hover:text-[#1a1a1a] hover:underline"
              >
                IUI &apos;26
                <ExternalLink size={11} strokeWidth={2} aria-hidden className="opacity-70" />
                <span className="sr-only">(opens in new tab)</span>
              </a>
              <span className="mt-0.5 text-center text-[0.85em] leading-snug text-[#999]">
                <span className="whitespace-nowrap sm:hidden">
                  Critical Paper
                  <br />
                  Reading
                </span>
                <span className="hidden whitespace-nowrap sm:inline">
                  Critical Paper Reading
                </span>
              </span>
            </div>
            <div className="absolute left-[88%] flex -translate-x-1/2 flex-col items-center text-center">
              <a
                href="https://arxiv.org/pdf/2610.05355"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 whitespace-nowrap text-[#666] no-underline hover:text-[#1a1a1a] hover:underline"
              >
                CHI &apos;27
                <ExternalLink size={11} strokeWidth={2} aria-hidden className="opacity-70" />
                <span className="sr-only">(opens in new tab)</span>
              </a>
              <span className="mt-0.5 text-center text-[0.85em] leading-snug text-[#999]">
                <span className="whitespace-nowrap sm:hidden">
                  Inline Citation
                  <br />
                  Verification
                </span>
                <span className="hidden whitespace-nowrap sm:inline">
                  Inline Citation Verification
                </span>
              </span>
            </div>
          </div>
        </div>
      </Section>

      <Section id="news" title="News">
        <CollapsibleNewsList items={news} />
      </Section>

      <Section id="publications" title="Publications">
        {publications.map((p, i) => (
          <PublicationItem key={i} p={p} />
        ))}
      </Section>

      <Section id="awards" title="Awards & Honors">
        <ul className="list-none space-y-2 text-[#1a1a1a]">
          <li className="flex gap-4"><span className="text-[#666] shrink-0">2026</span> Google Cloud Research Credit Grant ($1,000)</li>
          <li className="flex gap-4"><span className="text-[#666] shrink-0">2025</span> JSPS Research Fellowships for Young Scientists (DC2) (2026.04–2028.03)</li>
          <li className="flex gap-4"><span className="text-[#666] shrink-0">2024</span> SPRING GX Fellowship (2024.04–2026.03)</li>
          <li className="flex gap-4"><span className="text-[#666] shrink-0">2021</span> Sony Sensing Solution Hackathon: Outstanding Award (¥100,000)</li>
          <li className="flex gap-4"><span className="text-[#666] shrink-0">2021</span> Keio University Graduate School Scholarship (¥500,000)</li>
          <li className="flex gap-4"><span className="text-[#666] shrink-0">2021</span> KF-ICC Scholarship (¥720,000)</li>
          <li className="flex gap-4"><span className="text-[#666] shrink-0">2020</span> Fujiwara Scholarship (¥50,000)</li>
          <li className="flex gap-4"><span className="text-[#666] shrink-0">2020</span> JASSO Scholarship (¥480,000)</li>
        </ul>
      </Section>

      <Section id="services" title="Services">
        <h3 className="font-sans text-xs font-medium uppercase tracking-wider text-[#666] mt-4 mb-2">
          External Reviewers
        </h3>
        <ul className="list-none space-y-1 text-[#666]">
          <li>ACM CHI (2027), IEEE VR (2026), ACM CHI Poster (2022, 2025-2026)</li>
        </ul>
        <h3 className="font-sans text-xs font-medium uppercase tracking-wider text-[#666] mt-6 mb-2">
          Student Volunteer
        </h3>
        <ul className="list-none space-y-1 text-[#666]">
          <li>ACM UIST (2021), ACM ASSETS (2021)</li>
        </ul>
      </Section>

      <footer className="mt-24 pt-8 border-t border-[#e5e5e5] font-sans text-xs leading-relaxed text-[#999]">
        © {new Date().getFullYear()} Xinrui Fang. All rights reserved.
        <br />
        All character visual assets on this website are original works.
        Unauthorized reproduction or commercial use is prohibited.
      </footer>
      </main>
    </div>
  );
}
