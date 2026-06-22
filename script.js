const addBtn = document.getElementById("addBtn");
const itemInput = document.getElementById("itemInput");
const typeSelect = document.getElementById("typeSelect");
const itemList = document.getElementById("itemList");

const certCount = document.getElementById("certCount");
const courseCount = document.getElementById("courseCount");
const internCount = document.getElementById("internCount");

let certificates = 0;
let courses = 0;
let internships = 0;

addBtn.addEventListener("click", () => {

    const text = itemInput.value.trim();

    if(text === ""){
        alert("Enter something first!");
        return;
    }

    const type = typeSelect.value;

    const li = document.createElement("li");

    li.textContent = `${type}: ${text}`;

    itemList.appendChild(li);

    if(type === "Certificate"){
        certificates++;
        certCount.textContent = certificates;
    }

    if(type === "Course"){
        courses++;
        courseCount.textContent = courses;
    }

    if(type === "Internship"){
        internships++;
        internCount.textContent = internships;
    }

    itemInput.value = "";

});