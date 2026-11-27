
// Data Visualization Dashboard Library

function createChart(chartId, chartType, chartData, chartOptions = {}) {

    const canvas = document.getElementById(chartId);

    if (!canvas) {
        console.error("Chart element not found: " + chartId);
        return;
    }

    return new Chart(canvas, {
        type: chartType,
        data: chartData,
        options: chartOptions
    });
}
