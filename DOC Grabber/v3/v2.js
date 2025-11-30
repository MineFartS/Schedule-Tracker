function v2(){

var cal = CalendarApp.getCalendarById("4ppknaskfkdivnnbba6062f19gu4s707@import.calendar.google.com")

var today = new Date()

var events = cal.getEvents( new Date(today.getFullYear()-2,today.getMonth()), new Date(today.getFullYear()+2,today.getMonth()))

var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Blad3")

sheet.clearContents()

var row = 1
for (x=0; x<events.length; x++) {
var date = ""
var date = events[x].getStartTime()
var date = `${date.getMonth()}/${date.getDate()}/${date.getFullYear()}`
if (events[x].getTitle().search("Day") == -1) {
} else {
var row = row+1
sheet.getRange("A".concat(row)).setValue(events[x].getTitle())
sheet.getRange("B".concat(row)).setValue(date)

}}}