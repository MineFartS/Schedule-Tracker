function scheduleShifts() {
  var spreadsheet = SpreadsheetApp.getActiveSheet();
  var calendarID = spreadsheet.getRange("Cal-Grab!B1").getValue();

  try {
    var eventCal = CalendarApp.getCalendarById(calendarID);
    if (!eventCal) {
      throw new Error("Calendar not found. Check the calendar ID.");
    }

    var signups = spreadsheet.getRange("Cal-Grab!B4:D12").getValues();

    for (var x = 0; x < signups.length; x++) {
      var shift = signups[x];
      var volunteer = shift[0];
      var startTime = shift[1];
      var endTime = shift[2];

      eventCal.createEvent(volunteer, startTime, endTime);
    }
  } catch (error) {
    Logger.log("Error: " + error.message);
  }
}
