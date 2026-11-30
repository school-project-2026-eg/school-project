// The link to the Google Sheet where all the work is saved
var sheetLink = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQlmVLpJ8G0_ZpKOZ_AbrmwVI4vrKJlHz7gE4TEB5iRCENw9ZEaDk1fGymwMCYahE-tt5Rd-xcOnlcq/pub?gid=1271962363&single=true&output=csv";

// Read the Sheet
Papa.parse(sheetLink, {
    download: true,
    complete: function (results) {

        // The place in the page where the work will appear
        var box = document.getElementById("work");

        // Go through every row in the Sheet (row 0 is the titles, so we start from 1)
        for (var i = 1; i < results.data.length; i++) {
            var row = results.data[i];

            // The columns: 0 = time, 1 = name, 2 = subject, 3 = unit, 4 = photos
            var name = row[1];
            var subject = row[2];
            var unit = row[3];
            var photos = row[4];

            // Show only the work of this page's subject
            // (if the subject has this page's word in it, like "History")
            if (subject && subject.includes(pageSubject)) {

                // Unit and name of the student
                box.innerHTML += "<h3>Unit " + unit + " - " + name + "</h3>";

                // A student can upload more than one file
                var links = photos.split(", ");

                for (var link of links) {
                    var id = link.split("id=")[1];
                    box.innerHTML += '<iframe src="https://drive.google.com/file/d/' + id + '/preview" width="600" height="800"></iframe>';
                }
            }
        }
    }
});
