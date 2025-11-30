function disableScripts() {
resetTriggers(); getVar(2,"Calendar Active",false)
getVar(2,"Email Active",false); getVar(2,"Active",false)
}

function setup() {
try{var ui = SpreadsheetApp.getUi()} catch{}

var mode = ui.alert("Do you have an existing schedule to import?",ui.ButtonSet.YES_NO)

if (mode == "YES") {
var sheets = [SpreadsheetApp.openByUrl(ui.prompt('Please paste the url to your old tracker below').getResponseText()),SpreadsheetApp.getActiveSpreadsheet()]


}
// Enable Scripts ---------------------------------------------------------------



var result = ui.alert("Would you like to integrate your schedule with other utilities?", ui.ButtonSet.OK_CANCEL)

// Setup Calendar
if (getVar(1,"Calendar Active")) {} else {
  var result = ui.alert("Would you like to set up a Google Calendar for your schedule?",ui.ButtonSet.YES_NO_CANCEL)
  if (String(result).includes("YES")) {ScriptApp.newTrigger('triggerFunctions').timeBased().everyDays(1).atHour(17).create()
  getVar(2,"Calendar Active",true); if (getInfo(2) == null) {CalendarApp.createCalendar("Phil's Schedule Tracker")}}}

// Setup Email
if (getVar(1,"Email Active")) {} else {
  var result = ui.alert("Would you like to recieve emails alerts for your schedule?",ui.ButtonSet.YES_NO_CANCEL)
  if (String(result).includes("YES")) {

  // 10 Min Reminders
  var result = ui.alert("Would you like email reminders about 10 minutes before each class?", ui.ButtonSet.YES_NO_CANCEL)
  SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Emails").getRange("F3:F12").setValue(result=="YES")

  // 7:00am Schedule Outline
  var result = ui.alert("Would you like an email at the start of each day that outlines your schedule?", ui.ButtonSet.YES_NO_CANCEL); SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Emails").getRange("F2").setValue(result=="YES")
  ScriptApp.newTrigger('sendemail').timeBased().everyMinutes(1).create(); getVar(2,"Email Active",true)}}
triggerFunctions(); notifydoc()
// Finish Setup -----------------------------------------------------------------
SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Schedule").getDrawings()[0].setPosition(2,3,0,0).setHeight(1).setWidth(1)
hiderow("row","Schedule!C3",true); hiderow("row","Schedule!C4",false)

if (mode == "NO") {SpreadsheetApp.getActiveSpreadsheet().setActiveSheet(SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Setup")); ui.alert("Please fill out the setup page with your schedule",ui.ButtonSet.OK)} else {
getVarCust(true,sheets[0],"Active",false)

var ranges = [SpreadsheetApp.openByUrl(getVar(1,"Ranges")).getSheetByName("v"+getVarCust(false,sheets[0],"Tracker Version")), SpreadsheetApp.openByUrl(getVar(1,"Ranges")).getSheetByName("v"+getVar(1,"Tracker Version"))]

for (x=0; x<ranges[1].getRange("B2:B").getValues().length; x++) {try {var data = sheets[0].getRange(ranges[0].getRange("B2:B").getValues()[x][0]).getValues(); sheets[1].getRange(ranges[1].getRange("B2:B").getValues()[x][0]).setValues(data)} catch {} }}
getVar(2,"Active",true); resetTriggers()
}

function refresh() {var range = SpreadsheetApp.getActiveSpreadsheet().getRange("Schedule!A2");range.setValue(" ");range.setValue("")}

function checkThenDisable() {if (getVar(1,"Active") == false){disableScripts();return true}else{return false}}

function triggerFunctions() {
if(checkThenDisable()) {return}

try { refresh() }catch{}; try { createCalEvents() }catch{}
try { SpreadsheetApp.getActiveSpreadsheet().getRange("Emails!D2:D").clearContent() }catch{}

}
function resetTriggers() {
var triggers = ScriptApp.getProjectTriggers();
for (var i = 0; i < triggers.length; i++) {
ScriptApp.deleteTrigger(triggers[i])
}}