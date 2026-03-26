import { Locator, Page } from "@playwright/test";
import fs from "fs";
import path from "path";
import {
  ShownCertificateDto,
  UiCertificateLabelDto,
} from "../models/ui-certificate-label.dto";

export class HomePage {
  private get runThisProjectButton(): Locator {
    return this.page.locator("#promptToRun button");
  }

  private get addCertificateButton(): Locator {
    return this.page.locator("//button[contains(., 'Завантажити')]");
  }

  private get dropbox(): Locator {
    return this.page.locator("dropbox");
  }

  private get certificateOwner(): Locator {
    return this.page.locator("a[href='javascript:void(0)']");
  }

  private get certificateDetailsTable(): Locator {
    return this.page.locator("table tbody");
  }

  public constructor(public readonly page: Page) {}

  public async runThisProject() {
    await this.page.goto("/");
    await this.runThisProjectButton.click();
    await this.addCertificateButton.waitFor({ state: "visible" });
  }

  public async addCertificate(certPath: string) {
    await this.addCertificateButton.click();
    await this.dragAndDropCertificate(certPath);
    await this.certificateDetailsTable.waitFor({ state: "visible" });
  }

  public async getCertificateLoadedData(): Promise<ShownCertificateDto> {
    await this.certificateOwner.click();
    const owner = await this.certificateOwner.innerText();
    const detailsText = await this.certificateDetailsTable.innerText();
    const detailsArray: [string, string][] = detailsText
      .split("\n")
      .map((line) => {
        const [label = "", value = ""] = line.split("\t");
        return [label, value];
      });
    const details = await this.getCertificateDetails();
    return { owner: owner, details: details, detailsArray: detailsArray };
  }

  private async getCertificateDetails(): Promise<Record<string, string>> {
    const rows = this.certificateDetailsTable.locator("tr");
    const count = await rows.count();

    const details: Record<string, string> = {};

    for (let i = 0; i < count; i++) {
      const row = rows.nth(i);
      const label = (await row.locator("th").textContent())?.trim() ?? "";
      const value = (await row.locator("td").textContent())?.trim() ?? "";

      details[label] = value;
    }

    return details;
  }

  private async dragAndDropCertificate(certPath: string) {
    const fileName = path.basename(certPath);
    const buffer = fs.readFileSync(certPath);

    const dataTransfer = await this.page.evaluateHandle(
      async ({ name, mimeType, buffer }) => {
        const dt = new DataTransfer();
        const file = new File([new Uint8Array(buffer)], name, {
          type: mimeType,
        });
        dt.items.add(file);
        return dt;
      },
      {
        name: fileName,
        mimeType: "application/x-x509-ca-cert",
        buffer: Array.from(buffer),
      },
    );

    await this.dropbox.dispatchEvent("dragenter", { dataTransfer });
    await this.dropbox.dispatchEvent("dragover", { dataTransfer });
    await this.dropbox.dispatchEvent("drop", { dataTransfer });
  }
}
