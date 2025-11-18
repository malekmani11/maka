import type { ReactNode } from "react";

type Item = { label: string; icon: ReactNode };

export default function Commitments({
  title = "NOS ENGAGEMENTS",
  blurb = `Parce que bouger en conscience, c’est aussi choisir une marque qui avance dans le bon sens.
Chez MOVA, chaque décision est guidée par le respect du corps, de la communauté et de la progression personnelle.`,
  caption = "Des tissus durables",
  items,
  className = "",
}: {
  title?: string;
  blurb?: string;
  caption?: string;
  items?: Item[];
  className?: string;
}) {
  const defaultItems: Item[] = [
    {
      label: "Qualité & durabilité",
      icon: (
        <svg width="80" height="80" viewBox="0 0 24 24" className="text-gray-500">
          <path
            d="M12 2l7 4v6c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6l7-4z"
            stroke="currentColor"
            fill="none"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 12.5l2.5 2.5 4.5-5.5"
            stroke="currentColor"
            fill="none"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      label: "Logistique soignée",
      icon: (
        <svg width="80" height="80" viewBox="0 0 24 24" className="text-gray-500">
          <path
            d="M3 7h10v10H3zM13 11h4l3 3v3h-7zM5 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm10 0a2 2 0 1 0 .001-3.999A2 2 0 0 0 15 18z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      label: "Respect & éthique",
      icon: (
        <svg width="80" height="80" viewBox="0 0 24 24" className="text-gray-500">
          <path
            d="M12 13c2.5-1.8 4-3.5 4-5.5A3.5 3.5 0 0 0 12 4a3.5 3.5 0 0 0-4 3.5c0 2 1.5 3.7 4 5.5z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M7 14c1.5 2.5 3.2 4.4 5 6 1.8-1.6 3.5-3.5 5-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      label: "Design & coupe",
      icon: (
        <svg width="80" height="80" viewBox="0 0 24 24" className="text-gray-500">
          <path
            d="M4 20l16-16M13 4l7 7"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M3 14l7 7"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      label: "Communauté",
      icon: (
        <svg width="80" height="80" viewBox="0 0 24 24" className="text-gray-500">
          <path
            d="M12 7a3 3 0 1 0-3-3 3 3 0 0 0 3 3zm6 4a2.5 2.5 0 1 0-2.5-2.5A2.5 2.5 0 0 0 18 11zM6 11a2.5 2.5 0 1 0-2.5-2.5A2.5 2.5 0 0 0 6 11z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M3 19a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
  ];

  const content = items ?? defaultItems;

  return (
    <section className={`py-14 md:py-20 ${className}`}>
      <div className="max-w-5xl mx-auto text-center px-4">
        <p className="uppercase tracking-[0.2em] text-sm text-gray-500 mb-4">
          {title}
        </p>

        <h2 className="text-3xl md:text-4xl lg:text-5xl font-light leading-snug text-gray-900 mb-8 md:mb-10">
          {blurb}
        </h2>

        {caption && (
          <p className="text-lg md:text-xl text-gray-700 mb-10">{caption}</p>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 md:gap-10 items-start justify-items-center">
          {content.map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div className="mb-4">{item.icon}</div>
              <span className="text-sm text-gray-600">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
