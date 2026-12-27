import type { NewsItem, Publication } from "@/app/data";

export function Section({
  title,
  id,
  children,
}: {
  title: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mb-16 scroll-mt-24">
      <h2 className="font-sans text-sm font-medium uppercase tracking-wider text-[#666] mb-6 pb-2 border-b border-[#eee]">
        {title}
      </h2>
      <div className="font-serif text-[1.05rem] leading-relaxed">{children}</div>
    </section>
  );
}

export function NewsList({ items }: { items: NewsItem[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span className="text-[#666] shrink-0">{item.date}</span>
          <span dangerouslySetInnerHTML={{ __html: item.content }} />
        </li>
      ))}
    </ul>
  );
}

function linkBracketLabel(label: string) {
  const map: Record<string, string> = {
    PDF: "pdf",
    Code: "code",
    Video: "video",
    "Project Page": "project",
    "Live Demo": "demo",
  };
  return map[label] ?? label.toLowerCase();
}

/** Layout inspired by andrewhead.info — keeps site fonts unchanged */
export function PublicationItem({ p }: { p: Publication }) {
  return (
    <div
      id={p.id}
      className="publication-list scroll-mt-24 pb-4 last:pb-0 leading-6"
    >
      <p className="mb-0">
        <span className="font-semibold">{p.title}</span>
        {p.links && p.links.length > 0 && (
          <span className="text-[0.9em]">
            {" "}
            {p.links.map((link, i) => (
              <span key={i}>
                {i > 0 && " "}
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded text-[#2a7ae2] no-underline hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2a7ae2] focus-visible:ring-offset-1"
                >
                  [{linkBracketLabel(link.label)}]
                </a>
              </span>
            ))}
          </span>
        )}
        <br />
        <span>
          {p.authors.split(", ").map((author, i, arr) => {
            const name = author.trim();
            const isLast = i === arr.length - 1;
            return (
              <span key={i}>
                {i > 0 && (isLast && arr.length > 1 ? ", and " : ", ")}
                {name === "Xinrui Fang" ? (
                  <span className="underline decoration-[#bbb] underline-offset-[3px] decoration-1">
                    Xinrui Fang
                  </span>
                ) : (
                  name
                )}
              </span>
            );
          })}
        </span>
        <br />
        <span>{p.venueDetail}</span>
        {p.award && (
          <>
            <br />
            <span className="font-sans text-sm text-red-600">
              🏆 {p.award}
            </span>
          </>
        )}
        {p.note && (
          <>
            <br />
            <span className="font-sans text-sm">{p.note}</span>
          </>
        )}
      </p>
    </div>
  );
}
