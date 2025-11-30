function notifydoc() {
var doc = SpreadsheetApp.openByUrl(getVar(1,"Download List"))
var details = [SpreadsheetApp.getActiveSpreadsheet().getOwner().getEmail(),"v".concat(getVar(1,"Tracker Version")),`=timevalue("${datetime(new Date())[0]}")+datevalue("${datetime(new Date())[1]}")`] 
var values = doc.getRange(`List!A2:C`).getValues()
if (String(values).search(`${details[0]},${details[1]},`) > 0) {
} else {
for (x=0; x<values.length; x++) {
if (values[x][0] == "") {
for (y=0; y<3; y++) {
doc.getSheetByName('List').getRange(x+2,y+1).setValue(details[y])
}return}}}}

function reset() {
hiderow("row","Schedule!C3",true); hiderow("row","Schedule!C4",true)
SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Schedule").getDrawings()[0].setPosition(2,3,0,0).setHeight(415).setWidth(1000)
resetTriggers()

var ranges = ["Emails!F2:F"]
var variables = ["Active","Active Copy URL","Calendar ID","Calendar Active","Email","Email Active"]

var ranges1 = SpreadsheetApp.openByUrl(getVar(1,"Ranges")).getSheetByName("v"+getVar(1,"Tracker Version")).getRange("B2:B").getValues()

for (x=0; x<ranges1.length; x++) {
if (ranges1[x][0] == "") {} else {
ranges.push(ranges1[x][0])
}}

for (x=0; x<variables.length; x++) {
getVar(3,variables[x])}

for (x=0; x<ranges.length; x++) {try {
SpreadsheetApp.getActiveSpreadsheet().getRange(ranges[x]).clearContent()
} catch {}}

// Hide backend pages
var sheets = SpreadsheetApp.getActiveSpreadsheet().getSheets()
SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Schedule").showSheet()
for (var x = 0; x < sheets.length; x++) {
if (sheets[x].getName() == "Schedule") {
} else {
SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheets[x].getName()).hideSheet()}}

SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Setup").showSheet()
}

function onOpen() {
// Create Menu
var devs = ["27phunt"]
try{var ui = SpreadsheetApp.getUi()} catch{}
if (devs.indexOf(SpreadsheetApp.getActiveSpreadsheet().getOwner().getEmail().split("@")[0]) !== -1) {
  ui.createMenu('Dev').addItem('Reset', 'reset').addItem('Enable Scripts','enableScripts').addItem('Disable Scripts','disableScripts').addItem('Create Cal Events','createCalEvents').addItem('Send Email','sendemail').addToUi()
}
ui.createMenu('Manage Schedule').addSeparator()
  .addItem('Disable Integrations','disableScripts')
  .addSeparator().addItem('Refresh Calendar Events','createCalEvents')
  .addSeparator().addToUi()
}