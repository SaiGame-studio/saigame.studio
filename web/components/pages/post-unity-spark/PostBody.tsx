import { getI18n } from "@/lib/i18n";
import { COPY } from "./content";

const LIMITATIONS = "https://docs.unity.com/en-us/unity-spark/intro/limitations";

export default async function PostBody() {
  const { lang } = await getI18n();
  const copy = COPY[lang];

  return (
    <>
      <p>{copy.introduction}</p>
      <p><strong>{copy.insight}</strong></p>

      <h2>{copy.prototypeTitle}</h2>
      {copy.prototype.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}

      <h2>{copy.bowTitle}</h2>
      {copy.bow.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}

      <h2>{copy.handoffTitle}</h2>
      {copy.handoff.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      <p><a href={LIMITATIONS}>{copy.limitationsSource}</a></p>

      <h2>{copy.valueTitle}</h2>
      {copy.value.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
    </>
  );
}
