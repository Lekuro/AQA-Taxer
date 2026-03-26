export interface UiCertificateLabelDto {
  "Common Name:": string;
  "Issuer CN:": string;
  "Valid From:": string;
  "Valid To:": string;
}

export interface CertificateDetailsDto {
  "SubjectCN:": string;
  "IssuerCN:": string;
  "ValidTill:": string;
  "ValidFrom:": string;
}

export interface ShownCertificateDto {
  owner: string;
  details: Record<string, string>;
  detailsArray: [string, string][];
}
