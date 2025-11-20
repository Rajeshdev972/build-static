document.addEventListener('DOMContentLoaded', () => {
  // Sidebar toggle (mobile)
  const toggler = document.querySelector('.sidebar-toggler');
  const sidebar = document.querySelector('.ynex-sidebar');
  if (toggler && sidebar) {
    toggler.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      document.body.classList.toggle('sidebar-open');
    });
  }

document.addEventListener('DOMContentLoaded', function() {
  if (window.jQuery && $('.datatable').length) {
    $('.datatable').DataTable({
      pageLength: 20,
      order: [],
      ordering: true,
      searching: true,
      lengthChange: true
    });
  }
});

  // Charts
  const area = document.getElementById('chartArea');
  if (area && window.Chart) {
    new Chart(area, {
      type: 'line',
      data: {
        labels:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
        datasets:[{ label:'Revenue', borderWidth:2, data:[1000,1200,980,1400,1530,1300,1700,1600,1800,1900,2100,2000] }]
      },
      options:{ responsive:true, plugins:{ legend:{ display:false } } }
    });
  }
  const donut = document.getElementById('chartLeads');
  if (donut && window.Chart) {
    new Chart(donut, {
      type:'doughnut',
      data:{ labels:['Mobile','Desktop','Laptop','Tablet'], datasets:[{ data:[1624,1267,1153,679] }] },
      options:{ responsive:true, plugins:{ legend:{ position:'bottom' } } }
    });
  }
});