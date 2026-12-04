export type OfficeId = "india" | "qatar";

export interface OfficeInfo {
  id: OfficeId;
  label: string;
  company: string;
  hubLabel: string;
  addressLines: readonly string[];
  email: string;
  phone: string;
  phoneHref: string;
  hours?: string;
  hoursSub?: string;
  isPrimary?: boolean;
  schemaAddress: {
    streetAddress?: string;
    addressLocality: string;
    addressRegion?: string;
    postalCode?: string;
    addressCountry: string;
  };
}

export const offices: readonly OfficeInfo[] = [
  {
    id: "india",
    label: "India",
    company: "Metalplanz Engineering",
    hubLabel: "Manufacturing Hub",
    addressLines: ["Zuzuvadi", "Hosur, Tamil Nadu", "635126", "India"],
    email: "metalplanz@gmail.com",
    phone: "+91 74489 82275",
    phoneHref: "tel:+917448982275",
    hours: "Mon–Sat, 8am–7pm IST",
    hoursSub: "Production shifts 24/6",
    isPrimary: true,
    schemaAddress: {
      streetAddress: "Zuzuvadi",
      addressLocality: "Hosur",
      addressRegion: "Tamil Nadu",
      postalCode: "635126",
      addressCountry: "IN",
    },
  },
  {
    id: "qatar",
    label: "Qatar",
    company: "Al Bahar Al Kadeem Trading and Services",
    hubLabel: "Qatar Office",
    addressLines: ["Doha", "Qatar"],
    email: "qatar@metalplanz.in",
    phone: "+974 3334 6776",
    phoneHref: "tel:+97433346776",
    schemaAddress: {
      addressLocality: "Doha",
      addressCountry: "QA",
    },
  },
] as const;

export const PRIMARY_OFFICE =
  offices.find((o) => o.isPrimary) ?? offices[0];

export function getOfficeDirectionsUrl(office: OfficeInfo): string {
  const query = encodeURIComponent(
    `${office.company}, ${office.addressLines.join(", ")}`
  );
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export function findOfficeAddressPlaceholders(
  officeList: readonly OfficeInfo[] = offices
): Array<{ id: OfficeId; label: string; line: string }> {
  const hits: Array<{ id: OfficeId; label: string; line: string }> = [];
  for (const office of officeList) {
    for (const line of office.addressLines) {
      if (line.includes("<")) {
        hits.push({ id: office.id, label: office.label, line });
      }
    }
  }
  return hits;
}
