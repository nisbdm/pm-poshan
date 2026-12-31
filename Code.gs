// PM POSHAN Google Apps Script backend
// Deploy as Web App: Execute as Me; access: Anyone with the link.
// Change ADMIN_PASSWORD before deployment.
const ADMIN_USER = "admin";
const ADMIN_PASSWORD = "ChangeMe123!";
const SHEETS = {
 attendance:["Date","School","Class","Boys","Girls","Meals","Remarks"],
 stock:["Date","School","Item","Opening","Received","Used","Balance","Unit","Remarks"],
 milk:["Date","School","Students","Quantity","Unit","Remarks"],
 eggs:["Date","School","Students","Eggs","Bananas","Remarks"],
 expenses:["Date","School","Category","Description","Amount","Remarks"]
};
function doPost(e){
 try{
  const p=JSON.parse(e.postData.contents||"{}");
  if(p.action==="login"){
   if(p.username!==ADMIN_USER||p.password!==ADMIN_PASSWORD)throw new Error("ತಪ್ಪಾದ ಬಳಕೆದಾರ ಹೆಸರು ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್");
   const t=Utilities.getUuid();CacheService.getScriptCache().put("auth_"+t,"1",21600);return out({ok:true,token:t});
  }
  if(!p.token||CacheService.getScriptCache().get("auth_"+p.token)!=="1")throw new Error("ಲಾಗಿನ್ ಅವಧಿ ಮುಗಿದಿದೆ. ಮತ್ತೆ ಲಾಗಿನ್ ಮಾಡಿ.");
  const ss=SpreadsheetApp.getActiveSpreadsheet();
  setup_(ss);
  if(p.action==="save"){save_(ss,p.school,p.type,p.data);return out({ok:true});}
  if(p.action==="dashboard")return out(dashboard_(ss,p.school));
  if(p.action==="report")return out(report_(ss,p.school,p.month));
  throw new Error("ಅಮಾನ್ಯ ವಿನಂತಿ");
 }catch(err){return out({ok:false,message:err.message||String(err)});}
}
function out(x){return ContentService.createTextOutput(JSON.stringify(x)).setMimeType(ContentService.MimeType.JSON);}
function setup_(ss){Object.keys(SHEETS).forEach(k=>{let s=ss.getSheetByName(k);if(!s){s=ss.insertSheet(k);s.appendRow(SHEETS[k]);}});}
function save_(ss,school,type,d){
 const s=ss.getSheetByName(type);if(!s)throw new Error("ತಪ್ಪಾದ ನಮೂದು ವಿಭಾಗ");
 let row;
 if(type==="attendance")row=[d.date,school,d.className,+d.boys,+d.girls,+d.meals,d.remarks||""];
 if(type==="stock"){let bal=+d.opening + +d.received - +d.used;row=[d.date,school,d.item,+d.opening,+d.received,+d.used,bal,d.unit,d.remarks||""];}
 if(type==="milk")row=[d.date,school,+d.students,+d.quantity,d.unit,d.remarks||""];
 if(type==="eggs")row=[d.date,school,+d.students,+d.eggs,+d.bananas,d.remarks||""];
 if(type==="expenses")row=[d.date,school,d.category,d.description,+d.amount,d.remarks||""];
 if(!row)throw new Error("ದಾಖಲೆ ಪ್ರಕಾರ ಸಿಗಲಿಲ್ಲ");
 s.appendRow(row);
}
function rows_(ss,name,school){let s=ss.getSheetByName(name);if(!s||s.getLastRow()<2)return [];return s.getRange(2,1,s.getLastRow()-1,s.getLastColumn()).getValues().filter(r=>r[1]===school);}
function dashboard_(ss,school){
 const a=rows_(ss,"attendance",school),m=rows_(ss,"milk",school),e=rows_(ss,"expenses",school);
 const recent=[];
 [["attendance",a],["milk",m],["expenses",e]].forEach(([t,rs])=>rs.slice(-3).forEach(r=>recent.push({date:String(r[0]),type:t,value:String(r[5]||r[3]||r[4]||"")})));
 return {meals:a.reduce((n,r)=>n+(+r[5]||0),0),attendance:a.reduce((n,r)=>n+(+r[3]||0)+(+r[4]||0),0),milk:m.reduce((n,r)=>n+(+r[3]||0),0),expenses:e.reduce((n,r)=>n+(+r[4]||0),0),recent:recent.slice(-6)};
}
function report_(ss,school,month){
 const start=month+"-01", prefix=month;
 const sum=(name,idx)=>rows_(ss,name,school).filter(r=>String(r[0]).slice(0,7)===prefix).reduce((n,r)=>n+(+r[idx]||0),0);
 return {"ಹಾಜರಾತಿ (ಗಂಡು + ಹೆಣ್ಣು)":sum("attendance",3)+sum("attendance",4),"ಊಟ ವಿತರಣೆ":sum("attendance",5),"ಹಾಲು":sum("milk",3),"ಮೊಟ್ಟೆಗಳು":sum("eggs",3),"ಬಾಳೆಹಣ್ಣು":sum("eggs",4),"ಒಟ್ಟು ಖರ್ಚು (₹)":sum("expenses",4)};
}
function doGet(){return HtmlService.createHtmlOutput("PM POSHAN API is running. Use the website interface.");}
