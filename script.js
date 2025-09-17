
document.addEventListener("DOMContentLoaded", ()=>{
  // Language switch (anchors or buttons)
  const controls = document.querySelectorAll(".lang-switch [data-lang]");
  if(controls.length){
    controls.forEach(ctrl=>{
      ctrl.addEventListener("click", (e)=>{
        e.preventDefault();
        const lang = ctrl.dataset.lang;
        document.documentElement.setAttribute("lang", lang);
        document.querySelectorAll("[data-ar][data-en]").forEach(el=>{
          el.textContent = el.getAttribute(`data-${lang}`) || el.textContent;
        });
        controls.forEach(c=>c.classList.remove("active"));
        ctrl.classList.add("active");
      });
    });
  }

  // Mobile nav toggle
  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  if(toggle && navLinks){
    toggle.addEventListener("click", ()=> navLinks.classList.toggle("is-open"));
  }
});





// === POLISH 2.0: Nav toggle + Pro Chatbot ===
(function(){
  // Nav toggle (mobile)
  const header = document.querySelector('header.nav');
  const toggle = header?.querySelector('.nav-toggle');
  if(toggle && header){
    toggle.addEventListener('click', ()=> header.classList.toggle('show'));
  }

  // Login modal
  const loginOpen = document.getElementById("loginOpen");
  const loginModal = document.getElementById("loginModal");
  const loginClose = document.getElementById("loginClose");
  if(loginOpen && loginModal){
    loginOpen.addEventListener("click", ()=> loginModal.classList.add("show"));
    (loginClose || loginModal).addEventListener("click", (e)=>{
      if(e.target===loginModal || e.target===loginClose) loginModal.classList.remove("show");
    });
    document.addEventListener("keydown", (e)=>{
      if(e.key==="Escape") loginModal?.classList.remove("show");
    });
  }

  // Notifications
  const notifBtn = document.getElementById("notifBtn");
  const notifCount = document.getElementById("notifCount");
  if(notifBtn && notifCount){
    notifBtn.addEventListener("click", ()=>{
      let n = parseInt(notifCount.textContent||"0",10);
      if(n>0){notifCount.textContent="0"; notifCount.style.display="none";}
      else{notifCount.textContent="3"; notifCount.style.display="inline-block";}
    });
  }

  // Chatbot (pro)
    const botFab = document.getElementById("chatbotFab");
  const botWin = document.getElementById("chatbotWindow");
  const botInput = document.getElementById("chatbotInput");
  const botSend = document.getElementById("chatbotSend");
  const botFile = document.getElementById("chatbotFile");
  const body = botWin?.querySelector(".chatbot-body");

  function addMsg(text, me=false, isFile=false, fileName=""){
    if(!body) return;
    const wrap = document.createElement("div");
    const msg = document.createElement("div");
    msg.className = "chatbot-msg" + (me ? " me" : "") + (isFile ? " file-preview" : "");
    
    if(isFile && fileName){
      if(fileName.match(/\.(jpg|jpeg|png|gif)$/i)){
        const img = document.createElement("img");
        img.src = URL.createObjectURL(text);
        img.alt = fileName;
        msg.appendChild(img);
        msg.appendChild(document.createTextNode(fileName));
      } else {
        msg.textContent = `File: ${fileName}`;
      }
    } else {
      msg.textContent = text;
    }
    
    const meta = document.createElement("div");
    meta.className = "chatbot-meta";
    meta.textContent = new Date().toLocaleTimeString();
    wrap.appendChild(msg);
    wrap.appendChild(meta);
    wrap.style.alignSelf = me ? "flex-end" : "flex-start";
    body.appendChild(wrap);
    body.scrollTop = body.scrollHeight;
  }

  function addTyping(){
    const t = document.createElement("div");
    t.className = "chatbot-msg";
    t.dataset.typing = "1";
    t.textContent = "…";
    body.appendChild(t);
    body.scrollTop = body.scrollHeight;
    return t;
  }

  function removeTyping(node){
    if(node && node.parentNode) node.parentNode.removeChild(node);
  }

  function botReply(text){
    const tip = addTyping();
    setTimeout(()=>{ removeTyping(tip); addMsg(text); }, 600);
  }

  const chips = [
    "How to report a case?",
    "Where can I adopt?",
    "How to sponsor a pet?",
    "Volunteer near me"
  ];

  function buildChips(){
    const bar = document.createElement("div");
    bar.className = "chatbot-chips";
    chips.forEach(c=>{
      const b = document.createElement("button");
      b.type="button";
      b.className="chatbot-chip";
      b.textContent=c;
      b.addEventListener("click", ()=>{
        addMsg(c, true);
        botReply("Thanks! Here's info about: " + c);
      });
      bar.appendChild(b);
    });
    botWin.appendChild(bar);
  }

  if(botFab && botWin){
    botFab.addEventListener("click", ()=> botWin.classList.toggle("show"));
    if(body && body.childElementCount===1){
      addMsg("Hello! I'm your RahmaHearts assistant. How can I help today?");
    }
    buildChips();
  }

  function sendInput(){
    const t = botInput?.value.trim();
    if(t){
      addMsg(t, true);
      botReply("Got it! We received: " + t);
      botInput.value = "";
    }
  }

  botSend?.addEventListener("click", sendInput);
  botInput?.addEventListener("keydown", (e)=>{ if(e.key==="Enter"){ e.preventDefault(); sendInput(); } });

  if(botFile){
    botFile.addEventListener("change", (e)=>{
      const file = e.target.files[0];
      if(file){
        addMsg(file, true, true, file.name);
        botReply(`Received file: ${file.name}`);
        botFile.value = "";
      }
    });
  }
})();
