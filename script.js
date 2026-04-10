const stocks = {
    AAPL: { price: 189.95, change: 2.5 },
    MSFT: { price: 378.91, change: 1.8 },
    GOOG: { price: 142.58, change: 3.2 },
    AMZN: { price: 175.43, change: -1.2 },
    TSLA: { price: 242.84, change: 5.1 },
    NVDA: { price: 895.23, change: 4.3 },
    META: { price: 493.82, change: 2.1 },
    JPM: { price: 198.56, change: 0.8 }
};

let currentStock = "AAPL";

function renderList() {
    document.getElementById("stocksList").innerHTML = Object.keys(stocks)
        .map(s => `<div class="stock-item ${s === currentStock ? 'active' : ''}" onclick="loadStock('${s}')">
            ${s} <small class="${stocks[s].change >= 0 ? 'up' : 'down'}">${stocks[s].change > 0 ? '+' : ''}${stocks[s].change}%</small>
        </div>`)
        .join('');
}

function loadStock(name) {
    if (!stocks[name]) return;
    currentStock = name;
    const d = stocks[name];
    document.getElementById("stockData").innerHTML = `
        <h2>${name}</h2>
        <p>$${d.price}</p>
        <p class="${d.change >= 0 ? 'up' : 'down'}">${d.change > 0 ? '▲' : '▼'} ${Math.abs(d.change)}%</p>
    `;
    renderList();
}

function searchStock() {
    const val = document.getElementById("search").value.toUpperCase();
    if (stocks[val]) loadStock(val);
}

function openModal() { 
    document.getElementById("modal").style.display = "flex"; 
}

function closeModal() { 
    document.getElementById("modal").style.display = "none"; 
}

function addStock() {
    const name = document.getElementById("newStock").value.toUpperCase();
    if (name && name.length <= 5) {
        stocks[name] = { price: 100, change: 0 };
        closeModal();
        loadStock(name);
    }
}

renderList();
loadStock(currentStock);