export const contactCategoryIds = [
  "general",
  "business-partnerships",
  "careers",
  "media",
  "technical-collaboration",
  "research",
  "academy-admissions",
  "enterprise-training",
] as const;

export type ContactCategoryId = (typeof contactCategoryIds)[number];

export type ContactDestinationEnvironmentKey =
  | "CONTACT_RECIPIENT_EMAIL"
  | "PARTNERSHIPS_RECIPIENT_EMAIL"
  | "CAREERS_RECIPIENT_EMAIL"
  | "ACADEMY_RECIPIENT_EMAIL";

export type ContactCategory = {
  id: ContactCategoryId;
  labelKey: `categories.${ContactCategoryId}.title`;
  descriptionKey: `categories.${ContactCategoryId}.description`;
  destinationEnvironmentKey: ContactDestinationEnvironmentKey;
};

const contactDestinationKeys: Record<
  ContactCategoryId,
  ContactDestinationEnvironmentKey
> = {
  general: "CONTACT_RECIPIENT_EMAIL",
  "business-partnerships": "PARTNERSHIPS_RECIPIENT_EMAIL",
  careers: "CAREERS_RECIPIENT_EMAIL",
  media: "CONTACT_RECIPIENT_EMAIL",
  "technical-collaboration": "CONTACT_RECIPIENT_EMAIL",
  research: "CONTACT_RECIPIENT_EMAIL",
  "academy-admissions": "ACADEMY_RECIPIENT_EMAIL",
  "enterprise-training": "ACADEMY_RECIPIENT_EMAIL",
};

function category(id: ContactCategoryId): ContactCategory {
  return {
    id,
    labelKey: `categories.${id}.title`,
    descriptionKey: `categories.${id}.description`,
    destinationEnvironmentKey: contactDestinationKeys[id],
  };
}

export const contactCategories = contactCategoryIds.map(category) satisfies readonly ContactCategory[];

export function isContactCategory(value: string): value is ContactCategoryId {
  return (contactCategoryIds as readonly string[]).includes(value);
}
