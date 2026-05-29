let coinData = [];

fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false')
    .then(res => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
    })
    .then(data => {
        coinData = data;
        displayCoins(coinData);
    })
    .catch(error => {
        console.error('Error fetching data:', error);
    });

function displayCoins(data) {

    const nameFix = document.getElementById("name");
    const imageFix = document.getElementById("image");
    const symbolFix = document.getElementById("symbol");
    const currentPriceFix = document.getElementById("current_price");
    const totalValueFix = document.getElementById("total_volume");
    const mktCapFix = document.getElementById("market_cap");
    const MktPer= document.getElementById("market_cap_change_percentage_24h");
    nameFix.innerHTML = data.map(coin => `<p>${coin.name}</p>`).join("");

    imageFix.innerHTML = data.map(coin => `
        <div>
            <img src="${coin.image}" alt="${coin.name}" width="30">
        </div>
    `).join("");

    symbolFix.innerHTML = data.map(coin => `<p>${coin.symbol.toUpperCase()}</p>`).join("");

    currentPriceFix.innerHTML = data.map(coin =>
        `<p>$${coin.current_price.toLocaleString()}</p>`
    ).join("");

    totalValueFix.innerHTML = data.map(coin =>
        `<p>$${coin.total_volume.toLocaleString()}</p>`
    ).join("");
    mktCapFix.innerHTML = data.map(coin=>
        `<p>Mkt Cap:$${coin.market_cap.toLocaleString()}</p>`
    ).join("");
    MktPer.innerHTML = data.map(coin=>
        `<p>${coin.market_cap_change_percentage_24h.toLocaleString()}%</p>`
    ).join("");
}

document.getElementById("search").addEventListener("input", function () {

    const inputValue = this.value.toLowerCase();

    const filteredData = coinData.filter(coin =>
        coin.name.toLowerCase().includes(inputValue) ||
        coin.symbol.toLowerCase().includes(inputValue)
    );

    displayCoins(filteredData);
});

function sortBy24hChange() {

    const sortedData = [...coinData].sort(
        (a, b) => b.market_cap_change_percentage_24h - a.market_cap_change_percentage_24h
    );

    displayCoins(sortedData);
}


function sortByMarketCap() {

    const sortedData = [...coinData].sort(
        (a, b) => b.market_cap - a.market_cap
    );

    displayCoins(sortedData);
}