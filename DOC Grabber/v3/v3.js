const cal = [CalendarApp.getCalendarById(PropertiesService.getScriptProperties().getProperty('Calendar')),CalendarApp.getOwnedCalendarById("c_bb2230fe402c1d348dba955f2c2943f7bc4b3f396d7b2a0b679ce01118875f6d@group.calendar.google.com")]
const today = new Date()

function run() {

refresh()

var row = 1; var today = new Date()
var events = cal[0].getEvents(new Date(today.getFullYear()-2,today.getMonth()), new Date(today.getFullYear()+2,today.getMonth()))
var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Blad3")

sheet.clearContents(); sheet.getRange("A1:B1").setValues([["Title","Date"]])


for (x=0; x<events.length; x++) {

var date = new Date(events[x].getStartTime())
var info = [events[x].getTitle(),`${Number(date.getMonth())+1}/${date.getDate()}/${date.getFullYear()}`]

if (info[0].search("Day")<0) {} else {
var row = row+1
sheet.getRange(`A${row}:B${row}`).setValues([info])
}}

var events = cal[0].getEvents(new Date(today.getFullYear()-2,today.getMonth()), new Date(today.getFullYear()+2,today.getMonth()))

for (x=0; x<events.length; x++) {if (events[x].getTitle().search("Day")<0) {} else {if (events[x].getTitle().search("HS")<0) {} else {
Logger.log([events[x].getTitle(),events[x].getAllDayStartDate()])
cal[1].createAllDayEvent(events[x].getTitle().substring(0,5),events[x].getAllDayStartDate())
}}}

var events = cal[1].getEvents(new Date(today.getFullYear()-2,today.getMonth()), new Date(today.getFullYear()+2,today.getMonth()))
for (x=0; x<events.length; x++) {
events[x].deleteEvent()
}
    // Hide Rows in HS Sheet

// Declare constants
var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("HS")
var today = getVar(1,"Date Num")
var range = sheet.getRange("A2:A")

// Get Date Values

range.setNumberFormat("0")
var values = range.getValues()
range.setNumberFormat('ddd", "m"/"d"/"yy')

// Hide Rows with Past Days
for (x=2; x<values.length+2; x++) {

hiderow("row","HS!A"+String(x),values[x-2][0]>today+24 || values[x-2][0]<today)
}


}