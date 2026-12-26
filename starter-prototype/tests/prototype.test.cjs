const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const root=path.join(__dirname,".."),html=fs.readFileSync(path.join(root,"index.html"),"utf8"),css=fs.readFileSync(path.join(root,"styles.css"),"utf8"),js=fs.readFileSync(path.join(root,"app.js"),"utf8"),prd=fs.readFileSync(path.join(root,"PRD.md"),"utf8");
test("document includes app assets and landmarks",()=>{assert.match(html,/<main>/);assert.match(html,/<nav/);assert.match(html,/styles\.css/);assert.match(html,/app\.js/)});
test("whole-life starting cards and Guide form exist",()=>{for(const topic of ["calm","learn","connect","purpose"])assert.match(html,new RegExp('data-topic="'+topic+'"'));assert.match(html,/id="guideForm"/)});
test("Arabic RTL toggle is implemented",()=>{assert.match(html,/value="ar"/);assert.match(js,/document\.documentElement\.dir=lang==="ar"\?"rtl":"ltr"/)});
test("responsive and reduced-motion CSS exists",()=>{assert.match(css,/max-width:650px/);assert.match(css,/max-width:1000px/);assert.match(css,/prefers-reduced-motion:reduce/)});
test("PRD specifies consent and server-side authorization",()=>{assert.match(prd,/explicit consent/);assert.match(prd,/server-side/);assert.match(prd,/deletion/)});
