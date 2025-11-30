function createCalEvents() {deleteCalEvents()

// Get The Active Date on the D.O.C. Grabber
var date = new Date(getVarCust(false,SpreadsheetApp.openByUrl(getVar(1,"D.O.C. Grabber")),"Date"))
var date = [date.getFullYear(),date.getMonth(),date.getDate()]

if (getVar(1,"Calendar Active")) {
var values = SpreadsheetApp.getActiveSheet().getRange("Events!A2:E").getValues()
for (var x = 0; x < values.length; x++) {
if (values[x][0]) { if (values[x][1]) { 
CalendarApp.getCalendarsByName("Phil's Schedule Tracker")[0].createAllDayEvent(values[x][2],new Date(date[0],date[1],date[2]))
} else {var time = [new Date(values[x][3]),new Date(values[x][4])]
var startTime = new Date(date[0],date[1],date[2],time[0].getHours(),time[0].getMinutes())
var endTime = new Date(date[0],date[1],date[2],time[1].getHours(),time[1].getMinutes())
CalendarApp.getCalendarById(getInfo(2)).createEvent(values[x][2], startTime, endTime,)}}}}
// Additional
hiderow("row","Schedule!A3",SpreadsheetApp.getActiveSheet().getRange("OtherEvents-C1!A1").getValue()==false)
hiderow("row","Schedule!A4",SpreadsheetApp.getActiveSheet().getRange("Schedule!A4").getValue())
}

function deleteCalEvents() {try {
var events = CalendarApp.getOwnedCalendarById(getInfo(2)).getEventsForDay(new Date(getVarCust(false,SpreadsheetApp.openByUrl(getVar(1,"D.O.C. Grabber")),"Date")))
for (var i = 0; i < events.length; i++) {events[i].deleteEvent()}} catch {}
}