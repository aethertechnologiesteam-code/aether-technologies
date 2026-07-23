export const legalDocuments = {
  privacy: {
    id: "privacy",
    pathname: "/privacy",
    namespace: "pages.privacy",
    metadataNamespace: "meta.privacy",
    sections: ["scope", "data", "use", "retention", "rights", "contact"],
  },
  terms: {
    id: "terms",
    pathname: "/terms",
    namespace: "pages.terms",
    metadataNamespace: "meta.terms",
    sections: ["acceptance", "use", "ip", "disclaimer", "changes"],
  },
  accessibility: {
    id: "accessibility",
    pathname: "/accessibility",
    namespace: "pages.accessibility",
    metadataNamespace: "meta.accessibility",
    sections: ["commitment", "standards", "feedback"],
  },
  cookies: {
    id: "cookies",
    pathname: "/cookies",
    namespace: "pages.cookies",
    metadataNamespace: "meta.cookies",
    sections: ["essential", "analytics", "personalization", "marketing", "manage"],
  },
  candidatePrivacy: {
    id: "candidatePrivacy",
    pathname: "/candidate-privacy",
    namespace: "pages.candidatePrivacy",
    metadataNamespace: "meta.candidatePrivacy",
    sections: [
      "scope",
      "information",
      "sources",
      "purposes",
      "legalBases",
      "sharing",
      "internationalTransfers",
      "retention",
      "rights",
      "automatedDecisions",
      "contact",
    ],
  },
  academyApplicantPrivacy: {
    id: "academyApplicantPrivacy",
    pathname: "/academy/applicant-privacy",
    namespace: "pages.academyApplicantPrivacy",
    metadataNamespace: "meta.academyApplicantPrivacy",
    sections: [
      "scope",
      "information",
      "children",
      "sources",
      "purposes",
      "legalBases",
      "sharing",
      "internationalTransfers",
      "retention",
      "rights",
      "automatedDecisions",
      "contact",
    ],
  },
} as const;

export type LegalDocumentId = keyof typeof legalDocuments;
export type LegalDocument = (typeof legalDocuments)[LegalDocumentId];
export type LegalSectionKey = LegalDocument["sections"][number];

export function getLegalDocument<TId extends LegalDocumentId>(
  id: TId,
): (typeof legalDocuments)[TId] {
  return legalDocuments[id];
}
