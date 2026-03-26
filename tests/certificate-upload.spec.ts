import { test, expect } from "@playwright/test";
import path from "path";
import { HomePage } from "../src/pages/home.page";
import { parseCertificate } from "./helper";

test("upload certificate and validate details", async ({ page }) => {
  const certPath = path.resolve("test_certs", "cert.cer");

  const homePage = new HomePage(page);
  await homePage.runThisProject();
  await homePage.addCertificate(certPath);
  const actualFromUi = await homePage.getCertificateLoadedData();
  console.log(actualFromUi);

  const parsedCertificate = parseCertificate(certPath);
  console.log(parsedCertificate);

  expect(actualFromUi.owner).toBe(parsedCertificate["Common Name:"]);
  // Checking the order of details as they are displayed in the UI
  expect(actualFromUi.detailsArray).toEqual([
    ["Common Name:", parsedCertificate["Common Name:"]],
    ["Issuer CN:", parsedCertificate["Issuer CN:"]],
    ["Valid From:", parsedCertificate["Valid From:"]],
    ["Valid To:", parsedCertificate["Valid To:"]],
  ]);
  expect(actualFromUi.details).toBe(parsedCertificate);
  expect(actualFromUi.details["Common Name:"]).toBe(
    parsedCertificate["Common Name:"],
  );
  expect(actualFromUi.details["Issuer CN:"]).toBe(
    parsedCertificate["Issuer CN:"],
  );
  expect(actualFromUi.details["Valid From:"]).toBe(
    parsedCertificate["Valid From:"],
  );
  expect(actualFromUi.details["Valid To:"]).toBe(
    parsedCertificate["Valid To:"],
  );
});
