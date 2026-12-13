# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Wait.spec.ts >> open application
- Location: tests\Wait.spec.ts:3:5

# Error details

```
TimeoutError: locator.waitFor: Timeout 1000ms exceeded.
Call log:
  - waiting for locator('#finish') to be visible
    10 × locator resolved to hidden <div id="finish">…</div>

```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - link "Skip to content" [ref=f1e2] [cursor=pointer]:
    - /url: "#content"
  - 'link "The Internet: home" [ref=f1e3] [cursor=pointer]':
    - /url: /
    - text: The Internet powered by Sauce Labs
  - region "Messages" [ref=f1e5]
  - main [ref=f1e7]:
    - generic [ref=f1e8]:
      - heading "Dynamically Loaded Page Elements" [level=3] [ref=f1e9]
      - 'heading "Example 1: Element on page that is hidden" [level=4] [ref=f1e10]'
      - generic [ref=f1e11]: Loading...
  - contentinfo [ref=f1e13]:
    - generic [ref=f1e15]:
      - text: Powered by
      - link "Elemental Selenium" [ref=f1e16] [cursor=pointer]:
        - /url: https://elementalselenium.com/
      - text: and
      - link "Sauce Labs" [ref=f1e17] [cursor=pointer]:
        - /url: https://saucelabs.com/
```

# Test source

```ts
  1  | import {test, expect} from "@playwright/test";
  2  | 
  3  | test ("open application", async ({page})=>{
  4  |     await page.goto("https://the-internet.herokuapp.com/dynamic_controls");
  5  |      await page.waitForTimeout(5000);
  6  | 
  7  | 
  8  |      //====================Auto wait=========================
  9  |      await page.getByRole('button',{name:'Remove'}).click();
  10 | 
  11 |      //======Playwright automatically wait for add button====
  12 |      await page.getByRole('button',{name:'Add'}).click();
  13 | 
  14 |      //verify check box visible again
  15 |      await expect(page.locator('#checkbox')).toBeVisible();
  16 |      console.log("Auto wait is completed");
  17 | 
  18 | 
  19 |      //======================Explicit wait=============================
  20 | 
  21 |      await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');
  22 |      await page.getByRole('button',{name:'Start'}).click();
  23 | 
  24 |      //======Explicit wait for element to become visible========
  25 | 
> 26 |      await page.locator('#finish').waitFor({
     |                                    ^ TimeoutError: locator.waitFor: Timeout 1000ms exceeded.
  27 |         state:'visible',
  28 |         timeout:1000
  29 |      });
  30 |      await expect(page.locator('#finish')).toHaveText('Hello World!');
  31 |      console.log('Hello world is visible');
  32 | 
  33 | });
```