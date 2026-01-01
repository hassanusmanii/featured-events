const events = [
    {
        name: "Music Concert",
        date: "10 Jan 2026",
        time: "7 PM",
        location: "City Hall",
        description: "A wonderful evening with live music performances."
    },
    {
        name: "Art Exhibition",
        date: "12 Jan 2026",
        time: "10 AM",
        location: "Art Gallery",
        description: "Explore amazing artworks from local artists."
    },
    {
        name: "Food Festival",
        date: "15 Jan 2026",
        time: "12 PM",
        location: "Central Park",
        description: "Taste delicious food from around the city."
    },
    {
        name: "Tech Meetup",
        date: "18 Jan 2026",
        time: "3 PM",
        location: "Tech Hub",
        description: "Network with local tech enthusiasts and learn new skills."
    }
];

const eventsContainer = document.querySelector(".events");
eventsContainer.innerHTML = `<h2>Featured Events</h2>`; // reset content

events.forEach(event => {
    const card = document.createElement("div");
    card.className = "event-card";
    card.innerHTML = `
        <h3>${event.name}</h3>
        <p>Date: ${event.date} | Time: ${event.time}</p>
        <p>Location: ${event.location}</p>
        <p>${event.description}</p>
        <button>Register</button>
    `;
    eventsContainer.appendChild(card);
});