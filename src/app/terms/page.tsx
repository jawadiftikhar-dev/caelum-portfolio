import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Terms of use",
  description:
    "Terms governing the use of eliascaelum.com, the studio’s intellectual property, enquiries, downloads and limitations of liability.",
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
};

const sections: LegalSection[] = [
  {
    id: "agreement",
    title: "Agreement to these terms",
    paragraphs: [
      "These terms govern your use of eliascaelum.com and any content, features or downloads made available through it. By using the site, you agree to these terms. If you do not agree, please stop using the website.",
    ],
  },
  {
    id: "use",
    title: "Use of the website",
    paragraphs: [
      "You may browse the site, read the journal, view case studies and use the contact form for legitimate enquiries. You agree not to interfere with the site’s operation, attempt to gain unauthorised access, scrape the content at scale, submit malicious code or use the site in a way that infringes the rights of others.",
      "I may suspend or withdraw access to the site, in whole or in part, if I reasonably believe these terms have been breached.",
    ],
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    paragraphs: [
      "Unless stated otherwise, all content on this website — including text, design, illustrations, graphics, code, layout and the Caelum identity — is owned by Elias Caelum and protected by copyright and other intellectual property laws.",
      "You may share links to the site and quote short excerpts with clear attribution and a link back. You may not reproduce substantial parts of the site, use the content for commercial training, or present it as your own without written permission.",
    ],
  },
  {
    id: "portfolio",
    title: "Portfolio and case studies",
    paragraphs: [
      "Case studies describe work carried out by Elias Caelum, independently or as part of a team. Client names, briefs, results and visuals are used with permission where required. Where a project is confidential, identifying details may be changed.",
      "Nothing in a case study should be taken as a guarantee that similar results will be achieved for another project. Each engagement depends on its own context, team and constraints.",
    ],
  },
  {
    id: "enquiries",
    title: "Enquiries and proposals",
    paragraphs: [
      "Submitting the contact form or exchanging emails does not create a client relationship or a contract. Any engagement is governed by a separate written proposal or agreement that both parties sign.",
      "I reserve the right to decline work at my discretion, including where I do not believe I am the right person for the project.",
    ],
  },
  {
    id: "downloads",
    title: "Downloads",
    paragraphs: [
      "The résumé PDF is provided for personal reference and recruitment purposes. You may share it with colleagues considering working with me, but you may not publish it as your own material or use it for marketing without permission.",
      "Files are provided as-is. I make reasonable efforts to keep them current but do not guarantee that they are always the latest version.",
    ],
  },
  {
    id: "external-links",
    title: "External links",
    paragraphs: [
      "This website links to external platforms such as LinkedIn, GitHub, Dribbble and Instagram. These links are provided for convenience and do not imply endorsement of the platform or its content. I am not responsible for the content, availability or privacy practices of external sites.",
    ],
  },
  {
    id: "availability",
    title: "Availability and accuracy",
    paragraphs: [
      "I try to keep the site accurate and available, but I do not warrant that it will be uninterrupted, error-free or free of omissions. The journal represents opinion and experience at a moment in time, not professional advice.",
      "You should not rely on the site as a substitute for specific legal, financial, medical or other professional advice.",
    ],
  },
  {
    id: "liability",
    title: "Limitation of liability",
    paragraphs: [
      "To the fullest extent permitted by law, Elias Caelum will not be liable for indirect, incidental or consequential loss arising from the use of this website, including loss of data, profit or business opportunity.",
      "Nothing in these terms limits liability that cannot lawfully be limited, including for fraud, wilful misconduct or death and personal injury.",
    ],
  },
  {
    id: "privacy",
    title: "Privacy",
    paragraphs: [
      "Personal information submitted through this site is handled according to the Privacy Policy, which forms part of these terms.",
    ],
  },
  {
    id: "governing-law",
    title: "Governing law",
    paragraphs: [
      "These terms are governed by the laws of Portugal. Any dispute arising from the use of this website is subject to the non-exclusive jurisdiction of the courts of Lisbon, without prejudice to mandatory consumer protections.",
    ],
  },
  {
    id: "changes-contact",
    title: "Changes and contact",
    paragraphs: [
      "I may update these terms from time to time. The last updated date at the top of the page indicates when they were last reviewed. Continued use of the site after changes means you accept the revised terms.",
      "Questions about these terms can be sent to hello@eliascaelum.com.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal / Terms"
      title={
        <>
          Clear terms,
          <br /> no <em className="italic">fine print.</em>
        </>
      }
      intro="The practical rules for using this website, respecting the work and understanding what happens when you get in touch. Written in plain language, governed by Portuguese law."
      breadcrumb={[{ label: "Terms" }]}
      sections={sections}
    />
  );
}
