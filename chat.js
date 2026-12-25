const chat=document.querySelector("#chat"), input=document.querySelector("input");
function message(text,user=false) {
  const el=document.createElement("article");
  el.textContent=text;
  if(user) el.className="user";
  chat.append(el);
  return el;
}
function ask(q){
  if(!q.trim()) return;
  message(q,true);
  const hi=/[\u0900-\u097f]/.test(q), results=search(q);
  const reply=message(results.length?
    (hi?"संबंधित WHO जानकारी (अंग्रेज़ी में)":"Related WHO reading"):
    (hi?"कृपया ऊपर दी गई सूची से कोई विषय चुनें।":"I couldn’t match a disease name. Choose one of the five topics above."));
  for(const row of results){
    const a=document.createElement("a");
    a.href=row.url;
    a.target="_blank";
    a.rel="noopener noreferrer";
    a.textContent=(row.rank<1?"Possible match · ":"")+(hi?row.hindi:row.name)+" ↗";
    reply.append(a);
  }
  chat.scrollTop=chat.scrollHeight;
  input.value="";
}
for(const [name] of topics){
  const button=document.createElement("button");
  button.textContent=name;
  button.onclick=()=>ask(name);
  document.querySelector("nav").append(button);
}
document.querySelector("form").onsubmit=e=>{e.preventDefault();ask(input.value)};
document.querySelector("#clear").onclick=()=>{chat.replaceChildren();input.value="";input.focus()};
