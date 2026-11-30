var students = [

{
    name: "مريم جمال عبد العظيم",
    id: 101,
    average: 45
},

{
    name: "أحمد محمد",
    id: 102,
    average: 35
},

{
    name: "سارة محمود",
    id: 103,
    average: 48
},

{
    name: "منة علي",
    id: 104,
    average: 60
},

{
    name: "نور أحمد",
    id: 105,
    average: 42
}
];

var form = document.getElementById("studentForm");

form.addEventListener("submit", function(e) {

e.preventDefault();

var name = document.getElementById("studentName").value.trim();

var id = Number(document.getElementById("studentId").value);

var average = Number(document.getElementById("average").value);


if (name === "" || id <= 0 || !Number.isInteger(id) ||
    average < 0 || average > 100) {

    alert("من فضلك أدخل بيانات صحيحة");

    return;
}


var exists = students.some(function(student) {
    return student.id === id;
});


if (exists) {

    alert("رقم الطالب موجود بالفعل");

    return;
}


students.push({

    name: name,
    id: id,
    average: average

});


displayStudents();

form.reset();
});

function displayStudents() {

var studentTable = document.getElementById("studentTable");

var failedTable = document.getElementById("failedTable");


studentTable.innerHTML = "";

failedTable.innerHTML = "";


students.forEach(function(student) {

    studentTable.innerHTML += `

        <tr>

            <td>${student.name}</td>

            <td>${student.id}</td>

            <td>${student.average}</td>

        </tr>

    `;


    if (student.average >= 40 && student.average <= 49) {

        var newAverage = Math.min(student.average + 5, 50);


        failedTable.innerHTML += `

            <tr>

                <td>${student.name}</td>

                <td>${student.id}</td>

                <td>${student.average}</td>

                <td>${newAverage}</td>

            </tr>

        `;

    }

});
}

displayStudents();
