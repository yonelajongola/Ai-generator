const $ = (sel) => document.querySelector(sel);
const form = $("#poem-form");
const topicInput = $("#topic");
const generateBtn = $("#generate");
const poemEl = $("#poem");
const copyBtn = $("#copyBtn");
const downloadBtn = $("#downloadBtn");
const themeSel = $("#theme");
const fontSel = $("#font");
const linesRange = $("#lines");
const linesVal = $("#linesVal");
const signatureChk = $("#signature");

linesRange.addEventListener("input", () => {
  linesVal.textContent = linesRange.value;
});
themeSel.addEventListener("change", () => {
  document.body.classList.remove("light","dark","lavender");
  document.body.classList.add(themeSel.value);
});
fontSel.addEventListener("change", () => {
  document.body.classList.remove("serif","sans","handwriting");
  document.body.classList.add(fontSel.value);
});

function pick(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
function capitalize(s){ return s.charAt(0).toUpperCase()+s.slice(1); }

function generatePoem({topic, lines}){
  const templates=[
    `${capitalize(topic)} drifts softly in the air.`,
    `Whispers of ${topic} fill the night.`,
    `Gentle ${topic} blossoms bright.`,
    `${capitalize(topic)} settles under starlight.`,
  ];
  let poem=[];
  for(let i=0;i<lines;i++){ poem.push(pick(templates)); }
  return poem.join("\n");
}

form.addEventListener("submit", (e)=>{
  e.preventDefault();
  const topic=topicInput.value.trim()||"SheCodes";
  const lineCount=parseInt(linesRange.value,10);
  const withSignature=signatureChk.checked;
  setLoading(true);
  try{
    let poem=generatePoem({topic,lines:lineCount});
    if(withSignature){ poem+=`\n\n— ${topic} • ${new Date().toLocaleDateString()}`; }
    poemEl.textContent=poem;
  }finally{ setLoading(false); }
});

copyBtn.addEventListener("click", async()=>{
  if(!poemEl.textContent.trim()) return;
  await navigator.clipboard.writeText(poemEl.textContent.trim());
  copyBtn.textContent="Copied!"; setTimeout(()=>copyBtn.textContent="Copy",1200);
});

downloadBtn.addEventListener("click", ()=>{
  if(!poemEl.textContent.trim()) return;
  const blob=new Blob([poemEl.textContent.trim()],{type:"text/plain"});
  const url=URL.createObjectURL(blob);
  const a=document.createElement("a"); a.href=url; a.download="poem.txt";
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),500);
});

function setLoading(b){ generateBtn.disabled=b; generateBtn.classList.toggle("loading",b); }
