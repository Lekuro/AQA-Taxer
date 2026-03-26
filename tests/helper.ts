import fs from "fs";
import { X509Certificate } from "crypto";
import { UiCertificateLabelDto } from "../src/models/ui-certificate-label.dto";

function extractDnValue(dn: string, key: string): string {
  const parts = dn.split("\n");

  for (const part of parts) {
    const [field, ...rest] = part.split("=");
    if (field?.trim() === key) {
      return rest.join("=").trim().replace(/\\"/g, '"');
    }
  }

  return "";
}

function formatUtc(value: string): string {
  const date = new Date(value);

  const yyyy = date.getUTCFullYear();
  const mm = String(date.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(date.getUTCDate()).padStart(2, "0");
  const hh = String(date.getUTCHours()).padStart(2, "0");
  const min = String(date.getUTCMinutes()).padStart(2, "0");
  const ss = String(date.getUTCSeconds()).padStart(2, "0");

  return `${yyyy}-${mm}-${dd} ${hh}:${min}:${ss} UTC`;
}

export function parseCertificate(certPath: string): UiCertificateLabelDto {
  const rawCertificate = fs.readFileSync(certPath);
  const certificate = new X509Certificate(rawCertificate);

  return {
    "Common Name:": extractDnValue(certificate.subject, "CN"),
    "Issuer CN:": extractDnValue(certificate.issuer, "CN"),
    "Valid From:": formatUtc(certificate.validFrom),
    "Valid To:": formatUtc(certificate.validTo),
  };
}
