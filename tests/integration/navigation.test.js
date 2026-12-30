import { expect, test } from "@jest/globals";
import { projects } from "../../app/portfolio";
import sitemap from "../../app/sitemap";
import robots from "../../app/robots";

test("robots and all project URLs share the public site origin", () => {
  const index = new URL(robots().sitemap);
  expect(index.pathname).toBe("/sitemap.xml");
  const urls = sitemap().map(({ url }) => url);
  for (const project of projects) {
    expect(urls).toContain(new URL(`/projects/${project.slug}`, index).href);
  }
});
