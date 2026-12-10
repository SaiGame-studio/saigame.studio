import type { ReactNode } from "react";
import s from "./PrivacyPolicy.module.css";

type PolicySection = { id: string; title: string; body: ReactNode };

export default function PolicyDocument({ id, title, note, intro, sections }: {
  id: string;
  title: string;
  note: ReactNode;
  intro: ReactNode;
  sections: PolicySection[];
}) {
  const titleId = `${id}-title`;

  return (
    <div className={s.page}>
      <section className={`${s.hero} h-navigation-padding`} aria-labelledby={titleId}>
        <div className={`${s.wrap} ${s.heroInner}`}>
          <h1 id={titleId} className={s.title}>{title}</h1>
          <p className={s.updated}>{note}</p>
        </div>
      </section>
      <div className={`${s.wrap} ${s.layout}`}>
        <nav className={s.toc} aria-labelledby={titleId}>
          <ol>
            {sections.map((section) => (
              <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>
            ))}
          </ol>
        </nav>
        <article className={s.article}>
          <div className={s.intro}>{intro}</div>
          {sections.map((section) => (
            <section key={section.id} id={section.id} className={s.section} aria-labelledby={`${section.id}-title`} skip-scroll-spy="true">
              <h2 id={`${section.id}-title`} className={s.heading}>{section.title}</h2>
              {section.body}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
