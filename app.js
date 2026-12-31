// Set your deployed Google Apps Script Web App URL below.
const API_URL = "https://script.google.com/macros/s/AKfycbyHJTJC4REjjEX0V-A1b1JS3aDzcR2YT5L7o_3ZrTFnIRc5P-MI-W-wxvu1no5WHamoQA/exec";
let token = sessionStorage.getItem("pm_token") || "";
const $ = id => document.getElementById(id);
const today = new Date().toISOString().slice(0,10);
document.querySelectorAll('input[type="date"]').forEach(x=>x.value=today);
$("today").textContent=new Date().toLocaleDateString("kn-IN",{weekday:"long",year:"numeric",month:"long",day:"numeric"});
$("dateChip").textContent=$("today").textContent;
$("reportMonth").value=today.slice(0,7);
function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2800)}
function showPage(name){document.querySelectorAll(".page").forEach(p=>p.classList.add("hidden"));$(name).classList.remove("hidden");document.querySelectorAll(".nav").forEach(b=>b.classList.toggle("active",b.dataset.page===name));$("pageTitle").textContent=document.querySelector(`[data-page="${name}"]`)?.textContent.trim()||"ಡ್ಯಾಶ್‌ಬೋರ್ಡ್";$("sidebar").classList.remove("open")}
document.querySelectorAll(".nav").forEach(b=>b.onclick=()=>showPage(b.dataset.page));
document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>showPage(b.dataset.go));
$("menuBtn").onclick=()=>$("sidebar").classList.toggle("open");
async function api(action,data={}){if(API_URL.startsWith("PASTE_"))throw Error("ಮೊದಲು app.js ನಲ್ಲಿ Apps Script Web App URL ಸೇರಿಸಿ.");const r=await fetch(API_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action,token,school:$("schoolSelect").value,...data})});const j=await r.json();if(!j.ok)throw Error(j.message||"ದೋಷ ಸಂಭವಿಸಿದೆ");return j}
function setLoggedIn(ok){$("loginPanel").classList.toggle("hidden",ok);$("content").classList.toggle("hidden",!ok);$("logoutBtn").classList.toggle("hidden",!ok)}
async function refresh(){try{let r=await api("dashboard");$("mealTotal").textContent=r.meals||0;$("attendanceTotal").textContent=r.attendance||0;$("milkTotal").textContent=r.milk||0;$("expenseTotal").textContent="₹"+Number(r.expenses||0).toLocaleString("en-IN");$("recent").textContent=r.recent?.length?r.recent.map(x=>`${x.date} · ${x.type} · ${x.value}`).join("　 |　 "):"ಇನ್ನೂ ದಾಖಲೆಗಳಿಲ್ಲ."}catch(e){toast(e.message)}}
$("loginBtn").onclick=async()=>{try{let old=token;token="";let r=await api("login",{username:$("username").value,password:$("password").value});token=r.token;sessionStorage.setItem("pm_token",token);setLoggedIn(true);toast("ಲಾಗಿನ್ ಯಶಸ್ವಿಯಾಗಿದೆ");refresh()}catch(e){token="";$("loginMsg").textContent=e.message}};
$("logoutBtn").onclick=()=>{token="";sessionStorage.removeItem("pm_token");setLoggedIn(false)};
if(token){setLoggedIn(true);refresh()}else setLoggedIn(false);
document.querySelectorAll("form[data-action]").forEach(form=>form.onsubmit=async ev=>{ev.preventDefault();const data=Object.fromEntries(new FormData(form).entries());try{await api("save",{type:form.dataset.action,data});toast("ದಾಖಲೆ ಯಶಸ್ವಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ");form.reset();form.querySelector('[name="date"]').value=today;refresh()}catch(e){toast(e.message)}});
$("loadReport").onclick=async()=>{try{let r=await api("report",{month:$("reportMonth").value});$("reportResult").innerHTML=`<table class="report-table"><tr><th>ವಿವರ</th><th>ಒಟ್ಟು</th></tr>${Object.entries(r).map(([k,v])=>`<tr><td>${k}</td><td>${v}</td></tr>`).join("")}</table>`}catch(e){toast(e.message)}};
$("printBtn").onclick=()=>window.print();
