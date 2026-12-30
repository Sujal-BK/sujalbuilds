import { expect, test } from "@jest/globals";
import sitemap from "../../app/sitemap";
import { siteUrl } from "../../app/site";

test("the sitemap includes the homepage and both case studies without duplicates", () => {
  const urls = sitemap().map(({ url }) => url);
  expect(urls).toEqual(expect.arrayContaining([
    siteUrl,
    `${siteUrl}/projects/urecruits`,
    `${siteUrl}/projects/sketchapaw`,
  ]));
  expect(new Set(urls).size).toBe(urls.length);
});
