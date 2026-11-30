
let present = 0;
let absent = 0;

function addStudent() {
    let name = document.getElementById("name").value;

    if (name.trim() === "") {
        alert("Enter student name");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = name +
        ' <button onclick="markPresent()">Present</button>' +
        ' <button onclick="markAbsent()">Absent</button>';

    document.getElementById("list").appendChild(li);
    document.getElementById("name").value = "";
}

function markPresent() {
    present++;
    document.getElementById("present").innerText = present;
}

function markAbsent() {
    absent++;
    document.getElementById("absent").innerText = absent;
}
