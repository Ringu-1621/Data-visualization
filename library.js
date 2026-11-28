
// Chart Creation Library

function createChart(chartId, chartType, chartData, chartOptions = {}) {

    const canvas = document.getElementById(chartId);

    if (!canvas) {
        console.error("Chart element not found:", chartId);
        return null;
    }

    if (typeof Chart === "undefined") {
        console.error("Chart.js library is not loaded.");
        return null;
    }

    return new Chart(canvas, {
        type: chartType,
        data: chartData,
        options: {
            responsive: true,
            maintainAspectRatio: true,
            ...chartOptions
        }
    });
}
