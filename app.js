document.addEventListener("DOMContentLoaded", () => {
  const data = window.fitnessData;
  if (!data || typeof Chart === "undefined") return;

  const workoutCanvas = document.getElementById("workoutChart");
  if (workoutCanvas) {
    new Chart(workoutCanvas, {
      type: "bar",
      data: {
        labels: data.workoutLabels,
        datasets: [{
          label: "Workout minutes",
          data: data.workoutMinutes,
          backgroundColor: "#6c63ff",
          borderRadius: 7
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true, title: { display: true, text: "Minutes" } } }
      }
    });
  }

  const weightCanvas = document.getElementById("weightChart");
  if (weightCanvas && data.weights.length) {
    new Chart(weightCanvas, {
      type: "line",
      data: {
        labels: data.weightLabels,
        datasets: [{
          label: "Weight (kg)",
          data: data.weights,
          borderColor: "#16a085",
          backgroundColor: "rgba(22,160,133,.12)",
          fill: true,
          tension: .3
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: true } },
        scales: { y: { beginAtZero: false, title: { display: true, text: "Kilograms" } } }
      }
    });
  }
});
