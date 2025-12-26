// Select all tour cards
const tours = document.querySelectorAll(".tour");

// Monument information (Virtual Tour Data)
const tourDetails = {
    "Taj Mahal": "The Taj Mahal was built in 1632 by Mughal emperor Shah Jahan. It is a UNESCO World Heritage Site.",
    "Hampi": "Hampi was the capital of the Vijayanagara Empire and is known for its temples and ruins.",
    "Tirumala": "Tirumala is home to Lord Venkateswara Temple, one of the richest temples in the world.",
    "Chand Baori": "Chand Baori is one of the deepest and largest stepwells in India, built in the 9th century.",
    "Araku Valley": "Araku Valley is famous for its coffee plantations and tribal culture.",
    "Rani Ki Vav": "Rani Ki Vav is a UNESCO World Heritage Site known for intricate stone carvings.",
    "Mandapeshwar Caves": "These caves date back to the 6th century and were created by Buddhist monks.",
    "Kodaikanal": "Kodaikanal is called the Princess of Hill Stations and is known for its natural beauty."
};

// Add click event to each card
tours.forEach(tour => {
    tour.addEventListener("click", () => {
        const placeName = tour.querySelector("label").innerText;
        alert("Virtual Tour: " + placeName + "\n\n" + tourDetails[placeName]);
    });
});
