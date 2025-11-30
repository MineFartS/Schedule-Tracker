function sendemail() {if(checkThenDisable()) {return}
var emailsheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Emails")
var sheet = SpreadsheetApp.getActiveSpreadsheet(); var sigval = [getVar(1,"Tracker Version"),getInfo(3)]
hour = Number(new Date().getHours()); if (hour > 6) {if (hour < 15) {
for (x=2; x<sheet.getRange("Emails!A2:A").getValues().length+2; x++) {
var values = emailsheet.getRange(`A${x}:F${x}`).getValues()[0]; var body = `
${values[2]}

---
Phil's Schedule Tracker (v${sigval[0]})
${sigval[1]}`
var time = [new Date().getHours() + new Date().getMinutes()/60, new Date(values[0]).getHours() + new Date(values[0]).getMinutes()/60];  var dif = Math.abs(time[0]-time[1]);  if (dif<.025) {if (values[4]&&values[5]) { if (values[3]) {} else {
GmailApp.sendEmail(getInfo(1),values[1],body);  emailsheet.getRange(x,4).setValue(true)}}}}} else {clearemails()}}
}

function clearemails() {var sheet = SpreadsheetApp.getActiveSpreadsheet(); var titles = sheet.getRange("Emails!B2:B").getValues()
for (x=0; x<titles.length; x++) {try {GmailApp.search(`subject:"${titles[x][0]}" from:(${getInfo(1)}) to:(${getInfo(1)})`)[0].moveToTrash()} catch {}}
}