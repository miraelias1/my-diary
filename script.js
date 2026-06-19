const table = document.getElementById("plannerTable");

// Generate hours from 6 AM to 11 PM
for (let hour = 6; hour <= 23; hour++) {

    let row = document.createElement("tr");

    row.innerHTML = `
        <td>${hour}:00</td>
        <td>
            <input
                type="text"
                id="hour-${hour}"
                placeholder="What will you do?"
            >
        </td>
    `;

    table.appendChild(row);
}

function savePlan() {

    let plan = {};

    for (let hour = 6; hour <= 23; hour++) {

        let activity =
            document.getElementById(`hour-${hour}`).value;

        plan[hour] = activity;
    }

    localStorage.setItem(
        "dailyPlan",
        JSON.stringify(plan)
    );

    alert("Plan saved!");
}

// Load saved plan
window.onload = function () {

    let savedPlan =
        JSON.parse(localStorage.getItem("dailyPlan"));

    if (savedPlan) {

        for (let hour = 6; hour <= 23; hour++) {

            document.getElementById(`hour-${hour}`).value =
                savedPlan[hour] || "";
        }
    }
};