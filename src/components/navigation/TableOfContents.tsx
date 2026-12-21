import { useState, useEffect } from 'react';

interface Heading {
  depth: number;
  slug: string;
  text: string;
}

export default function TableOfContents({ headings }: { headings: Heading[] }) {
  const [activeId, setActiveId] = useState('');
  const filtered = headings.filter((h) => h.depth >= 2 && h.depth <= 3);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '0px 0px -80% 0px' }
    );

    for (const h of filtered) {
      const el = document.getElementById(h.slug);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  if (filtered.length === 0) return null;

  return (
    <nav aria-label="Table of contents" className="w-52 sticky top-20 hidden xl:block shrink-0 text-sm">
      <p className="font-semibold mb-3">On this page</p>
      <ul className="space-y-1">
        {filtered.map((h) => (
          <li key={h.slug} style={{ paddingLeft: `${(h.depth - 2) * 12}px` }}>
            <a
              href={`#${h.slug}`}
              className={`block py-1 ${activeId === h.slug ? 'text-blue-600 font-medium' : 'text-gray-500 hover:text-gray-800'}`}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
