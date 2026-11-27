
// Dynamic Data Visualization Dashboard

const labels = ["January", "February", "March", "April", "May"];

const initialValues = [120, 190, 150, 220, 280];

let chartLabels = [...labels];
let chartValues = [...initialValues];

const charts = {};

function createDashboardChart(id, type, data, options = {}) {
    const canvas = document.getElementById(id);

    charts[id] = createChart(id, type, data, options);
}

// Bar Chart
createDashboardChart("barChart", "bar", {
    labels: [...chartLabels],
    datasets: [{
        label: "Monthly Sales",
        data: [...chartValues],
        backgroundColor: "blue"
    }]
});

// Pie Chart
createDashboardChart("pieChart", "pie", {
    labels: ["CSE", "ECE", "EEE", "MECH"],
    datasets: [{
        data: [40, 25, 20, 15],
        backgroundColor: ["red", "blue", "green", "orange"]
    }]
});

// Line Chart
createDashboardChart("lineChart", "line", {
    labels: [...chartLabels],
    datasets: [{
        label: "Monthly Growth",
        data: [20, 40, 35, 60, 80],
        borderColor: "green",
        tension: 0.3
    }]
});

// Doughnut Chart
createDashboardChart("doughnutChart", "doughnut", {
    labels: ["Completed", "Pending", "Remaining"],
    datasets: [{
        data: [60, 25, 15],
        backgroundColor: ["green", "orange", "red"]
    }]
});

// Area Chart
createDashboardChart("areaChart", "line", {
    labels: [...chartLabels],
    datasets: [{
        label: "Website Visitors",
        data: [100, 150, 130, 200, 250],
        borderColor: "purple",
        backgroundColor: "rgba(128, 0, 128, 0.2)",
        fill: true,
        tension: 0.3
    }]
});

// Scatter Chart
createDashboardChart("scatterChart", "scatter", {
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

// Update all charts
function updateAllCharts() {
    ["barChart", "lineChart", "areaChart"].forEach(id => {
        charts[id].data.labels = [...chartLabels];
        charts[id].data.datasets[0].data = [...chartValues];
        charts[id].update();
    });
}

// Add Data
function addData() {
    const label = document.getElementById("dataLabel").value.trim();
    const value = Number(document.getElementById("dataValue").value);

    if (!label || document.getElementById("dataValue").value === "" || !Number.isFinite(value)) {
        showMessage("Please enter a valid label and value.");
        return;
    }

    chartLabels.push(label);
    chartValues.push(value);

    updateAllCharts();
    showMessage("New data added successfully!");

    document.getElementById("dataLabel").value = "";
    document.getElementById("dataValue").value = "";
}

// Update Last Data
function updateData() {
    if (chartValues.length === 0) {
        showMessage("No data available to update.");
        return;
    }

    const valueInput = document.getElementById("dataValue").value;

    if (valueInput === "" || !Number.isFinite(Number(valueInput))) {
        showMessage("Enter a valid new value.");
        return;
    }

    chartValues[chartValues.length - 1] = Number(valueInput);

    updateAllCharts();
    showMessage("Last data updated successfully!");
}

// Delete Last Data
function deleteData() {
    if (chartValues.length === 0) {
        showMessage("No data available to delete.");
        return;
    }

    chartLabels.pop();
    chartValues.pop();

    updateAllCharts();
    showMessage("Last data deleted successfully!");
}

// Reset Data
function resetData() {
    chartLabels = [...labels];
    chartValues = [...initialValues];

    updateAllCharts();
    showMessage("Data reset successfully!");
}

// Display Message
function showMessage(message) {
    document.getElementById("message").textContent = message;
}
