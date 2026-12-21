
// Welcome button
function showMessage() {
    alert("Welcome to Sai Shashank's Data Analyst Portfolio!");
}

// Contact form
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("Thank you! Your message has been received.");
        contactForm.reset();
    });
}

// Monthly Sales Chart
const chartCanvas = document.getElementById("salesChart");

if (chartCanvas && typeof Chart !== "undefined") {
    new Chart(chartCanvas, {
        type: "bar",

        data: {
            labels: [
                "January",
                "February",
                "March",
                "April",
                "May",
                "June"
            ],

            datasets: [{
                label: "Monthly Sales (₹)",
                data: [12000, 19000, 15000, 25000, 22000, 30000],
                backgroundColor: "#06b6d4",
                borderColor: "#22d3ee",
                borderWidth: 1,
                borderRadius: 6
            }]
        },

        options: {
            responsive: true,

            plugins: {
                legend: {
                    labels: {
                        color: "#e2e8f0"
                    }
                }
            },

            scales: {
                x: {
                    ticks: {
                        color: "#e2e8f0"
                    }
                },

                y: {
                    beginAtZero: true,
                    ticks: {
                        color: "#e2e8f0"
                    }
                }
            }
        }
    });
}
