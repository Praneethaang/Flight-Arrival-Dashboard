// 12 countries (offline demo) with images + sample flights
const countries = [
  { name: "United Kingdom", flag: "🇬🇧", code: "GB",
    img: "https://i.pinimg.com/1200x/3c/e1/37/3ce13726cd35a17a0650fe095a1ff67e.jpg",
    sample: ["BA117 – LHR → JFK", "VS302 – MAN → TLL", "BA256 – LGW → CDG"] },

  { name: "UAE", flag: "🇦🇪", code: "AE",
    img: "https://i.pinimg.com/736x/81/f0/db/81f0db8467ae5ded650017f0a5bd0b83.jpg",
    sample: ["EK201 – DXB → LHR", "EY152 – AUH → JFK"] },

  { name: "Japan", flag: "🇯🇵", code: "JP",
    img: "https://i.pinimg.com/1200x/fd/7b/ec/fd7becf818dc6a4be682b5dc77a5b1e3.jpg",
    sample: ["JL32 – NRT → SFO", "NH12 – KIX → ICN"] },

  { name: "China", flag: "🇨🇳", code: "CN",
    img: "https://i.pinimg.com/1200x/38/64/52/3864527aebc1238fbc426db1919e60af.jpg",
    sample: ["CA132 – PEK → PVG", "MU220 – PVG → HKG"] },

  { name: "Netherlands", flag: "🇳🇱", code: "NL",
    img: "https://i.pinimg.com/736x/6b/26/98/6b269834b0d260451f844c3eee403684.jpg",
    sample: ["KL644 – AMS → JFK", "KL100 – AMS → BOM"] },

  { name: "South Korea", flag: "🇰🇷", code: "KR",
    img: "https://images.unsplash.com/photo-1549693578-d683be217e58?w=1400&q=60",
    sample: ["KE12 – ICN → LAX", "OZ201 – GMP → NRT"] },

  { name: "India", flag: "🇮🇳", code: "IN",
    img: "https://i.pinimg.com/736x/52/29/f0/5229f0167530d517cc665a538203817b.jpg",
    sample: ["AI202 – DEL → LHR", "6E115 – BOM → DXB"] },

  { name: "Malaysia", flag: "🇲🇾", code: "MY",
    img: "https://i.pinimg.com/1200x/09/fb/c8/09fbc84fccea4071876d6dcb87cd3b7b.jpg",
    sample: ["MH123 – KUL → SIN", "AK209 – KUL → TPE"] },

  { name: "United States", flag: "🇺🇸", code: "US",
    img: "https://i.pinimg.com/1200x/99/fd/c7/99fdc7ec45e249c9232343c80bc1eff0.jpg",
    sample: ["UA101 – JFK → LAX", "DL404 – ATL → LHR"] },

  { name: "France", flag: "🇫🇷", code: "FR",
    img: "https://i.pinimg.com/1200x/28/db/69/28db69fe3b9af2906b552da409f591a3.jpg",
    sample: ["AF123 – CDG ➝ JFK","AF456 – CDG ➝ DXB","AF789 – ORY ➝ LHR","AF321 – NCE ➝ FRA","AF654 – CDG ➝ DEL"] },

  { name: "Turkey", flag: "🇹🇷", code: "TR",
    img: "https://i.pinimg.com/736x/56/d3/cf/56d3cf1da09d179d9de665a1a7ae5793.jpg",
    sample: ["TK12 – IST → JFK", "PC245 – SAW → AMS"] },

  { name: "Germany", flag: "🇩🇪", code: "DE",
    img: "https://i.pinimg.com/1200x/9d/9b/47/9d9b47303c0501428e0a6e331651d066.jpg",
    sample: ["LH400 – FRA → SFO", "EW342 – TXL → VIE"] }
];

const grid = document.getElementById('grid');

countries.forEach((c, i) => {
  const card = document.createElement('div');
  card.className = 'card';
  // set background image on the card element
  card.style.backgroundImage = `url(${c.img})`;
  card.style.backgroundSize = 'cover';
  card.style.backgroundPosition = 'center';

  card.innerHTML = `
    <div class="card-content">
      <div class="flag">${c.flag}</div>
      <h2>${c.name}</h2>
      <div class="flights">—</div>
    </div>
    <div class="reveal">Click to See Flights</div>
  `;

  grid.appendChild(card);

  // click toggles card open and shows sample flights
  card.addEventListener('click', () => {
    card.classList.toggle('open');
    if (card.classList.contains('open')) {
      const div = card.querySelector('.flights');
      // show sample flights
      div.innerHTML = c.sample.map(s => `<div>${s}</div>`).join('');
    }
  });

  // staggered entrance
  setTimeout(()=> card.classList.add('visible'), i * 120);
});
