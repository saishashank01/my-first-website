```javascript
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
const salesFilter = document.getElementById("salesFilter");

const months = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
];

const sales = [
    12000, 19000, 15000, 25000,
    22000, 30000, 28000, 35000,
    32000, 40000, 38000, 45000
];

let salesChart;

if (chartCanvas && typeof Chart !== "undefined") {
    salesChart = new Chart(chartCanvas, {
        type: "bar",
        data: {
            labels: months.slice(0, 6),
            datasets: [{
                label: "Monthly Sales (₹)",
                data: sales.slice(0, 6),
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
                    ticks: { color: "#e2e8f0" }
                },
                y: {
                    beginAtZero: true,
                    ticks: { color: "#e2e8f0" }
                }
            }
        }
    });
}

// Filter chart
if (salesFilter && salesChart) {
    salesFilter.addEventListener("change", function() {
        const count = Number(salesFilter.value);

        salesChart.data.labels = months.slice(-count);
        salesChart.data.datasets[0].data = sales.slice(-count);

        salesChart.update();
    });
}
```