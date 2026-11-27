
// Sample data for all charts

const labels = ["January", "February", "March", "April", "May"];

// 1. BAR CHART
createChart("barChart", "bar", {
    labels: labels,
    datasets: [{
        label: "Monthly Sales",
        data: [120, 190, 150, 220, 280],
        backgroundColor: "blue"
    }]
});

// 2. PIE CHART
createChart("pieChart", "pie", {
    labels: ["CSE", "ECE", "EEE", "MECH"],
    datasets: [{
        data: [40, 25, 20, 15],
        backgroundColor: ["red", "blue", "green", "orange"]
    }]
});

// 3. LINE CHART
createChart("lineChart", "line", {
    labels: labels,
    datasets: [{
        label: "Monthly Growth",
        data: [20, 40, 35, 60, 80],
        borderColor: "green",
        tension: 0.3
    }]
});

// 4. DOUGHNUT CHART
createChart("doughnutChart", "doughnut", {
    labels: ["Completed", "Pending", "Remaining"],
    datasets: [{
        data: [60, 25, 15],
        backgroundColor: ["green", "orange", "red"]
    }]
});

// 5. AREA CHART
createChart("areaChart", "line", {
    labels: labels,
    datasets: [{
        label: "Website Visitors",
        data: [100, 150, 130, 200, 250],
        borderColor: "purple",
        backgroundColor: "rgba(128, 0, 128, 0.2)",
        fill: true,
        tension: 0.3
    }]
});

// 6. SCATTER CHART
createChart("scatterChart", "scatter", {
    datasets: [{
        label: "Student Marks",
        data: [
            { x: 10, y: 20 },
            { x: 20, y: 40 },
            { x: 30, y: 35 },
            { x: 40, y: 60 },
            { x: 50, y: 80 }
        ],
        backgroundColor: "red"
    }]
});
