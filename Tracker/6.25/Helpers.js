function hiderow(rowColumn,cell,tf) {
var cellvalues = String(cell).split("!")
var hidesheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(cellvalues[0])
var cursheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet()
SpreadsheetApp.getActiveSpreadsheet().setActiveSheet(hidesheet)
var row = SpreadsheetApp.getActiveSheet().getRange(cellvalues[1])
if (tf) {
if(rowColumn == "row"){
  hidesheet.hideRow(row)
} else {
  hidesheet.hideColumn(row)
}} else {
if(rowColumn == "row"){
  hidesheet.unhideRow(row)
} else {
  hidesheet.unhideColumn(row)
}
}
SpreadsheetApp.getActiveSpreadsheet().setActiveSheet(cursheet)
}

function datetime(date) {
var time = "".concat(date.getHours(),":",date.getMinutes(),":",date.getSeconds())
var day = "".concat(date.getMonth()+1,"/",date.getDate(),"/",date.getFullYear())
return [time,day]
}

function getVar(method,label,input,doc) {
if (doc) {
values = SpreadsheetApp.openByUrl(getVar(1,"D.O.C. Grabber")).getRange("Backend!A2:C").getValues()
} else {
values = SpreadsheetApp.getActiveSpreadsheet().getRange("Backend!A2:C").getValues()
}
/*
1. Read
2. Write
3. Clear
4. Lock
5. Unlock
*/
if (method == 1) {
// 1
for (x=0; x<values.length; x++) {
if (values[x][0] == label) {
return values[x][1]
}}
// 1
}if (method == 2) {
// 2
for (x=0; x<values.length; x++) {
if (values[x][0] == label) { if (values[x][2]) {return false} else {
SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Backend").getRange(x+2,2).setValue(input)
return true}}}
// 2
}if (method == 3) {
// 3
for (x=0; x<values.length; x++) {
if (values[x][0] == label) { if (values[x][2]) {return false} else {
SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Backend").getRange(x+2,2).clearContent()
return true}}}
// 3
}if (method == 4) {
// 4
for (x=0; x<values.length; x++) {
if (values[x][0] == label) {
SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Backend").getRange(x+2,3).setValue(true)
}}
// 4
}if (method == 5) {
// 5
for (x=0; x<values.length; x++) {
if (values[x][0] == label) {
SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Backend").getRange(x+2,3).setValue(false)
}}
// 5
}}

function getInfo(method,parameter1) {
/*
1. Email
2. Calendar
3. Active Tracker URL
4. User's First Name
*/
if (method == 1) { try{
//1
return SpreadsheetApp.getActiveSpreadsheet().getOwner().getEmail()
//1
} catch { return null}}if (method == 2) { try{
//2
return CalendarApp.getCalendarsByName("Phil's Schedule Tracker")[0].getId()
//2
} catch { return null}}if (method == 3) { try{
//3
return SpreadsheetApp.getActiveSpreadsheet().getUrl()
//3
}catch{return null}}if (method == 4) { try{
//4
return ContactsApp.getContactsByEmailAddress(SpreadsheetApp.getActiveSpreadsheet().getOwner().getEmail())[0].getGivenName()
//4
}catch{return null}}
}

function getVarCust(write,sheet,label,input) {

if (write) {for (x=1; x<21; x++) {try {
if (sheet.getSheetByName("Backend").getRange(x,1).getValue() == label) {
if (sheet.getSheetByName("Backend").getRange(x,3).getValue()) {} else {
// Write
sheet.getSheetByName("Backend").getRange(x,2).setValue(input)
}}}catch{}}} else {

for (x=1; x<21; x++) {try {if (sheet.getSheetByName("Backend").getRange(x,1).getValue() == label) {
// Read
var out = sheet.getSheetByName("Backend").getRange(x,2).getValue()
}}catch{}}; try {return out} catch {return null}
}}
