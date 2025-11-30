function triggers(del) {
if (del) {
var triggers = ScriptApp.getProjectTriggers();
for (var i = 0; i < triggers.length; i++) {
ScriptApp.deleteTrigger(triggers[i]);
}} else {
ScriptApp.newTrigger('export_gcal_to_gsheet').timeBased().everyDays(1).create();
}
}

function refresh() {
var cell = SpreadsheetApp.getActiveSpreadsheet().getRange("Blad2!A1")

cell.setValue(" ")
cell.setValue("")
}

function doGet() {
  refresh()
}

function getVar(method,label,input) {
values = SpreadsheetApp.getActiveSpreadsheet().getRange("Backend!A2:C").getValues()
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