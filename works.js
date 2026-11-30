// The link to the Google Sheet where all the work is saved
var sheetLink = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQlmVLpJ8G0_ZpKOZ_AbrmwVI4vrKJlHz7gE4TEB5iRCENw9ZEaDk1fGymwMCYahE-tt5Rd-xcOnlcq/pub?gid=1271962363&single=true&output=csv";

// Read the Sheet
Papa.parse(sheetLink, {
    download: true,
    header: true,
    complete: function (results) {

        // The place in the page where the work will appear
        var box = document.getElementById("work");

        // Go through every row in the Sheet
        for (var row of results.data) {

            // Show only the work of this page's subject
            if (row["Subject"] == pageSubject) {

                // Unit and name of the student
                box.innerHTML += "<h3>" + row["Unit"] + " - " + row["Name"] + "</h3>";

                // A student can upload more than one file
                var links = row["Photo"].split(", ");

                for (var link of links) {
                    var id = link.split("id=")[1];
                    box.innerHTML += '<iframe src="https://drive.google.com/file/d/' + id + '/preview" width="600" height="800"></iframe>';
                }
            }
        }
    }
});
