function openTab(tabName) {
  const tabs = ['flights', 'hotels', 'cars', 'deals'];
  tabs.forEach(name => {
    document.getElementById(name).classList.remove('active-content');
    document.getElementById('tab-' + name).classList.remove('active');
  });
  document.getElementById(tabName).classList.add('active-content');
  document.getElementById('tab-' + tabName).classList.add('active');
}

function showSignIn() {
  document.getElementById('signin-modal').classList.remove('hidden');
}
function closeSignIn() {
  document.getElementById('signin-modal').classList.add('hidden');
}
document.getElementById('signin-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const email = document.getElementById('signin-email').value;
  alert(`Signed in as ${email}`);
  closeSignIn();
});

function showSignUp() {
  document.getElementById('signup-modal').classList.remove('hidden');
}
function closeSignUp() {
  document.getElementById('signup-modal').classList.add('hidden');
}
document.getElementById('signup-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('signup-name').value;
  const email = document.getElementById('signup-email').value;
  alert(`Registered ${name} with email ${email}`);
  closeSignUp();
});

const sampleFlights = [
  {
    airline: 'Air India',
    flightNo: 'AI101',
    from: 'Delhi, India',
    to: 'London, United Kingdom',
    depart: '2025-06-15 03:00',
    arrive: '2025-06-15 09:00',
    price: '₹54,000'
  },
  {
    airline: 'British Airways',
    flightNo: 'BA256',
    from: 'Delhi, India',
    to: 'London, United Kingdom',
    depart: '2025-06-15 07:00',
    arrive: '2025-06-15 13:00',
    price: '₹58,000'
  },
  {
    airline: 'Emirates',
    flightNo: 'EK509',
    from: 'Delhi, India',
    to: 'London, United Kingdom',
    depart: '2025-06-15 10:00',
    arrive: '2025-06-15 16:00',
    price: '₹59,500'
  },
  {
    airline: 'Qatar Airways',
    flightNo: 'QR910',
    from: 'Delhi, India',
    to: 'London, United Kingdom',
    depart: '2025-06-15 12:00',
    arrive: '2025-06-15 18:00',
    price: '₹58,500'
  },
  {
    airline: 'Lufthansa',
    flightNo: 'LH771',
    from: 'Delhi, India',
    to: 'London, United Kingdom',
    depart: '2025-06-15 14:00',
    arrive: '2025-06-15 20:00',
    price: '₹60,000'
  },
  {
    airline: 'IndiGo',
    flightNo: '6E123',
    from: 'Mumbai, India',
    to: 'Bangalore, India',
    depart: '2025-06-15 08:00',
    arrive: '2025-06-15 10:00',
    price: '₹4,500'
  },
  {
    airline: 'SpiceJet',
    flightNo: 'SG456',
    from: 'Mumbai, India',
    to: 'Bangalore, India',
    depart: '2025-06-15 12:00',
    arrive: '2025-06-15 14:00',
    price: '₹5,200'
  },
  {
    airline: 'Vistara',
    flightNo: 'UK789',
    from: 'Delhi, India',
    to: 'Mumbai, India',
    depart: '2025-06-15 09:00',
    arrive: '2025-06-15 11:00',
    price: '₹6,000'
  },
  {
    airline: 'Go First',
    flightNo: 'G8123',
    from: 'Bangalore, India',
    to: 'Delhi, India',
    depart: '2025-06-15 15:00',
    arrive: '2025-06-15 17:30',
    price: '₹6,800'
  }
];

function performSearch() {
  const fromCity = document.getElementById('fromCity').value.trim();
  const toCity = document.getElementById('toCity').value.trim();
  const departureDate = document.getElementById('departureDate').value;
  let results = sampleFlights;
  if (fromCity) {
    results = results.filter(f => f.from.toLowerCase().includes(fromCity.toLowerCase()));
  }
  if (toCity) {
    results = results.filter(f => f.to.toLowerCase().includes(toCity.toLowerCase()));
  }

  const container = document.getElementById('results-container');
  container.innerHTML = '';

  if (results.length === 0) {
    container.innerHTML = '<p>No flights found for this route.</p>';
  } else {
    results.forEach(f => {
      const item = document.createElement('div');
      item.className = 'results-item';

      const info = document.createElement('div');
      info.className = 'info';
      const title = document.createElement('p');
      title.textContent = `${f.airline} (${f.flightNo})`;
      title.style.fontWeight = 'bold';
      const route = document.createElement('p');
      route.textContent = `${f.from} → ${f.to}`;
      const times = document.createElement('p');
      times.textContent = `Depart: ${f.depart} | Arrive: ${f.arrive}`;
      info.appendChild(title);
      info.appendChild(route);
      info.appendChild(times);

      const right = document.createElement('div');
      right.className = 'price-book';
      const price = document.createElement('p');
      price.className = 'price';
      price.textContent = f.price;
      const book = document.createElement('button');
      book.textContent = 'Book Now';
      right.appendChild(price);
      right.appendChild(book);

      item.appendChild(info);
      item.appendChild(right);
      container.appendChild(item);
    });
  }

  document.getElementById('flight-search-form-container').classList.add('hidden');
  document.getElementById('flight-results').classList.remove('hidden');
}

function resetSearch() {
  document.getElementById('flight-results').classList.add('hidden');
  document.getElementById('flight-search-form-container').classList.remove('hidden');
  document.getElementById('fromCity').value = '';
  document.getElementById('toCity').value = '';
  document.getElementById('departureDate').value = '';
  document.getElementById('returnDate').value = '';
  document.getElementById('passengers').value = '1 Passenger';
  document.querySelector('input[name="tripType"][value="round"]').checked = true;
}
