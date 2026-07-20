let page;

beforeEach(async () => {
  page = await browser.newPage();
});

afterEach(() => {
  page.close();
});

describe("Github page tests", () => {
  beforeEach(async () => {
    page = await browser.newPage();
    await page.goto("https://github.com/team");
  });

  test("The h1 header content'", async () => {
    jest.setTimeout(80000);
    const firstLink = await page.$("header div div a");
    await firstLink.click();
    await page.waitForSelector("h1");
    const title2 = await page.title();
    expect(title2).toEqual(
      "GitHub · Change is constant. GitHub keeps you ahead. · GitHub",
    );
  });

  test("The first link attribute", async () => {
    jest.setTimeout(5000);
    const actual = await page.$eval("a", (link) => link.getAttribute("href"));
    expect(actual).toEqual("#start-of-content");
  });

  test("The page contains Sign in button", async () => {
    jest.setTimeout(8000);
    const btnSelector = ".btn-large-mktg.btn-mktg";
    await page.waitForSelector(btnSelector, {
      visible: true,
    });
    const actual = await page.$eval(btnSelector, (link) => link.textContent);
    expect(actual).toContain("Get started with Team");
  });
});

describe("Other Github page ci-cd tests", () => {
  jest.setTimeout(30000);
  const selectorBrandHeading = "#hero-section-brand-heading";

  test("Header content on ci-cd page", async () => {
    await page.goto("https://github.com/solutions/use-case/ci-cd");
    await page.waitForSelector(selectorBrandHeading, {
      visible: true,
    });
    const actual = await page.$eval(
      selectorBrandHeading,
      (link) => link.textContent,
    );
    expect(actual).toContain("The complete CI/CD solution");
  });

  test("Header content on Startups page", async () => {
    await page.goto("https://github.com/enterprise/startups");
    await page.waitForSelector(selectorBrandHeading, {
      visible: true,
    });
    const actual = await page.$eval(
      selectorBrandHeading,
      (link) => link.textContent,
    );
    expect(actual).toContain("Founders build the future on GitHub");
  });

  test("Header content on Manufacturing page", async () => {
    await page.goto("https://github.com/solutions/industry/manufacturing");
    await page.waitForSelector(selectorBrandHeading, {
      visible: true,
    });
    const actual = await page.$eval(
      selectorBrandHeading,
      (link) => link.textContent,
    );
    expect(actual).toContain(
      "Advance manufacturing with a complete, AI-powered platform",
    );
  });
});
