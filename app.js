(() => {
  const $ = id => document.getElementById(id);
  const STORAGE_KEY = "nangrongActivityCalendarEvents";
  const today = new Date(); today.setHours(0,0,0,0);
  let currentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  let events = loadEvents(), teacherMode = false, currentView = "calendar", selectedId = null;

  function loadEvents(){
    try { const saved = localStorage.getItem(STORAGE_KEY); return saved ? JSON.parse(saved) : [...window.initialEvents]; }
    catch(e){ return [...window.initialEvents]; }
  }
  function saveEvents(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(events)); }
  const pad = n => String(n).padStart(2,"0");
  const dateKey = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
  const parseDate = s => { const [y,m,d]=s.split("-").map(Number); return new Date(y,m-1,d); };
  const thaiDate = (s, opts={day:"numeric",month:"long",year:"numeric"}) => parseDate(s).toLocaleDateString("th-TH",opts);
  const monthTitle = d => d.toLocaleDateString("th-TH",{month:"long",year:"numeric"});
  const filtered = () => {
    const q=$("searchInput").value.trim().toLowerCase(), audience=$("audienceFilter").value, type=$("typeFilter").value;
    return events.filter(e => (!q || [e.title,e.place,e.department,e.description].join(" ").toLowerCase().includes(q)) &&
      (audience==="all" || e.audience===audience || e.audience==="ทั้งหมด") && (type==="all" || e.type===type));
  };
  function render(){
    $("monthTitle").textContent=monthTitle(currentMonth);
    $("calendarHeading").textContent=`ปฏิทินกิจกรรม ${monthTitle(currentMonth)}`;
    const grid=$("calendarGrid"); grid.innerHTML=["อา.","จ.","อ.","พ.","พฤ.","ศ.","ส."].map(x=>`<div class="weekday">${x}</div>`).join("");
    const first=new Date(currentMonth.getFullYear(),currentMonth.getMonth(),1), start=new Date(first); start.setDate(first.getDate()-first.getDay());
    const shown=filtered();
    for(let i=0;i<42;i++){
      const d=new Date(start); d.setDate(start.getDate()+i); const key=dateKey(d);
      const dayEvents=shown.filter(e=>e.date===key);
      const cell=document.createElement("div"); cell.className="day-cell"+(d.getMonth()!==currentMonth.getMonth()?" muted-day":"")+(key===dateKey(today)?" today":"");
      cell.innerHTML=`<div class="day-number">${d.getDate()}</div>`;
      dayEvents.slice(0,3).forEach(e=>{const b=document.createElement("button");b.className=`event-badge type-${e.type}`;b.textContent=e.title;b.title=e.title;b.addEventListener("click",ev=>{ev.stopPropagation();showDetails(e.id)});cell.appendChild(b);});
      if(dayEvents.length>3){const more=document.createElement("div");more.className="more-events";more.textContent=`+ อีก ${dayEvents.length-3} รายการ`;cell.appendChild(more);}
      cell.addEventListener("click",()=>{if(teacherMode){openForm(null,key)}else if(dayEvents.length){showDetails(dayEvents[0].id)}else toast(`วันที่ ${thaiDate(key)} ยังไม่มีกิจกรรม`);});
      grid.appendChild(cell);
    }
    renderUpcoming(shown); renderList(shown);
  }
  function renderUpcoming(items){
    const upcoming=items.filter(e=>parseDate(e.date)>=today).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,5);
    $("upcomingList").innerHTML=upcoming.length?upcoming.map(e=>{const d=parseDate(e.date);return `<div class="upcoming-item" data-id="${e.id}"><div class="date-tile"><strong>${d.getDate()}</strong><span>${d.toLocaleDateString("th-TH",{month:"short"})}</span></div><div class="upcoming-info"><strong>${esc(e.title)}</strong><small>${esc(e.time||"ไม่ระบุเวลา")} · ${esc(e.place||"ไม่ระบุสถานที่")}</small><span class="type-label">${esc(e.type)}</span></div></div>`}).join(""):'<div class="empty-state">ยังไม่มีกิจกรรมที่กำลังจะมาถึง</div>';
    document.querySelectorAll(".upcoming-item").forEach(el=>el.addEventListener("click",()=>showDetails(el.dataset.id)));
  }
  function renderList(items){
    const sorted=[...items].sort((a,b)=>a.date.localeCompare(b.date));
    $("eventList").innerHTML=sorted.length?sorted.map(e=>`<div class="list-event" data-id="${e.id}"><div class="list-date">${thaiDate(e.date,{day:"numeric",month:"short"})}</div><div><strong>${esc(e.title)}</strong><small>${esc(e.time||"ไม่ระบุเวลา")} · ${esc(e.place||"-")} · ${esc(e.type)}</small></div></div>`).join(""):'<div class="empty-state">ไม่พบกิจกรรมตามเงื่อนไขที่เลือก</div>';
    document.querySelectorAll(".list-event").forEach(el=>el.addEventListener("click",()=>showDetails(el.dataset.id)));
  }
  function esc(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function showDetails(id){
    const e=events.find(x=>x.id===id);if(!e)return;selectedId=id;
    $("modalTitle").textContent=e.title;
    $("modalBody").innerHTML=`<div class="detail-row"><span>วันที่</span><strong>${thaiDate(e.date)}</strong></div><div class="detail-row"><span>เวลา</span><strong>${esc(e.time||"ไม่ระบุ")}</strong></div><div class="detail-row"><span>สถานที่</span><strong>${esc(e.place||"ไม่ระบุ")}</strong></div><div class="detail-row"><span>ประเภท</span><strong>${esc(e.type)}</strong></div><div class="detail-row"><span>กลุ่มเป้าหมาย</span><strong>${esc(e.audience)}</strong></div><div class="detail-row"><span>หน่วยงาน</span><strong>${esc(e.department||"ไม่ระบุ")}</strong></div><div class="detail-description">${esc(e.description||"ไม่มีรายละเอียดเพิ่มเติม")}</div>`;
    $("modalActions").classList.toggle("hidden",!teacherMode);$("eventModal").classList.remove("hidden");
  }
  function openForm(id=null,date=dateKey(today)){
    const e=events.find(x=>x.id===id);$("eventForm").reset();$("eventId").value=e?.id||"";$("formTitle").textContent=e?"แก้ไขกิจกรรม":"เพิ่มกิจกรรมใหม่";
    $("eventName").value=e?.title||"";$("eventDate").value=e?.date||date;$("eventTime").value=e?.time||"";
    $("eventType").value=e?.type||"วิชาการ";$("eventAudience").value=e?.audience||"นักศึกษา ปวช.-ปวส.";
    $("eventPlace").value=e?.place||"";$("eventDepartment").value=e?.department||"";$("eventDescription").value=e?.description||"";
    $("formModal").classList.remove("hidden");
  }
  function closeModals(){$("eventModal").classList.add("hidden");$("formModal").classList.add("hidden");}
  function toast(msg){$("toast").textContent=msg;$("toast").classList.remove("hidden");setTimeout(()=>$("toast").classList.add("hidden"),2600);}
  $("prevBtn").onclick=()=>{currentMonth.setMonth(currentMonth.getMonth()-1);render()};
  $("nextBtn").onclick=()=>{currentMonth.setMonth(currentMonth.getMonth()+1);render()};
  $("todayBtn").onclick=()=>{currentMonth=new Date(today.getFullYear(),today.getMonth(),1);render()};
  ["searchInput","audienceFilter","typeFilter"].forEach(id=>$(id).addEventListener(id==="searchInput"?"input":"change",render));
  $("modeBtn").onclick=()=>{teacherMode=!teacherMode;$("modeBtn").textContent=teacherMode?"ออกจากโหมดครู":"เข้าสู่โหมดครู";$("addBtn").classList.toggle("hidden",!teacherMode);$("modeBtn").classList.toggle("btn-primary",teacherMode);render();toast(teacherMode?"เปิดโหมดครูแล้ว":"กลับสู่มุมมองทั่วไป");};
  $("addBtn").onclick=()=>openForm();
  $("calendarViewBtn").onclick=()=>{currentView="calendar";$("calendarPanel").classList.remove("hidden");$("detailPanel").classList.remove("hidden");$("listPanel").classList.add("hidden");$("calendarViewBtn").classList.add("active");$("listViewBtn").classList.remove("active")};
  $("listViewBtn").onclick=()=>{currentView="list";$("calendarPanel").classList.add("hidden");$("detailPanel").classList.add("hidden");$("listPanel").classList.remove("hidden");$("listViewBtn").classList.add("active");$("calendarViewBtn").classList.remove("active")};
  $("closeModal").onclick=closeModals;$("closeForm").onclick=closeModals;$("cancelForm").onclick=closeModals;
  $("eventModal").addEventListener("click",e=>{if(e.target===$("eventModal"))closeModals()});
  $("formModal").addEventListener("click",e=>{if(e.target===$("formModal"))closeModals()});
  $("editEventBtn").onclick=()=>{const id=selectedId;closeModals();openForm(id)};
  $("deleteEventBtn").onclick=()=>{const e=events.find(x=>x.id===selectedId);if(e&&confirm(`ยืนยันลบกิจกรรม "${e.title}" หรือไม่?`)){events=events.filter(x=>x.id!==selectedId);saveEvents();closeModals();render();toast("ลบกิจกรรมเรียบร้อยแล้ว")}};
  $("eventForm").onsubmit=e=>{e.preventDefault();const id=$("eventId").value||`event-${Date.now()}`;const item={id,title:$("eventName").value.trim(),date:$("eventDate").value,time:$("eventTime").value.trim(),type:$("eventType").value,audience:$("eventAudience").value,place:$("eventPlace").value.trim(),department:$("eventDepartment").value.trim(),description:$("eventDescription").value.trim()};if(!item.title||!item.date)return;const index=events.findIndex(x=>x.id===id);if(index>=0)events[index]=item;else events.push(item);saveEvents();currentMonth=new Date(parseDate(item.date).getFullYear(),parseDate(item.date).getMonth(),1);closeModals();render();toast(index>=0?"แก้ไขกิจกรรมเรียบร้อยแล้ว":"เพิ่มกิจกรรมเรียบร้อยแล้ว")};
  $("year").textContent=today.getFullYear()+543;render();
})();