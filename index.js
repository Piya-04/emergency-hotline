let heartCounter = 0;
const counterElement = document.getElementById('heart-count');
counterElement.textContent = heartCounter;


for (let i = 1; i <= 9; i++) {
    document.getElementById(`card-heart-btn-${i}`)
        .addEventListener('click', () => {
            console.log(`Button ${i} clicked`);
            counterElement.textContent = Number(counterElement.textContent) + 1;

        });
}

const COIN_COST = 20;
const coinEl = document.getElementById('coin');
let coins = Number(coinEl?.textContent) || 0;

function setCoins(value) {
    coins = Math.max(0, Number(value) || 0);
    if (coinEl) coinEl.textContent = coins;
}

function ensureHistoryList() {
    const box = document.getElementById('history-box');
    let list = box?.querySelector('#history-list');
    if (!list && box) {
        list = document.createElement('ul');
        list.id = 'history-list';
        list.className = 'space-y-2 px-5 pb-5';
        box.appendChild(list);
    }
    return list;
}

const historyList = ensureHistoryList();

function addHistory(name, number) {
    if (!historyList) return;
    const  date = new Date();
    const li = document.createElement('li');
    li.className = 'w-full bg-white rounded-lg shadow p-3 sm:p-4';
    li.innerHTML = `
    <div class="flex items-center gap-3">
      <i class="fa-solid fa-phone text-xs sm:text-sm"></i>
      <span class="font-semibold flex-1 min-w-0 truncate">${name}</span>
      <span class="text-gray-600 shrink-0">${number}</span>
    </div>
    <div class="mt-1 text-[10px] sm:text-xs text-gray-500 text-right">
      <time datetime="${date.toLocaleString()}">${date.toLocaleString()}</time>
    </div>
  `;
    historyList.prepend(li);
}



document.querySelectorAll('.card .fa-phone').forEach(icon => {
    const btn = icon.closest('button');
    if (!btn) return;

    btn.addEventListener('click', () => {
        const card = btn.closest('.card');
        const body = card?.querySelector('.card-body');
        if (!body) return;

        const h1s = body.querySelectorAll('h1');
        const serviceName = (h1s[0]?.textContent || '').trim();
        const serviceNumber = (h1s[1]?.textContent || '').trim();

        if (coins < COIN_COST) {
            alert(`Insufficient coins. You need ${COIN_COST} coins to call ${serviceName}.`);
            return;
        }

        alert(`Calling ${serviceName} at ${serviceNumber}...`);
        setCoins(coins - COIN_COST);
        addHistory(serviceName, serviceNumber);
    });
});

document.getElementById('btn-clear')?.addEventListener('click', () => {
    if (!historyList) return;
    historyList.innerHTML = '';
});
