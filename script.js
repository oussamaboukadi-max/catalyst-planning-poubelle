fetch("data.json")
.then(res => res.json())
.then(data => {

let start = new Date(data.start_date);
let employees = data.employees;

let table = document.getElementById("planning");

for (let i = 0; i < 52; i++) {

let date = new Date(start);
date.setDate(start.getDate() + (i * 7));

let person = employees[i % employees.length];

table.innerHTML += `
<tr>
<td>${date.toISOString().split("T")[0]}</td>
<td>${person}</td>
</tr>
`;

}

});