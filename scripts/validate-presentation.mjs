import fs from "node:fs";

const source=fs.readFileSync("src/data/pagePresentation.ts","utf8");
const page=fs.readFileSync("src/GCSDAStandaloneV3.tsx","utf8");
const css=fs.readFileSync("src/styles/gcsda-hero-repair.css","utf8");
const author=JSON.parse(fs.readFileSync("src/data/authorProfile.json","utf8"));
const founderFacts=JSON.parse(fs.readFileSync("src/data/founderProfileFacts20261222.json","utf8"));
const founderProfile=fs.readFileSync("src/components/GCSDAFounderProfile.tsx","utf8");
const englishFounder=fs.readFileSync("src/GCSDAEnglishFoundation.tsx","utf8");
const errors=[];
const jaLocale=fs.readFileSync("src/i18n/locales/ja.json","utf8");
if(jaLocale.includes("莊鈞翔 博士")) errors.push("legacy spaced founder name remains in ja locale");

const rules=[
  ["/",2],["/about",2],["/founder-chairman",1],["/governance",2],["/council",1],
  ["/membership",2],["/events",2],["/knowledge",2],["/charter",1],["/privacy",1]
];
for(const [route,count] of rules){
  const start=source.indexOf('"'+route+'": {');
  const ls=source.indexOf('"lines": [',start);
  const le=source.indexOf(']',ls);
  const block=source.slice(ls,le+1);
  const lines=[...block.matchAll(/"([^"]*)"/g)].map(m=>m[1]).slice(1);
  if(lines.length!==count) errors.push(route+" line-count");
  if(lines.some(line=>line.includes("。"))) errors.push(route+" full-stop");
}

for(const token of [
  '"創會理事長｜莊鈞翔博士"',
  '"byline": "CHUANG CHUN HSIANG Ph.D."'
]) if(!source.includes(token)) errors.push("founder registry "+token);

for(const token of [
  'eyebrow=""',
  'title="創會理事長｜莊鈞翔博士"',
  'subtitle="中華企業策略永續發展學會｜創會理事長"',
  '本章節僅臚列與本學會「創會宗旨、學術脈絡及核心治理」直接關聯之代表性資歷',
  '治理、策略與永續：長期問題的動態多面體',
  '<FounderTrainingRecord locale="zh" />'
]) if(!page.includes(token)) errors.push("founder page "+token);

// CR-20261222-GCSDA-FOUNDER-PROFILE-CANDIDATE: the owner's updated source
// supersedes the former 21-course figure. Keep the gate and validate the
// actual shared record, its categories and the distinct completion types.
const expectedTotals={anthropic:32,badges:29,noAssessment:3,google:1,management:4,all:37};
for(const [key,value] of Object.entries(expectedTotals)){
  if(founderFacts.totals?.[key]!==value) errors.push("founder qualification total "+key);
}
const courses=founderFacts.trainingGroups.flatMap(group=>group.courses);
const badgeCount=courses.filter(course=>course.completion==="completion-badge").length;
const noAssessmentCount=courses.filter(course=>course.completion==="no-assessment").length;
if(courses.length!==founderFacts.totals.anthropic) errors.push("founder course count");
if(badgeCount!==founderFacts.totals.badges) errors.push("founder badge count");
if(noAssessmentCount!==founderFacts.totals.noAssessment) errors.push("founder no-assessment count");
if(badgeCount+noAssessmentCount!==courses.length) errors.push("founder completion types");
if(new Set(courses.map(course=>course.id)).size!==courses.length) errors.push("duplicate founder course record");
for(const [id,count,badges] of [["enterprise",3,3],["technical",12,11],["fluency",12,10],["agents",5,5]]){
  const group=founderFacts.trainingGroups.find(item=>item.id===id);
  if(!group || group.courses.length!==count || group.courses.filter(course=>course.completion==="completion-badge").length!==badges){
    errors.push("founder training group "+id);
  }
}
if(founderFacts.trainingGroups.length!==4) errors.push("founder training category count");
if(founderFacts.positions.length!==6) errors.push("founder current position count");
if(founderFacts.managementQualifications.length!==founderFacts.totals.management) errors.push("founder management qualification count");
if(founderFacts.totals.anthropic+founderFacts.totals.google+founderFacts.totals.management!==founderFacts.totals.all) errors.push("founder combined total arithmetic");
if(founderFacts.google.descriptionZh!=="Gemini 教育應用資格") errors.push("founder Google qualification scope");
if(founderFacts.managementQualifications.slice(0,3).some(item=>item.includes("TÜV")) || !founderFacts.managementQualifications[3].includes("兩岸勞資法務管理 甲級管理師認證｜相關訓練課程經 TÜV Rheinland 審查認證")) errors.push("founder TÜV training scope");
if(courses.filter(course=>course.completion==="no-assessment").some(course=>course.titleEn!==null || !course.titleZh)) errors.push("founder original no-assessment course names");
for(const token of ["facts.trainingGroups.map", "group.courses.map", "facts.positions.map", "facts.managementQualifications.map", "facts.totals.badges", "facts.totals.noAssessment", "facts.totals.all"]){
  if(!founderProfile.includes(token)) errors.push("founder record rendering "+token);
}
if(!englishFounder.includes('<FounderTrainingRecord locale="en" />')) errors.push("English complete founder training record");

for(const token of [
  "top:181px!important",
  "left:56px!important",
  "font-size:48px!important",
  "max-width:760px!important",
  "height:83px!important",
  "padding:89px 24px 42px!important",
  "white-space:nowrap!important"
]) if(!css.includes(token)) errors.push("geometry "+token);

if(author.chineseName!=="莊鈞翔博士") errors.push("founder Chinese name");
if(author.englishName!=="CHUANG CHUN HSIANG Ph.D.") errors.push("founder English name");

for(const token of [
  '"創會理事長｜莊鈞翔博士"',
  '"byline": "CHUANG CHUN HSIANG Ph.D."'
]) if(!source.includes(token)) errors.push("founder identity "+token);

if(!page.includes('subtitle="中華企業策略永續發展學會｜創會理事長"')) errors.push("founder GCSDA role subtitle");
if(page.includes("治理總控者")) errors.push("legacy founder wording remains");
if(!css.includes(".cis-profile-parity .cis-title-line") || !css.includes("white-space:nowrap!important")) errors.push("founder no-wrap rule");

if(errors.length){
  console.error("PRESENTATION QA FAILED: "+errors.join(", "));
  process.exit(1);
}
console.log(JSON.stringify({presentationQA:"PASS",profileIdentityQA:"PASS",branch:"gcsda",renderBaseline:"2026-10-24"}));
