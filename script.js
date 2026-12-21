
let days = JSON.parse(localStorage.getItem("days")) || [];
let letters = JSON.parse(localStorage.getItem("letters")) || [];

let dayForm = document.getElementById("day-form");
let letterForm = document.getElementById("letter-form");

let dayDate = document.getElementById("day-date");
let mood = document.getElementById("mood");
let story = document.getElementById("story");
let memory = document.getElementById("memory");

let letterDate = document.getElementById("letter-date");
let letterMessage = document.getElementById("letter-message");

dayDate.value = new Date().toISOString().split("T")[0];

function saveData() {
    localStorage.setItem("days", JSON.stringify(days));
    localStorage.setItem("letters", JSON.stringify(letters));
    showData();
}

function showData() {

    let memoryList = document.getElementById("memory-list");
    let letterList = document.getElementById("letter-list");

    memoryList.innerHTML = "";
    letterList.innerHTML = "";

    document.getElementById("day-count").textContent = days.length;

    let memoryTotal = days.filter(function(day) {
        return day.memory.trim() !== "";
    }).length;

    document.getElementById("memory-count").textContent = memoryTotal;
    document.getElementById("letter-count").textContent = letters.length;

    days.forEach(function(day, index) {

        let card = document.createElement("div");
        card.className = "memory-card";

        let heading = document.createElement("h3");
        heading.textContent = day.mood + " " + day.date;

        let storyText = document.createElement("p");
        storyText.textContent = day.story;

        card.appendChild(heading);
        card.appendChild(storyText);

        if (day.memory.trim() !== "") {
            let memoryText = document.createElement("p");
            memoryText.textContent = "Special Memory: " + day.memory;
            card.appendChild(memoryText);
        }

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            days.splice(index, 1);
            saveData();
            document.getElementById("random-memory").innerHTML = "";
        });

        card.appendChild(deleteButton);
        memoryList.prepend(card);

    });

    letters.forEach(function(letter, index) {

        let card = document.createElement("div");
        card.className = "letter-card";

        let heading = document.createElement("h3");
        heading.textContent = "My Future Letter";

        let dateText = document.createElement("p");
        dateText.className = "card-date";

        let messageText = document.createElement("p");

        if (letter.date <= new Date().toISOString().split("T")[0]) {
            dateText.textContent = "Ready to open";
            messageText.textContent = letter.message;
        } else {
            dateText.textContent = "Opens on " + letter.date;
            messageText.textContent = "This letter is waiting for you.";
            messageText.className = "locked";
        }

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            letters.splice(index, 1);
            saveData();
        });

        card.appendChild(heading);
        card.appendChild(dateText);
        card.appendChild(messageText);
        card.appendChild(deleteButton);

        letterList.prepend(card);

    });

}

dayForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let newDay = {
        date: dayDate.value,
        mood: mood.value,
        story: story.value.trim(),
        memory: memory.value.trim()
    };

    days.push(newDay);

    saveData();

    dayForm.reset();
    dayDate.value = new Date().toISOString().split("T")[0];

});

letterForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let newLetter = {
        date: letterDate.value,
        message: letterMessage.value.trim()
    };

    letters.push(newLetter);

    saveData();

    letterForm.reset();

});

document.getElementById("random-btn").addEventListener("click", function() {

    let savedMemories = days.filter(function(day) {
        return day.memory.trim() !== "";
    });

    let randomBox = document.getElementById("random-memory");

    if (savedMemories.length === 0) {
        randomBox.textContent = "Save some special memories first!";
        return;
    }

    let number = Math.floor(Math.random() * savedMemories.length);
    let selected = savedMemories[number];

    randomBox.innerHTML = "";

    let card = document.createElement("div");
    card.className = "memory-card";

    let heading = document.createElement("h3");
    heading.textContent = "A Memory From " + selected.date;

    let message = document.createElement("p");
    message.textContent = selected.memory;

    card.appendChild(heading);
    card.appendChild(message);

    randomBox.appendChild(card);

});

showData();
