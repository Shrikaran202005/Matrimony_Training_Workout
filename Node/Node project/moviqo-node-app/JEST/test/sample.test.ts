import fs from 'fs'
import path from 'path'
import {JSDOM}  from 'jsdom';
//test suite
describe("HTML Structure Test", () => {
  let document:any;


  beforeAll(() => {
    const filePath = path.join(__dirname, "..","src", "html", "sample.html");
    const html = fs.readFileSync(filePath, "utf-8");
    const dom = new JSDOM(html);
    document = dom.window.document;
  });


  test("should contain a <ul> element", () => {
    const ul = document.querySelector("ul");
    expect(ul).not.toBeNull();
  });


  test("should contain exactly 3 <li> elements", () => {
    const liElements = document.querySelectorAll("ul li");
    expect(liElements.length).toBe(3);
  });
 
});
