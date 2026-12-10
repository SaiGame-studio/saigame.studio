import type { Metadata } from "next";
import TopMenu from "@/components/TopMenu";
import SiteFooter from "@/components/SiteFooter";
import { linkProducts } from "@/components/SaiServerLink";
import PolicyDocument from "@/components/pages/privacy-policy/PolicyDocument";
import s from "@/components/pages/privacy-policy/PrivacyPolicy.module.css";
import { CONTACT_EMAIL } from "@/content/privacy-policy";
import { TRANSACTION_POLICIES, TRANSACTION_POLICIES_PATH } from "@/content/transaction-policies";
import { getI18n } from "@/lib/i18n";
import { shareMetadata } from "@/lib/share";

const title = "Transaction Policies";
const productClasses = { server: s.serverLink, play: s.playLink };

export async function generateMetadata(): Promise<Metadata> {
  const { lang } = await getI18n();
  return shareMetadata({
    path: TRANSACTION_POLICIES_PATH,
    title,
    description: TRANSACTION_POLICIES[lang].description,
  });
}

export default async function TransactionPoliciesPage() {
  const { lang, t, href } = await getI18n();
  const copy = TRANSACTION_POLICIES[lang];

  return (
    <div data-wp-page="transaction-policies" style={{ display: "contents" }}>
      <div className="wp-site-blocks">
        <div className="wp-block wp-block-kubio-header position-relative wp-block-kubio-header__container style-RW_QAhu4iL-container" data-kubio="kubio/header">
          <TopMenu page="transaction-policies" />
        </div>
        <main>
          <PolicyDocument
            id="transaction-policies"
            title={t(title)}
            note={<>{copy.draft} · <time dateTime="2026-12-11">{copy.date}</time></>}
            intro={<p>{linkProducts(copy.intro, productClasses)}</p>}
            sections={copy.sections.map(({ id, title: sectionTitle, paragraphs }) => ({
              id,
              title: sectionTitle,
              body: (
                <>
                  {paragraphs.map(([label, text]) => (
                    <p key={label}><strong>{label}.</strong> {linkProducts(text, productClasses)}</p>
                  ))}
                  {id === "complaints" && (
                    <p>{copy.contact} · <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
                  )}
                  {id === "service-and-refunds" && (
                    <ul className={s.list}>
                      <li><a href={href("/privacy-policy/#section-13")}>{t("Privacy Policy")}</a></li>
                      <li><a href="https://www.tebex.io/support-customer">{copy.tebexSupport}</a></li>
                    </ul>
                  )}
                </>
              ),
            }))}
          />
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
