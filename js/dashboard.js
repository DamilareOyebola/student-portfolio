// dashboard.js — Sales & Performance Dashboard (sample data demo)
// Demonstrates: arrays/objects, functions, event handling, dynamic DOM/chart updates

(function () {
  'use strict';

  var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];

  // Sample dataset per region — arrays of monthly figures
  var dataset = {
    all: {
      revenue: [3.1, 3.6, 3.4, 4.0, 4.6, 5.1, 5.8],
      units: [420, 460, 440, 510, 560, 610, 690],
      categories: { Electronics: 38, Fashion: 26, Groceries: 20, Home: 16 },
      regionSplit: { Lagos: 48, Abuja: 30, 'Port Harcourt': 22 },
      totalRevenue: 29600000,
      totalUnits: 3690,
      aov: 8025,
      repeat: 42
    },
    lagos: {
      revenue: [1.6, 1.8, 1.7, 2.0, 2.3, 2.6, 3.0],
      units: [210, 230, 220, 250, 280, 310, 350],
      categories: { Electronics: 44, Fashion: 24, Groceries: 18, Home: 14 },
      regionSplit: { Lagos: 100, Abuja: 0, 'Port Harcourt': 0 },
      totalRevenue: 15000000,
      totalUnits: 1850,
      aov: 8108,
      repeat: 47
    },
    abuja: {
      revenue: [0.9, 1.1, 1.0, 1.2, 1.4, 1.5, 1.7],
      units: [130, 140, 135, 155, 170, 185, 205],
      categories: { Electronics: 30, Fashion: 30, Groceries: 24, Home: 16 },
      regionSplit: { Lagos: 0, Abuja: 100, 'Port Harcourt': 0 },
      totalRevenue: 8900000,
      totalUnits: 1120,
      aov: 7946,
      repeat: 38
    },
    ph: {
      revenue: [0.6, 0.7, 0.7, 0.8, 0.9, 1.0, 1.1],
      units: [80, 90, 85, 105, 110, 115, 135],
      categories: { Electronics: 34, Fashion: 22, Groceries: 24, Home: 20 },
      regionSplit: { Lagos: 0, Abuja: 0, 'Port Harcourt': 100 },
      totalRevenue: 5700000,
      totalUnits: 720,
      aov: 7917,
      repeat: 35
    }
  };

  var charts = {};
  var currency = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 });

  function palette() {
    return {
      indigo: '#4F46E5',
      violet: '#7C3AED',
      coral: '#FF6B57',
      gold: '#FBBF24',
      teal: '#0D9488'
    };
  }

  function renderKPIs(d) {
    document.getElementById('kpi-revenue').textContent = currency.format(d.totalRevenue);
    document.getElementById('kpi-units').textContent = d.totalUnits.toLocaleString();
    document.getElementById('kpi-aov').textContent = currency.format(d.aov);
    document.getElementById('kpi-repeat').textContent = d.repeat + '%';
  }

  function upsertChart(id, config) {
    var ctx = document.getElementById(id).getContext('2d');
    if (charts[id]) {
      charts[id].data = config.data;
      charts[id].update();
    } else {
      charts[id] = new Chart(ctx, config);
    }
  }

  function render(regionKey) {
    var d = dataset[regionKey];
    var c = palette();
    renderKPIs(d);

    upsertChart('revenueChart', {
      type: 'line',
      data: {
        labels: months,
        datasets: [{
          label: 'Revenue (₦M)',
          data: d.revenue,
          borderColor: c.indigo,
          backgroundColor: 'rgba(79,70,229,0.12)',
          tension: 0.35,
          fill: true,
          pointBackgroundColor: c.coral
        }]
      },
      options: { plugins: { legend: { display: false } }, responsive: true }
    });

    upsertChart('unitsChart', {
      type: 'bar',
      data: {
        labels: months,
        datasets: [{
          label: 'Units sold',
          data: d.units,
          backgroundColor: c.gold,
          borderRadius: 6
        }]
      },
      options: { plugins: { legend: { display: false } }, responsive: true }
    });

    upsertChart('categoryChart', {
      type: 'doughnut',
      data: {
        labels: Object.keys(d.categories),
        datasets: [{
          data: Object.values(d.categories),
          backgroundColor: [c.indigo, c.violet, c.coral, c.teal]
        }]
      },
      options: { responsive: true }
    });

    upsertChart('regionChart', {
      type: 'pie',
      data: {
        labels: Object.keys(d.regionSplit),
        datasets: [{
          data: Object.values(d.regionSplit),
          backgroundColor: [c.indigo, c.coral, c.gold]
        }]
      },
      options: { responsive: true }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    render('all');

    var buttons = document.querySelectorAll('#region-filter button');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        render(btn.dataset.region);
      });
    });
  });
})();
