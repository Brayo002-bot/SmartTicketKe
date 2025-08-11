// Simulate logged-in admin's company (this would come from the backend session)
const companyName = 'Easy Coach';
document.getElementById('companyName').innerText = companyName;

// Simulated route list (you'll replace this with MySQL data fetch)
let routes = [
  { id: 1, route: 'Nairobi – Kisumu', fare: 1750 },
  { id: 2, route: 'Kisumu – Eldoret', fare: 1000 },
];

function renderRoutes() {
  const tbody = document.getElementById('routesTbody');
  tbody.innerHTML = '';
  routes.forEach((r) => {
    tbody.innerHTML += `
      <tr>
        <td class="border px-4 py-2">${r.route}</td>
        <td class="border px-4 py-2">${r.fare}</td>
        <td class="border px-4 py-2 space-x-2">
          <button onclick="editRoute(${r.id})" class="bg-yellow-500 hover:bg-yellow-600 text-white px-2 py-1 rounded">Edit</button>
          <button onclick="deleteRoute(${r.id})" class="bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded">Delete</button>
        </td>
      </tr>
    `;
  });
}

document.getElementById('routeForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const route = document.getElementById('route').value;
  const fare = parseInt(document.getElementById('fare').value);
  const id = Date.now();
  routes.push({ id, route, fare });
  renderRoutes();
  e.target.reset();
});

function deleteRoute(id) {
  routes = routes.filter((r) => r.id !== id);
  renderRoutes();
}

function editRoute(id) {
  const route = routes.find((r) => r.id === id);
  const newRoute = prompt('Update Route:', route.route);
  const newFare = prompt('Update Fare (Ksh):', route.fare);
  if (newRoute && newFare) {
    route.route = newRoute;
    route.fare = parseInt(newFare);
    renderRoutes();
  }
}

// Initial render
renderRoutes();