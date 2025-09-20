

function calculateAverage(marks){
    let total = 0;
    for(let mark of marks) total +=mark;
    return total/marks.length;
}

function getGrade(avg){
    if(avg >= 80) return 'A';
    else if (avg >=60) return 'B';
    else if (avg >=40) return 'C';
    else return 'F'
}

document.getElementById("calculateBtn").addEventListener("click",()=>{
    let marks = [
        Number(document.getElementById("mark1").value),
        Number(document.getElementById("mark2").value),
        Number(document.getElementById("mark3").value),
        Number(document.getElementById("mark4").value),
        Number(document.getElementById("mark5").value)

    ];

    let average = calculateAverage(marks);
    let grade = getGrade(average);

    document.getElementById("result").textContent= `Average :${average.toFixed(2)},Grade: ${grade}`;
});

const employees = [
    {name: "Manpreet Kaur", age:17, salary:50000},
    {name: "Ravinder Kaur", age: 17, salary:35000},
    {name: "Jannatveer Kaur", age:18, salary:45000},
    {name: "Parika", age: 19, salary:40000},

];

document.getElementById("showNames").addEventListener("click", ()=>{
    let names = employees.map(emp =>emp.name);
    document.getElementById("emResult").textContent = `Names: ${names.join(", ")}`;

});

document.getElementById("filterSalary").addEventListener("click", ()=>{
    let highSalary = employees.filter(emp => emp.salary > 40000);
    let result = highSalary.map(({name, salary}) => `${name}:${salary}`);
    document.getElementById("emResult").textContent = `Employee: ${result.join(", ")}`;
});


document.getElementById("totalSalary").addEventListener("click", () =>{
    let total = employees.reduce((acc,emp)=> acc+emp.salary,0);
    document.getElementById("emResult").textContent = `Total Salary : ${total}`;
});


























