export interface CertificateItem {
  id: string;
  title: string;
  issuingOrganization: string;
  dateIssued: string;
  image: string;
  imageAlt: string;
  notes: string;
  isPlaceholder?: boolean;
}

/**
 * Editable certificates and achievements list.
 * Place real certificate images in public/certificates/ and update these entries.
 */
export const CERTIFICATES: CertificateItem[] = [
  {
    id: "cert-placeholder-01",
    title: "Certificate Slot 01 — Editable Title Placeholder",
    issuingOrganization: "[Issuing Organization Placeholder]",
    dateIssued: "[Date Issued Placeholder]",
    image: "/src/assets/images/certificate_placeholder_frame_1795757479441.jpg",
    imageAlt: "Minimalist certificate placeholder frame 01",
    notes:
      "Placeholder entry ready for an uploaded programming, web development, or academic workshop certificate.",
    isPlaceholder: true,
  },
  {
    id: "cert-placeholder-02",
    title: "Certificate Slot 02 — Editable Title Placeholder",
    issuingOrganization: "[Issuing Organization Placeholder]",
    dateIssued: "[Date Issued Placeholder]",
    image: "/src/assets/images/certificate_placeholder_frame_1795757479441.jpg",
    imageAlt: "Minimalist certificate placeholder frame 02",
    notes:
      "Placeholder entry ready for an uploaded database, networking, or software training certificate.",
    isPlaceholder: true,
  },
  {
    id: "cert-placeholder-03",
    title: "Certificate Slot 03 — Editable Title Placeholder",
    issuingOrganization: "[Issuing Organization Placeholder]",
    dateIssued: "[Date Issued Placeholder]",
    image: "/src/assets/images/certificate_placeholder_frame_1795757479441.jpg",
    imageAlt: "Minimalist certificate placeholder frame 03",
    notes:
      "Placeholder entry ready for a seminar, hackathon, or academic recognition certificate.",
    isPlaceholder: true,
  },
];
