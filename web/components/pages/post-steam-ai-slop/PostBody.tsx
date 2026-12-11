import { getI18n } from "@/lib/i18n";
import { COPY } from "./content";

const GAME_PAGE = "/products/infinite-bookshelf/";
const SURVEY_IMAGE = "/images/blog/steam-ai-content-survey.jpg";

export default async function PostBody() {
  const { lang, href } = await getI18n();
  const copy = COPY[lang];

  return (
    <>
      <p>{copy.opening[0]}<a href={href(GAME_PAGE)}>Infinite Bookshelf</a>{copy.opening[1]}</p>
      {copy.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}

      <figure>
        <img src={SURVEY_IMAGE} alt={copy.surveyAlt} width={1600} height={957} decoding="async" />
      </figure>

      {copy.argument.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}

      <h2>{copy.effortTitle}</h2>
      {copy.effort.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
    </>
  );
}
