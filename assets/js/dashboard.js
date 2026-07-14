/* ============================================================
   STACKLY MEDICAL — DASHBOARD.JS
   Sidebar toggle + Chart.js visualizations for both dashboards.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    /* ---------- MOBILE SIDEBAR TOGGLE ----------
       Handled by inline script in each dashboard HTML file.
    -------------------------------------------------------- */


    /* ---------- CHART DEFAULTS ---------- */
    if (window.Chart) {
        Chart.defaults.font.family = "'Inter', sans-serif";
        Chart.defaults.color = '#5C858B';
    }

    const tealGradient = (ctx, chart) => {
        const g = chart.ctx.createLinearGradient(0, 0, 0, chart.height);
        g.addColorStop(0, 'rgba(20,184,212,0.35)');
        g.addColorStop(1, 'rgba(20,184,212,0.02)');
        return g;
    };

    /* ---------- ADMIN: Revenue / Tests line chart ---------- */
    const adminChartEl = document.getElementById('adminMainChart');
    if (adminChartEl && window.Chart) {
        new Chart(adminChartEl, {
            type: 'line',
            data: {
                labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
                datasets: [{
                    label: 'Tests Conducted',
                    data: [120, 145, 132, 168, 190, 210, 178],
                    borderColor: '#0C8FA3',
                    backgroundColor: (c) => tealGradient(c.chart.ctx, c.chart),
                    tension: 0.4,
                    fill: true,
                    pointRadius: 3,
                    pointBackgroundColor: '#14B8D4'
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { grid: { color: '#F0F7F8' }, beginAtZero: true },
                    x: { grid: { display: false } }
                }
            }
        });
    }

    /* ---------- ADMIN: Patients by service donut ---------- */
    const adminDonutEl = document.getElementById('adminDonutChart');
    if (adminDonutEl && window.Chart) {
        new Chart(adminDonutEl, {
            type: 'doughnut',
            data: {
                labels: ['Blood Tests', 'Imaging', 'Pathology', 'Cardiac'],
                datasets: [{
                    data: [38, 27, 20, 15],
                    backgroundColor: ['#0C8FA3', '#14B8D4', '#7FD4E3', '#DFF7FB'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                cutout: '68%',
                plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, padding: 14, font: { size: 11 } } } }
            }
        });
    }

    /* ---------- DOCTOR: Weekly appointments bar chart ---------- */
    const doctorChartEl = document.getElementById('doctorMainChart');
    if (doctorChartEl && window.Chart) {
        new Chart(doctorChartEl, {
            type: 'bar',
            data: {
                labels: ['Mon','Tue','Wed','Thu','Fri','Sat'],
                datasets: [{
                    label: 'Appointments',
                    data: [8, 12, 9, 14, 11, 6],
                    backgroundColor: '#14B8D4',
                    borderRadius: 8,
                    maxBarThickness: 36
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { grid: { color: '#F0F7F8' }, beginAtZero: true },
                    x: { grid: { display: false } }
                }
            }
        });
    }

    /* ---------- Counter widgets (reuse main.js style animation) ---------- */
    document.querySelectorAll('.widget-card .value[data-target]').forEach(el => {
        const target = parseInt(el.dataset.target, 10);
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        const duration = 1200;
        const start = performance.now();
        const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            el.textContent = prefix + Math.floor(progress * target).toLocaleString() + suffix;
            if (progress < 1) requestAnimationFrame(step);
            else el.textContent = prefix + target.toLocaleString() + suffix;
        };
        requestAnimationFrame(step);
    });

});
