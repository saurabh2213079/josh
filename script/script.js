

const data = [
  { name: 'Pizza', price: 190, img: 'https://images.unsplash.com/photo-1628294895950-9805252327bc', rating: '4.7', time: '50–79 min' },
  { name: 'Chicken', price: 184, img: 'https://images.unsplash.com/photo-1550547660-d9450f859349', rating: '4.3', time: '15–29 min' },
  { name: 'Chilli', price: 116, img: 'https://images.unsplash.com/photo-1628294895950-9805252327bc', rating: '4.1', time: '30–40 min' },
  { name: 'Burger', price: 140, img: 'https://images.unsplash.com/photo-1550547660-d9450f859349', rating: '4.5', time: '20–30 min' },
  { name: 'Pizza', price: 190, img: 'https://images.unsplash.com/photo-1628294895950-9805252327bc', rating: '4.7', time: '50–79 min' },
  { name: 'Chicken', price: 184, img: 'https://images.unsplash.com/photo-1550547660-d9450f859349', rating: '4.3', time: '15–29 min' },
  { name: 'Chilli', price: 116, img: 'https://images.unsplash.com/photo-1628294895950-9805252327bc', rating: '4.1', time: '30–40 min' },
  { name: 'Burger', price: 140, img: 'https://images.unsplash.com/photo-1550547660-d9450f859349', rating: '4.5', time: '20–30 min' }
]

const track = document.getElementById('track')
let index = 0

function render() {
  track.innerHTML = ''
  data.forEach(item => {
    track.innerHTML += `
    <div class="hk-card">
      <div class="hk-image-wrapper">
        <img src="${item.img}" />
        <div class="hk-discount-badge">20%</div>
      </div>
      <div class="hk-info">
        <div class="hk-row--name-price">
          <p class="hk-name">${item.name}</p>
          <span class="hk-price">₹${item.price}</span>
        </div>
        <div class="hk-row--meta">
          <div class="hk-rating">★ ${item.rating}</div>
          <div class="hk-time">${item.time}</div>
          <div class="hk-qty">
            <button class="hello1" onclick="qty(this,-1)">-</button>
            <span>0</span>
            <button class="hello2" onclick="qty(this,1)">+</button>
          </div>
        </div>
      </div>
    </div>`
  })
}




const page = document.getElementById('page');
const pageCard = page.querySelector('.page-card');
const btn = document.querySelector('.btn button'); 

btn.addEventListener('click', () => {
  pageCard.style.top = '';
  pageCard.style.left = '';
  page.style.display = 'flex';
});

function closePage() {
  page.style.display = 'none';
}












function slide(dir) {
  const max = data.length - 3
  index += dir
  if (index < 0) index = max
  if (index > max) index = 0
  track.style.transform = `translateX(${-index * (277 + 24)}px)`
}

function qty(btn, delta) {
  const span = btn.parentElement.querySelector('span')
  let v = parseInt(span.innerText)
  v = Math.max(0, v + delta)
  span.innerText = v
}

function openPage() {
  page.style.display = 'block'
  document.body.style.overflow = 'hidden'
}
function closePage() {
  page.style.display = 'none'
  document.body.style.overflow = 'auto'
}

render()






function openVideo() {
  const modal = document.getElementById('videoOverlay');
  const frame = document.getElementById('videoIframe');
  frame.src = "https://www.youtube.com/embed/cMP2tOpLI78?autoplay=1";
  modal.classList.add('active');
}

function closeVideo() {
  const modal = document.getElementById('videoOverlay');
  const frame = document.getElementById('videoIframe');
  frame.src = "";
  modal.classList.remove('active');
}
