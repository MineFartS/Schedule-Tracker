function createTimeTriggerRefresh() {
 ScriptApp.newTrigger('refresh')
   .timeBased()
   .everyDays(1).atHour(1)
   .create();
}
function createTimeTriggerSchedule() {
 ScriptApp.newTrigger('scheduleShifts')
   .timeBased()
   .everyDays(1).atHour(2)
   .create();
}