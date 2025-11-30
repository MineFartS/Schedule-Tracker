function refresh() {

  // Get current datetime.
  timezone = "GMT+" + new Date().getTimezoneOffset()/60
  var now = Utilities.formatDate(new Date(), timezone, "yyyy-MM-dd'T'HH:mm:ss'Z'");
  
  // Opens the active spreadsheet file.
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // Gets the developer metadata object.
  const developerMetaData = ss.getDeveloperMetadata();

  // Check if our metadata key has already been created.
  firstRun = true
  modifiedTime = false
  for (var i = 0; i < developerMetaData.length; i++) {
    if (developerMetaData[i].getKey() == 'modifiedTime') {
      firstRun = false
      modifiedTime = developerMetaData[i]
    }
  }

  if (firstRun) {
    // Adds the key 'modifiedTime' and sets the value to the current datetime in the developer metadata for the spreadsheet.
    ss.addDeveloperMetadata('modifiedTime', now);
    // console.log(`Key: modifiedTime, Value: ${now}`);
  }
  else {
    // Updates the value of the metadata key.
    modifiedTime.setValue(now);
    // console.log(`Key: ${modifiedTime.getKey()}, Value: ${modifiedTime.getValue()}`);
  }

}