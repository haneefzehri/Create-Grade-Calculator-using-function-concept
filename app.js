
function getGrade(per) {
    if (per >= 80) {
        return "A+";
    } else if (per >= 70) {
        return "A";
    } else if (per >= 60) {
        return "B";
    } else if (per >= 50) {
        return "C";
    } else if (per >= 40) {
        return "D";
    } else {
        return "Fail";
    }
}
function calculateResult() {
    var s1 = Number(prompt("Enter English Marks"));
    var s2 = Number(prompt("Enter Math Marks"));
    var s3 = Number(prompt("Enter Science Marks"));
    var s4 = Number(prompt("Enter Computer Marks"));
    var s5 = Number(prompt("Enter Urdu Marks"));

    var total = s1 + s2 + s3 + s4 + s5;
    var per = total / 5;

    var grade = getGrade(per);

    alert("Total: " + total);
    alert("Percentage: " + per);
    alert("Grade: " + grade);
}
calculateResult();