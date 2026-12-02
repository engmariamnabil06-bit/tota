export type PortfolioCertificate = {
  title: string;
  issuer?: string;
  date?: string;
  image: string;
  credentialUrl?: string;
};

/**
 * Add certificate images under public/certificates/ and list them here.
 * Example: { title: "Certificate title", issuer: "Organization", image: "/certificates/file-name.jpg" }
 * Only add issuer, date, or credentialUrl when the details are confirmed.
 */
export const certificates: PortfolioCertificate[] = [];
