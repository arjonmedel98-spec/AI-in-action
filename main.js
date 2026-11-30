// Edit this to change tool groups, tools, and their videos.
// Internal tools have no videos yet — replace url/embed with real links when ready.
var TOOLGROUPS=[
 {group:"Internal AI Tools",chip:"Week 2 · Oct 5–9",desc:"AI tools available within our company. Start here to learn the basics.",tools:[
  {name:"Microsoft Copilot",videos:[
   {title:"Microsoft Copilot Tutorial for Beginners",by:"YouTube",desc:"A basic, beginner-friendly walkthrough of Copilot.",url:"https://www.youtube.com/watch?v=MnWHkogCVXY",embed:"https://www.youtube.com/embed/MnWHkogCVXY"},
   {title:"6 New Microsoft Copilot Features You'll Want to Try",by:"YouTube",desc:"The newest Copilot features, added September 2026.",url:"https://www.youtube.com/watch?v=1qlpFw_EvmY",embed:"https://www.youtube.com/embed/1qlpFw_EvmY"},
   {title:"Every Level of Copilot Agents Explained in 13 Minutes",by:"YouTube",desc:"How Copilot agents work, from basic to advanced.",url:"https://www.youtube.com/watch?v=QO31VbeWM8M",embed:"https://www.youtube.com/embed/QO31VbeWM8M"}
  ]},
  {name:"Cogniflow",videos:[
   {title:"Cogniflow | Brain Tumor Recognition done with No-code AI",by:"Cogniflow",desc:"An example of building a no-code image recognition model.",url:"https://www.youtube.com/watch?v=BEPasYDlAcE",embed:"https://www.youtube.com/embed/BEPasYDlAcE"},
   {title:"Cogniflow | AI No-code Speech Transcription done easily",by:"Cogniflow",desc:"An example of building a no-code speech transcription model.",url:"https://www.youtube.com/watch?v=ShwV_ow-uC0",embed:"https://www.youtube.com/embed/ShwV_ow-uC0"},
   {title:"Build AI Models In Minutes with Cogniflow",by:"Cogniflow",desc:"A quick overview of building AI models with Cogniflow.",url:"https://www.youtube.com/watch?v=VDny1-MCBfA",embed:"https://www.youtube.com/embed/VDny1-MCBfA"}
  ]}
 ]},
 {group:"External AI Tools",chip:"Week 3 · Oct 12–16",desc:"Popular AI assistants you can explore outside our systems.",tools:[
  {name:"ChatGPT",videos:[
   {title:"Every ChatGPT Work Concept Explained for Normal People",by:"YouTube",desc:"A plain-language walkthrough of ChatGPT's work-related features.",url:"https://www.youtube.com/watch?v=5JecLUhLoKM",embed:"https://www.youtube.com/embed/5JecLUhLoKM"},
   {title:"How to Use New ChatGPT Work in 12 Minutes",by:"YouTube",desc:"A quick, practical tour of ChatGPT's work tools.",url:"https://www.youtube.com/watch?v=MpVX4fMXv0A",embed:"https://www.youtube.com/embed/MpVX4fMXv0A"},
   {title:"8 ChatGPT Agents That Do My Work for Me",by:"YouTube",desc:"Real examples of ChatGPT agents handling everyday tasks.",url:"https://www.youtube.com/watch?v=ubzhh4kMCLo",embed:"https://www.youtube.com/embed/ubzhh4kMCLo"}
  ]},
  {name:"Gemini",videos:[
   {title:"Learn Google Gemini Prompting in 5 Minutes",by:"YouTube",desc:"Quick prompt fundamentals useful for any role.",url:"https://www.youtube.com/watch?v=mRWY7vpZ0b4",embed:"https://www.youtube.com/embed/mRWY7vpZ0b4"},
   {title:"Gemini Spark Tutorial in 7 Minutes",by:"YouTube",desc:"Turning Gemini into an agent that runs and automates recurring work.",url:"https://www.youtube.com/watch?v=DGdIx1O8BN8",embed:"https://www.youtube.com/embed/DGdIx1O8BN8"},
   {title:"Master 85% of Google Gemini in 12 Minutes",by:"Jeff Su",desc:"A practical tour covering most of what you'll use day to day.",url:"https://www.youtube.com/watch?v=Uy6LcpyGj7w",embed:"https://www.youtube.com/embed/Uy6LcpyGj7w"}
  ]},
  {name:"Claude",videos:[
   {title:"Learn 80% of Claude Cowork in Under 20 Minutes",by:"Jeff Su",desc:"The most-watched Claude Cowork walkthrough, covering the essentials.",url:"https://www.youtube.com/watch?v=z9rdrNrkvDY",embed:"https://www.youtube.com/embed/z9rdrNrkvDY"},
   {title:"Getting started with Projects in Claude.ai",by:"Anthropic",desc:"Official tutorial on using Projects to organize ongoing team work.",url:"https://www.youtube.com/watch?v=GJ5jTgcbRHA",embed:"https://www.youtube.com/embed/GJ5jTgcbRHA"},
   {title:"How to Build an AI Agent with Claude Code",by:"YouTube",desc:"A tutorial on building an AI agent with Claude Code.",url:"https://www.youtube.com/watch?v=bcM9dP_uXJU",embed:"https://www.youtube.com/embed/bcM9dP_uXJU"}
  ]}
 ]}
];
var app=document.getElementById("app");
TOOLGROUPS.forEach(function(s){
  var sec=document.createElement("section");sec.className="group";
  var head=document.createElement("div");head.className="sec-head";
  var h=document.createElement("h2");h.textContent=s.group;
  var c=document.createElement("span");c.className="chip";c.textContent=s.chip;
  head.appendChild(h);head.appendChild(c);
  var d=document.createElement("p");d.className="sec-desc";d.textContent=s.desc;
  sec.appendChild(head);sec.appendChild(d);
  s.tools.forEach(function(tool){
    var tsec=document.createElement("div");tsec.className="tool-block";
    var th=document.createElement("h3");th.className="tool-title";th.textContent=tool.name;
    var g=document.createElement("div");g.className="grid grid-3";
    tool.videos.forEach(function(v){
      var card=document.createElement("div");card.className="card";
      var t=document.createElement("div");t.className="thumb";
      if(v.embed){
        var f=document.createElement("iframe");f.src=v.embed;f.title=v.title;f.loading="lazy";
        f.allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        f.setAttribute("allowfullscreen","");f.referrerPolicy="strict-origin-when-cross-origin";
        t.appendChild(f);
      }else{
        var ph=document.createElement("div");ph.className="ph";ph.textContent=tool.name;t.appendChild(ph);
      }
      var b=document.createElement("div");b.className="body";
      if(v.by){var by=document.createElement("div");by.className="by";by.textContent=v.by;b.appendChild(by)}
      var t3=document.createElement("h4");t3.textContent=v.title;
      var pp=document.createElement("p");pp.textContent=v.desc;
      b.appendChild(t3);b.appendChild(pp);
      var a=document.createElement("a");a.className="btn"+(v.url?"":" off");
      a.textContent=v.url?"Open on YouTube":"Coming soon";
      if(v.url){a.href=v.url;a.target="_blank";a.rel="noopener"}
      b.appendChild(a);
      card.appendChild(t);card.appendChild(b);g.appendChild(card);
    });
    tsec.appendChild(th);tsec.appendChild(g);sec.appendChild(tsec);
  });
  app.appendChild(sec);
});

// Edit this list to change the latest announcements.
var ANNOUNCEMENTS=[
 {date:"December 4",title:"Automation Pitch Winner",text:"The winner of the Automation Pitch will be announced."},
 {date:"Weekly through December",title:"The Weekly AI Boost",text:"Continues weekly through December. Share an AI prompt plus a brief explanation via the form."},
 {date:"December 7\u201322",title:"Spot the Flaw (AI Edition)",text:"Find hidden mistakes in AI-generated content."},
 {date:"December 7\u201325",title:"Vision in Motion",text:"Built from the Automation Pitch idea."}
];
(function(){
  var root=document.getElementById("announce");
  if(!root||!ANNOUNCEMENTS.length)return;
  var box=document.createElement("div");box.className="ann-box";
  var label=document.createElement("div");label.className="ann-label";label.textContent="Latest announcements";
  var viewport=document.createElement("div");viewport.style.overflow="hidden";
  var track=document.createElement("div");track.className="ann-track";track.setAttribute("aria-live","off");
  ANNOUNCEMENTS.forEach(function(a,i){
    var s=document.createElement("div");s.className="ann-slide";
    s.setAttribute("role","group");s.setAttribute("aria-label",(i+1)+" of "+ANNOUNCEMENTS.length);
    var d=document.createElement("div");d.className="date";d.textContent=a.date;
    var t=document.createElement("h3");t.textContent=a.title;
    var p=document.createElement("p");p.textContent=a.text;
    s.appendChild(d);s.appendChild(t);s.appendChild(p);track.appendChild(s);
  });
  viewport.appendChild(track);
  var ctrl=document.createElement("div");ctrl.className="ann-ctrl";
  var dots=document.createElement("div");dots.className="ann-dots";
  var arrows=document.createElement("div");arrows.className="ann-arrows";
  var prev=document.createElement("button");prev.type="button";prev.textContent="\u2039";prev.setAttribute("aria-label","Previous announcement");
  var next=document.createElement("button");next.type="button";next.textContent="\u203A";next.setAttribute("aria-label","Next announcement");
  arrows.appendChild(prev);arrows.appendChild(next);
  var idx=0,timer=null,btns=[];
  ANNOUNCEMENTS.forEach(function(_,i){
    var b=document.createElement("button");b.type="button";b.className="ann-dot";b.setAttribute("aria-label","Go to announcement "+(i+1));
    b.onclick=function(){go(i);restart()};dots.appendChild(b);btns.push(b);
  });
  function go(i){
    idx=(i+ANNOUNCEMENTS.length)%ANNOUNCEMENTS.length;
    track.style.transform="translateX(-"+(idx*100)+"%)";
    btns.forEach(function(b,k){b.setAttribute("aria-current",k===idx?"true":"false")});
  }
  function restart(){stop();
    if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    timer=setInterval(function(){go(idx+1)},6000);}
  function stop(){if(timer){clearInterval(timer);timer=null}}
  prev.onclick=function(){go(idx-1);restart()};
  next.onclick=function(){go(idx+1);restart()};
  box.addEventListener("mouseenter",stop);box.addEventListener("mouseleave",restart);
  box.addEventListener("focusin",stop);box.addEventListener("focusout",restart);
  ctrl.appendChild(dots);ctrl.appendChild(arrows);
  box.appendChild(label);box.appendChild(viewport);box.appendChild(ctrl);root.appendChild(box);
  go(0);restart();
})();

// Calendar of activities. type: "major" (biweekly/monthly) or "minor" (weekly).
// s/e are start and end dates (YYYY-MM-DD). To add an item, copy a line, change the dates (d is the label shown), the text (t) and the type.
var CALENDAR=[
 {week:"Oct 5 – 9",events:[
  {d:"Oct 5–9",s:"2026-10-05",e:"2026-10-09",t:"Week 2 — Internal AI Tools: short video reels featuring Cogniflows and Copilot",type:"major"}
 ]},
 {week:"Oct 12 – 16",events:[
  {d:"Oct 12–16",s:"2026-10-12",e:"2026-10-16",t:"Week 3 — External AI Tools: short video reels featuring ChatGPT, Gemini, and Claude",type:"major"}
 ]},
 {week:"Oct 19 – 23",events:[
  {d:"Oct 19–27",s:"2026-10-19",e:"2026-10-27",t:"Copilot Prompt Challenge: agents submit prompts for Duda Copilot",type:"major"}
 ]},
 {week:"Oct 26 – 30",events:[
  {d:"Until Oct 27",s:"2026-10-26",e:"2026-10-27",t:"Copilot Challenge: prompt submissions",type:"major"},
  {d:"Oct 29",s:"2026-10-29",e:"2026-10-29",t:"AI Unfiltered: The Podcast",type:"major"}
 ]}
];
// December activities (same format as above).
var CALENDAR_DEC=[
 {d:"Dec 4",s:"2026-12-04",e:"2026-12-04",t:"Automation Pitch: winner announcement",type:"major"},
 {d:"Dec 7–22",s:"2026-12-07",e:"2026-12-22",t:"Spot the Flaw (AI Edition): find hidden mistakes in AI-generated content",type:"major"},
 {d:"Dec 7–25",s:"2026-12-07",e:"2026-12-25",t:"Vision in Motion: built from the Automation Pitch idea",type:"major"},
 {d:"Jan 4–5",s:"2027-01-04",e:"2027-01-05",t:"Spot the Flaw (AI Edition): winner announcement",type:"major"},
 {d:"Jan 4–5",s:"2027-01-04",e:"2027-01-05",t:"Vision in Motion: winner announcement",type:"major"},
 {d:"Through December",s:"2026-12-01",e:"2026-12-31",t:"The Weekly AI Boost: continues weekly through December",type:"minor"}
];
// November activities (same format as above).
var CALENDAR_NOV=[
 {d:"Nov 9–13",s:"2026-11-09",e:"2026-11-13",t:"Prompt to Prototype: agents build an AI-generated UI/UX homepage mockup with an AI design tool",type:"major"},
 {d:"Nov 16–20",s:"2026-11-16",e:"2026-11-20",t:"Automation Pitch: teams submit an AI-built deck pitching a process to automate (all teams required)",type:"major"},
 {d:"Nov 26",s:"2026-11-26",e:"2026-11-26",t:"AI Unfiltered: The Podcast — Work Smarter, Not Harder",type:"major"},
 {d:"Nov – Dec",s:"2026-11-01",e:"2026-12-31",t:"The Weekly AI Boost: share an AI prompt plus a brief explanation via the form",type:"minor"}
];
(function(){
  var root=document.getElementById("calendar");
  if(!root)return;
  var MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  var DOW=["Mon","Tue","Wed","Thu","Fri"];
  function P(s){return new Date(s+"T00:00:00")}
  function sameDay(a,b){return a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate()}
  var t0=new Date();var today=new Date(t0.getFullYear(),t0.getMonth(),t0.getDate());

  // cfg: month (label), monthIndex (0-11), first (a Monday), weeks, events, defaultDay
  function buildCalendar(cfg){
    var evs=cfg.events;
    function eventsOn(date){return evs.filter(function(e){return P(e.s)<=date&&date<=P(e.e)})}
    var wrap=document.createElement("div");wrap.className="cal";
    var head=document.createElement("div");head.className="cal-head";
    var m=document.createElement("span");m.className="m";m.textContent=cfg.month;
    var h2=document.createElement("h2");h2.textContent="Calendar of Activities";
    head.appendChild(m);head.appendChild(h2);
    var lg=document.createElement("div");lg.className="cal-legend";
    [["Major activity","var(--accent)"],["Minor activity","var(--minor)"]].forEach(function(x){
      var sp=document.createElement("span");var i=document.createElement("i");i.style.background=x[1];
      sp.appendChild(i);sp.appendChild(document.createTextNode(x[0]));lg.appendChild(sp);
    });
    var body=document.createElement("div");body.className="cal-body";
    var grid=document.createElement("div");grid.className="cal-grid";
    DOW.forEach(function(n){var h=document.createElement("div");h.className="cal-dow";h.textContent=n;grid.appendChild(h)});
    var detail=document.createElement("div");detail.className="cal-detail";detail.setAttribute("aria-live","polite");
    var cells=[];
    function render(date){
      cells.forEach(function(c){c.btn.setAttribute("aria-pressed",sameDay(c.date,date)?"true":"false")});
      detail.textContent="";
      var h=document.createElement("h4");
      h.textContent=DOW[(date.getDay()+6)%7]+", "+MON[date.getMonth()]+" "+date.getDate();
      detail.appendChild(h);
      var list=eventsOn(date);
      if(!list.length){var n=document.createElement("p");n.className="none";n.textContent="No activities on this day.";detail.appendChild(n);return}
      list.forEach(function(ev){
        var el=document.createElement("div");el.className="cal-ev "+ev.type;
        var d=document.createElement("div");d.className="d";d.textContent=ev.d;
        var t=document.createElement("div");t.className="t";t.textContent=ev.t;
        el.appendChild(d);el.appendChild(t);detail.appendChild(el);
      });
    }
    for(var w=0;w<cfg.weeks;w++){for(var d=0;d<5;d++){
      var date=new Date(cfg.first.getFullYear(),cfg.first.getMonth(),cfg.first.getDate()+w*7+d);
      var list=eventsOn(date);
      var btn=document.createElement("button");btn.type="button";
      var inM=date.getMonth()===cfg.monthIndex;btn.className="cal-day"+(inM||list.some(function(e){return e.type==="major"})?"":" out")+(inM&&sameDay(date,today)?" today":"");
      btn.setAttribute("aria-pressed","false");
      btn.setAttribute("aria-label",MON[date.getMonth()]+" "+date.getDate()+": "+(list.length?list.map(function(e){return e.t}).join("; "):"no activities"));
      var num=document.createElement("span");num.className="num";
      num.textContent=(date.getDate()===1?MON[date.getMonth()]+" ":"")+date.getDate();
      btn.appendChild(num);
      list.forEach(function(e){var b=document.createElement("span");b.className="bar "+e.type;btn.appendChild(b)});
      (function(dt){btn.onclick=function(){render(dt)}})(date);
      grid.appendChild(btn);cells.push({date:date,btn:btn});
    }}
    var hint=document.createElement("p");hint.className="cal-hint";hint.textContent="Tap a date to see what's happening.";
    body.appendChild(grid);body.appendChild(hint);body.appendChild(detail);
    wrap.appendChild(head);wrap.appendChild(lg);wrap.appendChild(body);root.appendChild(wrap);
    var start=cfg.defaultDay;
    cells.forEach(function(c){if(sameDay(c.date,today)&&c.date.getMonth()===cfg.monthIndex)start=today});
    render(start);
  }

  var oct=[];CALENDAR.forEach(function(w){w.events.forEach(function(e){oct.push(e)})});
  // November sits above October. Nov 1 is a Sunday, so the grid starts Mon Nov 2 and runs 6 weeks to include Nov 30.
  // December sits above November. Dec 1 is a Tuesday, so the grid starts Mon Nov 30 and runs 6 weeks to include Jan 4–5.
  buildCalendar({month:"December",monthIndex:11,first:new Date(2026,10,30),weeks:6,events:CALENDAR_DEC,defaultDay:new Date(2026,11,4)});
  buildCalendar({month:"November",monthIndex:10,first:new Date(2026,10,2),weeks:6,events:CALENDAR_NOV,defaultDay:new Date(2026,10,9)});
  buildCalendar({month:"October",monthIndex:9,first:new Date(2026,8,28),weeks:5,events:oct,defaultDay:new Date(2026,9,1)});
})();

// Featured slides (shown below the announcements). Edit this list to change the slides.
// img: image file in the same folder. facts: small label/value pairs. cta is optional.
var SLIDES=[
 {tag:"Now open",title:"Duda Copilot Prompt Challenge",sub:"3 winners \u00b7 \u20b1500 each",
  text:"Submit a useful prompt that boosts productivity, simplifies daily tasks, and makes website changes easier. Explain how it works and how it helps the team.",
  facts:[["Submit","October 19–27, 2026"],["Entries","1 per designer"],["Judging","Managers vote on usefulness and team benefit"],["Winners","Announced October 30, 2026"]],
  cta:{label:"Email your entry",href:"mailto:arjon.medel@thryv.com?subject=Duda%20Copilot%20Prompt%20Challenge%20entry"},
  img:"Copilot_Prompt_Challenge_1.jpg",alt:"Duda Copilot Prompt Challenge poster with submission period, entry guidelines, judging criteria and winner announcement."},
 {"tag": "Prompt to Prototype · Winner", "title": "Ken Aquino", "sub": "PR Team", "text": "Turn a client brief for BlueValve Plumbing Co. into a homepage mockup using an AI-powered design tool.", "facts": [["Team", "PR Team"], ["Reward", "₱500 per winning entry"]], "img": "p2p-ken-aquino.png", "alt": "Prompt to Prototype winner: Ken Aquino, PR Team. ₱500 per winning entry."},
 {"tag": "Prompt to Prototype · Winner", "title": "Wilmar Rivera", "sub": "Sensis Team", "text": "Turn a client brief for BlueValve Plumbing Co. into a homepage mockup using an AI-powered design tool.", "facts": [["Team", "Sensis Team"], ["Reward", "₱500 per winning entry"]], "img": "p2p-wilmar-rivera.png", "alt": "Prompt to Prototype winner: Wilmar Rivera, Sensis Team. ₱500 per winning entry."},
 {"tag": "Prompt to Prototype · Winner", "title": "Carl Ularte", "sub": "WML Team", "text": "Turn a client brief for BlueValve Plumbing Co. into a homepage mockup using an AI-powered design tool.", "facts": [["Team", "WML Team"], ["Reward", "₱500 per winning entry"]], "img": "p2p-carl-ularte.png", "alt": "Prompt to Prototype winner: Carl Ularte, WML Team. ₱500 per winning entry."},
 {"tag": "Prompt to Prototype · Winner", "title": "Luke Arceo", "sub": "Offline Team", "text": "Turn a client brief for BlueValve Plumbing Co. into a homepage mockup using an AI-powered design tool.", "facts": [["Team", "Offline Team"], ["Reward", "₱500 per winning entry"]], "img": "p2p-luke-arceo.png", "alt": "Prompt to Prototype winner: Luke Arceo, Offline Team. ₱500 per winning entry."},
 {"tag": "The Weekly AI Boost", "title": "Charles Eduard Español", "sub": "Shared prompt", "text": "Quick business logo branding generation for websites or general use.", "facts": [["Shared by", "Charles Eduard Español"], ["Prompt", "Refine a logo into a website-ready brand package"]], "img": "weekly-boost-charles-espanol.png", "alt": "Weekly AI Boost prompt shared by Charles Eduard Español: logo branding generation for websites."},
 {"tag": "The Weekly AI Boost", "title": "Carl Anthony Galang", "sub": "Shared prompt", "text": "Checks links, buttons and duplicated images across the website. Use it in Duda Copilot with all filters removed and “Site” selected.", "facts": [["Shared by", "Carl Anthony Galang"], ["Use it in", "Duda Copilot"]], "img": "weekly-boost-carl-galang.png", "alt": "Weekly AI Boost prompt shared by Carl Anthony Galang: website link, button and duplicate image check."}
];
(function(){
  var root=document.getElementById("showcase");
  if(!root||!SLIDES.length)return;
  var box=document.createElement("div");box.className="sc-box";
  var vp=document.createElement("div");vp.className="sc-viewport";
  var track=document.createElement("div");track.className="sc-track";track.setAttribute("aria-live","off");
  SLIDES.forEach(function(s,i){
    var sl=document.createElement("div");sl.className="sc-slide";
    sl.setAttribute("role","group");sl.setAttribute("aria-label",(i+1)+" of "+SLIDES.length);
    var bg=document.createElement("div");bg.className="sc-bg";bg.style.backgroundImage="url('"+s.img+"')";bg.setAttribute("aria-hidden","true");
    var copy=document.createElement("div");copy.className="sc-copy";
    var tag=document.createElement("span");tag.className="sc-tag";tag.textContent=s.tag;
    var h=document.createElement("h2");h.textContent=s.title;
    var sub=document.createElement("p");sub.className="sc-sub";sub.textContent=s.sub;
    var p=document.createElement("p");p.className="sc-text";p.textContent=s.text;
    copy.appendChild(tag);copy.appendChild(h);copy.appendChild(sub);copy.appendChild(p);
    var dl=document.createElement("dl");dl.className="sc-facts";
    s.facts.forEach(function(f){
      var w=document.createElement("div");
      var dt=document.createElement("dt");dt.textContent=f[0];
      var dd=document.createElement("dd");dd.textContent=f[1];
      w.appendChild(dt);w.appendChild(dd);dl.appendChild(w);
    });
    copy.appendChild(dl);
    if(s.cta){var a=document.createElement("a");a.className="sc-cta";a.href=s.cta.href;a.textContent=s.cta.label;copy.appendChild(a)}
    var media=document.createElement("div");media.className="sc-media";
    var link=document.createElement("a");link.href=s.img;link.target="_blank";link.rel="noopener";link.setAttribute("aria-label","Open full-size image: "+s.title);
    var img=document.createElement("img");img.src=s.img;img.alt=s.alt;
    if(i>0)img.loading="lazy";
    link.appendChild(img);media.appendChild(link);
    sl.appendChild(bg);sl.appendChild(copy);sl.appendChild(media);track.appendChild(sl);
  });
  vp.appendChild(track);
  var ctrl=document.createElement("div");ctrl.className="sc-ctrl";
  var dots=document.createElement("div");dots.className="sc-dots";
  var arrows=document.createElement("div");arrows.className="sc-arrows";
  var prev=document.createElement("button");prev.type="button";prev.textContent="\u2039";prev.setAttribute("aria-label","Previous slide");
  var next=document.createElement("button");next.type="button";next.textContent="\u203A";next.setAttribute("aria-label","Next slide");
  arrows.appendChild(prev);arrows.appendChild(next);
  var idx=0,timer=null,btns=[];
  SLIDES.forEach(function(s,i){
    var b=document.createElement("button");b.type="button";b.className="sc-dot";b.setAttribute("aria-label","Go to slide "+(i+1)+": "+s.title);
    b.onclick=function(){go(i);restart()};dots.appendChild(b);btns.push(b);
  });
  function go(i){
    idx=(i+SLIDES.length)%SLIDES.length;
    track.style.transform="translateX(-"+(idx*100)+"%)";
    btns.forEach(function(b,k){b.setAttribute("aria-current",k===idx?"true":"false")});
  }
  function restart(){stop();
    if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    timer=setInterval(function(){go(idx+1)},9000);}
  function stop(){if(timer){clearInterval(timer);timer=null}}
  prev.onclick=function(){go(idx-1);restart()};
  next.onclick=function(){go(idx+1);restart()};
  box.addEventListener("mouseenter",stop);box.addEventListener("mouseleave",restart);
  box.addEventListener("focusin",stop);box.addEventListener("focusout",restart);
  ctrl.appendChild(dots);ctrl.appendChild(arrows);
  box.appendChild(vp);box.appendChild(ctrl);root.appendChild(box);
  go(0);restart();
})();

// Podcast episode videos (shown above the featured slides), newest first. Same card format as the video hub.
// To add another episode, copy an item and change the text and embed link.
var PODCAST_VIDEOS=[
 {chip:"Nov 26",heading:"Latest Episode",title:"AI Unfiltered: The Podcast",sub:"Work Smarter, Not Harder",by:"Episode recording",desc:"Watch the full recording of the episode.",btn:"Open recording",
  embed:"https://thryv-my.sharepoint.com/personal/medela01_thryv_com/_layouts/15/embed.aspx?UniqueId=30b0fdfd-f1f1-447a-8b3d-9144ea440067&embed=%7B%22ust%22%3Atrue%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create",
  iframeTitle:"AI Unfiltered The Podcast  Work Smarter, Not Harder-20261126_143021UTC-Meeting Recording.mp4"},
 {chip:"Oct 30",heading:"Previous Episode",title:"AI Unfiltered: The Podcast",sub:"AI Era: Opportunity or Uncertainty?",by:"Episode recording",desc:"Watch the full recording of the previous session.",btn:"Open recording",
  embed:"https://thryv-my.sharepoint.com/personal/medela01_thryv_com/_layouts/15/embed.aspx?UniqueId=f5980ff7-bcf4-446b-81c8-88a29987cc44&embed=%7B%22ust%22%3Atrue%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create",
  iframeTitle:"AI Unfiltered Podcast AI Era Opportunity or Uncertainty-20261030_143027UTC-Meeting Recording.mp4"}
];
(function(){
  var root=document.getElementById("podvideo");
  if(!root||!PODCAST_VIDEOS.length)return;
  PODCAST_VIDEOS.forEach(function(v){
    var item=document.createElement("div");item.className="pod-item";
    var head=document.createElement("div");head.className="sec-head";
    var h=document.createElement("h2");h.textContent=v.heading;
    var c=document.createElement("span");c.className="chip";c.textContent=v.chip;
    head.appendChild(h);head.appendChild(c);
    var card=document.createElement("div");card.className="card wide";
    var t=document.createElement("div");t.className="thumb";
    var f=document.createElement("iframe");f.src=v.embed;f.title=v.iframeTitle;f.loading="lazy";
    f.setAttribute("allowfullscreen","");f.setAttribute("scrolling","no");f.setAttribute("frameborder","0");
    t.appendChild(f);
    var b=document.createElement("div");b.className="body";
    var by=document.createElement("div");by.className="by";by.textContent=v.by;
    var t4=document.createElement("h4");t4.textContent=v.title;
    var sub=document.createElement("div");sub.className="sub";sub.textContent=v.sub;
    var p=document.createElement("p");p.textContent=v.desc;
    var a=document.createElement("a");a.className="btn";a.textContent=v.btn;a.href=v.embed;a.target="_blank";a.rel="noopener";
    [by,t4,sub,p,a].forEach(function(x){b.appendChild(x)});
    card.appendChild(t);card.appendChild(b);
    item.appendChild(head);item.appendChild(card);root.appendChild(item);
  });
})();
