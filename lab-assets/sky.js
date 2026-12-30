(()=>{
'use strict';
const host=document.querySelector('research-sky');
const shadow=host.attachShadow({mode:'open'});
const fragment=host.querySelector('template').content.cloneNode(true);
shadow.append(fragment);
const shell=shadow.querySelector('.sky-shell');

const N={"us":["Nonprofit finance","A charity can report more revenue while spending less on programs. My dissertation asks how different sources of income relate to financial vulnerability and growth.","Dissertation"],"fees":["Revenue reliance","When a charity depends more on service fees than on private donations, is it more likely to face a sharp decline in program spending or net assets?","Dissertation · Essay 1","fees"],"ubi":["Unrelated business","Do charities that report business activity outside their exempt purpose grow differently? I track changes in both program and total expenses.","Dissertation · Essay 2","business"],"form":["Form 990","A charity’s U.S. tax return lists revenue from services and contributions separately. It also shows program expenses. To learn how many people the charity served, a researcher would need more information.","U.S. public charities","fees"],"spend":["Program spending","Imagine a charity cuts spending from $1 million to $800,000, then restores it. The cut was 20%. The recovery took 25%. Each calculation starts from a different amount.","Dissertation · Both essays","fees"],"measure":["Measurement","My students face the same decision I do. If we want to study something we cannot see directly, like financial vulnerability, what evidence should count?","Research design · PA 3306","teaching"],"write":["Research writing","My students in PA 3306 chose a policy question, proposed a way to answer it, then presented their findings in a paper and a research poster.","PA 3306 · Instructor","teaching"],"survey":["Survey research","Would you feel comfortable asking a city employee for help? A survey can capture that expectation. To learn who actually returns to the office, I would need a second source of evidence.","Survey experiment · Research design","counter"],"experiment":["Experiments","In our survey, we changed the written guidance and the fee rule independently. Comparing just two versions of the visit lets us focus on one difference at a time.","Research design · PA 3306","counter"],"counter":["Public service encounters","Imagine asking a city to waive a late fee. A document is missing. What the clerk tells you and what happens to fees while you wait could both shape the experience.","Survey experiment · 2025","counter"],"access":["Administrative burden","Finding the rule, completing the paperwork and waiting for an answer are different costs of dealing with an agency.","Public service and immigration policy","daca"],"burden":["DACA","A change in immigration rules may affect a first application and a renewal differently. We examine how policy changes reshape the work required of applicants and recipients.","Policy research · 2012 to 2025","daca"],"public":["Public management","A manager may need to balance a budget, choose a fair hiring process or explain a rule to a resident. My teaching and research look at what these choices mean for the people involved.","Research and teaching","teaching"],"merit":["Merit and diversity","How do federal employees’ perceptions of merit relate to workforce diversity and inclusive practices? Our study uses survey responses from 81 agencies.","Federal workforce · 2010 to 2019","merit"],"equity":["Social equity","When a hiring panel applies the same criteria to everyone, what else would you need to know about each applicant’s chance to prepare?","PA 3310 · Personnel management","teaching"],"manage":["Managing government","I taught public finance, personnel management, leadership and social equity in Managing Government Organizations.","PA 3310 · Instructor","teaching"],"finance":["Public finance","The tax rate is only one part of the budget calculation. The amount of property subject to tax matters too.","Local government · PA 3310","texas"],"tax":["Texas tax limits","How did the 2019 Texas tax and expenditure limit affect municipal property tax rates and revenues? Our study follows 1,062 Texas cities.","Municipal finance · 2015 to 2024","texas"],"panel":["City tax records","City records allow us to follow adopted rates and levies across years. A citywide levy cannot tell us how much a particular homeowner paid.","Texas municipal records","texas"],"levy":["Tax levy","In an illustration, the tax rate falls 10% and taxable value rises 15%. Multiply 0.90 by 1.15. The result is 1.035, a levy 3.5% above last year’s.","Illustrative calculation","texas"],"ai":["AI in government","When software can take an action on behalf of an agency, which decisions should require a person’s approval?","Proposed research","ai"],"oversight":["Human oversight","Who checks the evidence and who has authority to intervene? Those questions arise in proposals and in decisions that agencies delegate to AI.","Research agenda · Guest teaching","ai"],"grants":["Grant writing","My guest lecture in Grant Writing and Management considered how to check evidence when using generative AI to help draft a proposal.","PA 6369 · Guest lecture","teaching"],"ca":["Canadian charities","Using returns for 22,713 Canadian charities, we tested whether a model developed in the United States could identify financial distress.","VOLUNTAS · In press","canada"],"vul":["Financial vulnerability","From 2012 to 2015, 21.9% of the Canadian charities lost at least a fifth of their net assets. Only 11.9% lost at least half. A board’s choice of warning threshold matters.","2012 to 2015 · Canadian study","canada"],"rate":["Charity ratings","Before comparing the Culture and Community scores, we ask a more basic question. Which charities receive a score in the first place?","Charity Navigator","community"],"expand":["New programs","I plan to ask Canadian charity leaders how they decide to start or expand a program and how they expect to pay for it.","Proposed research","programs"],"compare":["Cross-border finance","How well do patterns in the finances of U.S. charities carry over to Canada? Comparing them requires deciding which revenue categories are alike.","Research in progress","resilience"],"guide":["Written guidance","If a document is missing, does a written explanation change how comfortable you expect to feel about asking the agency for help?","Water bill study","counter"],"late":["Late fees","A city reviewing a disputed water bill might pause new fees or let them accumulate. The study asks how residents expect to feel under each rule.","Water bill study","counter"],"housing":["Service use","How does the type of homelessness service a person receives relate to later contact with another local system? A record of contact leaves the reason for moving open.","Six Texas service systems","housing"],"draft":["Proposals","Students in PA 3306 developed research proposals. In a guest lecture for PA 6369, I discussed how grant writers can evaluate the evidence behind a proposal.","Research writing · PA 3306","teaching"],"sample":["Sampling","Who gets included in the comparison? A survey of employees describes people who made it into the organization. Unsuccessful applicants have a different perspective.","Research writing · PA 3306","teaching"],"hr":["Personnel management","In a hiring decision, which qualifications should count? How could a manager check that the criteria were applied consistently?","Managing Government Organizations · PA 3310","teaching"],"perf":["Performance","A manager can count dollars, cases or outcomes. A rise in spending alone cannot establish that a service improved.","Managing Government Organizations · PA 3310","teaching"],"ethics":["Research ethics","Research ethics asks who might bear the costs of collecting or using data, and who is responsible for protecting participants.","Research writing · PA 3306","teaching"],"review":["Literature reviews","My students used prior research to identify an unanswered question and decide what evidence might resolve it.","Research writing · PA 3306","teaching"]},E=[["us","fees","My first dissertation study starts with a funding decision. How much of a charity’s income comes from fees, and how much comes from donors?","Research connection",1],["us","ubi","A charity can earn money outside its core mission. My second essay asks what happens to spending in the years that follow.","Research connection",1],["us","form","To see how a charity pays for its work, I start with the revenue section of its annual tax return.","Research connection",1],["us","spend","Income tells us what came in. Spending on programs tells us how much the charity devoted to its work.","Research connection",1],["fees","form","Form 990 separates program service revenue from contributions. I use that distinction to compare how charities fund their work.","Note link · Form 990 data",1.65],["fees","spend","I first measure how much a charity relies on service fees. Then I look for a large drop in program spending over the next three years.","Research connection",1],["ubi","spend","For my second essay, I follow changes in spending after a charity reports unrelated business activity. Did spending grow, and by how much?","Research connection",1],["ubi","form","Form 990 asks whether the charity had at least $1,000 in gross income from unrelated business. That answer helps identify which charities to follow.","Note link · Form 990 data",1.65],["form","measure","Two charities can report the same expense today. To compare their growth, I also need to know what each spent a year ago.","Research connection",1],["spend","measure","A fall from $1 million to $800,000 is a 20% cut. Going back takes a 25% increase. The same $200,000 means something different once the starting point changes.","Research connection",1],["measure","tax","How would you recognize a change in a city’s taxing power? My Texas study follows both the rate a city adopts and the revenue it levies.","Note link · Measures across papers",1.65],["measure","write","In PA 3306, I ask students to name the outcome they care about and show how they would recognize it in the data.","Course connection",1],["measure","experiment","Before comparing two versions of a visit, we had to decide what to observe. In the water bill study we asked residents to rate how comfortable they expected to feel.","Research connection",1],["write","experiment","An experiment starts with a writing problem. Describe two situations precisely enough that a reader can tell what changed between them.","Course connection",1],["write","review","Students begin with a question. Reading earlier studies helps them decide which part still needs an answer.","Course connection",1],["write","sample","In a research paper, the people you can reach determine how far your conclusion can travel. That makes the sample part of the argument.","Course connection",1],["write","ethics","A sound proposal explains whose information the study needs, what a participant would be asked to do and how the researcher will protect them.","Course connection",1],["write","draft","A proposal gives the reader a way to test the design before any data are collected. Could this evidence answer the question on the first page?","Course connection",1],["sample","survey","Of the 544 eligible participants in the water bill study, 506 rated their anticipated comfort. The average describes the people who answered that question.","Course connection",1],["sample","experiment","A fair comparison between scenarios and a representative sample answer different questions. Who took part still matters when we interpret an experiment.","Course connection",1],["survey","experiment","A survey can ask everyone the same question while varying one detail of the story they read first. That is how a survey becomes an experiment.","Research connection",1],["counter","survey","We asked 506 people how comfortable they expected to feel asking the city to waive a late fee. Their answers describe an anticipated visit.","Research connection",1],["counter","experiment","Imagine the same missing document in four visits. Written instructions change in one comparison. In the other, the city either pauses new fees or lets them accumulate.","Research connection",1],["counter","access","The cost of a missing document can include another visit, time spent learning the rule and uncertainty about fees. Those are different kinds of burden.","Research connection",1],["access","burden","A change in DACA rules creates a practical question for an applicant. Does the new rule apply to a first application, a renewal, or both?","Research connection",1],["access","public","The same eligibility rule can be easier or harder to follow depending on how an office explains it. A manager has some control over that experience.","Research connection",1],["counter","public","A manager has to decide what staff should do when a document is missing. Our study separates the instructions residents receive from the fees they face.","Research connection",1],["public","merit","A public manager may believe a hiring process rewards merit. How would the people working in that agency describe it?","Research connection",1],["merit","equity","Do employees who experience an inclusive workplace also see personnel decisions as more merit based? Our federal workforce study puts the two perceptions in the same analysis.","Course connection",1],["equity","manage","In PA 3310 we considered social equity as a management question. Who has a fair chance to apply, participate or be heard?","Course connection",1],["public","equity","An identical procedure can still leave people with different information about how to navigate it. Public managers have to decide what fairness requires.","Course connection",1],["manage","hr","Personnel management brings a practical choice into the course. How should an agency decide which qualifications matter for a job?","Course connection",1],["hr","equity","Two applicants may face the same questions. If only one knows how the answers will be scored, have they had the same chance to prepare?","Course connection",1],["manage","perf","A manager reports more spending this year. What evidence would tell us whether the organization served more people or delivered a better service?","Course connection",1],["public","manage","In Managing Government Organizations, I bring together decisions about personnel, budgets, leadership and public service.","Course connection",1],["finance","manage","In PA 3310, a budget is a record of choices. To understand what a manager can fund, start by asking where the revenue comes from.","Course connection",1],["public","finance","A commitment to provide a service raises a question for the manager. How will the city pay for it next year?","Research connection",1],["finance","tax","My public finance research follows how Texas cities adjusted property tax rates and revenues after the state changed its tax limit in 2019.","Research connection",1],["tax","panel","Our study follows 1,062 Texas cities from 2015 to 2024. Repeated city records let us compare rates and levies before and after the 2019 law.","Note link · municipal records",1.65],["panel","measure","A rate tells you the amount per unit of taxable value. A levy tells you the amount charged across the city. They can move in opposite directions.","Note link · Measures across papers",1.65],["public","ai","If an agency lets software act on its behalf, who can step in before that action affects a resident? That is a question in my research agenda.","Research connection",1],["ai","oversight","My proposed work asks which actions an agency can delegate to an AI system and which need a person’s approval.","Research connection",1],["oversight","grants","In a guest lecture on grant writing, I focused on a point where human judgment matters. Can the writer trace a claim in an AI draft back to its source?","Course connection",1],["draft","grants","A research proposal explains how evidence will answer a question. A grant proposal also asks someone to commit resources to that plan.","Course connection",1],["oversight","ethics","If software makes a recommendation that affects someone, who can check the evidence and correct a mistake?","Course connection",1],["fees","measure","My first dissertation essay gives financial vulnerability an observable definition. One warning sign is a decline in program spending of at least 20% over three years.","Note link · Measures across papers",1.65],["ubi","measure","In the growth study, I follow the change in expenses from one year to the next. How quickly did the organization expand or contract?","Note link · Measures across papers",1.65],["fees","ubi","My first two essays share a measure of program spending. One looks for a sharp contraction. The other tracks growth after a charity reports unrelated business activity.","Shared note · Measures across papers",1.33],["fees","vul","I compare charities’ reliance on service fees and donations, then look for large declines in spending or net assets.","Shared reading list · Financial vulnerability and revenue mix",1.33],["vul","ca","For the same 22,713 Canadian charities, a 20% net asset loss threshold flags 21.9%. A 50% threshold flags 11.9%. The filings stayed the same.","Shared reading list · Financial vulnerability and revenue mix",1.33],["vul","measure","When a board sets a stricter threshold for financial distress, fewer charities qualify. What might it miss by waiting for a larger loss?","Research connection",1],["ca","rate","A financial screen asks which charities look vulnerable. A ratings study asks which charities were assessed at all. The population behind the number matters in both.","Shared reading list · Canadian charities and ratings",1.33],["rate","sample","Before explaining a charity’s score, we first need to ask which organizations were eligible and which actually received one.","Course connection",1],["ca","expand","A filing can tell us whether spending changed. In a proposed interview study, I would ask Canadian charity leaders how they decided to launch a program.","Direct link between project notes",1.65],["compare","ca","A distress model developed with U.S. charities faces a test in Canada. Do its warning signs travel across different reporting systems?","Shared data note · Canadian charity returns",1.33],["compare","fees","A U.S. analysis of fees and donations raises a question for Canada. Can we define each source of income consistently in both countries?","Direct link between project notes",1.65],["expand","compare","Comparing funding across countries leaves one decision hard to see. How do leaders choose a funding model when they start a program?","Direct link between project notes",1.65],["counter","burden","A resident contesting a fee and a DACA applicant both have to work out what a public office requires. One study varies a hypothetical visit. The other follows changes in actual rules.","Direct link between project notes",1.65],["access","housing","Service records can show a second contact with another local system. They leave open how hard it was for that person to obtain help.","Research connection",1],["counter","guide","A resident is missing a document. In one version of the survey, a clerk provides written instructions. In another, the resident leaves without them.","Research connection",1],["counter","late","While a late fee is under review, new charges can stop or keep accumulating. We asked people to picture both versions of that rule.","Research connection",1],["guide","late","Imagine a clerk gives you clear instructions about a missing document. Does it matter if fees keep accumulating? Among people given written guidance, average anticipated comfort was 4.66 out of seven when fees paused and 3.55 when they continued.","Research connection",1],["levy","panel","Multiplying the adopted tax rate by taxable value gives the citywide levy. To follow that calculation over time we need records of both inputs.","Research connection",1],["tax","levy","Suppose a city cuts its rate by 10% while the tax base grows 15%. The levy rises 3.5%. That illustration explains why our Texas study tracks both rates and revenues.","Research connection",1],["levy","finance","A levy is what a city charges across its tax base. Actual collections can differ, which matters when a manager prepares a budget.","Research connection",1],["merit","survey","Nearly 4.5 million survey responses give us a way to examine employees’ perceptions of merit and inclusion across 81 federal agencies.","Research connection",1],["hr","merit","The federal workforce study asks how employees see the personnel decisions their agencies make. That is also a management question in PA 3310.","Course connection",1],["guide","access","Written instructions address one part of an administrative burden. They may clarify the next step even when the cost of waiting remains.","Research connection",1],["spend","perf","A charity can spend more because supplies cost more. To learn whether the program reached more people, I would need a count of the people it served.","Course connection",1],["ca","us","Can a warning sign developed using U.S. charity accounts also identify financial distress in Canada? We tested that question with Canadian returns.","Research connection",1],["form","rate","A tax return describes an organization’s finances. A rating adds another question. Which organizations had a score to compare?","Research connection",1],["counter","housing","In the water bill survey we can ask how someone expects to feel. In the homelessness study we can observe later contact with a service system. Neither measure tells the whole story of access.","Shared note · Survey and administrative records",1.33]],kinds=[["us","fees","ubi","counter","burden","merit","tax","ai","ca","rate","expand","compare","housing"],["measure","experiment","form","spend","finance","equity","public","survey","access","oversight","panel","levy","guide","late","vul"],["write","manage","grants","draft","sample","hr","perf","ethics","review"]];
const IDs=Object.keys(N),name=k=>N[k][0],kind=k=>kinds.findIndex(r=>r.includes(k)),key=(a,b)=>[a,b].sort().join('|'),lookup=new Map(E.map(e=>[key(e[0],e[1]),e])),edge=(a,b)=>lookup.get(key(a,b)),adj=Object.fromEntries(IDs.map(a=>[a,IDs.filter(b=>edge(a,b))])),weighted=Object.fromEntries(IDs.map(a=>[a,adj[a].reduce((s,b)=>s+edge(a,b)[4],0)])),bound=(x,a,b)=>Math.max(a,Math.min(x,b)),sum=x=>x.reduce((s,v)=>s+v,0)
function partition(){
 let groups=IDs.map(k=>[k]),tot=sum(Object.values(weighted))
 for(;;){
 let best=1e-6,join;
 for(let i=0;i<groups.length;i++)for(let j=i+1;j<groups.length;j++){
  let a=groups[i],b=groups[j],value=sum(a.map(h=>sum(b.map(k=>edge(h,k)?.[4]||0))))-sum(a.map(k=>weighted[k]))*sum(b.map(k=>weighted[k]))/tot;
  if(value>best){best=value;join=[i,j]}
 }
 if(!join)break;
 groups[join[0]].push(...groups.splice(join[1],1)[0])
 }
 return groups
}
const groups=partition(),community=Object.fromEntries(groups.flatMap((g,i)=>g.map(k=>[k,i])))
function pathsFrom(start){
 let raw=Object.fromEntries(IDs.map(k=>[k,{cost:Infinity,ids:[]}]));
 let q=IDs.slice();raw[start]={cost:0,ids:[start]};
 while(q.length){
  q.sort((a,b)=>raw[a].cost-raw[b].cost);let a=q.shift()
  for(let b of adj[a]){
    let cost=raw[a].cost+1/Math.sqrt(edge(a,b)[4])+(a!==start?.027*adj[a].length:0);
    if(cost<raw[b].cost-1e-5)raw[b]={cost,ids:[...raw[a].ids,b]}
  }
 }
 return raw
}
const routes=Object.fromEntries(IDs.map(k=>[k,pathsFrom(k)]));
const trail=(a,b)=>routes[a][b].ids;
function connect(keys){
 let seen=new Set([keys[0]]),bridges=new Set(),used=[],spans=[];
 while(keys.some(k=>!seen.has(k))){
  let options=[];
  for(let a of seen)for(let b of keys)if(!seen.has(b)){
    let route=routes[a][b],price=route.cost-.11*route.ids.filter(id=>keys.includes(id)).length;
    options.push([price,route.ids])
  }
  options.sort((u,v)=>u[0]-v[0]);let path=options[0][1];if(!path.length)break;
  spans.push(path);
  for(let j=1;j<path.length;j++){let k=path[j];seen.add(k);if(!keys.includes(k))bridges.add(k);used.push([path[j-1],k])}
 }
 return {keys,bridges:[...bridges],used,spans}
}
const vignettes=[
 ["fees spend ubi form measure us vul","What did the charity spend?","Imagine a charity cuts program spending by a fifth, then restores the full amount. The cut meets a warning threshold in my first study. The rebound is 25% growth in my second. Both descriptions fit the same accounts."],
 ["counter late guide survey experiment access","Will the fees keep adding up?","A clerk tells you exactly which document to bring back. Then you learn that new fees may keep accumulating. In our survey, people who received written guidance anticipated less comfort when fees continued. Knowing the next step and being able to afford the wait are different problems."],
 ["tax finance levy panel measure manage","A city cuts its rate. What changed?","Suppose the rate drops 10% and taxable value grows 15%. The city levies 3.5% more. This is why I follow both rates and levies in Texas. A city manager would still need the details of your own property to explain your bill."],
 ["ca vul compare rate","Who appears on a watch list?","A board can flag a charity for losing a fifth of its net assets. Change that rule to half and nearly half the flagged Canadian charities drop off the list. Before comparing organizations, ask who made the list and why."],
 ["merit equity manage hr public","One interview, two experiences","Two candidates sit through the same interview. Only one has seen the scoring guide. In PA 3310 this raises a question about fair procedure. My federal workforce research asks how employees’ views of merit relate to inclusion."],
 ["ai oversight draft ethics grants","Who can correct a mistake?","Imagine a grant draft cites a study that never existed. A writer can check the source before sending it. If an AI system can act for an agency, the corresponding question is who has the authority to stop it."],
 ["counter access burden guide","Who finds out what to do next?","A missing document at a city office and a change in immigration policy put different things at stake. Both leave someone trying to learn which rule applies. The survey changes a hypothetical visit. The DACA study follows real policy changes."],
 ["measure write sample review survey experiment","What would count as evidence?","A student wants to know whether residents find a service easy to use. Ask only those who completed the process, and you miss everyone who gave up. The decision about whom to ask changes what the answer means."]
]
const labelPath=ids=>ids.map(name).join(' → ');
const joinWords=arr=>arr.length<3?arr.join(' and '):arr.slice(0,-1).join(', ')+', and '+arr.at(-1);
const cross=[
 ['survey','measure','What did the survey measure?','A person can expect to feel comfortable at a city office and still decide to stay home. That is why we distinguish a comfort rating from a record of a visit.'],
 ['us','manage','Did the program reach more people?','A charity reports higher spending. My dissertation asks what changed in its finances. In Managing Government Organizations, that becomes a question about performance. Did more people receive help, did the service improve, or did it simply cost more to provide?'],
 ['fees','counter','What does a fee mean?','To a charity, fees help pay for programs. To the person waiting for a bill to be corrected, another fee can make a delay expensive. The two studies ask different questions about the same exchange.'],

 ['fees','tax','Who pays for a public service?','A city can pay for a program with tax revenue. A charity can charge people who use it. If a city cut support, would a provider turn to fees? That would take linked contract records to test.'],
 ['fees','grants','Will the program outlast the grant?','A proposal often has to explain what happens when funding ends. A plan to replace a grant with fees raises the question in my first essay. How secure is that source of income?'],
 ['vul','perf','What does a cut tell a manager?','A cut in program expenses can flag financial strain. A manager would also ask how many people received the service and what changed for them.'],
 ['merit','sample','Whose experience is missing?','We can ask federal employees about the fairness of hiring. To understand the experience of applicants who never joined the agency, we would need a different sample.'],
 ['spend','write','How would you define growth?','A student writing about growth must choose what to count. I use changes in spending in one essay. Counting the people served could tell a different story.'],
 ['levy','spend','Compared with what?','A charity can restore spending with a 25% increase after a 20% cut. A city can lower its rate and still levy more. In both examples the starting amount changes what a percentage means.'],
 ['guide','burden','Which instruction applies?','In one study a clerk can explain which document is missing. In the DACA study the rule itself can change. Finding the right instruction takes work in either setting.']
];

// Each comparison is an interpretation, separate from linked source notes.
const perspectives=[
 ['fees ubi us spend form vul ca compare','tax finance panel levy','Which number pays for the service?','A council can lower a tax rate and still levy more. A charity can bring in more money and still spend less on programs. Before asking how much a provider can spend, I need to know what is happening to the tax base or where the charity’s money goes.'],
 ['fees us spend ubi form ca vul compare','guide counter late access public','What does a fee cost?','A charity’s return records the money it receives from people using its services. The water bill experiment starts on the other side of a transaction. If charges keep accumulating, how comfortable would someone feel asking for help? A revenue total leaves that part of the story out.'],
 ['fees us spend ubi form ca vul','manage perf write measure sample','Did the program reach more people?','Say a charity spent more on a program this year. That could mean more people received help, or that the same help cost more to provide. My financial records establish the change in spending. A student investigating reach would need to find a count of people served.'],
 ['tax panel finance levy','write measure experiment survey sample perf manage','Did my tax bill go up?','A resident hears that the city cut its rate. A manager can explain that the tax base grew. In a research paper, the next step would be to specify whose bill we mean. An answer for one household requires property records at that address.'],
 ['counter access late guide survey experiment','write measure sample perf manage','Who came back the next day?','In our survey, a resident is missing a document. We ask how comfortable it would feel to request help. A student could use those responses to compare two versions of the visit. To find out who actually returned, the student would need a second source.'],
 ['ai oversight grants draft ethics','tax levy panel finance','Who checks a budget claim?','Imagine an AI draft announcing that a city’s tax cut reduced revenue. Before a public official signs it, someone needs to check the tax base and the levy. My Texas study explains why the check matters. The question of who can stop the draft is part of my proposed work on oversight.'],
 ['ai oversight grants ethics','public counter guide late access burden','Who can correct an instruction?','A wrong instruction can cost someone a second visit to a public office. Suppose software writes that instruction. Who can correct it before it reaches the resident? That is a question for my work on oversight. The service experiment did not test AI.'],
 ['merit equity hr','guide counter access burden public','Is the same rule equally clear to everyone?','Consider two applicants facing the same rule. One has a written explanation. The other has to work out what counts. That distinction matters when discussing a fair hiring process in class and when studying how residents deal with public agencies.'],
 ['measure tax panel levy finance','public counter access guide late','Who pays while a decision is pending?','From a city’s perspective, a fee helps pay for a service. A resident waiting for a decision may see another charge arrive before anyone can help. My work on municipal revenue and on service encounters looks at these decisions from opposite sides of the counter.'],
 ['sample rate','merit survey','Who is missing from the data?','An employee survey reaches people who got a job. A charity rating describes organizations that were scored. In each case, I need to know who entered the data before I can say whom the figures represent.']
];
function perspective(keys){
 return perspectives.find(([x,y])=>{
  let a=x.split(' '),b=y.split(' ');
  return keys.some(k=>a.includes(k))&&keys.some(k=>b.includes(k))&&keys.every(k=>a.includes(k)||b.includes(k))
 })
}

function reading(keys,graph){
 let first=keys[0],last=keys.at(-1);
 if(keys.length===1)return [name(first),N[first][1]];
 if(keys.length===2){
  let d=edge(first,last),x=cross.find(r=>r.slice(0,2).every(id=>keys.includes(id)));
  if(d)return [name(first)+' & '+name(last),d[2]];
  if(x)return x.slice(2)
 }
 let feature=vignettes.find(([s])=>keys.every(k=>s.split(' ').includes(k)) && keys.length>=3 && (!s.includes('fees spend')||keys.includes('spend')||keys.includes('ubi')&&keys.includes('fees'))&&(!s.includes('ca vul')||keys.includes('vul'))&&(!s.includes('counter late')||keys.includes('counter')||keys.includes('late')));
 if(feature)return feature.slice(1);
 let bridge=perspective(keys);
 if(bridge)return bridge.slice(2);
 let route=graph.used;
 if(route.length===2){
   let shared=route[0].find(k=>route[1].includes(k));
   if(shared)return [name(shared),route.map(([a,b])=>edge(a,b)[2]).join(' ')]
 }
 let [a,b]=route[0];
 graph.walk=true;
 return [name(a)+' & '+name(b),edge(a,b)[2]]
}
const picker=keys=>{
 let graph=connect(keys);
 let pairs=graph.used.map(([a,b])=>[a,b,edge(a,b)]),heading,copy;
 
 [heading,copy]=reading(keys,graph);
 const prevHeading=heading;
 const inside=(...ids)=>ids.every(x=>keys.includes(x));
 const only=ids=>keys.every(x=>ids.split(' ').includes(x));
 if(keys.length>2){
 if(inside('fees','ubi')&&only('form spend fees ubi vul us measure')){heading='What happened to program spending?';copy='Suppose a charity cuts program spending from $1 million to $800,000 over three years, then returns to $1 million the next year. In my study of service fees, that 20% cut flags financial strain. In my study of unrelated business, the rebound counts as 25% growth. Both figures come from the same line on the tax return.'}
 if(inside('spend','write')&&only('form measure write fees spend ubi perf')){heading='What would count as growth?';copy='In my research writing course, students have to defend a choice of measure. My dissertation offers an example. When a charity reports higher expenses, I can say that spending grew. To say that it reached more people, I would need a different record.'}
 if(inside('counter','burden')&&only('guide access counter burden late survey experiment housing')){heading='What do I have to do next?';copy='A resident trying to resolve a water bill needs to know which document is missing. A DACA applicant may need to establish which rule applies. My research examines the work people do to get that answer, first in a survey experiment and then through records of policy change.'}
 if(inside('guide','late')&&only('late guide counter survey experiment write measure access')){heading='What happens while you wait?';copy=edge('guide','late')[2]}
 if(inside('tax','manage')&&only('tax manage finance panel levy measure public')){heading='How would you explain the budget?';copy='A resident hears the tax rate fell and wonders why the city expects more revenue. The missing piece is the tax base. A manager has to explain both numbers, which is why my Texas research follows rates as well as levies.'}
 if(inside('survey','experiment','write')&&only('survey write counter experiment measure sample')){heading='What did the survey actually measure?';copy='A resident imagines disputing a fee. We change the conditions and ask how comfortable the visit would feel. In PA 3306, I ask students to define an outcome precisely. Here, the answer tells us about anticipated comfort. Actual requests for help would require another measure.'}
 }
 if(heading!==prevHeading)graph.walk=false;
 return {...graph,heading,copy,pairs,part:0}
}
function circleHit(point,stroke){
 let ok=false;
 for(let i=0,j=stroke.length-1;i<stroke.length;j=i++){
  let a=stroke[i],b=stroke[j];if((a.y>point.y)!==(b.y>point.y)&&point.x<(b.x-a.x)*(point.y-a.y)/(b.y-a.y)+a.x)ok=!ok
 }
 return ok
}
const coords=[{"us":[0.27843,0.4398],"fees":[0.15844,0.62631],"ubi":[0.23532,0.59544],"form":[0.17753,0.44493],"spend":[0.21616,0.80039],"measure":[0.33682,0.62295],"write":[0.40087,0.26915],"survey":[0.66938,0.44476],"experiment":[0.56184,0.47661],"counter":[0.83528,0.54088],"access":[0.88297,0.73351],"burden":[0.89802,0.42081],"public":[0.75418,0.65582],"merit":[0.69998,0.80635],"equity":[0.77073,0.93131],"manage":[0.60184,0.8026],"finance":[0.52019,0.8407],"tax":[0.32828,0.82741],"panel":[0.42285,0.74868],"levy":[0.39528,0.91278],"ai":[0.75237,0.30081],"oversight":[0.66783,0.16022],"grants":[0.61124,0.00613],"ca":[0.09309,0.32058],"vul":[0.08934,0.72533],"rate":[0.19651,0.26243],"expand":[0.0025,0.40382],"compare":[0.02855,0.57755],"guide":[0.98234,0.53833],"late":[0.99401,0.34891],"housing":[0.98419,0.72916],"draft":[0.53087,0.12568],"sample":[0.49707,0.31679],"hr":[0.66342,0.99022],"perf":[0.4757,1],"ethics":[0.4474,0.0135],"review":[0.34432,0.09228]},{"us":[0.44784,0.28677],"fees":[0.61301,0.15079],"ubi":[0.58694,0.23906],"form":[0.44811,0.17621],"spend":[0.76801,0.22012],"measure":[0.61451,0.35001],"write":[0.2714,0.40966],"survey":[0.44618,0.67696],"experiment":[0.47438,0.55519],"counter":[0.54228,0.84399],"access":[0.72986,0.87813],"burden":[0.407,0.88218],"public":[0.64778,0.74822],"merit":[0.80268,0.73133],"equity":[0.94878,0.78056],"manage":[0.81213,0.60831],"finance":[0.87217,0.52388],"tax":[0.83908,0.34158],"panel":[0.75982,0.42398],"levy":[0.99062,0.36299],"ai":[0.29701,0.74989],"oversight":[0.15493,0.67042],"grants":[0.00814,0.6147],"ca":[0.33013,0.09355],"vul":[0.71858,0.08558],"rate":[0.26927,0.20341],"expand":[0.41706,0],"compare":[0.56439,0.03313],"guide":[0.53305,0.96998],"late":[0.3711,1],"housing":[0.70553,0.99307],"draft":[0.13784,0.54104],"sample":[0.31169,0.51151],"hr":[0.96876,0.65782],"perf":[1,0.47811],"ethics":[0.01657,0.46019],"review":[0.11162,0.35016]},{"us":[0.26146,0.48532],"fees":[0.15151,0.58796],"ubi":[0.24409,0.63706],"form":[0.15836,0.44571],"spend":[0.18576,0.77073],"measure":[0.35486,0.62499],"write":[0.40208,0.27784],"survey":[0.6838,0.45415],"experiment":[0.55357,0.47489],"counter":[0.84206,0.53636],"access":[0.88653,0.74189],"burden":[0.89926,0.41562],"public":[0.7623,0.66213],"merit":[0.71522,0.79963],"equity":[0.79123,0.9189],"manage":[0.59804,0.73868],"finance":[0.52944,0.85622],"tax":[0.31064,0.82204],"panel":[0.42495,0.75314],"levy":[0.40525,0.89706],"ai":[0.77511,0.28395],"oversight":[0.67997,0.15654],"grants":[0.61161,0.02316],"ca":[0.06982,0.33764],"vul":[0.06956,0.70349],"rate":[0.188,0.27796],"expand":[0,0.42763],"compare":[0.02106,0.56161],"guide":[0.97733,0.5429],"late":[0.99837,0.33021],"housing":[1,0.6968],"draft":[0.53397,0.14812],"sample":[0.51498,0.31421],"hr":[0.65862,0.96594],"perf":[0.49667,1],"ethics":[0.45045,0.02819],"review":[0.32931,0.12861]}];

const icons={"design":"<path d=\"M3 6h8m4 0h6M3 12h2m4 0h12M3 18h11m4 0h3\"/><circle cx=\"13\" cy=\"6\" r=\"2\"/><circle cx=\"7\" cy=\"12\" r=\"2\"/><circle cx=\"16\" cy=\"18\" r=\"2\"/>","down":"<path d=\"M6 9l6 6 6-6\"/>","close":"<path d=\"m6 6 12 12M18 6 6 18\"/>","mute":"<path d=\"M11 4 5.7 9H2v6h3.7l5.3 5ZM16 9l6 6m0-6-6 6\"/>","sound":"<path d=\"M11 4 5.7 9H2v6h3.7l5.3 5ZM15 8q4 4 0 8m3-11q7 7 0 14\"/>","help":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9 9a3 3 0 1 1 4 2.83q-1 .4-1 2.17M12 17v.1\"/>","menu":"<circle cx=\"5\" cy=\"12\" r=\"1\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"19\" cy=\"12\" r=\"1\"/>","select":"<ellipse cx=\"12\" cy=\"10.5\" rx=\"9.25\" ry=\"7.2\" stroke-dasharray=\"3 3\"/><circle cx=\"7\" cy=\"16\" r=\"2.25\"/><path d=\"M8 18q-1 4 5 3\"/>","pair":"<circle cx=\"8.4\" cy=\"12\" r=\"6.8\"/><circle cx=\"15.6\" cy=\"12\" r=\"6.8\"/>","random":"<path d=\"M3 6h2C12 6 12 18 19 18h2m-3-3 3 3-3 3M3 18h2q3 0 5-3m4-6q2-3 5-3h2m-3-3 3 3-3 3\"/>","reset":"<path d=\"M3 11a9 9 0 1 1 2.5 7M3 4v7h7\"/>","quiet":"<path d=\"M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5\"/>","back":"<path d=\"M8 4v5H3m18 0h-5V4M3 15h5v5m8 0v-5h5\"/>","save":"<path d=\"M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5\"/>","freeze":"<path d=\"M12 2v20M3.34 7l17.32 10m0-10L3.34 17M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m10 14-1-4 4-1M4 14l4 1-1 4m10-14-1 4 4 1\"/>","plus":"<path d=\"M5 12h14M12 5v14\"/>","minus":"<path d=\"M5 12h14\"/>","center":"<circle cx=\"12\" cy=\"12\" r=\"7\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/><path d=\"M12 2v4m0 12v4M2 12h4m12 0h4\"/>","pin":"<path d=\"M8 3h8l-1 7 4 4v1H5v-1l4-4ZM12 15v6\"/>","info":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v5m0-9v.1\"/>","grid":"<path d=\"M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5\"/>","shuffle":"<path d=\"M6 3v4m-2-2h4m9 11v6m-3-3h6m-10-9 4-3m-5 7 4 3\"/><circle cx=\"17\" cy=\"5\" r=\"2.4\"/><circle cx=\"6\" cy=\"12\" r=\"2\"/>","check":"<path d=\"m4 12 5 5L20 6\"/>","prev":"<path d=\"m15 5-7 7 7 7\"/>","next":"<path d=\"m9 5 7 7-7 7\"/>","globe":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3q-9 9 0 18 9-9 0-18\"/>","theme":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5\"/>","nodes":"<path d=\"M5 12l7-7 7 7-7 7z\"/><circle cx=\"5\" cy=\"12\" r=\"2\"/><circle cx=\"12\" cy=\"5\" r=\"2\"/><circle cx=\"19\" cy=\"12\" r=\"2\"/><circle cx=\"12\" cy=\"19\" r=\"2\"/>"};
const opening=[
 "Who pays for a service, and who gets to use it?",
 "A charity starts charging for a program. The fee may keep the doors open. Who can still afford to walk through them? My dissertation follows what charities spend as their sources of income change. In my work on cities, I look at what property taxes raise and what residents face when they ask for help with a bill.",
 "A budget can tell me what a program cost. To learn whom it reached, I would need different evidence. That distinction follows me into the classroom. In Managing Government Organizations, we consider how managers make decisions about services. In research writing, students choose a policy question and work out what it would take to answer it."
];
const single={
 us:["How do the sources of a charity’s income relate to the programs it can sustain?","Two charities can take in the same amount of money. One relies on donations, the other on fees from the people it serves. In my dissertation I follow what each spends on programs over time. I want to know when those programs grow and when a charity has to scale back."],
 fees:["What changes when a charity relies more on fees?","A donation can help pay for a service before anyone uses it. A fee depends on someone paying for that service. I compare how much charities rely on each source of income, then follow their accounts for three years. Do those that rely more on fees face a greater risk of a sharp drop in program spending or net assets?"],
 ubi:["What happens to a charity’s programs when it runs a business?","A charity can earn income from an activity outside its exempt purpose. My question is what happens to the rest of the organization. I follow changes in its total expenses and in what it spends on programs. A larger operation can mean quite different things for the people it serves."],
 form:["What can a tax return tell us about a charity?","On Form 990, a U.S. charity reports its contributions, revenue from services and spending on programs. I use those entries to ask how the way it raises money relates to what it can sustain. To find out whether a spending cut meant fewer people received help, I would need service records, too."],
 spend:["Can a charity grow and still be vulnerable?","Suppose a charity spends a million dollars on programs, cuts spending to $800,000, then restores it. The drop is 20 percent. The recovery is 25 percent. My two dissertation studies use that same line in the accounts to ask different questions about financial strain and growth."],
 measure:["How would you recognize financial strain?","A charity might protect its programs by drawing down reserves. Another might protect its reserves by cutting services. I follow both program expenses and net assets because the two choices leave different traces in the accounts.","In research writing, I ask students to make the same decision. What would they have to observe to recognize the idea they want to study?"],
 write:["What would count as evidence?","My students in Advanced Research and Writing for the Policy Sciences chose a policy question, read earlier studies and designed a way to answer it. They presented their work in a paper and a research poster.","I face that same choice when I study charities. A tax return can show a cut in spending. Learning how the cut affected the people who used a program takes a different kind of evidence."],
 survey:["What can a survey tell us about asking for help?","Think about the last time you needed a public office to correct a mistake. Would you have felt comfortable asking for help? In our water bill study we ask people to imagine a visit and describe how they expect to feel. A record of who actually returns to the office would answer a different question."],
 experiment:["What would change if the clerk wrote down the next step?","Imagine disputing a late fee on a water bill. You are missing a document. In our survey experiment, we vary whether the clerk gives written instructions and whether fees keep adding up. Changing one detail at a time helps us understand how each shapes the visit people anticipate."],
 counter:["What happens while you wait?","You ask the city to waive a late fee. The clerk needs one more document. You might leave knowing exactly what to bring back and still worry that another fee will appear before you return. My research with colleagues separates what the clerk tells you from what the city charges while you wait."],
 access:["How much work does it take to get a public service?","Finding the right rule, making another trip and waiting for a decision all take time. I study these demands in a survey about a city water bill and in research on changes to DACA. The stakes differ sharply. In both settings, someone has to work out what an agency expects next."],
 burden:["When an immigration rule changes, who has to act?","A change to Deferred Action for Childhood Arrivals can mean one thing for someone applying for the first time and another for someone renewing. My coauthors and I examine how policy changes affect the work people have to do to navigate the program."],
 public:["Where does a manager’s decision meet the public?","A manager decides what staff should do when a resident lacks a document. The resident experiences that decision as another visit, a written instruction or a fee. That is why I study everyday encounters with government alongside the people and procedures that shape them."],
 merit:["What does a fair promotion look like to employees?","A hiring panel may be confident it chose the strongest candidate. Do employees who see their workplace as inclusive also believe the agency rewards merit? My coauthors and I examine how federal employees describe both experiences across 81 agencies."],
 equity:["Did both applicants have the same chance to prepare?","Imagine two candidates answering identical interview questions. Only one knows how the panel will score the answers. This is the kind of distinction I draw between a uniform procedure and a fair opportunity. It connects my teaching on social equity to my research on merit and inclusion in government."],
 manage:["What does a public manager owe the people an agency serves?","In Managing Government Organizations, I taught public finance, leadership, personnel management and social equity. My research takes up decisions that cut across those subjects. A city has to pay for a service, decide how staff will deliver it and consider who may struggle to use it."],
 finance:["How much money can a city raise for services?","A city council can vote for a lower property tax rate and still levy more than it did last year. The value of taxable property matters too. That distinction connects my research on Texas cities to the budget decisions I teach in Managing Government Organizations."],
 tax:["What did the 2019 Texas tax limit change for cities?","A lower property tax rate makes an easy headline. A city manager also needs to know how much revenue the city can raise. Our research follows rates and levies in 1,062 Texas cities from 2015 to 2024 to examine how municipal finances changed after the state adopted its limit."],
 panel:["Whose tax bill can a city record explain?","I use municipal records to compare the rates Texas cities adopt and the amounts they levy over time. Those records tell me about the city as a whole. To explain a particular homeowner’s bill, I would also need the taxable value of that home."],
 levy:["Can a city cut its rate and still levy more?","Suppose a city cuts its tax rate by 10 percent while its tax base grows by 15 percent. The citywide levy rises by 3.5 percent. This example explains why my Texas research follows both measures. A rate cut alone leaves the budget question open."],
 ai:["Which decisions can a public agency delegate?","There is a difference between drafting a reply for a caseworker and sending a decision to a resident. In my proposed research on AI in government, I want to study where agencies draw that line and when a person has the authority to intervene."],
 oversight:["Who can catch a mistake before it matters?","A grant writer can check a source before submitting a proposal. An agency employee may have far less time to question an automated action. In my guest lecture on grant writing and my research plans for AI in government, I come back to the same two questions. Who can review the work, and who can stop it?"],
 grants:["Could you defend the claim in this proposal?","A polished paragraph can still contain an unsupported claim about the people a nonprofit serves. In a guest lecture on grant writing, I discussed how to check evidence when using generative AI. The person submitting the proposal has to be able to show where a claim came from."],
 ca:["Would the same warning signs work in Canada?","A financial distress model developed for U.S. nonprofits makes assumptions about what a struggling charity looks like. My coauthors and I used Canadian charity returns to see how well that model traveled and how much our definition of a large loss mattered."],
 vul:["When should a charity’s board take a closer look?","Imagine a charity has lost a fifth of its net assets in three years. Is that enough to worry its board? In our Canadian study, changing the size of the loss that counted as a warning changed which charities we flagged. The accounts themselves stayed the same."],
 rate:["Which charities get a score in the first place?","Two nonprofits may do similar work, yet only one appears in a ratings comparison. In my research on Charity Navigator’s Culture and Community Beacon, I ask which organizations receive a score. That shapes what we can learn about the sector from the ratings."],
 expand:["Who pays for a new program before it opens?","A return can show that a charity spent more this year. It rarely explains why a director decided the organization could afford to start something new. I plan to ask Canadian charity leaders how they choose which programs to expand and how they expect to pay for them."],
 compare:["When do two charities’ accounts mean the same thing?","Before comparing charities in Canada and the United States, I have to work out which entries on their returns describe the same source of income. A difference in the way two countries ask charities to report fees could otherwise look like a difference in how those charities operate."],
 guide:["What does a written instruction change?","If a clerk tells you that a document is missing, would it help to have the next step in writing? In our water bill experiment, we ask how comfortable people would feel seeking a waiver. We also ask what happens when fees continue while they gather the paperwork."],
 late:["Does the clock stop while a city reviews a bill?","Someone who disputes a water bill may leave the office knowing what to do next. If fees keep adding up, the wait itself has a price. My coauthors and I study how that rule shapes the way people expect to feel asking for help."],
 housing:["What does a second request for help tell us?","In research on homelessness services, we examine how the kind of help someone receives relates to later contact with another local system. The record can tell us that a person appeared again. Understanding why they moved or what they needed next would take more evidence."],
 draft:["What must a proposal convince a reader of?","In my research writing course, students worked out how their evidence could answer a policy question. In my guest teaching on grants, the audience was different. A funder also needs a reason to believe the proposed work is worth supporting."],
 sample:["Whose experience is missing?","If I ask current employees about fairness in hiring, I hear from the people who got a job. I cannot assume unsuccessful applicants would say the same thing. In research writing, I teach students to check who is in their sample before deciding whose experience they can describe."],
 hr:["Who decides what counts as merit?","A hiring panel has to decide which qualifications matter and how to judge them consistently. I teach personnel management as part of Managing Government Organizations. My research with colleagues asks how federal employees themselves view merit and inclusion at work."],
 perf:["If a program spent more, did it reach more people?","The same budget increase might pay for more appointments or simply cover higher costs. My dissertation tracks changes in program spending. Performance management, a topic I teach, asks what those dollars made possible. For that I would need to know who received the service and what changed for them."],
 ethics:["What should a researcher ask people to share?","A survey can tell us how it feels to approach a government office. Asking about that experience also creates responsibilities. In teaching research ethics, I ask students to consider what they need to know and what collecting that information could mean for the people who provide it."],
 review:["Which part of the question is still open?","In my research writing course, students used earlier studies to narrow their questions. The same process matters in my own work. If a model predicts financial distress in the United States, would the warning signs still help a board reading a Canadian charity’s accounts?"]
};

// Editorial text is keyed to the selected topics. Routes provide the evidence for each link.
const anchor={
 us:"I study how the mix of income a charity receives relates to the programs it can sustain.",
 fees:"I follow charities that rely on service fees and donations to see which experience sharp cuts in program spending.",
 ubi:"I track spending after a charity reports business activity outside its exempt purpose.",
 form:"I use Form 990 to follow where a charity’s money came from and how much it spent on programs.",
 spend:"A change in program expenses helps me measure both financial strain and growth.",
 measure:"I have to decide what I could observe before I can say that something changed.",
 write:"In research writing, I ask students what evidence would answer the question they chose.",
 survey:"I use surveys to learn how people describe decisions and encounters that administrative records rarely capture.",
 experiment:"Our survey experiment changes one part of a visit at a time so we can compare how people respond.",
 counter:"In our water bill study, a missing document gives us a way to study what residents expect from a public office.",
 access:"I study the time and effort it takes to learn a rule, supply documents and wait for an answer.",
 burden:"In our DACA research, we examine what changing rules require of applicants and people seeking renewal.",
 public:"I study how a manager’s decisions shape what staff can do for a resident.",
 merit:"Our federal workforce study asks how employees’ views of merit relate to their experience of inclusion.",
 equity:"In teaching social equity, I ask who has a fair chance to participate in a public process.",
 manage:"In Managing Government Organizations, I teach how decisions about budgets and staff affect public services.",
 finance:"I study how cities raise the money to pay for local services.",
 tax:"Our Texas study asks how cities adjusted property tax rates and revenues after the 2019 state limit.",
 panel:"I use city records to compare what Texas municipalities levy from one year to the next.",
 levy:"I follow the citywide levy to see how much a tax rate generates across the entire tax base.",
 ai:"I want to study when a public agency should give software permission to act on someone’s behalf.",
 oversight:"I ask who has enough information and authority to catch a mistake before an automated decision takes effect.",
 grants:"In my guest lecture on grant writing, I discussed how to check evidence in a proposal drafted with AI.",
 ca:"My coauthors and I tested whether a U.S. model of financial distress also worked for Canadian charities.",
 vul:"A charity’s accounts can offer an early warning, but I have to decide how large a loss should count.",
 rate:"My Charity Navigator research starts with which charities received a Culture and Community score.",
 expand:"I plan to ask Canadian charity leaders how they choose which new programs they can afford.",
 compare:"In comparing U.S. and Canadian charities, I check whether similar entries on a return describe the same activity.",
 guide:"Our water bill study asks whether written instructions help someone who needs to bring back a document.",
 late:"I study how people respond when a city keeps charging fees while they wait for a decision.",
 housing:"We follow records of homelessness services to study who contacts a second service system.",
 draft:"I teach students to show why the evidence in a proposal would answer their question.",
 sample:"In research writing, I ask whose experience the sample leaves out.",
 hr:"I teach how public managers decide what qualifications to look for and how to assess them fairly.",
 perf:"When I teach performance management, I ask what a program achieved with the money it spent.",
 ethics:"I teach the responsibility that comes with asking people to share information about themselves.",
 review:"I ask students to use earlier research to identify which part of a question is still open."
};
const pairs=[
 ['fees ubi','What does earned income mean for a charity’s programs?','My two essays ask different questions about earned income. One compares fees with donations and looks for financial strain. The other examines business activity outside a charity’s exempt purpose and tracks growth.','Both turn to the same line on Form 990. A sharp drop in program expenses can be a warning sign. A rise in the same expenses can measure growth, even if we still need to ask what changed for the people served.'],
 ['form write','How can an idea become a measure?','In my research writing course, I taught students to turn a concept into a measure. Form 990 gives an example. The same expense can help measure growth or flag a spending cut.','The choice depends on the question. To study financial strain, I look for a drop of at least 20 percent over three years. To study growth, I follow how expenses change from one year to the next.'],
 ['form fees','Where did the money come from?','Form 990 separates fees for services from donations. I use those entries to compare how charities fund their programs and to track changes in program spending. What interests me is whether charities that depend more on fees face a greater risk of large cuts.'],
 ['us fees','Who pays for a charity’s work?','A program can draw support from donors, from the people who use it, or from both. I study whether greater reliance on service fees is associated with a higher risk of a major decline in spending or net assets.'],
 ['spend vul','What would a cut in services look like in the accounts?','I studied whether a charity’s program expenses fell by at least 20 percent over three years. A charity can cut spending on services even when its assets remain stable. That is why I examine both the resources a charity holds and what it spends on its work.'],
 ['spend measure','Can the same number tell two different stories?',single.spend[1],'In teaching research design, I want students to be able to explain why the starting year, the time span and the size of the change belong in their definition.'],
 ['manage merit','Who gets a fair chance at a job?','A hiring decision brings together two topics I taught in public management, personnel practices and social equity. Our research asks how federal employees perceive merit and inclusion. Their answers let us compare how those two ideas coexist in the same workplace.'],
 ['grants access','Can an organization afford to apply?','A nonprofit may have the skills to deliver a service but little time for paperwork. In grant writing, the organization has to document its case. My research on administrative burden makes me wonder which capable applicants never submit a proposal. That is a question for future study.'],
 ['burden experiment','What happens when the instructions change?','The DACA project asks how changing rules affect applicants. A separate experiment lets us vary written guidance and fees independently in a public service encounter. I can isolate one part of a hypothetical visit in the experiment. Following DACA over time helps me see how obligations change as policy changes.'],
 ['ca vul','How large a loss should prompt a closer look?','Using returns from 22,713 Canadian charities, we examined two ways of defining a large loss. Changing the cutoff from 20 to 50 percent of net assets lowered the share flagged from 21.9 to 11.9 percent. The same board could reach a different decision about which charities to review simply by changing the threshold.'],
 ['tax finance','What does a rate cut mean for a city’s budget?','A tax rate tells you what a city charges per dollar of taxable value. The levy also depends on the size of the tax base. My Texas research follows both measures. In teaching public finance, that distinction helps explain why a lower rate can accompany a larger budget.'],
 ['tax panel','What changed after Texas limited property tax growth?','A rate tells you what the city charges per dollar of taxable value. A levy also depends on how large the tax base is. Our study follows both across 1,062 Texas cities from 2015 to 2024, on either side of the 2019 law.'],
 ['tax vul','What does a single number leave out?','A lower tax rate can accompany a larger citywide levy. A charity can lose assets while maintaining its programs. Both studies ask what a number can tell us. I compare the rate with the levy in Texas and examine both spending and assets for charities.'],
 ['tax ca','Which comparison changes the answer?','A city can cut a tax rate while its tax base grows. In our Canadian charity study, changing how much of a loss counted as a warning changed which organizations looked vulnerable. These are two ways I have had to think carefully about the comparison behind a number.'],
 ['tax manage','How would you explain a tax cut at a council meeting?','Imagine announcing a lower rate on the same night the city approves a larger levy. The explanation starts with the value of taxable property. I teach public finance in Managing Government Organizations, and I use this distinction in my research on how Texas cities responded to the 2019 law.'],
 ['measure write','What would you count as evidence?','In my research writing course, students chose a policy question and had to decide how they would recognize the answer. My own work gives me the same problem. A drop in spending might signal strain at a charity, or the end of a temporary program. What else would we need to know?'],
 ['counter write','What makes a question possible to answer?','In my research writing course, students worked out how to test a question of their own. My coauthors and I faced the same problem with public service. We gave the question a specific setting. A resident disputes a water bill and the clerk needs another document. What would make asking for help easier?'],
 ['counter burden','Which rule applies to me?','In our water bill study a clerk can clarify what to bring back. In our DACA research the rule itself may change between applications. These experiences have very different stakes. Both draw my attention to the work an applicant has to do before an agency can act.'],
 ['counter guide','What can a resident take home from the counter?','Suppose a clerk says you need another document. A written explanation might help you make the next trip count. My colleagues and I vary whether the clerk provides that explanation and ask how comfortable people expect to feel requesting a waiver.'],
 ['guide late','Is knowing the next step enough?','Imagine a clerk gives you clear instructions about a missing document. Does it matter if fees keep accumulating? Among respondents given written guidance, average anticipated comfort was 4.66 out of seven when fees paused and 3.55 when they continued.','In this comparison, everyone had the same information. What changed was the price of waiting.'],
 ['ai grants','Who is responsible for the words in a proposal?','In my guest lecture on grant writing, I discussed how to check evidence in an AI draft. A proposal writer can catch a mistake before submitting it. My proposed research asks how an agency could preserve that chance to intervene when software can act on its own.'],
 ['fees counter','Who experiences a fee as a cost?','A charity may depend on fees to keep a service running. A resident contesting a water bill may experience another fee as the cost of a delay. I examine the first question in financial records and the second through a survey experiment. Together they show why I care about who pays, as well as how much.'],
 ['fees tax','Who pays for a service?','A city can draw on property taxes. A charity may rely on fees from people who use its programs. My research asks what each source of revenue allows the provider to sustain. To know whether a change in city funding pushed a particular charity toward fees, I would need to link their records.'],
 ['us manage','How can a manager tell whether a program is holding up?','I can follow a charity’s expenses in its returns. In Managing Government Organizations, performance measurement raises a further question. Did the program reach more people or simply cost more to deliver? A manager needs evidence on both costs and services.'],
 ['fees write','How would you test a concern about funding?','A charity’s board might wonder whether charging for more services makes the organization vulnerable. I compare fee income with donations and look for large losses over time. In teaching research writing, I ask students to make that same move from a broad concern to a question the available evidence can answer.'],
 ['spend perf','If spending rose, what did the program accomplish?',single.perf[1]],
 ['measure tax','How would you recognize a change in a city’s taxing power?','I follow two numbers after the 2019 Texas law. One is the rate the council adopts. The other is the amount that rate generates across all taxable property. If they move in different directions, a conclusion about the rate alone could mislead someone interested in the city’s budget.']
];
const exactPairs=new Map(pairs.map(([ids,...story])=>[key(...ids.split(' ')),story]));

const clusters=[
 ['us fees ubi form spend ca vul rate expand compare','What can a charity sustain?','I start with what a charity needs to keep a program running. To interpret its accounts I have to separate the way it raises money from the changes in what it spends.'],
 ['tax finance panel levy','What does a city’s tax decision mean for its budget?','In Texas I follow both the tax rate a council votes on and the amount it levies. The value of taxable property helps explain how those numbers move together.'],
 ['counter access burden guide late housing','What does it take to get help?','A resident’s experience can change long before an agency makes its decision. My research asks what people have to learn, pay or do along the way.'],
 ['manage public merit hr equity perf','How can a manager judge whether a decision was fair?','When I teach public management, I ask what a decision looks like to the employees who carry it out and to the people who experience it.'],
 ['measure write survey experiment sample review draft ethics','What evidence would answer the question?','My research and teaching both require deciding what to observe, who to include and how far a conclusion can go.'],
 ['ai oversight grants','Who answers for a decision?','I am interested in when people can check a claim or intervene in a decision, particularly when an agency or a grant writer uses AI.']
];
const family=Object.fromEntries(clusters.flatMap(([s],j)=>s.split(' ').map(k=>[k,j])));
const between={
 '01':['How much money is available to sustain a service?','A city’s budget and a charity’s accounts both record what a provider can draw on. The source of that money matters when I ask which services the provider can keep offering.'],
 '02':['What does it cost to provide a service and to use it?','A provider can document what it spent. A person seeking help may also spend time gathering documents, finding the right office or coming back a second time. My research uses different evidence for those two perspectives.'],
 '03':['What can a manager learn from the accounts?','A financial return can point to a change worth investigating. A manager also needs to know what changed for the people doing the work and the people using the service.'],
 '04':['What does the evidence let us say about a charity?','A charity’s return records financial decisions in considerable detail. Deciding what those records can tell us about a program is the research design problem I bring to my teaching.'],
 '05':['What evidence should a funder trust?','When an organization makes a case for funding, a reader should be able to check the claim against the accounts. That question of who checks the evidence links my interest in charity finance to oversight.'],
 '12':['Whose side of a city’s accounts are we reading?','Public finance lets me ask how a city pays for a service. Studying access means asking what residents have to do to receive it. The city and the resident can experience the same policy very differently.'],
 '13':['What can a city manager promise to deliver?','Teaching public management brings me back to the decisions behind the budget. A city needs revenue for a service, and it needs people and procedures that can deliver it.'],
 '14':['What would count as a change in city finances?','A good research question identifies whose experience is being measured. In my Texas work, citywide figures and a single household’s tax bill call for different evidence.'],
 '15':['Who can explain a public decision?','A resident should be able to ask how an agency reached a decision. Tax records offer one example of a calculation a manager can explain. My interest in AI raises the same question about decisions made with software.'],
 '23':['Who decides how a rule feels in practice?','A manager chooses the procedure. The person at the counter learns how many steps it requires. I want to understand what the same rule looks like from each position.'],
 '24':['What would tell us that someone could get help?','Someone’s account of an encounter and a record of a visit answer different questions. My work on access makes that choice of evidence especially important.'],
 '25':['Where can someone turn when a decision goes wrong?','People need a way to question a decision. My interest in oversight starts with how someone inside the organization could recognize an error and act on it.'],
 '34':['How would we know whether a management decision worked?','Managers make choices about staff and services. Research design asks whose experience we would need to observe to judge the consequences of those choices.'],
 '35':['What responsibility stays with a manager?','Even when a task is delegated, a manager must decide who can review the work and how a mistake can be corrected.'],
 '45':['How could a reader check the claim?','Teaching someone to justify a claim with evidence raises a practical question about oversight. Who has checked the source, and can another person retrace the reasoning?']
};
const combinations=[
 ['us fees ubi form spend measure vul','fees ubi','How does a charity’s income relate to its programs?',pairs[0][2],pairs[0][3]],
 ['us form write spend fees measure perf draft','write form','How do you turn an idea into a measure?',pairs[1][2],pairs[1][3]],
 ['us fees ubi form spend measure vul perf','spend measure','Can the same expense mean growth and financial strain?',single.spend[1],single.measure[2]],
 ['tax panel levy finance measure manage public','tax','What would you tell the city council?','A council lowers its rate by 10 percent while the tax base grows by 15 percent. The city can levy 3.5 percent more. This example is why I follow rates and levies together when I study the 2019 Texas tax limit.','A city manager explaining the budget can use both numbers. Answering a homeowner who asks what happened to their own bill takes one more piece of information, the taxable value of their home.'],
 ['guide late access counter experiment survey write measure','guide late','What does a written instruction solve?',pairs.find(p=>p[0]==='guide late')[2],'This is the value of varying one part of a survey at a time. We can compare people who received the same guidance but faced a different cost of waiting.'],
 ['counter access guide late burden survey experiment housing','burden counter','What does an applicant need to know?',pairs.find(p=>p[0]==='counter burden')[2]],
 ['ca compare vul us form rate measure','ca vul','Who gets flagged for review?',pairs.find(p=>p[0]==='ca vul')[2]],
 ['merit hr equity public manage sample survey','merit','Who has a fair chance at a job?',single.equity[1],'My colleagues and I ask federal employees about merit and inclusion in their own agencies. Their answers tell us how the people who got jobs see the process. Applicants who were never hired could offer another perspective.'],
 ['grants ai oversight ethics draft write','oversight','Who checks the evidence?',pairs.find(p=>p[0]==='ai grants')[2]]
];
function explain(f){
 if(!f)return opening;
 let keys=f.keys;
 if(keys.length===1)return single[keys[0]];
 if(keys.length===2){
  let [a,b]=keys,pair=exactPairs.get(key(a,b));if(pair)return pair;
  const own=cross.find(([l,r])=>key(l,r)===key(a,b));if(own)return own.slice(2);
  if(edge(a,b))return [single[a][0],edge(a,b)[2],anchor[b]];
  const x=family[a],y=family[b],theme=x===y?clusters[x].slice(1):between[[x,y].sort().join('')];
  return [theme[0],theme[1],anchor[a]+' '+anchor[b]]
 }
 let item=combinations.find(([pool,must])=>keys.every(k=>pool.split(' ').includes(k))&&must.split(' ').every(k=>keys.includes(k)));
 if(item)return item.slice(2);
 const families=[...new Set(keys.map(k=>family[k]))].sort();
 if(families.length<3){
  let [a,b]=families,theme=families.length===1?clusters[a].slice(1):between[families.join('')];
  return [theme[0],theme[1],anchor[keys[0]]+' '+anchor[families.length===2?keys.find(k=>family[k]!==family[keys[0]]):keys.at(-1)]]
 }
 const lead=families.includes(0)&&families.includes(2)?['Who pays for a service, and what does it take to use it?','I can follow money through an organization’s accounts. To find out what a person has to do to get help, I have to look at a different part of the same service.']:
 families.includes(1)&&families.includes(2)?['What does a city’s decision mean for a resident?','A council decides how to raise money. A department decides how to use it. I want to know where those choices become visible to a resident.']:
 families.includes(3)&&families.includes(4)?['How would a manager know a policy was working?','In my teaching, I ask what evidence would make someone reconsider a decision. My research gives me several ways to approach that question.']:
 families.includes(5)?['Who is responsible for checking the evidence?','I want to know what someone would need to see to question a decision, whether that decision was made by a person or delegated to software.']:
 ['What would tell us that a service is working?','Following the money is one place to start. I also ask what we need to observe before we can judge what a service achieved.'];
 const excerpts=families.map(ix=>anchor[keys.find(k=>family[k]===ix)]);
 return [...lead,...Array.from({length:Math.ceil(excerpts.length/2)},(_,i)=>excerpts.slice(2*i,2*i+2).join(' '))]
}
function explainFocus(m){
 const story=explain(m);
 if(m){m.heading=story[0];m.copy=story.slice(1).join(' ');m.walk=false}
 return story
}

const linkStories={
 'us ubi':['Can a business help a charity do more of its work?','Imagine a charity earns money from an activity outside its mission. Its accounts may grow, but the people who rely on its programs care about what happens to those programs. I follow changes in both total spending and program spending to see how those two measures of growth compare.'],
 'us form':['How do charities pay for their work?','When I open a charity’s Form 990, I start with the sources of its income. What share comes from people paying for a service? What share comes from contributions? I follow those charities over time to see how their funding relates to the programs they sustain.'],
 'us spend':['What happened to the money a charity raised?','A rise in revenue sounds encouraging. Yet a charity may have used that money to rebuild reserves after a difficult year. I follow spending on programs alongside the sources of income to see how the work itself changed.'],
 'fees spend':['How do charities pay for a program when demand changes?','Some charities receive donations to support a program. Others rely on people paying to use it. I measure that reliance first, then follow each charity for three years to see whether its program expenses fall by at least a fifth.'],
 'ubi spend':['Does a larger organization spend more on its programs?','Running a business outside a charity’s mission can add costs of its own. I follow total expenses and program expenses separately after a charity reports that activity. That distinction helps me ask which part of the organization grew.'],
 'ubi form':['How can I tell which charities run a business?','A charity charging for a service related to its mission is different from one earning income from an unrelated business. Form 990 asks whether gross income from unrelated activities reached $1,000. I use that question to identify charities and follow what they spend in later years.'],
 'form measure':['What would a single year of accounts miss?','Two charities might report the same program expenses this year. One has just expanded, the other has cut back. I link annual returns so I can compare each charity with its own earlier spending. The year I start from matters as much as the figure I read.'],
 'measure experiment':['What could we learn from an imagined visit?','When my colleagues and I designed the water bill experiment, we had to decide what a respondent could tell us. We asked how comfortable someone expected to feel requesting a waiver. To see whether that person went back, we would need to observe an actual visit.'],
 'write experiment':['Can a reader tell which part of the visit changed?','Experimental design is also a writing problem. In our water bill study, we needed two versions of the encounter to differ in just the detail we wanted to test. I teach that kind of precision when students turn a policy question into a research design.'],
 'write review':['What is left to ask?','In my research writing course, I ask students to use prior studies to narrow their question. One example from my own work is a model of financial distress developed for U.S. charities. Would it identify the same warning signs in a different country?'],
 'write sample':['Whose experience does the paper describe?','In research writing I ask students to compare the people in their question with the people in their data. A survey of current employees might tell us about hiring from the inside. The applicants who never got a job may have a different story.'],
 'write ethics':['What would taking part in the study involve?','A reader needs to understand why a survey question matters. A participant also deserves to know what they are being asked to share. I teach research ethics alongside research design because the choice of evidence can place a burden on the people providing it.'],
 'write draft':['What would convince you that a study is worth doing?','In our proposal workshop, students had to explain how they would answer the question they chose. I find the same test useful in my own writing. If I want to know why a director started a program, a tax return may show when spending rose, but an interview can tell me about the decision.'],
 'sample survey':['Whose answers go into an average?','In our water bill study, 544 people were eligible and 506 rated how comfortable they expected to feel. I teach sampling in research writing because it is easy to move from describing those who answered to making a claim about everyone who might visit a city office.'],
 'sample experiment':['Who else might have the same experience?','Changing one detail in an experiment helps me ask what difference it made for the people who took part. Whether a different group of residents would respond the same way depends in part on who was invited and who answered. These are separate decisions in research design.'],
 'survey experiment':['How do you turn a survey into an experiment?','Ask people the same question, but change one detail of the visit they picture first. In our study, one resident receives written instructions and another does not. Holding the fee rule constant lets us compare how the two groups expect to feel.'],
 'counter survey':['Would you feel comfortable asking the city for help?','In our survey, we asked people to picture disputing a late fee on a water bill. The 506 people who rated their expected comfort tell us something a payment record cannot. How does it feel to approach the agency in the first place?'],
 'counter experiment':['What part of the encounter matters?','The clerk can give a resident written guidance while the city keeps adding fees. We varied those two features separately in a survey. That lets us ask what happens when the instructions change but the cost of waiting stays the same.'],
 'counter access':['What does a missing document cost?','At a city office it can mean another trip. It can also mean more time figuring out the rule and another charge on the bill. My research on administrative burden asks why a procedure that looks simple to an agency can take considerable work for a resident.'],
 'access burden':['Who has to learn a new rule?','A change in DACA policy can leave people asking whether the same rule applies to a first application and a renewal. I study administrative burden because learning what the government now requires can be work in itself, even before someone fills out a form.'],
 'access public':['Which parts of a procedure can a manager change?','An office may have little discretion over who qualifies for help. It can still decide how to explain a requirement or what to do when a document is missing. I study those details because they influence how much work a resident has to do.'],
 'counter public':['How does a management decision reach the counter?','A resident sees the clerk who explains a rule. A manager may have decided what that clerk can offer in writing and what happens to charges during a review. Our water bill research separates those decisions so we can ask how each shapes the encounter.'],
 'public merit':['How would employees describe a fair promotion?','Managers establish hiring and promotion procedures, but employees have to decide whether they trust them. In our research on the federal workforce, we ask how employees’ views of merit relate to what they report about inclusion at work.'],
 'merit equity':['Can an agency value both merit and inclusion?','In teaching social equity, I ask who has a fair chance to compete for a position. My coauthors and I examine a related question from inside federal agencies. Do employees who describe a more inclusive workplace also see personnel decisions as more merit based?'],
 'equity manage':['Who gets a chance to take part?','A public meeting can be open to everyone and still be hard to attend for someone working the evening shift. In Managing Government Organizations, I teach social equity as a question about the choices managers make when they design a service or a procedure.'],
 'public equity':['When is the same procedure a fair one?','An office can ask every resident for the same document. Someone who knows the procedure may bring it on the first trip, while someone else has to come back. This is where my interest in public management meets the question of who bears the cost of a rule.'],
 'manage hr':['Which qualifications should count?','Hiring decisions are one place where leadership becomes tangible. In Managing Government Organizations, I teach how public agencies manage people. My research asks how the people working in those agencies perceive the fairness of the decisions managers make.'],
 'hr equity':['Same questions, same opportunity?',single.equity[1]],
 'manage perf':['What does a bigger budget buy?',single.perf[1]],
 'public manage':['What can a manager decide?','In Managing Government Organizations, I taught students about budgets, leadership, personnel and equity. The same choices shape my research questions. When someone asks a public office for help, which parts of the experience could a manager improve?'],
 'finance manage':['How will a city pay for the service next year?','Approving a program commits a manager to funding people and supplies over time. In teaching public finance, I ask where the revenue will come from. My work on Texas property taxes examines one of the limits cities face in raising that money.'],
 'public finance':['Who decides what a city can afford?','A council can approve a service only to face a different revenue picture the following year. I study how state rules shape the money cities can raise and teach how managers make decisions about the services that money supports.'],
 'panel measure':['Which part of a property tax record answers the question?','A rate tells me what the city charges per dollar of taxable value. A levy tells me what it charges across the whole city. I use both because a lower rate can coincide with a larger levy when the value of taxable property rises.'],
 'public ai':['When should a public manager intervene?','Software that drafts an answer for an employee leaves time for review. Software that sends the answer directly to a resident changes who can catch an error. My proposed research asks how managers decide what to delegate and when a person has to approve an action.'],
 'ai oversight':['When does advice become a decision?', 'Imagine a resident disputing a water bill. Software can draft a reply for a clerk to check. If it sends the reply and closes the case, the resident may have to start an appeal. Who can reopen the case, and can they do it before the next fee is due?', 'My research on public service encounters asks what happens when fees keep accumulating while someone waits for help. At the lab, I plan to examine how agencies can give staff the authority and time to intervene when AI is involved.'],
 'oversight grants':['Could you trace this claim to its source?',single.grants[1]],
 'draft grants':['What does the person reading a proposal need to know?',single.draft[1]],
 'oversight ethics':['Who is responsible for checking a claim?','A writer using AI can pass along a mistake about the people a proposal describes. In teaching research ethics and discussing AI in grant writing, I return to who has checked the evidence and who could be affected if the claim is wrong.'],
 'fees measure':['How would we know a charity was under strain?','I compare revenue from services with private donations, then follow the charity’s expenses over three years. A cut of at least 20 percent in program spending is one warning sign. Following net assets as well helps me see a different way a charity might absorb a loss.'],
 'ubi measure':['Which part of the charity grew?','If an unrelated business expands, total expenses may rise with it. To see whether spending on the charitable work also grew, I follow program expenses separately. My second dissertation study uses both measures year by year.'],
 'fees vul':['Do service fees make a charity more vulnerable?',single.fees[1]],
 'vul measure':['Which charities would you flag for review?',single.vul[1]],
 'ca rate':['Which charities enter the comparison?','In our Canadian study the threshold for a financial loss determines which charities are flagged. In my work on Charity Navigator, I ask which organizations received a score at all. Both decisions shape what we can say about the charities we see.'],
 'rate sample':['Who is missing from a ratings comparison?',single.rate[1]],
 'ca expand':['Why did a charity start a new program?','Our work with Canadian charity returns shows what happened to the accounts. I would also like to ask directors what convinced them that a new program was affordable. An interview can reveal what they expected to happen when they made the decision.'],
 'compare ca':['Do warning signs travel across borders?',single.ca[1]],
 'compare fees':['What counts as fee income in each country?',single.compare[1]],
 'expand compare':['How do charity leaders decide what they can afford?',single.expand[1],'Comparing that decision across countries would also require checking how each system records the income directors expect to use.'],
 'access housing':['What does a second contact with a service tell us?',single.housing[1]],
 'counter late':['What happens to the fee during the review?',single.late[1]],
 'levy panel':['Where does the levy come from?','The levy depends on the adopted rate and the value of property subject to tax. I compare records across years to see how both changed. A resident asking what happened to a particular bill would need information about that property as well.'],
 'tax levy':['Can a city cut its rate and still levy more?',single.levy[1]],
 'levy finance':['How much revenue should a manager expect?','A city’s levy records the property taxes it charges. The amount it actually collects can differ. I study the levy to understand taxing decisions and teach why a manager preparing a budget also needs to consider collections.'],
 'merit survey':['Whose judgment of merit are we measuring?','A personnel manual describes the procedure. A survey can tell us whether employees believe the agency follows it. Our federal workforce study uses responses across 81 agencies to examine perceptions of merit, diversity and inclusion together.'],
 'hr merit':['What does merit look like from inside an agency?',single.hr[1]],
 'guide access':['Which part of the burden can instructions relieve?','A written list may spare someone another trip to learn what was missing. It cannot stop a fee from growing. Our water bill experiment separates those two parts of the experience, the effort of working out what to do and the price of waiting.'],
 'ca us':['What would a U.S. model tell a Canadian charity’s board?',single.ca[1]],
 'form rate':['What is missing when a charity has no score?','Form 990 can still tell me how the charity raised and spent money. A comparison based only on ratings would leave that organization out. I ask which charities receive a Culture and Community score before interpreting how the scores differ.'],
 'counter housing':['What can we tell about getting help?','In the water bill study, I can ask how people expect to feel when approaching a city employee. In research on homelessness services, records show later contact with another system. The first captures expectations, the second records contact. Learning whether a need was met would require another question.']
};
for(let [ids,s] of Object.entries(linkStories))exactPairs.set(key(...ids.split(' ')),s);

const $=id=>shadow.getElementById(id), C=$('sky'),field=$('field'),ctx=C.getContext('2d'),B=$('space'),bg=B.getContext('2d',{alpha:false}),box=$('panel'),pop=$('popover'),dlg=$('sheet');
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[k]+'</svg>';
for(const i of shadow.querySelectorAll('[data-icon]'))i.innerHTML=icon(i.dataset.icon);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const clamp=(x,a=0,b=1)=>bound(x,a,b),TAU=Math.PI*2,dist=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y),mix=(a,b,t)=>a+(b-a)*t;
function seed(a){return ()=>((a=Math.imul(1664525,a)+1013904223>>>0)/4294967296)}
const rng=seed(5807),pick=a=>a[Math.floor(Math.random()*a.length)],inks=['#c4d7ed','#dfc8a0','#bcb5ce'],glows=['156,186,219','203,180,136','168,160,192'];
const smallMotion=matchMedia('(prefers-reduced-motion: reduce)');
const leaders=groups.map(g=>g.slice().sort((a,b)=>weighted[b]-weighted[a])[0]);
const subjects=new Set(['finance','public','us','tax','experiment','survey','equity','ai','vul']);
const hub=k=>leaders.includes(k)?3:subjects.has(k)||weighted[k]>=5?2:weighted[k]>=3.4?1:0;
const presets=['Orbital','Gravity','Free space'],configs=[
 {pull:1.44,push:.88,mouse:.58,speed:.6,loose:.18,drag:.78,damp:.8},
 {pull:1,push:1,mouse:1,speed:1,loose:.61,drag:1,damp:.845},
 {pull:.47,push:1.2,mouse:1.65,speed:1.35,loose:.91,drag:1.22,damp:.894}];
const state={design:0,mode:'browse',picks:[],focus:null,quiet:false,frozen:smallMotion.matches,soft:false,sound:false,view:'',ink:[],note:false,random:false};
let W=0,H=0,px=1,air=0,dt=0,life=0,rect,plan,earth,moon,sat,hover='',cursor={x:-2000,y:-2000},drag=null,gesture=null,tool='',auto=null,lastAct=0,init=false,dirty=true,shownAt=0,layoutAge=0,lastScene=0;
const cam={x:0,y:0,z:1,u:0,v:0,t:1},waves=[],pulses=[],touches=new Map(),blank=()=>({x:-2000,y:-2000});
let pts=IDs.map((id,i)=>{
 let el=document.createElement('button');el.type='button';el.className='star';el.setAttribute('aria-label',name(id));el.dataset.id=id;
 $('targets').append(el);
 return {id,i,el,t:kind(id),rank:hub(id),x:0,y:0,hx:0,hy:0,ox:0,oy:0,vx:0,vy:0,pin:false,r:1.72+Math.sqrt(weighted[id])*.72+hub(id)*.48,phase:rng()*TAU}
});
const nodes=Object.fromEntries(pts.map(n=>[n.id,n]));
const neighbors=k=>adj[k].slice().sort((a,b)=>edge(k,b)[4]-edge(k,a)[4]||weighted[b]-weighted[a]);
// Weight first, then shared neighbors. A local distance tie-breaker keeps the trunk legible.
const links=E.map(([a,b,text,why,w])=>{
 let same=community[a]===community[b],common=adj[a].filter(i=>adj[b].includes(i)).length;
 let len=Math.hypot(...coords[0][a].map((v,i)=>v-coords[0][b][i]));
 return {a:nodes[a],b:nodes[b],id:key(a,b),w,same,text,why,score:w+(same?.25:0)+.085*common-.65*len,main:false};
});
const byLink=new Map(links.map(l=>[l.id,l]));
const parents=Object.fromEntries(IDs.map(k=>[k,k]));
const rootOf=k=>parents[k]===k?k:parents[k]=rootOf(parents[k]);
for(const e of links.slice().sort((l,r)=>r.score-l.score)){
 let a=rootOf(e.a.id),b=rootOf(e.b.id);
 if(a!==b){parents[a]=b;e.main=true}
}
const edgeIDs=(a,b)=>byLink.get(key(a,b));
const marks=()=>new Set(state.picks);
function shape(ids){
 let con=picker(ids);
 if(ids.length===1){con.bridges=neighbors(ids[0]);con.used=con.bridges.map(b=>[ids[0],b])}
 con.visible=new Set([...ids,...con.bridges]);con.bright=new Set(con.used.map(([a,b])=>key(a,b)));
 if(ids.length>2)for(let l of links)if(ids.includes(l.a.id)&&ids.includes(l.b.id))con.bright.add(l.id);
 con.common=ids.length===2?adj[ids[0]].filter(k=>adj[ids[1]].includes(k)):[];
 con.context=new Set(con.used.length===1&&ids.length===2?con.common:[]);
 for(let k of con.context)con.visible.add(k);
 return con
}
function toWorld(p){return {x:(p.x-W/2-cam.x)/cam.z+W/2,y:(p.y-H/2-cam.y)/cam.z+H/2}}
function screen(p){return {x:(p.x-W/2)*cam.z+W/2+cam.x,y:(p.y-H/2)*cam.z+H/2+cam.y}}
function activity(){if(auto)pulses.length=0;auto=null;lastAct=performance.now();dirty=true}
function announce(s){$('status').textContent=s}
let toastTimer;
function toast(msg){let el=$('toast');el.textContent=msg;el.hidden=false;announce(msg);clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,1750)}
function wave(p,power=1){if(!state.frozen)waves.push({x:p.x,y:p.y,time:air,k:power})}
function spark(a,b,delay=0,duration=.82,alpha=1){
 if(state.frozen||!edge(a,b))return;
 pulses.push({a,b,start:air+delay,duration,alpha})
}
function spread(id,chain=false,amp=1){
 const seen=new Set([id]);let front=[id];
 for(let i=0;i<(chain?3:1);i++){
 let next=[];
 for(let a of front){for(let [j,b] of neighbors(a).entries())if(!seen.has(b)){
 seen.add(b);next.push(b);spark(a,b,i*.87+j*.064,.74+i*.12,amp*(1-i*.22))}}
 front=next}
}
let oldPair='',randomBook=[];
function randomPair(){
 if(!randomBook.length){
  const pairs=[],used=new Set();
  function add(a,b,s){if(used.has(key(a,b)))return;used.add(key(a,b));pairs.push({a,b,s:Math.random()+s})}
  for(let [a,b] of cross)add(a,b,.66);
  for(let [a,b] of E)add(a,b,community[a]!==community[b]?.6:kind(a)!==kind(b)?.29:.03);
  for(let a of IDs)for(let b of IDs)if(a!==b&&kind(a)!==kind(b)&&community[a]!==community[b]&&trail(a,b).length===3&&perspective([a,b]))add(a,b,.18);
  randomBook=pairs.sort((a,b)=>a.s-b.s)
 }
 let r=randomBook.pop();if(key(r.a,r.b)===oldPair&&randomBook.length){randomBook.unshift(r);r=randomBook.pop()}
 oldPair=key(r.a,r.b);return [r.a,r.b]
}

function bounds(){
 const narrow=W<700&&H>W,short=H<=510&&W>H;
 let top=state.quiet?22:short?57:W<=760?83:Math.max(95,$('mast').getBoundingClientRect().bottom-field.getBoundingClientRect().top+18);
 let bottom=state.quiet?28:Math.max(60,H-$('foot').getBoundingClientRect().top+field.getBoundingClientRect().top+18);
 const L=clamp(W*(narrow?.064:.056),23,135),span=Math.max(135,H-top-bottom);
 return {left:L,right:W-L,top,bottom:top+span,span,width:W-2*L,narrow,short}
}
function locate(){
 rect=bounds();let {left,top,span,width,narrow,short}=rect;
 const r=clamp(Math.min(H*.058,W*.038),narrow?17:21,63);
 earth={x:Math.max(r*1.8+10,W*(narrow?.119:.128)),y:top+r*(narrow?1.14:1.21)+3,r};
 moon={x:W*(narrow?.9:.893),y:top+r*(narrow?.85:.87),r:r*.39};
 for(let [k,p] of [['earth',earth],['moon',moon]]){
  let el=$(k),w=Math.max(34,p.r*2);
  Object.assign(el.style,{left:p.x+'px',top:p.y+'px',width:w+'px',height:w+'px'})
 }
 let source=coords[narrow?1:W/H>1.32?0:2];
 let pinch=clamp(1-(W-1380)/6500,.82,1);
 for(let n of pts){
  let [x,y]=source[n.id];
  let xx=left+width*(.5+(x-.5)*pinch),yy=top+span*(.052+.89*y);
  if(narrow){xx=left+width*(.02+.96*x);yy=top+span*(.046+.91*y)}
  if(!narrow&&x<.28&&y<.45)yy+=Math.max(0,1-x*2)*span*.065;
  if(!narrow&&x>.71&&y<.44)yy+=span*.042;
  n.ox=xx;n.oy=yy
 }
 for(let l of links){
  let z=Math.min(Math.sqrt(width*span/37),span*.31);
  const dd=Math.hypot(l.a.ox-l.b.ox,l.a.oy-l.b.oy);
  l.rest=clamp(.58*dd+.42*z*(l.same?.87:1.18)/Math.pow(l.w,.34),z*.55,z*2.35)
 }
}
function settle(reset=true){
 for(let n of pts){
  n.vx=n.vy=0;n.pin=false;n.adjusted=false;
  if(reset){n.hx=n.x=n.ox;n.hy=n.y=n.oy}
 }
 for(let i=0;i<85;i++)step(1,true);
 for(let n of pts){n.vx=n.vy=0;n.baseX=n.x;n.baseY=n.y;n.dir=null}
 dirty=true;layoutAge=0
}
function resize(){
 const w=field.clientWidth,h=field.clientHeight,d=Math.min(window.devicePixelRatio||1,2,Math.max(1,Math.sqrt(2400000/Math.max(1,w*h))));
 if(w===W&&h===H&&px===d&&init)return;
 let old=rect,swap=W&&((W<700&&H>W)!==(w<700&&h>w));
 W=w;H=h;px=d;
 for(let cvs of [B,C]){cvs.width=Math.round(W*px);cvs.height=Math.round(H*px)}
 ctx.setTransform(px,0,0,px,0,0);
 bg.setTransform(px,0,0,px,0,0);
 locate();if(!old){settle()}else{
  for(let n of pts){
   let x=(n.x-old.left)/old.width,y=(n.y-old.top)/old.span;
   n.x=swap&&!n.pin?n.ox:rect.left+x*rect.width;n.y=swap&&!n.pin?n.oy:rect.top+y*rect.span;
   n.hx=n.x;n.hy=n.y;n.vx=n.vy=0;n.dir=null
  }
 }
 init=true;skyfield();fit(true);dirty=true;layoutAge=0;
 if(state.focus)frameSelection(true);else if(state.mode!=='browse')pickView()
}
function fit(snap=false){
 cam.u=cam.v=0;cam.t=1;if(snap||state.frozen){cam.x=cam.y=0;cam.z=1}dirty=true
}
function pickView(){
 let low=rect.bottom-(rect.narrow?92:77),z=clamp((low-rect.top)/rect.span,.61,1);
 cam.x=cam.u=0;cam.y=cam.v=rect.top-H/2+(H/2-rect.top)*z;cam.t=cam.z=z;dirty=true
}
function jumpCamera(){
 if(state.frozen||smallMotion.matches){cam.z=cam.t;cam.x=cam.u;cam.y=cam.v}
 dirty=true
}
function zoomAt(z,p={x:W*.5,y:H*.5}){
 let a=toWorld(p);cam.t=clamp(z,.6,3.7);
 cam.u=p.x-W/2-(a.x-W/2)*cam.t;cam.v=p.y-H/2-(a.y-H/2)*cam.t;
 if(Math.abs(cam.t-1)<.04&&!state.focus)fit();jumpCamera()
}
function frameSelection(snap=false){
 const m=state.focus;if(!m)return;
 if(state.quiet||m.visible.size>18){fit(snap);return}
 const pts=[...m.visible].map(k=>nodes[k]);
 let x0=Math.min(...pts.map(n=>n.x)),x1=Math.max(...pts.map(n=>n.x)),y0=Math.min(...pts.map(n=>n.y)),y1=Math.max(...pts.map(n=>n.y));
 let lower=box.hidden?rect.bottom:Math.min(rect.bottom,box.getBoundingClientRect().top-field.getBoundingClientRect().top-25);
 let avail=Math.max(90,lower-rect.top),z=clamp(Math.min((W-2*clamp(W*.098,54,160))/Math.max(45,x1-x0),(.84*avail)/Math.max(45,y1-y0)),.65,m.visible.size<=3?(rect.narrow?2.45:2.55):rect.narrow?1.68:2.05);
 cam.u=(W/2-(x1+x0)/2)*z;cam.v=rect.top+avail/2-H/2+(H/2-(y1+y0)/2)*z;cam.t=z;
 if(snap){cam.x=cam.u;cam.y=cam.v;cam.z=z}jumpCamera()
}
function step(r,pre=false){
 const cfg=configs[state.design],hold=drag?.kind==='move'&&drag.moved?drag.n:null;
 const unit=clamp(Math.sqrt(rect.width*rect.span/pts.length),52,242),gap=clamp(unit*.37,27,85);
 const m=toWorld(cursor),base=!pre&&!state.focus&&state.mode==='browse'&&!gesture;
 for(let n of pts){
  let ax=0,ay=0;
  if(base){
   let dx=n.x-m.x,dy=n.y-m.y,d=Math.hypot(dx,dy)||.01;
   let f=(n.id===hover?0:Math.exp(-d*d/(unit*unit*.79))*.41*(d<unit*.49?1:-.48))*cfg.mouse*(hold?.52:1);
   ax+=f*(dx-dy*.28)/d;ay+=f*(dy+dx*.28)/d;
   let a=n.phase,t=air*cfg.speed;
   ax+=.05*cfg.speed*(Math.cos(a+t*.7)+.43*Math.cos(a*3+t*1.1));
   ay+=.046*cfg.speed*(Math.sin(2*a+t*.77)+.42*Math.cos(a+t*.39));
   for(let p of waves){let dx=n.x-p.x,dy=n.y-p.y,d=Math.hypot(dx,dy)||1,F=Math.exp(-(((d-(air-p.time)*429)/43)**2))*.99*p.k/(1+d*.0018);ax+=dx*F/d;ay+=dy*F/d}
  }
  let pull=pre?.026:.009*cfg.pull,mem=pre?0:n.adjusted?Math.min(1,cfg.loose+.26):cfg.loose;
  let baseX=mix(n.ox,n.hx,mem),baseY=mix(n.oy,n.hy,mem);
  ax+=pull*(baseX-n.x);ay+=pull*(baseY-n.y);
  n.ax=ax;n.ay=ay
 }
 for(let i=0;i<pts.length;i++){
  let a=pts[i];
  for(let j=i+1;j<pts.length;j++){
    let b=pts[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||.01;
    if(d>unit*2.15)continue;
    let mind=gap*(1+(a.rank+b.rank)*.035);
    let f=(clamp(.052*unit*unit/(d*d),0,.77)*cfg.push+Math.max(0,mind-d)*.076)/d;
    a.ax-=dx*f;a.ay-=dy*f;b.ax+=dx*f;b.ay+=dy*f
  }
 }
 for(let l of links){
  let {a,b,w}=l,dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||.1;
  const pulling=a===hold||b===hold;
  const f=(d-l.rest)/d*(pulling?.014*cfg.drag:(l.main?.0036:.00175)*cfg.pull)*w*(l.same?1:.68);
  a.ax+=dx*f;a.ay+=dy*f;b.ax-=dx*f;b.ay-=dy*f
 }
 for(let n of pts){
  if(n.pin||n===hold||hold&&(hover===n.id||Math.hypot(n.sx-cursor.x,n.sy-cursor.y)<30)){n.vx=n.vy=0;continue}
  for(let p of [earth,moon]){
   let dx=n.x-p.x,dy=n.y-p.y,d=Math.hypot(dx,dy)||1;
   let f=Math.max(0,p.r*(p===earth?1.84:1.2)+(p===earth?19:15)-d)*.087/d;
   n.ax+=f*dx;n.ay+=f*dy
  }
  let damp=Math.pow(pre?.76:cfg.damp,r);
  n.vx=(n.vx+clamp(n.ax,-8,8)*r)*damp;n.vy=(n.vy+clamp(n.ay,-8,8)*r)*damp;
  n.x=clamp(n.x+n.vx*r,rect.left*.65, W-rect.left*.65);
  n.y=clamp(n.y+n.vy*r,rect.top+6,rect.bottom-6);
 }
}
function commit(n){
 for(let a of pts){
  let strength=n===a?1:adj[n.id].includes(a.id)?.88:.37;
  if(a.pin&&a!==n)continue;
  a.adjusted=a===n||strength>.8||a.adjusted;a.hx=mix(a.hx,a.x,strength);a.hy=mix(a.hy,a.y,strength)
 }
 n.vx=n.vy=0;dirty=true
}
function shuffle(){
 unselect();const free=pts.filter(n=>!n.pin);
 if(!free.length){toast('Unpin a star to shuffle the sky');return}
 let angle=Math.random()*TAU,div=groups.length;
 for(let [i,g] of groups.entries()){
  let theta=angle+TAU*i/div;
  for(let id of g){let n=nodes[id];if(n.pin)continue;
   let phi=Math.random()*TAU,j=.07+Math.random()*.16;
   n.adjusted=true;n.hx=W/2+rect.width*(.26*Math.cos(theta)+Math.cos(phi)*j);
   n.hy=rect.top+rect.span*(.5+.29*Math.sin(theta)+Math.sin(phi)*j);
   n.vx=n.vy=0;
   if(state.frozen){n.x=n.hx;n.y=n.hy}
  }
 }
 if(state.frozen)for(let i=0;i<60;i++)step(1);
 dirty=true;announce('Shuffled the layout. All research links are unchanged.')
}

const canvas=(w,h)=>{const a=document.createElement('canvas');a.width=w;a.height=h;return a};
const dust=[],flares=[],ambient=[],comets=[],rt=seed(9376),table=new Float32Array(65536).map(()=>rt());
let skyBack,landPixels,globeFrame=canvas(200,200),moonFrame=canvas(132,132),lastTurn=-100,turn=0,gaze={x:0,y:0},planetMesh=[],orbitCanvas,meteorAt=4.8;
function noise(x,y){
 const u=Math.floor(x),v=Math.floor(y),i=u+256*v;let a=x-u,b=y-v;a=a*a*(3-2*a);b=b*b*(3-2*b);
 return mix(mix(table[i&65535],table[(i+1)&65535],a),mix(table[(i+256)&65535],table[(i+257)&65535],a),b)
}
function fb(x,y,count=5){
 let a=.52,v=0;for(let j=0;j<count;j++){v+=noise(x,y)*a;let m=1.67*x+1.24*y;y=1.67*y-1.24*x+73;x=m+3.5;a*=.52}return v
}
function halo(c,x,y,r,col,v){
 if(v<=0||r<=0)return;
 let g=c.createRadialGradient(x,y,0,x,y,r);
 g.addColorStop(0,'rgba('+col+','+v+')');g.addColorStop(.3,'rgba('+col+','+(v*.39)+')');g.addColorStop(1,'rgba('+col+',0)');
 c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
}
function glint(c,x,y,r,col,v,s=1){
 c.save();c.translate(x,y);c.globalAlpha*=v;
 for(let i=0;i<2;i++){
 let d=(i===0?r:r*.82)*s;
 let g=c.createLinearGradient(-d,0,d,0);
 g.addColorStop(0,'rgba('+col+',0)');g.addColorStop(.5,'rgba(255,255,255,.93)');g.addColorStop(1,'rgba('+col+',0)');
 c.fillStyle=g;c.beginPath();c.moveTo(-d,0);c.quadraticCurveTo(0,-.42,0,-r*.115);c.quadraticCurveTo(0,-.42,d,0);c.quadraticCurveTo(0,.42,0,r*.115);c.quadraticCurveTo(0,.42,-d,0);c.fill();c.rotate(Math.PI*.5)
 }
 c.restore()
}
function galaxy(c,x,y,r,rot,rand){
 c.save();c.translate(x,y);c.rotate(rot);c.scale(1,.27);halo(c,0,0,r,'142,165,255',.11);
 for(let i=0;i<860;i++){
 let d=Math.pow(rand(),1.48)*r,t=d/r*6.5+Math.PI*(i%2)+rand()*.93;
 c.fillStyle='rgba(185,200,253,'+(.14*(1-d/r))+')';c.fillRect(d*Math.cos(t),d*Math.sin(t),.8,1.7)
 }
 c.scale(.94,2.2);halo(c,0,0,r*.23,'255,229,212',.24);c.restore()
}
function skyfield(){
 let count=Math.max(300,Math.min(960,Math.floor(W*.61))),h=Math.ceil(H*count/W);
 let fog=canvas(count,h),fc=fog.getContext('2d'),img=fc.createImageData(count,h),data=img.data,rand=seed(3701);
 for(let j=0,o=0;j<h;j++)for(let i=0;i<count;i++,o+=4){
 let u=i/count,v=j/h;
 let x=4*u,y=3.7*v,cloud=fb(x+3,y),off=.21*(cloud-.48),d=v-.73+.55*u+off+.042*Math.cos(u*9);
 let haze=fb(1.28*x+cloud*1.9,1.75*y+cloud*1.8,7);
 let f=fb(6*x+2*haze,7*y+3*cloud,4);
 let band=Math.exp(-d*d*20),ridge=Math.exp(-d*d*92),gap=Math.exp(-((d+off*.4)**2)*990)*(.48+f*.47);
 let v1=band*(.36+cloud)*Math.max(0,haze*.88+f*.27-.17)**1.9*(1-gap*.76);
 let v2=clamp((ridge*.88+band*.44)*(haze+f*.28-.52)*2.35,0,1);
 let violet=clamp(.5+.48*Math.sin(6.4*u+4*v+1.6*cloud),0,1),edge=1-Math.min(.86,1.22*((u-.5)**2+(v-.48)**2));
 let soft=state.soft?1.64:1;
 let a=edge*(.93+cloud*.52)*soft;
 let t=rand()*1.45;
 data[o]=6+t+a*(4+cloud*3+v1*(32-9*violet)+v2*6);data[o+1]=9+t+a*(6+cloud*5+v1*(25+17*violet)+v2*7);data[o+2]=14+t+a*(10+cloud*7+v1*(48+8*violet)+v2*9);
 data[o+3]=255
 }
 fc.putImageData(img,0,0);skyBack=canvas(Math.ceil((W+40)*px),Math.ceil((H+40)*px));
 const b=skyBack.getContext('2d');b.scale(px,px);b.drawImage(fog,0,0,W+40,H+40);
 galaxy(b,W*.92+20,H*.76,clamp(W*.036,22,65),-.68,rand);galaxy(b,W*.21,H*.30,29,.42,rand);
 const amount=clamp(W*H/157,2300,14500);
 for(let i=0;i<amount;i++){
 let x=rand()*(W+40),k=rand(),y=k*(H+40);
 let tail=i>amount*.58;if(tail){y=(.76-.56*x/W+(rand()+rand()+rand()-1.5)*.24)*H+19}
 let d=rand()**5,r=tail?.26+rand()*.62:.39+d*.86;
 let col=rand()<.69?'184,213,255':rand()<.55?'255,228,204':'243,248,255';
 b.fillStyle='rgba('+col+','+(.055+rand()*(tail?.27:.55))+')';b.fillRect(x,y,r,r);
 if(!tail&&d>.91)halo(b,x,y,r*3,col,.12)
 }
 let shade=b.createLinearGradient(0,0,0,H+40);
 shade.addColorStop(0,'#020615a5');shade.addColorStop(.27,'#03081909');shade.addColorStop(.77,'#03081900');shade.addColorStop(1,'#030817ba');
 b.fillStyle=shade;b.fillRect(0,0,W+40,H+40);
 dust.length=0;
 for(let i=0;i<clamp(W*H/6300,58,390);i++)dust.push({x:rand()*W,y:rand()*H,depth:rand(),t:rand()*TAU,r:.38+rand()*.75,lum:rand(),c:rand()<.67?'181,215,255':'255,225,208'});
 lastTurn=-90;
}
function loadGlobe(){
 let a=canvas(1024,512).getContext('2d');
 a.drawImage($('land'),0,0);landPixels=a.getImageData(0,0,1024,512).data;
 // Sphere normals and the terminator stay fixed as longitude moves.
 const n=globeFrame.width;
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  let x=(i+.5-n*.5)/(n*.488),y=(n*.5-j-.5)/(n*.488),d=Math.hypot(x,y);if(d>1)continue;
  let z=Math.sqrt(1-d*d),lx=x*.94+y*.34,ly=y*.94-x*.34;
  let lat=Math.asin(clamp(ly*.96+z*.28,-1,1)),lon=Math.atan2(lx,z*.96-ly*.28);
  let face=clamp(-x*.798+y*.48+z*.12+.08),light=face**.69,border=(1-z)**3*(.13+light)*1.45;
  planetMesh.push({u:1024*(.5+lon/TAU),v:clamp((512*(.5-lat/Math.PI))|0,0,511),o:4*(j*n+i),light,border,lat:Math.abs(lat),alpha:clamp((1-d)*100)})
 }
 let m=moonFrame.getContext('2d'),img=m.createImageData(132,132),buf=img.data;
 for(let j=0;j<132;j++)for(let i=0;i<132;i++){
 let x=(i-65.5)/64,y=(65.5-j)/64,r=x*x+y*y;if(r>1)continue;
 let z=Math.sqrt(1-r),o=(j*132+i)*4,surface=.29+fb(5*x+z,5*y-z,6)*.92+noise(i*.7,j*.7)*.18;
 let color=19+(164*clamp(-x*.84+y*.38+z*.24)**.65+9)*surface;
 buf[o]=color*.94;buf[o+1]=color;buf[o+2]=color*1.1;buf[o+3]=255
 }
 m.putImageData(img,0,0);dirty=true
}
function globe(){
 if(!landPixels)return;
 const a=globeFrame.getContext('2d'),img=a.createImageData(200,200),data=img.data,theta=(air*3.95)%1024-67;
 for(let t of planetMesh){
 let u=(t.u+theta+2048)%1024,v=t.v,height=landPixels[4*(v*1024+Math.floor(u))];
 let land=height>8,cloud=clamp((fb(u*.061,v*.119+Math.sin(u*.076)*1.1,4)-.55)*4.2),ice=clamp((t.lat-1.11)*3.5),haze=clamp(cloud*.9+ice);
 let k=land?clamp((height-101)*.009):0,glow=t.border,q=t.light,i=t.o;
 let dry=land?clamp((.29-Math.abs(t.lat-.4))*3)*noise(u/17,v/21):0;
 data[i]=5+q*mix(land?57+k*73+dry*77:10,222,haze)+glow*92;
 data[i+1]=11+q*mix(land?106+k*40+dry*36:65,235,haze)+glow*167;
 data[i+2]=24+q*mix(land?95+k*34:132,252,haze)+glow*247;
 data[i+3]=t.alpha*255
 }
 a.putImageData(img,0,0)
}
function orbital(){
 let angle=air*.168+3.6,rx=Math.min(earth.r*1.92+9,earth.x-12),ry=earth.r*.76+4;
 sat={x:earth.x+rx*Math.cos(angle)*.938+ry*Math.sin(angle)*.347,y:earth.y-rx*Math.cos(angle)*.347+ry*Math.sin(angle)*.938};
 let el=$('sat');el.style.left=sat.x+'px';el.style.top=sat.y+'px';
 return {rx,ry}
}
function planets(c){
 let {x,y,r}=earth,orb=orbital(),hi=tool==='earth',lo=tool==='moon';
 if(air-lastTurn>.19&&landPixels){globe();lastTurn=air}
 halo(c,x-r*.41,y-r*.4,r*1.92,'67,143,255',hi?.54:.23);
 halo(c,moon.x,moon.y,moon.r*2.25,'170,199,251',lo?.31:.07);
 c.save();c.translate(x,y);c.rotate(-.355);c.beginPath();c.ellipse(0,0,orb.rx,orb.ry,0,0,TAU);c.lineWidth=.72;c.strokeStyle=hi||tool==='sat'?'#bddfffbb':'#82bcf462';c.stroke();c.restore();
 c.drawImage(globeFrame,x-r,y-r,r*2,r*2);c.drawImage(moonFrame,moon.x-moon.r,moon.y-moon.r,moon.r*2,moon.r*2);
 c.save();c.translate(sat.x,sat.y);c.rotate(-.38+Math.sin(air*.168)*.33);
 let size=clamp((W/1100)**.42,.79,1.26)*(tool==='sat'?1.24:1);c.scale(size,size);
 for(let dx of [-13,5]){
  c.fillStyle='#426aab';c.fillRect(dx,-3,8,6);c.strokeStyle='#aaccf7';c.lineWidth=.7;c.strokeRect(dx,-3,8,6);c.beginPath();
  for(let u of [2.7,5.3]){c.moveTo(dx+u,-3);c.lineTo(dx+u,3)}c.moveTo(dx,0);c.lineTo(dx+8,0);c.stroke()
 }
 c.fillStyle='#f6deb1';c.fillRect(-3,-4,6,8);c.fillStyle='#b3cdea';c.fillRect(-6,-.6,12,1.2);c.fillRect(-2,-5,4,2);
 c.fillStyle='#fbf7de';c.beginPath();c.arc(0,-5.5,3.9,0,Math.PI);c.fill();halo(c,0,2,7,'253,201,105',.32+.28*Math.cos(air*3.4));c.restore();
}
function cosmic(c,exporting=false){
 let gx=gaze.x,gy=gaze.y;
 c.drawImage(skyBack,-20+gx*3,-20+gy*3,W+40,H+40);
 for(let s of dust){
  let x=s.x+s.depth*gx*10,y=s.y+gy*s.depth*10,a=.27+.32*s.lum+.19*Math.sin(air*(.55+s.depth)+s.t);
  c.fillStyle='rgba('+s.c+','+a+')';c.beginPath();c.arc(x,y,s.r,0,TAU);c.fill();
  if(s.lum>.82){halo(c,x,y,s.r*5,s.c,.14);if(s.r>.8)glint(c,x,y,s.r*5,s.c,.63)}
 }
 if(air>meteorAt&&!exporting&&!state.frozen){
 comets.push({x:rng()*W*.68+W*.28,y:H*(.13+rng()*.49),start:air});meteorAt=air+13+rng()*17
 }
 for(let m of comets){
  let t=(air-m.start)/1.5;if(t<0||t>=1)continue;
  let x=m.x-t*W*.23,y=m.y+t*W*.099;
  lightSegment(c,{x:x+119,y:y-51},{x,y},1,1.2,'162,208,255',Math.sin(Math.PI*t)*.63)
 }
 if(!exporting)while(comets.length&&air>comets[0].start+1.6)comets.shift();
 planets(c)
}
if($('land').complete&&$('land').naturalWidth)loadGlobe();else $('land').addEventListener('load',loadGlobe,{once:true});

const distance=(x,y,b)=>Math.hypot(Math.max(0,Math.abs(x-b.x)-b.w/2),Math.max(0,Math.abs(y-b.y)-b.h/2));
const touchesBox=(a,b)=>Math.abs(a.x-b.x)<(a.w+b.w)/2+3&&Math.abs(a.y-b.y)<(a.h+b.h)/2+2;
const metrics=new Map(),trace=[];
function measure(s,f){let k=s+'|'+f;if(!metrics.has(k)){ctx.font=f;metrics.set(k,ctx.measureText(s).width)}return metrics.get(k)}
function typography(n){
 let mini=W<=540||rect.short,compact=W<1080;
 let size=(mini?[11.4,12,13.1,15.2]:compact?[12,13,14.8,17.3]:[13.3,14.4,16.4,20])[n.rank];
 if(W>1700)size+=1.6;
 let big=state.focus?.keys.includes(n.id)||state.picks.includes(n.id);
 if(big)size+=mini?1.4:2;
 size=Math.round((size+clamp((cam.z-1)*2.25,-1,2))*2)/2;
 let font=(n.rank>=2||big?600:n.rank?500:430)+' '+size+'px "Space Grotesk","Public Sans",sans-serif';
 let text=name(n.id),width=measure(text,font);
 let shapes=[{text:[text],font,size,w:width+3,h:size*1.14}];
 if(width>(mini?55:89)&&text.includes(' ')){
 let ix=text.split(' ').map((s,i)=>i).slice(1),words=text.split(' ');
 let wrapped=ix.map(i=>[words.slice(0,i).join(' '),words.slice(i).join(' ')]).sort((a,b)=>Math.max(...a.map(s=>measure(s,font)))-Math.max(...b.map(s=>measure(s,font))))[0];
 shapes.push({text:wrapped,font,size,w:Math.max(...wrapped.map(s=>measure(s,font)))+3,h:size*2.17})
 }
 return shapes
}
let labelTime=-10;
const renderCache=new Map();
function letters(c,l,shade){
 c.textAlign='center';c.textBaseline='middle';c.font=l.font;
 c.fillStyle=shade;c.shadowColor='#020916';c.shadowBlur=3;c.shadowOffsetY=.55;c.lineWidth=2.35;c.lineJoin='round';c.strokeStyle='rgba(4,11,26,.57)';
 for(let [i,s] of l.text.entries()){
 let y=(i-(l.text.length-1)*.5)*l.size*1.05+.5;c.strokeText(s,0,y);c.fillText(s,0,y)
 }
}
function captions(now){
 let fresh=dirty||now-labelTime>.14||drag||gesture||Math.abs(cam.u-cam.x)>2;
 let visible=pts.filter(n=>n.sx>=-1&&n.sx<W+1&&n.sy>=0&&n.sy<H);
 let priority=n=>(state.focus?.keys.includes(n.id)?200:state.focus?.visible.has(n.id)?100:0)+(state.picks.includes(n.id)?300:0)+n.rank*10+weighted[n.id]+(n.pin?25:0);
 let order=visible.slice().sort((a,b)=>priority(b)-priority(a));
 for(let p of pts)if(!visible.includes(p))p.lab=null;
 let limits={l:7,r:W-7,t:state.quiet?9:rect.top-11,b:state.quiet?H-8:rect.bottom+12};
 let obstacles=[{x:earth.x,y:earth.y,w:earth.r*2.46,h:earth.r*2.25},{x:moon.x,y:moon.y,w:moon.r*2.3,h:moon.r*2.3}];
 let placed=[];
 for(let p of order){
  if(!fresh&&p.lab){p.lab.x=p.sx+p.lab.dx;p.lab.y=p.sy+p.lab.dy;continue}
  const x=p.sx,y=p.sy,rad=p.r+3.3,choices=typography(p);
  let best=Infinity,take=null,cur=p.dir;
  const evalPlace=(d,j,out)=>{
   let t=choices[j];if(!t)return;
   let ux=[0,0,1,-1,1,-1,1,-1][d],uy=[-1,1,0,0,-1,-1,1,1][d];
   let ox=ux*(rad+t.w*.5+out),oy=uy*(rad+t.h*.5+out);
   if(d>=4){oy-=uy*(rad*.28);ox-=ux*(rad*.65)}
   let nx=clamp(x+ox,limits.l+t.w/2,limits.r-t.w/2),ny=clamp(y+oy,limits.t+t.h/2,limits.b-t.h/2);
   let score=d*.74+j*(W<550?2.4:5)+out*.58+(cur&&cur[0]===d&&cur[1]===j&&cur[2]===out?-9:0)+.47*(Math.abs(nx-x-ox)+Math.abs(ny-y-oy));
   if(score>=best)return;
   let b={x:nx,y:ny,w:t.w,h:t.h};
   for(let l of placed)if(touchesBox(b,l))score+=280+4*Math.min((l.w+b.w)/2-Math.abs(nx-l.x)+3,(l.h+b.h)/2-Math.abs(ny-l.y)+2);
   if(score>=best)return;
   for(let l of obstacles)if(touchesBox(b,l))score+=130;
   for(let q of visible){
    let d=distance(q.sx,q.sy,b);
    if(q===p&&d<p.r+1)score+=230;
    if(q!==p&&d<q.r+4)score+=20+10*(q.r+4-d)
   }
   if(score<best){best=score;take={...t,x:nx,y:ny,dx:nx-x,dy:ny-y,dir:[d,j,out]}}
  };
  if(cur)evalPlace(...cur);
  for(let m=0;m<choices.length;m++)for(let d=0;d<8;d++)evalPlace(d,m,0);
  if(best>23)for(let ext of [12,24,38])for(let m=0;m<choices.length;m++)for(let d=0;d<8;d++)evalPlace(d,m,ext);
  p.lab=take;p.dir=take.dir;placed.push(take)
 }
 if(fresh)labelTime=now
}
function seg(c,x,y,xx,yy,style,w=1){
 c.strokeStyle=style;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(xx,yy);c.stroke()
}
function lightSegment(c,a,b,t,tail,col,v){
 let u=clamp(t-tail,0,1),k=clamp(t,0,1);if(k<=u)return;
 let x=mix(a.x,b.x,u),y=mix(a.y,b.y,u),xx=mix(a.x,b.x,k),yy=mix(a.y,b.y,k);
 const g=c.createLinearGradient(x,y,xx,yy);g.addColorStop(0,'rgba('+col+',0)');g.addColorStop(.76,'rgba('+col+','+(.69*v)+')');g.addColorStop(1,'rgba(255,253,237,'+v+')');
 c.globalAlpha=.22;seg(c,x,y,xx,yy,g,4);c.globalAlpha=1;seg(c,x,y,xx,yy,g,1.28);
 halo(c,xx,yy,11,col,.58*v);halo(c,xx,yy,4,'255,255,245',v);
}
function dot(c,p,bright,focus,faded,amp){
 let x=p.sx,y=p.sy;
 let v=clamp(faded?.135:focus?1:bright?.95:[.39,.58,.84,1][p.rank],0,1);
 let r=p.r*(rect.narrow?.79:.95)*(focus?1.38:bright?1.08:[.70,.84,.94,1.04][p.rank])*(1+.033*Math.sin(air*1.5+p.phase)+.17*amp);
 let t=glows[p.t];
 c.globalAlpha=v;halo(c,x,y,r*(4.4+.53*p.rank),t,(.16+.059*p.rank+.16*amp));halo(c,x,y,r*2.45,t,.68);
 if(p.rank>=2||focus||bright)glint(c,x,y,r*(p.rank===3||focus?3.82:2.79),t,.96);
 c.fillStyle=inks[p.t];c.beginPath();c.arc(x,y,r*.78,0,TAU);c.fill();
 c.fillStyle='rgba(255,255,251,'+(focus?.96:.52+.095*p.rank)+')';c.beginPath();c.arc(x,y,r*.51,0,TAU);c.fill();
 if(focus||p.pin){
  c.lineWidth=p.pin?1.5:1;c.strokeStyle=inks[p.t];c.beginPath();c.arc(x,y,r+5,0,TAU);c.stroke();
  if(p.pin){c.fillStyle=inks[p.t];c.fillRect(x-1.8,y-r-7,3.6,3.6)}
 }
 c.globalAlpha=1
}
function writeLabel(c,n,focus,bright,faded){
 let l=n.lab;if(!l)return;
 let a=focus?1:faded?(state.focus?.069:.33):bright?.99:[.34,.51,.81,1][n.rank];if(state.soft&&!faded)a=Math.min(1,a+.14);
 if(l.dir[2]>=11&&!faded){let dx=l.x-n.sx,dy=l.y-n.sy,d=Math.max(1,Math.hypot(dx,dy));let shift=distance(n.sx,n.sy,l)-1;seg(c,n.sx,n.sy,n.sx+dx*shift/d,n.sy+dy*shift/d,'#b3cded58',.64)}
 let shade=focus?inks[n.t]:n.rank===3?'#f6f6f2':bright?'#fff':'#e0e5ec';
 c.globalAlpha=a;
 if(c!==ctx){c.save();c.translate(l.x,l.y);letters(c,l,shade);c.restore()}
 else{
 const id=n.id+'|'+l.font+'|'+l.text.length+'|'+shade+'|'+px;
 let stamp=renderCache.get(id);
 if(!stamp){
  const d=clamp(px,1.5,2.2),tile=canvas(Math.ceil((l.w+14)*d),Math.ceil((l.h+14)*d)),b=tile.getContext('2d');
  b.translate(tile.width/2,tile.height/2);b.scale(d,d);letters(b,l,shade);
  stamp={tile,w:tile.width/d,h:tile.height/d};
  if(renderCache.size>520)renderCache.clear();
  renderCache.set(id,stamp)
 }
 c.drawImage(stamp.tile,l.x-stamp.w/2,l.y-stamp.h/2,stamp.w,stamp.h)
 }
 c.globalAlpha=1
}
function draw(c,exporting=false,clean=false){
 let f=state.focus,sel=marks(),over=exporting?'':hover;
 let focus=!!(f||sel.size),hilite=over&&!focus,linkNear=over?adj[over]:[],held=drag?.kind==='move'?drag.n.id:null;
 let branch=held||(hilite?over:null),near=new Set(branch?adj[branch]:[]);
 let idleID=auto?.id,actColor='195,222,255';
 for(let e of links){
  let {a,b,id,w,same,main}=e,selected=f?.bright.has(id)||sel.has(a.id)&&sel.has(b.id);
  let supporting=f?.context.size&&(f.context.has(a.id)&&f.keys.includes(b.id)||f.context.has(b.id)&&f.keys.includes(a.id));
  let under=branch&&(a.id===branch||b.id===branch),idle=idleID&&(a.id===idleID||b.id===idleID);
  const cross=kind(a.id)!==kind(b.id);
  let alpha=selected?.96:supporting?.51:under?.8:focus?.031:branch?.135:(main?.49:.155)*(same?1:.79)*(Math.min(a.rank,b.rank)===0?.69:1)+.04*(w-1);
  if(idle)alpha+=.21*auto.power;
  let col=selected?'229,214,181':supporting?'179,197,216':under?glows[nodes[branch].t]:!cross?glows[a.t]:'158,178,204';
  if(selected||under)seg(c,a.sx,a.sy,b.sx,b.sy,'rgba('+col+',.11)',4);
  let dash=e.why.toLowerCase().includes('propos')||[a,b].some(q=>N[q.id][2]==='Proposed research');
  if(dash)c.setLineDash([3,4]);
  seg(c,a.sx,a.sy,b.sx,b.sy,'rgba('+col+','+Math.min(.98,alpha)+')',selected?1.52:under?1.23:main?.97:.7);
  if(dash)c.setLineDash([])
 }
 let amps={};
 if(!exporting)for(let v of pulses){
  let t=(air-v.start)/v.duration;if(t<0||t>1.24)continue;
  let a=nodes[v.a],b=nodes[v.b],org=v.origin||{x:a.sx,y:a.sy};
  let fade=clamp(Math.min(1,t*6,(1.22-t)*4),0,1)*v.alpha;
  lightSegment(c,org,{x:b.sx,y:b.sy},t,.48,v.origin?'158,212,255':glows[b.t],fade);
  amps[b.id]=Math.max(amps[b.id]||0,fade*clamp((t-.71)*4,0,1))
 }
 if(!exporting)for(let q of waves){
   let t=air-q.time;if(t>.9)continue;
   let a=screen(q);c.lineWidth=1;c.strokeStyle='rgba(150,202,255,'+(.21*(1-t/.9)**2)+')';c.beginPath();c.arc(a.x,a.y,Math.max(0,cam.z*429*t),0,TAU);c.stroke()
 }
 let names=[];
 for(let p of pts){
  let id=p.id,front=sel.has(id)||f?.keys.includes(id)||id===over||id===held;
  let nearHere=near.has(id)||f?.visible.has(id),dim=!front&&!nearHere&&(f||branch||sel.size);
  let amp=(amps[id]||0)+(idleID===id?auto.power:0);
  dot(c,p,nearHere,front,dim,amp);names.push([p,front,nearHere,dim])
 }
 if(!clean)for(let a of names.sort((a,b)=>+!!a[1]-+!!b[1]))writeLabel(c,...a);
 if(!exporting&&trace.length>1&&!state.frozen){
   for(let i=1;i<trace.length;i++){
    let a=trace[i-1],b=trace[i],fade=clamp(1-(air-b.at)/.58);
    if(dist(a,b)>130||b.at-a.at>.185)continue;
    seg(c,a.x,a.y,b.x,b.y,'rgba(146,205,255,'+.13*fade+')',4.8);
    seg(c,a.x,a.y,b.x,b.y,'rgba(238,250,255,'+.72*fade+')',1.23)
   }
 }
 if(state.ink.length&&!exporting){
  c.strokeStyle='#fff1c2';c.fillStyle='#a6d5fb19';c.lineWidth=1.6;c.beginPath();
  for(let v of state.ink)c.lineTo(v.x,v.y);
  c.stroke();c.closePath();c.fill()
 }
 if(!exporting&&tool&&['earth','moon','sat'].includes(tool)){
 let o=tool==='earth'?earth:tool==='moon'?moon:sat;
 c.textAlign='center';c.textBaseline='top';c.font='500 13px "Space Grotesk"';c.shadowColor='#040b16';c.shadowBlur=7;c.fillStyle='#fff';
 c.fillText(tool==='earth'?'Research Atlas':tool==='moon'?'About Salman':'Discover a connection',clamp(o.x,76,W-80),o.y+(o.r||17)+9);c.shadowBlur=0
 }
}
function advance(now){
 let gap=performance.now()-lastAct;
 if(!state.frozen&&state.mode==='browse'&&!state.focus&&!hover&&!drag&&!tool&&!gesture&&!dlg.open&&pop.hidden){
 if(!auto&&gap>4300&&now-lastScene>5.7){
   let id=leaders[turn++%leaders.length];
   auto={id,start:now,power:0};lastScene=now;spread(id,false,.91);
   let root=neighbors(id)[0],v=neighbors(root).find(x=>x!==id&&!adj[id].includes(x));
   if(v)spark(root,v,1,.92,.68)
 }
 if(auto){let t=now-auto.start;auto.power=Math.sin(Math.PI*clamp(t/3,0,1));if(t>3)auto=null}
 }
}
let lastFrame=0,prevBg=0;
function frame(ms){
 if(document.hidden)return;
 if(dlg.open&&!dirty)return;
 if(!dirty&&!drag&&!gesture&&(state.frozen||ms-lastFrame<(ms-lastAct>1400?49:30)))return;
 dt=clamp((ms-lastFrame)/1000,0,.067);lastFrame=ms;life+=dt;
 if(!state.frozen){air+=dt;advance(air)}
 for(let i=pulses.length-1;i>=0;i--)if(air>pulses[i].start+1.3*pulses[i].duration)pulses.splice(i,1);
 while(waves.length&&air>waves[0].time+3.8)waves.shift();
 while(trace.length&&(air-trace[0].at>.62||trace.length>85||state.frozen))trace.shift();
 let moved=state.frozen?1:1-Math.exp(-dt*8.6);
 cam.x=mix(cam.x,cam.u,moved);cam.y=mix(cam.y,cam.v,moved);cam.z=mix(cam.z,cam.t,moved);
 if(!state.frozen&&!gesture&&state.mode==='browse'&&!state.focus&&!dlg.open){
  let r=dt*60;
  while(r>.001){step(Math.min(r,1));r-=1}
 }
 for(let n of pts){
  let p=screen(n);n.sx=p.x;n.sy=p.y;
  let x=Math.round(p.x),y=Math.round(p.y);
  if(n.lastX!==x||n.lastY!==y){n.el.style.left=x+'px';n.el.style.top=y+'px';n.lastX=x;n.lastY=y}
 }
 captions(life);
 if(!prevBg||state.frozen||ms-prevBg>95||tool||dirty&&ms-prevBg>48){
 let can=!state.frozen&&cursor.x>-500&&!drag;
 gaze.x=mix(gaze.x,can?cursor.x/W-.5:0,.1);gaze.y=mix(gaze.y,can?cursor.y/H-.5:0,.1);
 cosmic(bg);prevBg=ms
 }
 ctx.clearRect(0,0,W,H);draw(ctx);dirty=false
}
let onScreen=!('IntersectionObserver' in window),pendingFrame=false;
function scheduleFrame(){if(onScreen&&!pendingFrame&&!document.hidden){pendingFrame=true;requestAnimationFrame(tick)}}
function tick(ms){pendingFrame=false;if(onScreen){frame(ms);scheduleFrame()}}
if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{
 onScreen=e.isIntersecting;
 if(onScreen){dirty=true;lastFrame=performance.now();scheduleFrame()}
}).observe($('universe'));
document.addEventListener('visibilitychange',scheduleFrame);

const svg=k=>k?'<i>'+icon(k)+'</i>':'';
const btn=(act,t,k='',style='',aria='')=>'<button type="button" data-act="'+act+'" class="'+style+'" '+(aria?' aria-label="'+esc(aria)+'" title="'+esc(aria)+'"':'')+'>'+svg(k)+t+'</button>';
const closeBtn=btn('dismiss','','close','mini','Clear selection');
const modalClose=btn('dialogClose','','close','mini','Close');
function school(keys){
 let seen=new Set();return keys.map(k=>{
 let ref=N[k][3];if(!ref||seen.has(ref))return '';seen.add(ref);
 let src=ref==='teaching'?'teaching.html':'research.html#study-'+ref;
 return '<a href="/'+src+'" target="_blank" rel="noopener">'+(ref==='teaching'?'Teaching':esc(name(k)))+'</a>'
 }).join(' ')
}
function publishReading(){
 let f=state.focus;
 const editing=state.mode!=='browse'&&state.picks.length;
 if(!f&&editing)f=shape(state.picks.slice());
 const ks=f?.keys||[],story=explainFocus(f),[q,...paragraphs]=story;
 const title=ks.length?ks.length<=2?ks.map(name).join(' + '):ks.length+' selected topics':'Research and teaching';
 const rel=ks.length===1?neighbors(ks[0]):ks.length===2?f.common:[];
 const info=ks.length===1?N[ks[0]][2]:f&&f.bridges.length?('Via '+f.bridges.slice(0,4).map(name).join(', ')+(f.bridges.length>4?' and '+(f.bridges.length-4)+' more':'')):ks.length===2?'Direct connection':ks.length>2?'Connected topics':'';
 const body=$('reading');
 const guide=!ks.length?'<details><summary>How to read the constellation</summary><article><p>Each star represents a topic I research or teach. I linked topics that share a question, a source of evidence or a decision. The brightest stars bring several branches together. A quieter star usually points to a more specific idea.</p><p>Try comparing <button type="button" class="inlinePair" data-act="example">program spending and performance management</button>. Spending tells me what went into a service. A manager still needs to ask what people gained from it.</p><p>Drag a star to change the layout. Its links stay the same. If two stars have no direct link, the highlighted path shows the topics between them. A path can suggest a question worth exploring even when I have studied the subjects separately.</p></article></details>':'';
 let topicLinks=ks.length&&ks.length<=5?school(ks):'<a href="/research.html">Research Atlas</a><a href="/teaching.html">Teaching</a>';
 if(ks.length&&topicLinks==='')topicLinks='<a href="/research.html">Research Atlas</a>';
 const action=ks.length>1?'<details><summary>'+(ks.length===2&&f.used.length===1?'Why these stars are linked':'Follow the connections')+'</summary><div class="explainLinks">'+f.used.map(([a,b])=>'<article><h3>'+esc(name(a))+' + '+esc(name(b))+'</h3><p>'+esc(ks.length===2&&f.used.length===1?edge(a,b)[2]:exactPairs.get(key(a,b))?.[1]||edge(a,b)[2])+'</p><small>'+esc(edge(a,b)[3])+'</small></article>').join('')+'</div></details>':'';
 const desc=(state.mode!=='browse'&&ks.length?'Selection in progress':info);
 let extra='';
 if(rel.length&&ks.length<=2)extra='<div class="nearby"><span>'+(ks.length===1?'Direct neighbors':'Shared neighbors')+'</span>'+rel.map(k=>btn((ks.length===1?'branch:':'inspect:')+k,esc(name(k)))).join('')+'</div>';
 if(ks.length>2)extra='<div class="nearby"><span>Your selection</span>'+ks.map(k=>btn('inspect:'+k,esc(name(k)))).join('')+'</div>';
 const more=ks.length>2?'<details><summary>Read about each selected topic</summary>'+ks.map(k=>'<article><h3>'+esc(name(k))+'</h3><p>'+esc(single[k].slice(1).join(' '))+'</p></article>').join('')+'</details>':'';
 body.innerHTML='<div class="reading-grid"><div class="reading-head"><p class="category">'+esc(title)+'</p><h2 id="question" tabindex="-1">'+esc(q)+'</h2>'+(desc?'<p class="context">'+esc(desc)+'</p>':'')+'</div><div class="prose">'+paragraphs.map(t=>'<p>'+esc(t)+'</p>').join('')+extra+action+more+guide+'<div class="reading-links">'+topicLinks+'</div></div></div>';
 $('readjump').innerHTML=(ks.length>1?'Read the connection':ks.length?'Read about this topic':'How my work connects')+svg('down');
 $('readjump').title=title;
}
function readHere(){
 const dest=$('reading'),y=dest.getBoundingClientRect().top+scrollY;
 const bottom=$('reading').getBoundingClientRect().bottom+scrollY;
 const scrollToY=Math.min(y-78,Math.max(y-innerHeight*.42,bottom-innerHeight+28));
 window.scrollTo({top:scrollToY,behavior:smallMotion.matches?'instant':'smooth'});
 $('question').focus({preventScroll:true})
}
function backUp(){
 window.scrollTo({top:Math.max(0,host.getBoundingClientRect().top+scrollY-64),behavior:smallMotion.matches?'instant':'smooth'});
 $('select').focus({preventScroll:true})
}
function status(){
 const {mode,picks,focus}=state;
 $('pair').setAttribute('aria-pressed',mode==='pair');$('select').setAttribute('aria-pressed',mode==='select');
 field.classList.toggle('drawing',mode==='select');
 for(let n of pts)n.el.setAttribute('aria-pressed',picks.includes(n.id)||!!focus?.keys.includes(n.id));
 publishReading();
 if(state.quiet||(!focus&&mode==='browse')){box.hidden=true;box.innerHTML='';return}
 box.hidden=false;
 if(!focus){
  let multi=mode==='select',len=picks.length;
  let msg=multi?len?len+' selected':'Circle or tap stars':len?name(picks[0]):'Choose two stars';
  let small=multi?len===1?'Choose more or explore this star.':'Only centers inside a loop count.':len?'Choose the second star.':'Tap a pair or drag between them.';
  box.innerHTML='<div class="row"><div class="descrip"><strong>'+esc(msg)+'</strong><span class="minor">'+small+'</span></div>'+btn('index','','grid','mini','Browse topics')+(multi&&len?btn('connect',len>1?'Connect':'Explore','','primary'):'')+closeBtn+'</div>';
  announce(msg);return
 }
 const ks=focus.keys,one=ks.length===1;
 let head=one?name(ks[0]):ks.length===2?ks.map(name).join(' + '):ks.length+' selected topics';
 let secondary=one?adj[ks[0]].length+' direct neighbors':ks.length===2&&!focus.bridges.length?'Direct link'+(focus.context.size?' · '+focus.context.size+' shared '+(focus.context.size>1?'neighbors':'neighbor'):''):focus.bridges.length===1?'Via '+name(focus.bridges[0]):focus.bridges.length?focus.bridges.length+' connecting topics':'Connected within your selection';
 box.innerHTML='<div class="row"><div class="descrip"><strong>'+esc(head)+'</strong><span class="minor">'+esc(secondary)+'</span></div>'+
 (one?btn('pin:'+ks[0],'','pin','mini',nodes[ks[0]].pin?'Unpin star':'Pin star'):'')+btn('reading',one?'Read':'Why?', 'down','noteLink',one?'Read about this topic':'Read about this connection')+closeBtn+'</div>';
}

function clearMove(){
 state.ink=[];trace.length=0;drag=null;gesture=null;touches.clear();field.classList.remove('drag');cursor=blank();hover='';pulses.length=0;auto=null;dirty=true
}
function unselect(){
 activity();clearMove();state.focus=null;state.picks=[];state.mode='browse';state.note=false;state.random=false;fit();status()
}
function reset(){
 unselect();waves.length=0;turn=0;settle();fit(true);state.quiet=false;setQuiet(false);toast('Original layout restored')
}
function choose(keys,random=false,fromSat=false){
 let list=[...new Set(keys)].filter(k=>nodes[k]);if(!list.length)return;
 activity();clearMove();state.mode='browse';state.picks=[];state.random=random;
 const f=state.focus=shape(list);
 state.note=false;status();frameSelection();announce(list.map(name).join(' and ')+'. '+(f.walk?'Follow each link.':f.copy));
 if(fromSat&&sat&&!state.frozen){
  for(let b of list)pulses.push({origin:{...sat},a:b,b,start:air,duration:.84,alpha:1})
 }
 if(list.length===1)spread(list[0]);else{
  for(let k of f.context){for(let a of list)spark(a,k,fromSat?1.25:.55,.86,.56)}
  for(let [i,[a,b]] of f.used.entries())spark(a,b,(fromSat?.76:0)+Math.min(i*.45,2.85),.77);
 }
 noteTone(list.length===1?kind(list[0]):3)
}
function toggleMode(which){
 const previous=state.focus?.keys.slice()||[];let same=state.mode===which;
 unselect();if(same)return;
 state.mode=which;state.picks=which==='select'?previous:previous.length===1?previous:[];status();pickView()
}
function togglePick(k){
 activity();
 if(state.picks.includes(k))state.picks=state.picks.filter(v=>v!==k);
 else state.picks.push(k);
 if(state.mode==='pair'&&state.picks.length===2){choose(state.picks);if(dlg.open)dlg.close();return}
 status();noteTone(kind(k))
}
function tap(k){
 if(!k)return;
 if(state.mode!=='browse'){togglePick(k);return}
 if(state.focus?.keys.length===1){
  let v=state.focus.keys[0];if(v===k){unselect();return}choose([v,k]);return
 }
 choose([k])
}
function pin(n){
 if(!n)return;activity();n.pin=!n.pin;n.vx=n.vy=0;n.hx=n.x;n.hy=n.y;spread(n.id,true);noteTone(kind(n.id));
 toast(name(n.id)+(n.pin?' pinned':' unpinned'));status()
}
function setQuiet(q){
 state.quiet=q;$('universe').classList.toggle('quiet',q);
 if(q){unselect();closePop();host.scrollIntoView({block:'start',behavior:'instant'})}
 else status();
 rect=bounds();dirty=true
}
function modal(title,body){
 closePop();$('sheetbody').innerHTML='<header><h2 id="dialogtitle">'+esc(title)+'</h2>'+modalClose+'</header>'+body;
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0
}
function details(){
 const f=state.focus;if(!f)return;
 let html='<p>'+esc(f.keys.map(name).join(' + '))+'</p>';
 if(f.bridges.length)html+='<p>Connecting topics · '+esc(f.bridges.map(name).join(', '))+'</p>';
 if(f.common.length)html+='<p>Shared neighbors · '+esc(f.common.map(name).join(', '))+'</p>';
 for(let [a,b] of f.used){
  let e=edge(a,b);html+='<article><h3>'+esc(name(a))+' + '+esc(name(b))+'</h3><p>'+esc(e[2])+'</p><span class="minor">'+esc(e[3])+'</span>'+school([a,b])+'</article>'
 }
 modal('How they connect',html)
}
function index(){
 let sorted=IDs.slice().sort((a,b)=>name(a).localeCompare(name(b)));
 modal('All topics','<div class="topicgrid">'+sorted.map(k=>'<button style="--c:'+inks[kind(k)]+'" data-act="topic:'+k+'" aria-pressed="'+state.picks.includes(k)+'">'+esc(name(k))+'</button>').join('')+'</div><div id="choosebar">'+(state.mode==='select'?btn('connect','Explore selected','','primary'):btn('pairlist',state.mode==='pair'?'Pick one topic':'Compare two','pair'))+'<span class="minor" id="count">'+(state.picks.length?state.picks.map(name).join(', '):'')+'</span></div>');
 if(state.mode==='select')$('choosebar').querySelector('button').disabled=!state.picks.length
}
function how(){
 modal('How to explore','<p>Drag a star through the network. Its neighbors follow, and the sky settles into a different arrangement. Double-click or double-tap to pin it. Repeat to release it.</p>'+
 '<p>Choose a star for its immediate neighbors. Drop it on a second star to compare them, or use Compare two. Scroll below the network to see how the topics connect in my research and teaching.</p>'+
 '<p>Select stars lets you circle a group or tap individual stars. A loop counts only the centers inside it. Any extra stars on the path are labeled as connecting topics.</p>'+
 '<details><summary>What gives this network its shape?</summary><p>Each star represents a topic in my research or teaching. The 72 lines between 37 topics come from linked notes, shared sources, research questions and course concepts. Links from notes and shared sources receive extra weight. Grouping closely connected topics produces five clusters.</p><p>Each cluster’s best connected star shines brightest. Strong local links form branches. Fainter lines show the remaining connections. Dotted links involve proposed work. The distance on screen changes as you drag. The links stay the same and do not establish cause and effect.</p></details>'+
 '<details><summary>Exploring the sky</summary><p>Earth opens the Research Atlas. The Moon opens my About page. The satellite finds a pair of topics. While you watch, light travels outward from a different hub every few seconds. Moving the pointer pauses that sequence.</p><p>Drag open space to pan, tap to send a ripple, and use the zoom controls or hold Shift and scroll to zoom. Quiet mode hides the controls. Freeze stops automatic motion. Shuffle changes the arrangement and respects pins.</p></details>'+
 '<details><summary>Keyboard controls</summary><p>Tab through the stars or use All topics. Enter selects a topic. P pins it. Arrow keys move a focused star. Plus and minus zoom. F freezes motion. Q toggles quiet mode. Escape closes a panel or clears a selection.</p></details><div class="divider"></div>'+btn('index','All topics','grid')+btn('design','Compare designs','design'))
}
function closePop(){
 pop.hidden=true;state.view='';for(let k of ['more','design'])$(k).setAttribute('aria-expanded','false')
}
function openPop(type){
 if(dlg.open)dlg.close();
 let close=type===state.view;closePop();if(close)return;
 state.view=type;$(type).setAttribute('aria-expanded','true');
 let txt='';
 if(type==='design'){
 const sub=['Close clusters and gentle drift','Elastic branches and a balanced pull','Looser groups and more momentum'];
 txt=presets.map((v,i)=>'<button data-act="style:'+i+'" aria-pressed="'+(state.design===i)+'">'+svg(['globe','nodes','shuffle'][i])+'<span><b>'+v+'</b><span class="minor">'+sub[i]+'</span></span><span class="end">'+(i===state.design?icon('check'):'')+'</span></button>').join('')
 }else txt=btn('index','All topics','grid')+btn('shuffle','Shuffle layout','shuffle')+btn('freeze',state.frozen?'Unfreeze motion':'Freeze motion','freeze')+btn('save','Save constellation','save')+
 '<div class="divider"></div>'+btn('soft',state.soft?'Deep sky':'Brighter sky','theme')+btn('quiet','Quiet mode','quiet')+(W<=960?btn('out','Zoom out','minus')+btn('fit','Fit network','center')+btn('in','Zoom in','plus'):'')+btn('help','How to explore','help');
 pop.innerHTML=txt;pop.hidden=false;
}
function freeze(){
 state.frozen=!state.frozen;dirty=true;
 if(state.frozen){pulses.length=0;waves.length=0;comets.length=0;jumpCamera()}toast(state.frozen?'Motion frozen':'Motion resumed')
}
let soundContext,music=$('bed'),soundRun=0;
function soundIcon(){
 const b=$('sound');b.innerHTML=icon(state.sound?'sound':'mute');b.title=state.sound?'Mute sound':'Enable sound';b.setAttribute('aria-label',b.title)
}
async function sound(){
 let v=++soundRun;
 if(state.sound){state.sound=false;music.pause();soundContext?.suspend().catch(()=>{});soundIcon();return}
 try{
  music.volume=.24;
  if(!soundContext&&window.AudioContext)soundContext=new AudioContext();
  soundContext?.resume().catch(()=>{});
  await music.play();if(v!==soundRun)return;
  state.sound=true;soundIcon();noteTone(1)
 }catch{toast('Select sound again to allow audio.')}
}
function noteTone(index){
 if(!state.sound||!soundContext||document.hidden)return;
 const ac=soundContext,t=ac.currentTime;
 const tones=index===3?[392,493.88,587.33]:[[329.63],[392],[493.88]][index];
 for(let [i,hz] of tones.entries()){
 let at=t+i*.135,o=ac.createOscillator(),g=ac.createGain();
 o.type='sine';o.frequency.value=hz;g.gain.setValueAtTime(.000001,at);g.gain.exponentialRampToValueAtTime(.012,at+.048);g.gain.exponentialRampToValueAtTime(.00001,at+1.04);
 o.connect(g).connect(ac.destination);o.start(at);o.stop(at+1.1)
 }
}
let pictureURL=null,exportSerial=0;
function forgetPicture(){
 let url=pictureURL;pictureURL=null;if(url)setTimeout(()=>URL.revokeObjectURL(url),15000)
}
function exportView(clean){
 let ticket=++exportSerial;
 modal('Save constellation','<p role="status">Preparing your image…</p>');
 forgetPicture();
 try{
 const ratio=clamp(3840/Math.max(W,H),1,8),photo=canvas(Math.round(W*ratio),Math.round(H*ratio)),g=photo.getContext('2d');
 g.scale(ratio,ratio);g.drawImage(B,0,0,W,H);draw(g,true,clean);
 const filename='Research-constellation'+(clean?'-wallpaper':'')+'.png';
 photo.toBlob(blob=>{
 if(ticket!==exportSerial||!dlg.open)return;
 if(!blob){modal('Save constellation','<p>Unable to create the image. Try a smaller window.</p>');return}
 pictureURL=URL.createObjectURL(blob);
 modal('Save constellation','<img id="output" alt="'+(clean?'Wallpaper of the selected star network':'Star network with topic names')+'" src="'+pictureURL+'"><p class="minor">'+photo.width+' × '+photo.height+' pixels · PNG</p><a class="download" download="'+filename+'" href="'+pictureURL+'">'+icon('save')+'Download PNG</a>'+btn(clean?'named':'plain',clean?'With topic names':'Wallpaper')+'<p class="minor">You can also right-click the image or press and hold it to save.</p>');
 },'image/png')
 }catch{modal('Save constellation','<p>Unable to create the image. Try a smaller window.</p>')}
}

function dispatch(act,el){
 let [a,k]=act.split(':');activity();cancelTap();
 if(!['more','design'].includes(a))closePop();
 switch(a){case 'aipair':choose(['ai','oversight']);backUp();break;case 'example':choose(['spend','perf']);backUp();break;case 'reading':readHere();break;case 'sky':backUp();break;
 case 'design':case 'more':openPop(a);break;
 case 'style':state.design=Number(k);toast(presets[state.design]);if(!state.frozen)wave({x:W*.5,y:H*.5},.72);break;
 case 'pair':case 'select':toggleMode(a);break;
 case 'sound':sound();break;
 case 'freeze':freeze();break;
 case 'reset':reset();break;
 case 'shuffle':shuffle();break;
 case 'satellite':case 'random':choose(randomPair(),true,a==='satellite');break;
 case 'quiet':setQuiet(!state.quiet);break;
 case 'soft':state.soft=!state.soft;shell.classList.toggle('soft',state.soft);skyfield();break;
 case 'fit':fit();break;
 case 'in':zoomAt(cam.t*1.22);break;
 case 'out':zoomAt(cam.t/1.22);break;
 case 'help':how();break;
 case 'save':modal('Save constellation','<p>Save this view as a PNG with the controls hidden.</p>'+btn('named','With topic names','save','primary')+btn('plain','Wallpaper','save'));break;
 case 'plain':case 'named':exportView(a==='plain');break;
 case 'index':index();break;
 case 'note':state.note=!state.note;status();frameSelection();if(el?.matches(':focus-visible'))box.querySelector('[data-act=note]')?.focus();break;
 case 'links':details();break;
 case 'step':{let f=state.focus;f.part=(f.part+1)%f.used.length;let [x,y]=f.used[f.part];spark(x,y);state.note=true;status();frameSelection();break}
 case 'pin':pin(nodes[k]);break;
 case 'inspect':choose([k]);readHere();break;
 case 'branch':choose([state.focus?.keys[0]||state.picks[0],k]);readHere();break;
 case 'pairlist':toggleMode('pair');index();break;
 case 'topic':{
  if(state.mode==='browse'){dlg.close();choose([k]);break}
  togglePick(k);if(!dlg.open)break;
  el.setAttribute('aria-pressed',state.picks.includes(k));
  $('count').textContent=state.picks.length>3?state.picks.length+' selected':state.picks.map(name).join(', ');
  if(state.mode==='select')$('choosebar').querySelector('button').disabled=!state.picks.length;
  break}
 case 'dialogClose':dlg.close();break;
 case 'connect':if(state.picks.length){if(dlg.open)dlg.close();choose(state.picks)}break;
 case 'dismiss':unselect();break;
 }
}
shadow.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(b)dispatch(b.dataset.act,b)
});
shadow.addEventListener('pointerdown',e=>{
 if(!e.target.closest('#popover,#more,#design'))closePop();
 if(!e.target.closest('#field'))cancelTap()
},true);
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
dlg.addEventListener('close',()=>{exportSerial++;forgetPicture();activity()});
let tapTimer=0,lastTap=null;
function cancelTap(){clearTimeout(tapTimer);lastTap=null}
function queued(k,q){
 if(state.mode!=='browse'){tap(k);return}
 if(lastTap&&lastTap.id===k&&dist(lastTap.pos,q)<32){
   cancelTap();pin(nodes[k]);return
 }
 cancelTap();lastTap={id:k,pos:q};
 tapTimer=setTimeout(()=>{lastTap=null;tap(k)},284)
}
const here=e=>{let b=field.getBoundingClientRect();return {x:e.clientX-b.left,y:e.clientY-b.top}};
function nearest(q,r,avoid='',labels=true){
 let best=null,cost=r;
 for(let n of pts){
  if(n.id===avoid)continue;
  let d=Math.hypot(n.sx-q.x,n.sy-q.y);
  if(d<cost){cost=d;best=n}
 }
 if(!best&&labels)for(let n of pts){
  if(n.id===avoid||!n.lab)continue;
  if(distance(q.x,q.y,n.lab)<2)return n
 }
 return best
}
function hoverAt(q,e){
 let n=nearest(q,e.pointerType==='touch'?19:15);
 let next=n?.id||'';
 if(!next&&e.pointerType!=='touch'&&state.mode==='browse'&&!state.focus){
  // Keep large hubs easy to approach without taking control from nearby small stars.
  n=nearest(q,30,'',false);if(n?.rank>=2)next=n.id
 }
 if(hover!==next){
  hover=next;dirty=true;
  if(hover&&state.mode==='browse'&&!state.focus){pulses.length=0;spread(hover)}
 }
 field.style.cursor=state.mode==='select'?'crosshair':hover?'pointer':'grab'
}
function press(e){
 if(e.button!==0||e.target.closest('.body')||dlg.open)return;
 let p=here(e);activity();touches.set(e.pointerId,p);
 if(e.pointerType==='touch'&&touches.size>1){
  let [a,b]=[...touches.values()];gesture={d:Math.max(10,dist(a,b)),z:cam.z,point:toWorld({x:(a.x+b.x)/2,y:(a.y+b.y)/2})};
  state.ink=[];drag=null;cancelTap();field.setPointerCapture(e.pointerId);return
 }
 if(drag)return;
 let n=nearest(p,e.pointerType==='touch'?19:15),k=n?.id;
 if(lastTap?.id!==k)cancelTap();
 let kind=state.mode==='select'?'lasso':n?state.mode==='pair'?'link':'move':'pan';
 let q=toWorld(p);
 drag={n,layout:pts.map(o=>({x:o.sx,y:o.sy,n:o})),pid:e.pointerId,kind,start:p,point:q,dx:n?n.x-q.x:0,dy:n?n.y-q.y:0,cx:cam.x,cy:cam.y,moved:false};
 if(kind==='lasso')state.ink=[p];
 cursor=p;hover=k||'';field.setPointerCapture(e.pointerId);e.preventDefault()
}
function move(e){
 if(e.target.closest('.body')&&!drag)return;
 let p=here(e);
 if(touches.has(e.pointerId))touches.set(e.pointerId,p);
 if(gesture){
  let [a,b]=[...touches.values()];if(!a||!b)return;
  cam.z=cam.t=clamp(gesture.z*dist(a,b)/gesture.d,.64,3.7);
  cam.x=cam.u=(a.x+b.x)/2-W/2-(gesture.point.x-W/2)*cam.z;
  cam.y=cam.v=(a.y+b.y)/2-H/2-(gesture.point.y-H/2)*cam.z;activity();return
 }
 if(drag&&drag.pid!==e.pointerId)return;
 if(!drag&&e.pointerType==='touch')return;
 if(dist(cursor,p)>.8)activity();
 cursor=p;
 if(!drag){hoverAt(p,e);return}
 let {start,n,kind}=drag;
 if(!drag.moved&&dist(start,p)>(e.pointerType==='touch'?6:4)){
  drag.moved=true;cancelTap();field.classList.add('drag');field.style.cursor=kind==='lasso'?'crosshair':'grabbing';
  if(kind==='move'&&state.focus){state.focus=null;state.note=false;status()}
 }
 if(!drag.moved)return;
 if(kind==='move'&&!state.frozen)trace.push({x:p.x,y:p.y,at:air});
 if(kind==='lasso'){
  if(dist(p,state.ink.at(-1))>1.3)state.ink.push(p);
  hover='';
 }else if(kind==='pan'){
  cam.x=cam.u=clamp(drag.cx+p.x-start.x,-W*cam.z*.69,W*cam.z*.69);
  cam.y=cam.v=clamp(drag.cy+p.y-start.y,-H*cam.z*.69,H*cam.z*.69)
 }else{
  let other=snapTarget(p,e.pointerType==='touch'?26:21,n);
  hover=other?.id||'';
  if(kind==='move'){
   let q=toWorld(p);
   n.x=clamp(q.x+drag.dx,rect.left*.65,W-rect.left*.65);n.y=clamp(q.y+drag.dy,rect.top,rect.bottom);
   n.vx=n.vy=0
  }else state.ink=[{x:n.sx,y:n.sy},p]
 }
 dirty=true
}
function snapTarget(p,r,n){
 const direct=nearest(p,r,n.id,false);
 if(direct)return direct;
 if(drag?.layout){
  let best=drag.layout.filter(t=>t.n!==n&&dist(p,t)<r&&Math.hypot(t.n.sx-t.x,t.n.sy-t.y)<r*2.7).sort((a,b)=>dist(a,p)-dist(b,p))[0];
  if(best)return best.n
 }
 return null
}
function release(e){
 touches.delete(e.pointerId);
 if(field.hasPointerCapture(e.pointerId))field.releasePointerCapture(e.pointerId);
 if(gesture){if(touches.size<2)gesture=null;return}
 if(!drag||e.pointerId!==drag.pid)return;
 let p=here(e),d=drag,n=d.n,other=n?snapTarget(p,e.pointerType==='touch'?26:21,n):null;
 activity();drag=null;field.classList.remove('drag');let path=state.ink;state.ink=[];cursor=blank();hover='';field.style.cursor='';
 if(!d.moved){
   if(n)queued(n.id,p);
   else if(state.mode==='browse'){if(state.focus)unselect();else wave(toWorld(p),1.1)}
   return
 }
 if(d.kind==='lasso'){
  path.push(p);let length=path.reduce((v,q,i)=>v+(i?dist(q,path[i-1]):0),0);
  if(n&&other&&dist(p,d.start)>.77*length){choose([n.id,other.id]);return}
  let keys=pts.filter(o=>circleHit({x:o.sx,y:o.sy},path)).map(o=>o.id);
  if(keys.length){state.picks=keys;status();noteTone(1)}else toast('No star centers inside the loop')
 }else if(n&&other){
  if(d.kind==='move'){n.x=d.point.x+d.dx;n.y=d.point.y+d.dy;n.vx=n.vy=0}
  choose([n.id,other.id])
 }else if(d.kind==='move'){commit(n);spread(n.id,false,.8);announce(name(n.id)+' moved')}
}
function cancelPointer(e){
 touches.delete(e.pointerId);
 if(gesture&&touches.size<2)gesture=null;
 if(drag?.pid===e.pointerId){clearMove();field.style.cursor='';cancelTap()}
}
field.addEventListener('pointerdown',press);
field.addEventListener('pointermove',move);
field.addEventListener('pointerup',release);
field.addEventListener('pointercancel',cancelPointer);
field.addEventListener('lostpointercapture',cancelPointer);
field.addEventListener('pointerleave',()=>{if(!drag){cursor=blank();hover='';dirty=true}});
field.addEventListener('wheel',e=>{
 if(e.ctrlKey||e.metaKey||drag||(!e.shiftKey&&!state.quiet))return;
 e.preventDefault();activity();zoomAt(cam.t*Math.exp(-clamp(e.deltaY,-155,155)*.00155),here(e))
},{passive:false});
for(let id of ['earth','moon','sat']){
 let el=$(id);
 let begin=()=>{activity();tool=id;hover='';cursor=blank();dirty=true},end=()=>{tool='';activity()};
 el.addEventListener('pointerenter',begin);el.addEventListener('pointerleave',end);el.addEventListener('focus',begin);el.addEventListener('blur',end)
}
for(let n of pts){
 n.el.addEventListener('click',e=>{if(!e.detail)tap(n.id)});
 n.el.addEventListener('focus',()=>{if(n.el.matches(':focus-visible')){
 activity();hover=n.id;if(n.sx<15||n.sy<10||n.sx>W-15||n.sy>H-15)fit(true)
 }});
 n.el.addEventListener('blur',()=>{hover='';dirty=true})
}
shadow.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||dlg.open)return;
 let k=e.key.toLowerCase(),id=e.target.dataset?.id,n=nodes[id];
 if(k==='escape'){
  if(!pop.hidden)closePop();else if(state.quiet)setQuiet(false);else if(state.note){state.note=false;status();frameSelection()}else unselect();
 }else if(k==='q'){setQuiet(!state.quiet)}
 else if(k==='f'){freeze()}
 else if(k==='p'&&n){pin(n)}
 else if(k==='+'||k==='='){zoomAt(cam.t*1.22)}
 else if(k==='-'){zoomAt(cam.t/1.22)}
 else if(n&&k.startsWith('arrow')){
  let offset=e.shiftKey?24:9;
  n.x=clamp(n.x+offset*((k==='arrowright')-(k==='arrowleft')),rect.left,rect.right);
  n.y=clamp(n.y+offset*((k==='arrowdown')-(k==='arrowup')),rect.top,rect.bottom);commit(n)
 }else return;
 e.preventDefault();activity()
});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){music.pause();soundContext?.suspend().catch(()=>{});clearMove();cancelTap()}
 else{if(state.sound){music.play().catch(()=>{state.sound=false;soundIcon()});soundContext?.resume().catch(()=>{})}lastFrame=performance.now();dirty=true}
});
new ResizeObserver(resize).observe(field);window.addEventListener('resize',resize);
smallMotion.addEventListener?.('change',e=>{if(e.matches&&!state.frozen)freeze()});
resize();status();lastFrame=lastAct=performance.now();
document.addEventListener('pointerdown',e=>{if(!e.composedPath().includes(host)&&!pop.hidden)closePop()});
document.fonts.ready.then(()=>{metrics.clear();renderCache.clear();dirty=true;for(let p of pts)p.dir=null});
scheduleFrame();
})();