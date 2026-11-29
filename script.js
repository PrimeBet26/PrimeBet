/* BET CONFIRMATION */
// ==================================================
// GAMBA BET - JAVASCRIPT
// DEMO / PLAY MONEY ONLY
// ==================================================

const DATA_VERSION = "gambabet-v11";

.bet-confirmation {
    position: fixed;
    right: 22px;
    top: 95px;
    width: 340px;
    max-width: calc(100vw - 24px);
    background: #18221d;
    border: 1px solid #2f7e58;
    border-radius: 12px;
    padding: 15px 17px;
    z-index: 3000;
    display: flex;
    align-items: center;
    gap: 12px;
    box-shadow: 0 10px 35px #0006;
}

.confirmation-icon {
    width: 35px;
    height: 35px;
    border-radius: 50%;
    background: #2fc77d;
    color: #07130d;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 900;
    flex-shrink: 0;
}

.confirmation-content {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
}

.confirmation-content strong {
    color: #43df94;
    font-size: 14px;
}

.confirmation-content span {
    color: #e5e9ed;
    font-size: 12px;
    overflow-wrap: anywhere;
}

.confirmation-content small {
    color: #7f8996;
    font-size: 11px;
}

/* MY BETS */

.stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 15px;
    margin-bottom: 24px;
}

.stat-card small {
    display: block;
    color: #838c99;
    font-size: 12px;
    margin-bottom: 7px;
}

.stat-card strong {
    font-size: 22px;
}

.bet-history-section {
    margin: 20px 0;
}

.bet-history-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
}

.bet-history-heading h2 {
    font-size: 19px;
}

.bet-history-heading span {
    color: var(--muted);
}

.bet-history-card {
    background: var(--panel);
    border: 1px solid #2b303a;
    border-radius: 12px;
    padding: 18px;
    margin-bottom: 12px;
}

.bet-history-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 12px;
    margin-bottom: 12px;
}

.bet-history-top h3 {
    font-size: 15px;
    margin-bottom: 5px;
}

.bet-history-top small {
    color: var(--muted);
    font-size: 11px;
}

.status {
    font-size: 10px;
    font-weight: 900;
    padding: 5px 8px;
    border-radius: 6px;
    white-space: nowrap;
}

.status.pending {
    background: #f5a62320;
    color: var(--orange);
}

.status.won {
    background: #2fc77d20;
    color: #43df94;
}

.status.lost {
    background: #ff505020;
    color: #ff7777;
}

.bet-id {
    color: #737d8b;
    font-size: 10px;
    font-family: monospace;
    margin-bottom: 12px;
}

.bet-details {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
}

.bet-details > div {
    background: var(--panel2);
    padding: 10px;
    border-radius: 7px;
    min-width: 0;
}

.bet-details small {
    display: block;
    color: #858e9b;
    font-size: 10px;
    margin-bottom: 5px;
}

.bet-details strong {
    font-size: 13px;
    overflow-wrap: anywhere;
}

.history-odds {
    display: block;
}

.odds-up {
    color: #43df94 !important;
}

.odds-down {
    color: #ff7474 !important;
}

.odds-same {
    color: var(--orange) !important;
}

.opened-odds {
    margin-top: 5px;
}

.bet-result.pending {
    color: var(--orange);
}

.bet-result.won {
    color: #43df94;
}

.bet-result.lost {
    color: #ff7777;
}

.empty-bets {
    text-align: center;
    padding: 65px 20px;
    background: var(--panel);
    border: 1px solid #2b303a;
    border-radius: 13px;
}

.empty-bets h3 {
    margin: 8px 0;
}

.empty-bets p {
    color: #808996;
    font-size: 13px;
}

/* DEPOSIT MESSAGE */

.deposit-modal {
    position: fixed;
    inset: 0;
    background: #000b;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 5000;
    padding: 20px;
}

.deposit-box {
    position: relative;
    width: 100%;
    max-width: 430px;
    background: var(--panel);
    border: 1px solid #343a46;
    border-radius: 15px;
    padding: 30px;
    text-align: center;
    box-shadow: 0 20px 60px #0008;
}

.deposit-icon {
    font-size: 42px;
    margin-bottom: 10px;
}

.deposit-box h2 {
    margin-bottom: 8px;
}

.deposit-box p {
    color: #929aa7;
    font-size: 13px;
    line-height: 1.5;
    margin-bottom: 15px;
}

.deposit-address {
    background: #0f1115;
    border: 1px solid #303642;
    color: var(--orange) !important;
    padding: 13px;
    border-radius: 8px;
}

.deposit-ok {
    width: 100%;
    border: 0;
    background: var(--orange);
    color: #111;
    font-weight: 900;
    padding: 13px;
    border-radius: 8px;
}

/* PROFILE */

.profile-header {
    display: flex;
    align-items: center;
    gap: 25px;
    margin-bottom: 25px;
    padding: 28px;
    background: linear-gradient(135deg, #171a21, #20242c);
    border: 1px solid #2c313b;
    border-radius: 16px;
}

.profile-avatar {
    width: 82px;
    height: 82px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--orange), #ffcc00);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 42px;
}

.profile-name h1 {
    font-size: 28px;
    margin-bottom: 8px;
}

.profile-name p {
    color: #9299a5;
}

.profile-card {
    margin-bottom: 18px;
}

.profile-card h2 {
    margin-bottom: 18px;
    font-size: 20px;
}

.profile-bio {
    color: #c7cbd2;
    line-height: 1.8;
}

.profile-info-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
}

.profile-info {
    background: #0f1115;
    border: 1px solid #292e37;
    border-radius: 10px;
    padding: 15px;
}

.profile-info span {
    display: block;
    color: #858c98;
    font-size: 12px;
    margin-bottom: 7px;
}

.profile-info strong {
    font-size: 14px;
}

.achievement-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 12px;
}

.achievement {
    background: #0f1115;
    border: 1px solid #292e37;
    border-radius: 10px;
    padding: 17px 10px;
    text-align: center;
}

.achievement-icon {
    font-size: 29px;
    margin-bottom: 8px;
}

.achievement strong, .achievement span {
    display: block;
}

.achievement strong {
    font-size: 13px;
    margin-bottom: 5px;
}

.achievement span {
    color: #858c98;
    font-size: 10px;
}

/* DEMO DISCLAIMER */

.demo-disclaimer {
    color: #858e9b;
    font-size: 11px;
    line-height: 1.5;
    text-align: center;
    margin-top: 20px;
}

/* TABLET */

@media (max-width: 950px) {
    header {
        gap: 9px;
        padding: 12px 15px;
    }

    nav {
        order: 5;
        flex-basis: 100%;
        justify-content: center;
    }

    .nav-btn {
        flex: 1;
        padding: 9px 7px;
        font-size: 12px;
    }

    .balance-box {
        margin-left: auto;
    }

    .achievement-grid {
        grid-template-columns: repeat(3, 1fr);
    }
}

/* MOBILE */

@media (max-width: 650px) {
    main {
        padding: 18px 13px;
    }

    .logo {
        font-size: 21px;
    }

    .deposit-btn {
        font-size: 11px;
        padding: 8px;
    }

    .profile-btn {
        font-size: 11px;
        padding: 8px;
    }

    .balance-box {
        min-width: 88px;
        padding: 6px 8px;
    }

    .balance-box strong {
        font-size: 13px;
    }

    .page-title h1 {
        font-size: 25px;
    }

    .market-grid, .prop-grid, .future-list {
        grid-template-columns: 1fr;
    }

    .stats {
        grid-template-columns: 1fr;
    }

    .bet-slip {
        left: 10px;
        right: 10px;
        bottom: 10px;
        width: auto;
        max-height: 85vh;
        overflow-y: auto;
    }

    .bet-confirmation {
        left: 10px;
        right: 10px;
        top: 88px;
        width: auto;
    }

    .bet-details {
        grid-template-columns: 1fr;
    }

    .profile-header {
        flex-direction: column;
        text-align: center;
    }

    .profile-info-grid {
        grid-template-columns: 1fr 1fr;
    }

    .achievement-grid {
        grid-template-columns: 1fr 1fr;
    }
}

@media (max-width: 390px) {
    .profile-info-grid {
        grid-template-columns: 1fr;
    }

    .game-odds {
        grid-template-columns: 1fr;
    }

    .nav-btn {
        font-size: 11px;
    }

    .balance-box {
        min-width: 80px;
    }
}

/* SIMULATED MARKET STATUS - NOT A LIVE DATA FEED */

.simulated-indicator {
    color: var(--orange);
}

.simulated-indicator span {
    background: var(--orange);
    box-shadow: none;
    animation: none;
}// ==================================================
// STORAGE AND ACCOUNT HELPERS
// ==================================================

function saveData() {
    try {
        localStorage.setItem("gambabetDataVersion", DATA_VERSION);
        localStorage.setItem("gambabetCash", String(balance));
        localStorage.setItem("gambabetBets", JSON.stringify(bets));
    } catch (error) {
        console.warn("Could not save demo data:", error);
    }
}

function updateBalance() {
    const positions = bets.reduce((total, bet) => {
        return total + (bet.status === "PENDING" ? Number(bet.amount) || 0 : 0);
    }, 0);

    const positionsElement = document.getElementById("positionsBalance");
    const cashElement = document.getElementById("balance");
    const profileElement = document.getElementById("profileBalance");
    const profileBetsElement = document.getElementById("profileBetsCount");

    if (positionsElement) positionsElement.textContent = money(positions);
    if (cashElement) cashElement.textContent = money(balance);
    if (profileElement) profileElement.textContent = money(positions + balance);
    if (profileBetsElement) profileBetsElement.textContent = bets.length;
}

function normalizeBet(bet) {
    const amount = Number(bet.amount) || 0;
    const odds = Number(bet.odds) || 1;

    return {
        id: bet.id || generateBetID(),
        selection: String(bet.selection || "Demo position"),
        odds,
        openedOdds: Number(bet.openedOdds) || odds,
        amount,
        payout: Number(bet.payout) || amount * odds,
        status: ["PENDING", "WON", "LOST"].includes(bet.status) ? bet.status : "PENDING",
        date: String(bet.date || "Saved demo position")
    };
}

// ==================================================
// INITIALIZE
// ==================================================

function initialize() {
    let storedVersion = null;

    try {
        storedVersion = localStorage.getItem("gambabetDataVersion");
    } catch (error) {
        console.warn("Local storage is unavailable:", error);
    }

    if (storedVersion !== DATA_VERSION) {
        balance = 0;
        bets = createDemoBets();
        saveData();
    } else {
        try {
            balance = Math.max(0, Number(localStorage.getItem("gambabetCash")) || 0);

            const savedBets = JSON.parse(
                localStorage.getItem("gambabetBets") || "[]"
            );

            bets = Array.isArray(savedBets)
                ? savedBets.map(normalizeBet)
                : createDemoBets();

        } catch (error) {
            console.warn("Saved demo data could not be loaded:", error);
            balance = 0;
            bets = createDemoBets();
            saveData();
        }
    }

    updateBalance();
    renderBets();

    const firstSportButton = document.querySelector(".sport-tab");
    loadSport("NFL", firstSportButton);

    renderMarketMovers();
    updateBetSlip();
    startMarketMovement();
}

// ==================================================
// STARTING DEMO POSITIONS
// ==================================================

function createDemoBets() {
    return [
        {
            id: "GB-453298A",
            selection: "Trump visits Mar-a-Lago 20 or more times (May 2026–May 2027)",
            odds: 2.10,
            openedOdds: 2.10,
            amount: 2266.49,
            payout: 4759.63,
            status: "PENDING",
            date: "Demo starting position"
        },
        {
            id: "GB-453298B",
            selection: "Trump visits Mar-a-Lago fewer than 20 times (May 2026–May 2027)",
            odds: 1.90,
            openedOdds: 1.90,
            amount: 2266.49,
            payout: 4306.33,
            status: "PENDING",
            date: "Demo starting position"
        }
    ];
}

// ==================================================
// LOAD SPORTS
// ==================================================

function loadSport(sport, button) {
    document.querySelectorAll(".sport-tab").forEach(btn => {
        btn.classList.remove("active");
    });

    if (button) button.classList.add("active");

    const title = document.getElementById("sportTitle");
    const container = document.getElementById("sportsContainer");

    if (!container || !sports[sport]) return;
    if (title) title.textContent = sport;

    const data = sports[sport];

    let html = `
        <section class="game-section">
            <div class="section-heading">
                <h2>🏟️ Games</h2>
                <span>Demo moneyline</span>
            </div>
    `;

    data.games.forEach(game => {
        html += `
            <article class="game-card">
                <div class="game-header">
                    <div class="game-title">${escapeHTML(game.title)}</div>
                    <div class="game-time">${escapeHTML(game.time)}</div>
                </div>
                <div class="game-odds">
        `;

        game.markets.forEach(market => {
            const selection = `${market[0]} — ${game.title}`;

            html += `
                <button class="game-bet-button"
                    onclick="selectBet(${JSON.stringify(selection).replace(/</g, "\\u003c")}, ${Number(market[1])})">
                    <span>${escapeHTML(market[0])}</span>
                    <b>${Number(market[1]).toFixed(2)}x</b>
                </button>
            `;
        });

        html += `
                </div>
            </article>
        `;
    });

    html += `
        </section>

        <section class="game-section">
            <div class="section-heading">
                <h2>🔥 Player &amp; Game Props</h2>
                <span>Demo markets</span>
            </div>
            <div class="prop-grid">
    `;

    data.props.forEach((prop, index) => {
        const overOdds = 1.75 + (index % 5) * 0.08;
        const underOdds = 1.80 + ((index + 2) % 5) * 0.07;

        const overSelection = `${prop[0]} ${prop[1]}`;
        const underSelection = `${prop[0]} ${prop[2]}`;

        html += `
            <article class="prop">
                <div class="prop-name">${escapeHTML(prop[0])}</div>
                <div class="prop-buttons">
                    <button onclick="selectBet(${JSON.stringify(overSelection)}, ${overOdds.toFixed(2)})">
                        <span>${escapeHTML(prop[1])}</span>
                        <b>${overOdds.toFixed(2)}x</b>
                    </button>

                    <button onclick="selectBet(${JSON.stringify(underSelection)}, ${underOdds.toFixed(2)})">
                        <span>${escapeHTML(prop[2])}</span>
                        <b>${underOdds.toFixed(2)}x</b>
                    </button>
                </div>
            </article>
        `;
    });

    html += `
            </div>
        </section>

        <section class="game-section">
            <div class="section-heading">
                <h2>🏆 Futures</h2>
                <span>Long-term demo markets</span>
            </div>
            <div class="future-list">
    `;

    data.futures.forEach(future => {
        html += `
            <div class="future">
                <span>${escapeHTML(future[0])}</span>
                <button onclick="selectBet(${JSON.stringify(future[0])}, ${Number(future[1])})">
                    ${Number(future[1]).toFixed(2)}x
                </button>
            </div>
        `;
    });

    html += `
            </div>
        </section>
    `;

    container.innerHTML = html;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// ==================================================
// PAGE SWITCHING
// ==================================================

function showPage(page) {
    const pages = ["sports", "markets", "politics", "bets", "profile"];

    pages.forEach(pageName => {
        const element = document.getElementById(pageName + "Page");

        if (element) {
            element.classList.toggle("hidden", pageName !== page);
        }
    });

    document.querySelectorAll(".nav-btn").forEach(button => {
        button.classList.toggle("active", button.dataset.page === page);
    });

    closeSlip();

    if (page === "bets") {
        renderBets();
    }
}

// ==================================================
// BET SLIP
// ==================================================

function selectBet(selection, odds) {
    const numericOdds = Number(odds);

    if (!selection || !Number.isFinite(numericOdds) || numericOdds <= 1) {
        return;
    }

    selectedBet = String(selection);
    selectedOdds = numericOdds;
    selectedOpenedOdds = numericOdds;

    const selectionElement = document.getElementById("selectedBet");
    const oddsElement = document.getElementById("selectedOdds");
    const amountInput = document.getElementById("betAmount");
    const slip = document.getElementById("betSlip");

    if (selectionElement) selectionElement.textContent = selectedBet;
    if (oddsElement) oddsElement.textContent = selectedOdds.toFixed(2) + "x";
    if (amountInput) amountInput.value = "";

    updateBetSlip();

    if (slip) {
        slip.classList.remove("hidden");
    }
}

function updateBetSlip() {
    const input = document.getElementById("betAmount");

    const amount = input
        ? Math.max(0, Number(input.value) || 0)
        : 0;

    const totalReturn = amount * selectedOdds;
    const potentialProfit = Math.max(0, totalReturn - amount);

    const amountElement = document.getElementById("slipBetAmount");
    const profitElement = document.getElementById("slipPotentialProfit");
    const returnElement = document.getElementById("slipTotalReturn");
    const payoutElement = document.getElementById("payout");

    if (amountElement) amountElement.textContent = money(amount);
    if (profitElement) profitElement.textContent = money(potentialProfit);
    if (returnElement) returnElement.textContent = money(totalReturn);
    if (payoutElement) payoutElement.textContent = money(totalReturn);
}

function setBetAmount(amount) {
    const input = document.getElementById("betAmount");

    if (!input) return;

    input.value = Math.max(0, Number(amount) || 0).toFixed(2);

    updateBetSlip();
}

function closeSlip() {
    const slip = document.getElementById("betSlip");

    if (slip) {
        slip.classList.add("hidden");
    }
}

function calculatePayout() {
    updateBetSlip();
}// ==================================================
// PLACE A PLAY-MONEY POSITION
// ==================================================

function placeBet() {
    const input = document.getElementById("betAmount");
    const amount = input ? Number(input.value) : 0;

    if (!selectedBet) {
        return alert("Choose a demo market first.");
    }

    if (!Number.isFinite(amount) || amount <= 0) {
        return alert("Enter a valid demo amount.");
    }

    if (amount > balance) {
        return alert("You do not have enough demo cash. Your current cash balance is $0.00.");
    }

    const payout = Math.round(amount * selectedOdds * 100) / 100;

    const newBet = {
        id: generateBetID(),
        selection: selectedBet,
        odds: selectedOdds,
        openedOdds: selectedOpenedOdds,
        amount: Math.round(amount * 100) / 100,
        payout,
        status: "PENDING",
        date: "Just now"
    };

    balance = Math.round((balance - amount) * 100) / 100;

    bets.unshift(newBet);

    saveData();
    updateBalance();
    closeSlip();
    renderBets();
    showBetConfirmation(newBet);
}

function showBetConfirmation(bet) {
    const confirmation = document.getElementById("betConfirmation");

    if (!confirmation) return;

    const selection = document.getElementById("confirmationSelection");
    const details = document.getElementById("confirmationDetails");

    if (selection) selection.textContent = bet.selection;
    if (details) details.textContent = `${bet.id} • ${money(bet.amount)}`;

    confirmation.classList.remove("hidden");

    window.setTimeout(() => {
        confirmation.classList.add("hidden");
    }, 3500);
}

// ==================================================
// MARKET MOVERS - SIMULATED ONLY
// ==================================================

function renderMarketMovers() {
    const container = document.getElementById("marketMovers");

    if (!container) return;

    container.innerHTML = "";

    marketMovers.forEach(market => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "market-mover";

        button.innerHTML = `
            <span class="market-mover-title">${escapeHTML(market.name)}</span>
            <b class="market-mover-odds">${market.odds.toFixed(2)}x</b>
        `;

        button.addEventListener("click", () => {
            selectBet(market.name, market.odds);
        });

        container.appendChild(button);
    });
}

function startMarketMovement() {
    const delay = Math.floor(Math.random() * 10000) + 10000;

    window.setTimeout(() => {
        marketMovers.forEach(market => {
            const movement = Math.random() * 0.10 - 0.05;

            market.odds = Math.max(
                1.10,
                Number((market.odds + movement).toFixed(2))
            );
        });

        renderMarketMovers();
        startMarketMovement();

    }, delay);
}

// ==================================================
// MY BETS / POSITIONS
// ==================================================

function renderBets() {
    const container = document.getElementById("betsContainer");

    const totalWagered = bets.reduce((sum, bet) => {
        return sum + (Number(bet.amount) || 0);
    }, 0);

    const potentialPayout = bets.reduce((sum, bet) => {
        return sum + (
            bet.status === "PENDING"
                ? Number(bet.payout) || 0
                : 0
        );
    }, 0);

    const totalBetsElement = document.getElementById("totalBets");
    const totalWageredElement = document.getElementById("totalWagered");
    const potentialPayoutElement = document.getElementById("potentialPayout");

    if (totalBetsElement) {
        totalBetsElement.textContent = bets.length;
    }

    if (totalWageredElement) {
        totalWageredElement.textContent = money(totalWagered);
    }

    if (potentialPayoutElement) {
        potentialPayoutElement.textContent = money(potentialPayout);
    }

    if (!container) return;

    const pending = bets.filter(bet => bet.status === "PENDING");

    const settled = bets.filter(bet =>
        bet.status === "WON" || bet.status === "LOST"
    );

    let html = "";

    if (pending.length) {
        html += `
            <section class="bet-history-section">
                <div class="bet-history-heading">
                    <h2>🟡 Open Positions</h2>
                    <span>${pending.length}</span>
                </div>
        `;

        pending.forEach(bet => {
            html += createBetHTML(bet);
        });

        html += `</section>`;
    }

    if (settled.length) {
        html += `
            <section class="bet-history-section settled-section">
                <div class="bet-history-heading">
                    <h2>📋 Settled Positions</h2>
                    <span>${settled.length}</span>
                </div>
        `;

        settled.forEach(bet => {
            html += createBetHTML(bet);
        });

        html += `</section>`;
    }

    if (!html) {
        html = `
            <div class="empty-bets">
                <div>📭</div>
                <h3>No positions yet</h3>
                <p>Choose a market to create a demo position.</p>
            </div>
        `;
    }

    container.innerHTML = html;
}

function getOddsMovement(bet) {
    const current = Number(bet.odds);
    const opened = Number(bet.openedOdds || bet.odds);

    if (current > opened) {
        return {
            arrow: "↑",
            className: "odds-up"
        };
    }

    if (current < opened) {
        return {
            arrow: "↓",
            className: "odds-down"
        };
    }

    return {
        arrow: "→",
        className: "odds-same"
    };
}

function createBetHTML(bet) {
    const statusClass = String(bet.status).toLowerCase();

    const movement = getOddsMovement(bet);

    const resultText = bet.status === "WON"
        ? "+" + money(bet.payout)
        : bet.status === "LOST"
            ? "-" + money(bet.amount)
            : money(bet.payout) + " potential";

    const returnLabel = bet.status === "PENDING"
        ? "Potential Return"
        : "Result";

    return `
        <article class="bet-history-card">

            <div class="bet-history-top">
                <div>
                    <h3>${escapeHTML(bet.selection)}</h3>
                    <small>${escapeHTML(bet.date || "")}</small>
                </div>

                <span class="status ${statusClass}">
                    ${escapeHTML(bet.status)}
                </span>
            </div>

            <div class="bet-id">
                POSITION #${escapeHTML(bet.id)}
            </div>

            <div class="bet-details">

                <div>
                    <small>Position</small>
                    <strong>${money(bet.amount)}</strong>
                </div>

                <div>
                    <small>Multiplier</small>

                    <strong class="history-odds ${movement.className}">
                        ${Number(bet.odds).toFixed(2)}x ${movement.arrow}
                    </strong>

                    <small class="opened-odds">
                        Started at ${Number(bet.openedOdds || bet.odds).toFixed(2)}x
                    </small>
                </div>

                <div>
                    <small>${returnLabel}</small>

                    <strong class="bet-result ${statusClass}">
                        ${resultText}
                    </strong>
                </div>

            </div>
        </article>
    `;
}

// ==================================================
// DEMO-ONLY DEPOSIT / WITHDRAW MESSAGE
// ==================================================

function showDepositMessage() {
    const modal = document.getElementById("depositModal");

    if (modal) {
        modal.classList.remove("hidden");
    }
}

function closeDepositMessage() {
    const modal = document.getElementById("depositModal");

    if (modal) {
        modal.classList.add("hidden");
    }
}

function showSupportMessage() {
    window.alert("GambaBet is a play-money demo. No real-money deposits, withdrawals, or prizes are available.");
}

// ==================================================
// START THE APP - REGISTERED ONCE
// ==================================================

document.addEventListener("DOMContentLoaded", initialize);
