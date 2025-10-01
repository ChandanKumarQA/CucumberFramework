document.addEventListener("DOMContentLoaded", function() {
    const notifications = [
        "Notification 1: New job openings available!",
        "Notification 2: Exam dates announced!",
        "Notification 3: Admit cards released!"
    ];

    const results = [
        "Result 1: Candidate A - Passed",
        "Result 2: Candidate B - Failed",
        "Result 3: Candidate C - Passed"
    ];

    const notificationList = document.getElementById("notification-list");
    const resultList = document.getElementById("result-list");

    notifications.forEach(notification => {
        const li = document.createElement("li");
        li.textContent = notification;
        notificationList.appendChild(li);
    });

    results.forEach(result => {
        const li = document.createElement("li");
        li.textContent = result;
        resultList.appendChild(li);
    });
});
