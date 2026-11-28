
// DATA VISUALIZATION DASHBOARD

const labels = ["January", "February", "March", "April", "May"];
const initialValues = [120, 190, 150, 220, 280];

let chartLabels = [...labels];
let chartValues = [...initialValues];

const charts = {};

let colorIndex = 0;

const colorPalettes = [
    ["#3498db", "#e74c3c", "#2ecc71", "#f39c12", "#9b59b6", "#1abc9c"],
    ["#ff6384", "#36a2eb", "#ffce56", "#4bc0c0", "#9966ff", "#ff9f40"],
    ["#2c3e50", "#16a085", "#8e44ad", "#d35400", "#2980b9", "#c0392b"]
];

// DISPLAY MESSAGE
function showMessage(message) {
    document.getElementById("message").textContent = message;
    document.getElementById("uploadMessage").textContent = message;
}

// GET COLORS
function getColors() {
    return colorPalettes[colorIndex % colorPalettes.length];
}

// COMMON CHART DATA
function getChartData() {
    return {
        labels: [...chartLabels],
        datasets: [{
            label: "Dashboard Data",
            data: [...chartValues],
            backgroundColor: chartLabels.map(
                (_, i) => getColors()[i % getColors().length]
            ),
            borderColor: getColors()[0],
            borderWidth: 2,
            tension: 0.3,
            fill: false
        }]
    };
}

// CREATE ALL SIX CHARTS
function createAllCharts() {

    Object.values(charts).forEach(chart => chart.destroy());

    Object.keys(charts).forEach(id => delete charts[id]);

    charts.barChart = createChart(
        "barChart", "bar", getChartData()
    );

    charts.pieChart = createChart(
        "pieChart", "pie", getChartData()
    );

    charts.lineChart = createChart(
        "lineChart", "line", getChartData()
    );

    charts.doughnutChart = createChart(
        "doughnutChart", "doughnut", getChartData()
    );

    const areaData = getChartData();
    areaData.datasets[0].fill = true;

    charts.areaChart = createChart(
        "areaChart", "line", areaData
    );

    charts.scatterChart = createChart(
        "scatterChart",
        "scatter",
        {
            datasets: [{
                label: "Scatter Data",
                data: chartValues.map((value, index) => ({
                    x: index + 1,
                    y: value
                })),
                backgroundColor: getColors()[0]
            }]
        }
    );
}

// UPDATE ALL CHARTS
function updateAllCharts() {
    createAllCharts();
}

// ADD DATA
function addData() {

    const label = document.getElementById("dataLabel").value.trim();
    const input = document.getElementById("dataValue").value;
    const value = Number(input);

    if (!label || input === "" || !Number.isFinite(value)) {
        showMessage("Please enter a valid label and value.");
        return;
    }

    chartLabels.push(label);
    chartValues.push(value);

    updateAllCharts();

    document.getElementById("dataLabel").value = "";
    document.getElementById("dataValue").value = "";

    showMessage("New data added successfully!");
}

// UPDATE LAST DATA
function updateData() {

    const input = document.getElementById("dataValue").value;

    if (chartValues.length === 0 || input === "" ||
        !Number.isFinite(Number(input))) {
        showMessage("Enter a valid new value.");
        return;
    }

    chartValues[chartValues.length - 1] = Number(input);

    updateAllCharts();

    showMessage("Last data updated successfully!");
}

// DELETE LAST DATA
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

// RESET DATA
function resetData() {

    chartLabels = [...labels];
    chartValues = [...initialValues];

    updateAllCharts();

    showMessage("Data reset successfully!");
}

// CHANGE COLORS
function changeColors() {

    colorIndex = (colorIndex + 1) % colorPalettes.length;

    updateAllCharts();

    showMessage("Chart colors changed successfully!");
}

// PARSE CSV
function parseCSV(text) {

    const rows = text.trim().split(/\r?\n/);

    if (rows.length < 2) {
        throw new Error("CSV must contain headers and data.");
    }

    const data = rows.slice(1).map(row => {

        const columns = row.split(",");

        return {
            label: columns[0].trim(),
            value: Number(columns[1])
        };

    }).filter(item =>
        item.label && Number.isFinite(item.value)
    );

    return data;
}

// VALIDATE IMPORTED DATA
function applyImportedData(data) {

    if (!Array.isArray(data) || data.length === 0) {
        throw new Error("No valid data found.");
    }

    const validData = data.map(item => ({
        label: String(
            item.label ?? item.Month ?? item.name ?? ""
        ).trim(),
        value: Number(
            item.value ?? item.Sales ?? item.amount
        )
    })).filter(item =>
        item.label && Number.isFinite(item.value)
    );

    if (validData.length === 0) {
        throw new Error("Please provide valid labels and numbers.");
    }

    chartLabels = validData.map(item => item.label);
    chartValues = validData.map(item => item.value);

    updateAllCharts();

    showMessage("Data uploaded successfully!");
}

// UPLOAD CSV, JSON AND EXCEL
function uploadCSV() {

    const fileInput = document.getElementById("csvFile");
    const file = fileInput.files[0];

    if (!file) {
        showMessage("Please select a file first.");
        return;
    }

    const extension = file.name.split(".").pop().toLowerCase();
    const reader = new FileReader();

    reader.onload = function(event) {

        try {

            let data = [];

            if (extension === "csv") {

                data = parseCSV(event.target.result);

                applyImportedData(data);

            } else if (extension === "json") {

                data = JSON.parse(event.target.result);

                applyImportedData(data);

            } else if (extension === "xlsx" || extension === "xls") {

                const workbook = XLSX.read(event.target.result, {
                    type: "array"
                });

                const sheet = workbook.Sheets[workbook.SheetNames[0]];

                data = XLSX.utils.sheet_to_json(sheet);

                applyImportedData(data);

            } else {

                throw new Error("Unsupported file type.");
            }

        } catch (error) {

            showMessage("Upload Error: " + error.message);
        }
    };

    reader.onerror = function() {
        showMessage("Unable to read file.");
    };

    if (extension === "xlsx" || extension === "xls") {
        reader.readAsArrayBuffer(file);
    } else {
        reader.readAsText(file);
    }
}

// START DASHBOARD
document.addEventListener("DOMContentLoaded", function() {

    createAllCharts();

    showMessage("Dashboard is ready!");

});
