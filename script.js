
// ==================================================
// GAMBA BET - COMPLETE JAVASCRIPT
// PLAY MONEY ONLY - NO REAL MONEY
// ==================================================

const DATA_VERSION = "gambabet-v12";

// ==================================================
// ACCOUNT AND APP VARIABLES
// ==================================================

let balance = 0;
let bets = [];

let selectedBet = "";
let selectedOdds = 1;
let selectedOpenedOdds = 1;

// ==================================================
// MONEY FORMAT
// ==================================================

function money(amount) {
    return "$" + (Number(amount) || 0).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function generateBetID() {
    return "GB-" + Math.floor(100000 + Math.random() * 900000);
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
// SPORTS DATA
// ==================================================

const sports = {
    NFL: {
        games: [
            {
                title: "Falcons vs Packers",
                time: "Sunday • 1:00 PM",
                markets: [
                    ["Falcons", 2.35],
                    ["Packers", 1.61]
                ]
            },
            {
                title: "Vikings vs Buccaneers",
                time: "Sunday • 4:25 PM",
                markets: [
                    ["Vikings", 1.88],
                    ["Buccaneers", 2.02]
                ]
            },
            {
                title: "Cowboys vs Eagles",
                time: "Sunday • 4:25 PM",
                markets: [
                    ["Cowboys", 2.15],
                    ["Eagles", 1.78]
                ]
            },
            {
                title: "Lions vs Bears",
                time: "Monday • 8:15 PM",
                markets: [
                    ["Lions", 1.72],
                    ["Bears", 2.25]
                ]
            },
            {
                title: "Chiefs vs Bills",
                time: "Sunday • 8:20 PM",
                markets: [
                    ["Chiefs", 2.05],
                    ["Bills", 1.84]
                ]
            }
        ],

        props: [
            ["Longest Field Goal", "Over 49.5 yards", "Under 49.5 yards"],
            ["Total Touchdowns", "Over 5.5", "Under 5.5"],
            ["First Half Points", "Over 23.5", "Under 23.5"],
            ["Passing Yards", "Over 249.5", "Under 249.5"]
        ],

        futures: [
            ["Chiefs win Super Bowl", 5.25],
            ["Bills win Super Bowl", 6.50],
            ["Eagles win Super Bowl", 7.00],
            ["Lions win Super Bowl", 8.00]
        ]
    },

    NBA: {
        games: [
            {
                title: "Timberwolves vs Nuggets",
                time: "Tonight • 8:00 PM",
                markets: [
                    ["Timberwolves", 2.05],
                    ["Nuggets", 1.82]
                ]
            },
            {
                title: "Lakers vs Warriors",
                time: "Tonight • 9:30 PM",
                markets: [
                    ["Lakers", 1.95],
                    ["Warriors", 1.90]
                ]
            },
            {
                title: "Celtics vs Knicks",
                time: "Tomorrow • 7:30 PM",
                markets: [
                    ["Celtics", 1.65],
                    ["Knicks", 2.25]
                ]
            }
        ],

        props: [
            ["Anthony Edwards Points", "Over 25.5", "Under 25.5"],
            ["LeBron James Points", "Over 24.5", "Under 24.5"],
            ["Total Game Points", "Over 224.5", "Under 224.5"],
            ["First Half Points", "Over 112.5", "Under 112.5"]
        ],

        futures: [
            ["Timberwolves win NBA Finals", 12.00],
            ["Celtics win NBA Finals", 4.50],
            ["Lakers win NBA Finals", 9.00],
            ["Thunder win NBA Finals", 3.50]
        ]
    },

    MLB: {
        games: [
            {
                title: "Dodgers vs Padres",
                time: "Tonight • 7:10 PM",
                markets: [
                    ["Dodgers", 1.55],
                    ["Padres", 2.50]
                ]
            },
            {
                title: "Yankees vs Red Sox",
                time: "Tomorrow • 6:45 PM",
                markets: [
                    ["Yankees", 1.75],
                    ["Red Sox", 2.15]
                ]
            }
        ],

        props: [
            ["Total Runs", "Over 8.5", "Under 8.5"],
            ["First Inning Runs", "Yes", "No"],
            ["Home Runs", "Over 2.5", "Under 2.5"],
            ["Strikeouts", "Over 14.5", "Under 14.5"]
        ],

        futures: [
            ["Dodgers win World Series", 4.50],
            ["Yankees win World Series", 6.00],
            ["Padres win World Series", 10.00]
        ]
    },

    NHL: {
        games: [
            {
                title: "Wild vs Stars",
                time: "Tonight • 7:00 PM",
                markets: [
                    ["Wild", 2.05],
                    ["Stars", 1.82]
                ]
            },
            {
                title: "Oilers vs Avalanche",
                time: "Tomorrow • 8:00 PM",
                markets: [
                    ["Oilers", 1.90],
                    ["Avalanche", 1.95]
                ]
            }
        ],

        props: [
            ["Total Goals", "Over 5.5", "Under 5.5"],
            ["First Period Goals", "Over 1.5", "Under 1.5"],
            ["Power Play Goals", "Over 1.5", "Under 1.5"]
        ],

        futures: [
            ["Wild win Stanley Cup", 15.00],
            ["Oilers win Stanley Cup", 7.00],
            ["Avalanche win Stanley Cup", 8.00]
        ]
    }
};

// ==================================================
// MARKET MOVERS
// SIMULATED DEMO ODDS
// ==================================================

const marketMovers = [
    {
        name: "Bitcoin above $125K",
        odds: 2.12
    },
    {
        name: "Tesla below $400",
        odds: 1.78
    },
    {
        name: "Trump mentions tariffs",
        odds: 2.10
    },
    {
        name: "AI announcement this month",
        odds: 1.55
    }
];

// ==================================================
// STORAGE
// ==================================================

function saveData() {
    try {
        localStorage.setItem("gambabetDataVersion", DATA_VERSION);
        localStorage.setItem("gambabetBalance", String(balance));
        localStorage.setItem("gambabetBets", JSON.stringify(bets));
    } catch (error) {
        console.error("Could not save GambaBet data:", error);
    }
}

function normalizeBet(bet) {
    return {
        id: String(bet.id || generateBetID()),
        selection: String(bet.selection || "Unknown market"),
        odds: Number(bet.odds) || 1,
        openedOdds: Number(bet.openedOdds || bet.odds) || 1,
        amount: Number(bet.amount) || 0,
        payout: Number(bet.payout) || 0,
        status: String(bet.status || "PENDING").toUpperCase(),
        date: String(bet.date || "")
    };
}

function initialize() {
    try {
        const savedVersion = localStorage.getItem("gambabetDataVersion");

        if (savedVersion !== DATA_VERSION) {
            balance = 0;
            bets = createDemoBets();
            saveData();
        } else {
            balance = Math.max(
                0,
                Number(localStorage.getItem("gambabetBalance")) || 0
            );

            const savedBets = JSON.parse(
                localStorage.getItem("gambabetBets") || "[]"
            );

            bets = Array.isArray(savedBets)
                ? savedBets.map(normalizeBet)
                : createDemoBets();
        }
    } catch (error) {
        console.error("Error loading GambaBet:", error);

        balance = 0;
        bets = createDemoBets();
        saveData();
    }

    updateBalance();
    renderBets();
    renderMarketMovers();

    loadSport("NFL", document.querySelector(".sport-tab"));

    updateBetSlip();

    startMarketMovement();

    updateProfileStats();
}

// ==================================================
// BALANCE
// ==================================================

function updateBalance() {
    const elements = [
        "balance",
        "profileBalance"
    ];

    elements.forEach(id => {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = money(balance);
        }
    });

    const positionsBalance = document.getElementById("positionsBalance");

    if (positionsBalance) {
        const invested = bets.reduce((sum, bet) => {
            return sum + (Number(bet.amount) || 0);
        }, 0);

        positionsBalance.textContent = money(invested);
    }

    updateProfileStats();
}

function updateProfileStats() {
    const betsCount = document.getElementById("profileBetsCount");

    if (betsCount) {
        betsCount.textContent = bets.length;
    }
}

// ==================================================
// HTML ESCAPING
// ==================================================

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
// CREATE BET BUTTON
// ==================================================

function createMarketButton(selection, odds, className = "") {
    const button = document.createElement("button");

    button.type = "button";
    button.className = className;
    button.dataset.selection = String(selection);
    button.dataset.odds = String(odds);

    button.innerHTML = `
        <span>${escapeHTML(selection)}</span>
        <b>${Number(odds).toFixed(2)}x</b>
    `;

    button.addEventListener("click", () => {
        selectBet(button.dataset.selection, button.dataset.odds);
    });

    return button;
}

// ==================================================
// LOAD SPORTS
// ==================================================

function loadSport(sport, button) {
    document.querySelectorAll(".sport-tab").forEach(btn => {
        btn.classList.remove("active");
    });

    if (button) {
        button.classList.add("active");
    }

    const title = document.getElementById("sportTitle");
    const container = document.getElementById("sportsContainer");

    if (!container || !sports[sport]) return;

    if (title) {
        title.textContent = sport;
    }

    const data = sports[sport];

    container.innerHTML = "";

    // GAMES

    const gameSection = document.createElement("section");

    gameSection.className = "game-section";

    gameSection.innerHTML = `
        <div class="section-heading">
            <h2>🏟️ Games</h2>
            <span>Demo moneyline</span>
        </div>
    `;

    data.games.forEach(game => {
        const card = document.createElement("article");

        card.className = "game-card";

        card.innerHTML = `
            <div class="game-header">
                <div class="game-title">${escapeHTML(game.title)}</div>
                <div class="game-time">${escapeHTML(game.time)}</div>
            </div>
            <div class="game-odds"></div>
        `;

        const oddsContainer = card.querySelector(".game-odds");

        game.markets.forEach(market => {
            const selection = `${market[0]} — ${game.title}`;

            oddsContainer.appendChild(
                createMarketButton(
                    selection,
                    market[1],
                    "game-bet-button"
                )
            );
        });

        gameSection.appendChild(card);
    });

    container.appendChild(gameSection);

    // PLAYER AND GAME PROPS

    const propSection = document.createElement("section");

    propSection.className = "game-section";

    propSection.innerHTML = `
        <div class="section-heading">
            <h2>🔥 Player &amp; Game Props</h2>
            <span>Demo markets</span>
        </div>
        <div class="prop-grid"></div>
    `;

    const propGrid = propSection.querySelector(".prop-grid");

    data.props.forEach((prop, index) => {
        const overOdds = 1.75 + (index % 5) * 0.08;
        const underOdds = 1.80 + ((index + 2) % 5) * 0.07;

        const card = document.createElement("article");

        card.className = "prop";

        card.innerHTML = `
            <div class="prop-name">${escapeHTML(prop[0])}</div>
            <div class="prop-buttons"></div>
        `;

        const buttons = card.querySelector(".prop-buttons");

        buttons.appendChild(
            createMarketButton(
                `${prop[0]} — ${prop[1]}`,
                overOdds
            )
        );

        buttons.appendChild(
            createMarketButton(
                `${prop[0]} — ${prop[2]}`,
                underOdds
            )
        );

        propGrid.appendChild(card);
    });

    container.appendChild(propSection);

    // FUTURES

    const futureSection = document.createElement("section");

    futureSection.className = "game-section";

    futureSection.innerHTML = `
        <div class="section-heading">
            <h2>🏆 Futures</h2>
            <span>Long-term demo markets</span>
        </div>
        <div class="future-list"></div>
    `;

    const futureList = futureSection.querySelector(".future-list");

    data.futures.forEach(future => {
        const item = document.createElement("div");

        item.className = "future";

        const name = document.createElement("span");
        name.textContent = future[0];

        const buttonElement = createMarketButton(
            future[0],
            future[1]
        );

        item.appendChild(name);
        item.appendChild(buttonElement);

        futureList.appendChild(item);
    });

    container.appendChild(futureSection);
}

// ==================================================
// PAGE SWITCHING
// ==================================================

function showPage(page) {
    const pages = [
        "sports",
        "markets",
        "politics",
        "bets",
        "profile"
    ];

    pages.forEach(pageName => {
        const element = document.getElementById(pageName + "Page");

        if (element) {
            element.classList.toggle("hidden", pageName !== page);
        }
    });

    document.querySelectorAll(".nav-btn").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === page
        );
    });

    closeSlip();

    if (page === "bets") {
        renderBets();
    }

    if (page === "profile") {
        updateProfileStats();
        updateBalance();
    }
}

// ==================================================
// BET SLIP
// ==================================================

function selectBet(selection, odds) {
    const numericOdds = Number(odds);

    if (
        !selection ||
        !Number.isFinite(numericOdds) ||
        numericOdds <= 1
    ) {
        return;
    }

    selectedBet = String(selection);
    selectedOdds = numericOdds;
    selectedOpenedOdds = numericOdds;

    const selectionElement = document.getElementById("selectedBet");
    const oddsElement = document.getElementById("selectedOdds");
    const amountInput = document.getElementById("betAmount");
    const slip = document.getElementById("betSlip");

    if (selectionElement) {
        selectionElement.textContent = selectedBet;
    }

    if (oddsElement) {
        oddsElement.textContent = selectedOdds.toFixed(2) + "x";
    }

    if (amountInput) {
        amountInput.value = "";
    }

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

    const potentialProfit = Math.max(
        0,
        totalReturn - amount
    );

    const amountElement = document.getElementById("slipBetAmount");
    const profitElement = document.getElementById("slipPotentialProfit");
    const returnElement = document.getElementById("slipTotalReturn");
    const payoutElement = document.getElementById("payout");

    if (amountElement) {
        amountElement.textContent = money(amount);
    }

    if (profitElement) {
        profitElement.textContent = money(potentialProfit);
    }

    if (returnElement) {
        returnElement.textContent = money(totalReturn);
    }

    if (payoutElement) {
        payoutElement.textContent = money(totalReturn);
    }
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
}

// ==================================================
// PLACE A PLAY-MONEY POSITION
// ==================================================

function placeBet() {
    const input = document.getElementById("betAmount");

    const amount = input
        ? Number(input.value)
        : 0;

    if (!selectedBet) {
        return alert("Choose a demo market first.");
    }

    if (!Number.isFinite(amount) || amount <= 0) {
        return alert("Enter a valid demo amount.");
    }

    if (amount > balance) {
        return alert(
            "Not enough demo cash. Current balance: " + money(balance)
        );
    }

    const roundedAmount = Math.round(amount * 100) / 100;

    const payout = Math.round(
        roundedAmount * selectedOdds * 100
    ) / 100;

    const newBet = {
        id: generateBetID(),
        selection: selectedBet,
        odds: selectedOdds,
        openedOdds: selectedOpenedOdds,
        amount: roundedAmount,
        payout,
        status: "PENDING",
        date: "Just now"
    };

    balance = Math.round(
        (balance - roundedAmount) * 100
    ) / 100;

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

    if (selection) {
        selection.textContent = bet.selection;
    }

    if (details) {
        details.textContent = `${bet.id} • ${money(bet.amount)}`;
    }

    confirmation.classList.remove("hidden");

    window.setTimeout(() => {
        confirmation.classList.add("hidden");
    }, 3500);
}

// ==================================================
// MARKET MOVERS
// SIMULATED ONLY
// ==================================================

function renderMarketMovers() {
    const container = document.getElementById("marketMovers");

    if (!container) return;

    container.innerHTML = "";

    marketMovers.forEach(market => {
        const button = createMarketButton(
            market.name,
            market.odds,
            "market-mover"
        );

        button.innerHTML = `
            <span class="market-mover-title">${escapeHTML(market.name)}</span>
            <b class="market-mover-odds">${market.odds.toFixed(2)}x</b>
        `;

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

    const pending = bets.filter(
        bet => bet.status === "PENDING"
    );

    const settled = bets.filter(
        bet => bet.status === "WON" || bet.status === "LOST"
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

// ==================================================
// ODDS MOVEMENT
// ==================================================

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

// ==================================================
// POSITION CARD
// ==================================================

function createBetHTML(bet) {
    const statusClass = String(bet.status).toLowerCase();

    const movement = getOddsMovement(bet);

    const resultText = bet.status === "WON"
        ? "+" + money(bet.payout - bet.amount)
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
// DEMO DEPOSIT / WITHDRAW MESSAGE
// NO REAL MONEY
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
    window.alert(
        "GambaBet is a play-money demo. No real-money deposits, withdrawals, or prizes are available."
    );
}

// ==================================================
// START THE APP
// ==================================================

document.addEventListener("DOMContentLoaded", initialize);
