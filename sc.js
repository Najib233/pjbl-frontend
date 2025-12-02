// Data
const places = [
  {
    id: 'p1',
    name: 'Gunung Rinjani',
    location: 'Lombok, Nusa Tenggara Barat',
    category: 'Gunung',
    image: 'rinjani.png',
    short: 'Gunung Rinjani adalah gunung berapi tertinggi kedua di Indonesia dengan ketinggian 3.726 mdpl, terletak di Pulau Lombok, Nusa Tenggara Barat (NTB). Gunung ini terkenal karena keindahan kaldera besar, Danau Segara Anak, serta pemandangan trekking yang menantang namun sangat memukau.'
  },
  {
    id: 'p2',
    name: 'Candi Borobudur',
    location: 'Magelang, Jawa Tengah',
    category: 'Sejarah',
    image: 'candi borobudur.png',
    short: 'Candi Borobudur adalah candi Buddha terbesar di dunia, terletak di Magelang, Jawa Tengah. Dibangun pada abad ke-8 oleh Dinasti Syailendra, Borobudur menjadi salah satu situs warisan dunia UNESCO dan ikon wisata Indonesia yang mendunia..'
  },
  {
    id: 'p3',
    name: 'Gunung Bromo',
    location: 'Probolinggo, Jawa Timur',
    category: 'Gunung',
    image: 'bromo.png',
    short: 'Gunung Bromo adalah salah satu gunung berapi aktif paling terkenal di Indonesia, terletak di Taman Nasional Bromo Tengger Semeru, Jawa Timur. Gunung ini terkenal dengan lautan pasirnya, sunrise-nya yang mendunia, dan pemandangan kaldera luas yang spektakuler..'
  },
  {
    id: 'p4',
    name: 'Pantai Kelingking',
    location: 'Bali',
    category: 'Pantai',
    image: 'pantai.png',
    short: 'Pantai Kelingking berada di Nusa Penida, Bali, dan dikenal sebagai salah satu pantai paling indah di dunia berkat tebingnya yang membentuk silhouette seperti T-Rex jika dilihat dari atas..'
  },
  {
    id: 'p5',
    name: 'Pantai Papuma',
    location: 'Jember, Jawa timur',
    category: 'Pantai',
    image: 'pantai2.png',
    short: 'Pantai Papuma (Pasir Putih Malikan) adalah destinasi wisata populer di Jember, Jawa Timur, terkenal dengan pasir putihnya, bebatuan karang besar di tepi laut, dan pemandangan sunrise yang sangat indah.'
  },
  {
    id: 'p6',
    name: 'Tana Toraja',
    location: 'Sulawesi Selatan',
    category: 'Budaya',
    image: 'toraja.png',
    short: 'Tana Toraja adalah salah satu daerah wisata budaya paling terkenal di Indonesia, terletak di Provinsi Sulawesi Selatan. Daerah ini dikenal karena tradisi adatnya yang unik, arsitektur rumah Tongkonan, dan pemandangan alam pegunungan yang sangat indah..'
  },
  {
    id: 'p7',
    name: 'Candi Prambanan',
    location: 'Sleman',
    category: 'Sejarah',
    image: '111.jpg',
    short: 'Candi Prambanan adalah kompleks candi Hindu terbesar di Indonesia, dibangun pada abad ke-9 Masehi oleh Raja Rakai Pikatan dari Dinasti Sanjaya untuk memuliakan Trimurti (Brahma, Wisnu, dan Siwa).'
  },
];

// Elemen DOM
const cardsEl = document.getElementById('cards');
const favListEl = document.getElementById('fav-list');
const favEmptyEl = document.getElementById('fav-empty');
const noResultsEl = document.getElementById('no-results');
const searchInput = document.getElementById('search-input');
const searchClear = document.getElementById('search-clear');
const categoryList = document.getElementById('category-list');
const catButtons = document.querySelectorAll('.cat-btn');

const pageHome = document.getElementById('page-home');
const pageFav = document.getElementById('page-fav');
const pageContact = document.getElementById('page-contact');

const navHome = document.getElementById('nav-home');
const navFav = document.getElementById('nav-fav');
const navContact = document.getElementById('nav-contact');

const modal = document.getElementById('modal');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');

const contactForm = document.getElementById('contact-form');
const contactNotif = document.getElementById('contact-notif');
const contactEntries = document.getElementById('contact-entries');

document.getElementById('year').textContent = new Date().getFullYear();

//Favorites
function loadFavorites(){
  try{
    const raw = localStorage.getItem('favorites_v1');
    return raw ? JSON.parse(raw) : [];
  }catch(e){
    return [];
  }
}
function saveFavorites(arr){
  localStorage.setItem('favorites_v1', JSON.stringify(arr));
}
let favorites = loadFavorites();

function createCard(place, forFavList=false){
  const div = document.createElement('div');
  div.className = 'card';
  div.dataset.id = place.id;
  div.innerHTML = `
    <div class="thumb" style="background-image:url('${place.image}')"></div>
    <div class="card-body">
      <h3>${place.name}</h3>
      <p class="muted">${place.location} • <small>${place.category}</small></p>
      <p style="margin-top:.5rem">${place.short}</p>
      <div class="meta">
        <div class="actions">
          <button class="btn ghost detail-btn" data-id="${place.id}">Detail</button>
        </div>
        <div>
          <button class="btn ${favorites.includes(place.id)?'primary':'ghost'} fav-btn" data-id="${place.id}">
            ${favorites.includes(place.id)?'Favorited':'Tambah ke Favorite'}
          </button>
        </div>
      </div>
    </div>
  `;
  return div;
}

let currentCategory = 'all';
function renderCards(list){
  cardsEl.innerHTML = '';
  if(list.length === 0){
    noResultsEl.style.display = 'block';
  }else{
    noResultsEl.style.display = 'none';
    list.forEach(p => cardsEl.appendChild(createCard(p)));
  }
  attachCardListeners();
}

function renderFavorites(){
  favListEl.innerHTML = '';
  if(favorites.length === 0){
    favEmptyEl.style.display = 'block';
    return;
  }
  favEmptyEl.style.display = 'none';
  const favPlaces = places.filter(p => favorites.includes(p.id));
  favPlaces.forEach(p => {
    const c = createCard(p, true);
    favListEl.appendChild(c);
  });
  attachCardListeners();
}

function attachCardListeners(){
  const detailBtns = document.querySelectorAll('.detail-btn');
  detailBtns.forEach(b => b.onclick = () => showDetail(b.dataset.id));

  const favBtns = document.querySelectorAll('.fav-btn');
  favBtns.forEach(b => b.onclick = () => {
    const id = b.dataset.id;
    toggleFavorite(id);
    updateAllCardButtons();
    renderFavorites();
  });
}

function updateAllCardButtons(){
  document.querySelectorAll('.fav-btn').forEach(btn => {
    const id = btn.dataset.id;
    const isFav = favorites.includes(id);
    btn.textContent = isFav ? 'Favorited' : 'Tambah ke Favorite';
    btn.classList.toggle('primary', isFav);
    btn.classList.toggle('ghost', !isFav);
  });
}

function toggleFavorite(id){
  if(favorites.includes(id)){
    favorites = favorites.filter(x => x !== id);
  } else {
    favorites.push(id);
  }
  saveFavorites(favorites);
}


function showDetail(id){
  const p = places.find(x => x.id === id);
  if(!p) return;
  modalBody.innerHTML = `
    <h2>${p.name}</h2>
    <img src="${p.image}" alt="${p.name}" />
    <p><strong>Lokasi:</strong> ${p.location}</p>
    <p><strong>Kategori:</strong> ${p.category}</p>
    <p>${p.short}</p>
  `;
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden','false');
}
modalClose.onclick = () => {
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden','true');
};
modal.onclick = (e) => {
  if(e.target === modal) { modal.classList.add('hidden'); modal.setAttribute('aria-hidden','true'); }
};


function applyFilters(){
  const q = searchInput.value.trim().toLowerCase();
  let filtered = places.slice();

  if(currentCategory !== 'all'){
    filtered = filtered.filter(p => p.category === currentCategory);
  }
  if(q){
    filtered = filtered.filter(p => p.name.toLowerCase().includes(q));
  }
  renderCards(filtered);
}

searchInput.addEventListener('input', applyFilters);
searchClear.addEventListener('click', () => { searchInput.value=''; applyFilters(); });

document.querySelectorAll('.cat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCategory = btn.dataset.cat;
    applyFilters();
  });
});

function showPage(page){
  navHome.classList.remove('active');
  navFav.classList.remove('active');
  navContact.classList.remove('active');
  pageHome.classList.add('hidden');
  pageFav.classList.add('hidden');
  pageContact.classList.add('hidden');

  if(page === 'home'){ navHome.classList.add('active'); pageHome.classList.remove('hidden'); }
  if(page === 'fav'){ navFav.classList.add('active'); pageFav.classList.remove('hidden'); renderFavorites(); }
  if(page === 'contact'){ navContact.classList.add('active'); pageContact.classList.remove('hidden'); renderContactEntries(); }
}
navHome.onclick = () => showPage('home');
navFav.onclick = () => showPage('fav');
navContact.onclick = () => showPage('contact');

function loadContactEntries(){
  try{
    const raw = sessionStorage.getItem('contact_entries_v1');
    return raw ? JSON.parse(raw) : [];
  }catch(e){ return []; }
}
function saveContactEntries(arr){
  sessionStorage.setItem('contact_entries_v1', JSON.stringify(arr));
}
function renderContactEntries(){
  const arr = loadContactEntries();
  contactEntries.innerHTML = '';
  if(arr.length === 0){ contactEntries.innerHTML = '<p class="muted">Belum ada saran.</p>'; return; }
  arr.slice().reverse().forEach(en => {
    const div = document.createElement('div');
    div.className = 'entry';
    div.innerHTML = `<strong>${escapeHtml(en.name)}</strong> • <em>${escapeHtml(en.email)}</em>
      <div>${escapeHtml(en.message)}</div>
      <small class="muted">${new Date(en.ts).toLocaleString()}</small>`;
    contactEntries.appendChild(div);
  });
}
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('contact-name').value.trim();
  const email = document.getElementById('contact-email').value.trim();
  const message = document.getElementById('contact-message').value.trim();
  if(!name || !email || !message) return;
  const arr = loadContactEntries();
  arr.push({name,email,message,ts: Date.now()});
  saveContactEntries(arr);
  contactNotif.classList.remove('hidden');
  setTimeout(()=> contactNotif.classList.add('hidden'), 2500);
  contactForm.reset();
  renderContactEntries();
});
document.getElementById('contact-reset').addEventListener('click', ()=> contactForm.reset());

function escapeHtml(s){
  return String(s).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}


renderCards(places);
renderFavorites();
updateAllCardButtons();
