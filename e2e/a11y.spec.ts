import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { PROJECT_SLUGS } from "../src/data/projects";

const routes = [
  "/",
  "/es/",
  "/resume",
  "/es/resume",
  ...PROJECT_SLUGS.flatMap((slug) => [
    `/projects/${slug}`,
    `/es/projects/${slug}`,
  ]),
];

for (const colorScheme of ["light", "dark"] as const) {
  for (const route of routes) {
    test(`${route} has no serious accessibility violations in ${colorScheme} mode`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme });
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);

      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .exclude(".ascii-bg")
        .analyze();

      expect(
        results.violations.filter((violation) =>
          ["serious", "critical"].includes(violation.impact ?? ""),
        ),
      ).toEqual([]);
    });
  }
}
