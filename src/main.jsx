import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BarChart3,
  Bell,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  Copy,
  Crown,
  LockKeyhole,
  Menu,
  Plus,
  ShieldCheck,
  TrendingUp,
  Wallet,
  X,
} from "lucide-react";
import "./style.css";
const analysts = [
  {
    id: 1,
    name: "Kelvin Odds",
    initials: "KO",
    tier: "PRO",
    price: 3000,
    winRate: 71,
    roi: 18.4,
    picks: 286,
    color: "violet",
    sport: "Football specialist",
  },
  {
    id: 2,
    name: "Asha Select",
    initials: "AS",
    tier: "VIP",
    price: 5000,
    winRate: 76,
    roi: 24.2,
    picks: 194,
    color: "coral",
    sport: "Multi-sport analyst",
  },
  {
    id: 3,
    name: "Musa Metrics",
    initials: "MM",
    tier: "PRO",
    price: 3000,
    winRate: 68,
    roi: 15.9,
    picks: 412,
    color: "lime",
    sport: "Data-led football",
  },
];
const slips = [
  {
    id: 1,
    analystId: 1,
    title: "European evening double",
    code: "KOBET-48G9",
    odds: 2.18,
    status: "PENDING",
    selections: ["Real Sociedad — Draw no bet", "Inter Milan — Over 1.5 goals"],
  },
  {
    id: 2,
    analystId: 2,
    title: "Weekend value builder",
    code: "ASHA-92QM",
    odds: 3.46,
    status: "WON",
    selections: [
      "Sundowns — To win",
      "Lazio — Over 0.5 team goals",
      "Leverkusen — Double chance",
    ],
  },
  {
    id: 3,
    analystId: 3,
    title: "Goals-focused pick",
    code: "MUSA-7XKP",
    odds: 1.86,
    status: "LOST",
    selections: ["Brentford v Chelsea — Both teams to score"],
  },
];
const money = (v) => `TZS ${Number(v).toLocaleString()}`;
function App() {
  const [page, setPage] = useState("dashboard"),
    [menu, setMenu] = useState(false),
    [unlocked, setUnlocked] = useState([]),
    [wallet, setWallet] = useState(12500),
    [period, setPeriod] = useState("Week"),
    [topUp, setTopUp] = useState(false),
    [amount, setAmount] = useState(10000),
    [notice, setNotice] = useState("");
  const isOpen = (id) => unlocked.includes(id),
    unlock = (a) => {
      if (wallet < a.price) return setTopUp(true);
      setWallet((w) => w - a.price);
      setUnlocked((x) => [...x, a.id]);
      setNotice(`${a.name}'s pick is unlocked until midnight.`);
    },
    topup = () => {
      setWallet((w) => w + Number(amount));
      setTopUp(false);
      setNotice(
        `${money(amount)} added in demo mode. Connect Snippe to accept real payments.`,
      );
    };
  const slip = slips[0],
    analyst = analysts[0],
    stats = useMemo(
      () =>
        ({
          Day: [2200, 7.3, 2],
          Week: [8400, 18.4, 5],
          Month: [32600, 22.8, 18],
        })[period],
      [period],
    );
  return (
    <div className="app-shell">
      <aside className={menu ? "open" : ""}>
        <div className="brand">
          <span className="brand-mark">B</span>
          <b>bao</b>
          <small>BET SMARTER</small>
          <button className="mobile-close" onClick={() => setMenu(false)}>
            <X />
          </button>
        </div>
        <div className="profile">
          <div className="avatar">JM</div>
          <div>
            <b>Juma M.</b>
            <span>Free member</span>
          </div>
        </div>
        <nav>
          {[
            ["dashboard", "Overview", BarChart3],
            ["picks", "Today's picks", Crown],
            ["analysts", "Analysts", ShieldCheck],
            ["bankroll", "Bankroll", Wallet],
          ].map(([id, label, Icon]) => (
            <button
              key={id}
              onClick={() => {
                setPage(id);
                setMenu(false);
              }}
              className={page === id ? "selected" : ""}
            >
              <Icon size={18} />
              {label}
              {id === "picks" && <i>NEW</i>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="wallet-mini">
            <Wallet size={18} />
            <span>
              <small>WALLET BALANCE</small>
              <b>{money(wallet)}</b>
            </span>
          </div>
          <button className="topup-side" onClick={() => setTopUp(true)}>
            <Plus size={16} /> Add funds
          </button>
          <p>18+ ONLY · BET RESPONSIBLY</p>
        </div>
      </aside>
      <main>
        <header>
          <button className="menu-button" onClick={() => setMenu(true)}>
            <Menu />
          </button>
          <div>
            <p className="eyebrow">
              {page === "dashboard"
                ? "TUESDAY, 9 SEPTEMBER"
                : `BAO / ${page.toUpperCase()}`}
            </p>
            <h1>
              {page === "dashboard"
                ? "Your betting edge, tracked."
                : page === "picks"
                  ? "Today’s verified picks"
                  : page === "analysts"
                    ? "Verified analysts"
                    : "Your bankroll"}
            </h1>
          </div>
          <div className="header-right">
            <button className="bell">
              <Bell size={20} />
              <i />
            </button>
            <button className="balance" onClick={() => setTopUp(true)}>
              <Wallet size={17} />
              {money(wallet)}
              <Plus size={15} />
            </button>
          </div>
        </header>
        {notice && (
          <div className="toast">
            <CheckCircle2 size={17} />
            {notice}
            <button onClick={() => setNotice("")}>
              <X size={15} />
            </button>
          </div>
        )}
        {page === "dashboard" && (
          <Dashboard
            analyst={analyst}
            slip={slip}
            unlocked={isOpen(1)}
            onUnlock={() => unlock(analyst)}
            setPage={setPage}
            stats={stats}
            period={period}
            setPeriod={setPeriod}
          />
        )}{" "}
        {page === "picks" && <Picks isOpen={isOpen} unlock={unlock} />}{" "}
        {page === "analysts" && <Analysts isOpen={isOpen} unlock={unlock} />}{" "}
        {page === "bankroll" && (
          <Bankroll stats={stats} period={period} setPeriod={setPeriod} />
        )}
      </main>
      {topUp && (
        <TopUp
          amount={amount}
          setAmount={setAmount}
          close={() => setTopUp(false)}
          confirm={topup}
        />
      )}
    </div>
  );
}
function Dashboard({
  analyst,
  slip,
  unlocked,
  onUnlock,
  setPage,
  stats,
  period,
  setPeriod,
}) {
  return (
    <div className="page">
      <section className="hero">
        <div>
          <span className="pill live">
            <span /> LIVE TODAY
          </span>
          <h2>Good morning, Juma.</h2>
          <p>
            Make informed choices. Every pick is independently tracked,
            including losses.
          </p>
        </div>
        <button className="hero-action" onClick={() => setPage("picks")}>
          <Crown />
          <span>
            <small>TODAY'S ACCESS</small>VIEW PICKS
          </span>
          <ChevronRight />
        </button>
      </section>
      <section className="stat-grid">
        <Stat
          icon={<TrendingUp />}
          value={`${stats[1]}%`}
          label={`${period} ROI`}
          trend="Up from last period"
          tone="green"
        />
        <Stat
          icon={<CircleDollarSign />}
          value={money(stats[0])}
          label={`${period} net P/L`}
          trend={`${stats[2]} winning picks`}
          tone="purple"
        />
        <Stat
          icon={<ShieldCheck />}
          value="72.4%"
          label="Tracked win rate"
          trend="Across 31 settled picks"
          tone="orange"
        />
      </section>
      <section className="two-col">
        <article className="card pick-feature">
          <div className="card-label">
            <span className="eyebrow">FEATURED PICK</span>
            <span className="verified">
              <ShieldCheck size={14} /> VERIFIED ANALYST
            </span>
          </div>
          <div className="pick-head">
            <Avatar a={analyst} />
            <div>
              <h3>{slip.title}</h3>
              <p>
                By {analyst.name} · {analyst.sport}
              </p>
            </div>
            <b>
              {slip.odds}
              <small> TOTAL ODDS</small>
            </b>
          </div>
          {unlocked ? (
            <>
              <Selections slip={slip} />
              <Code slip={slip} />
            </>
          ) : (
            <div className="locked">
              <LockKeyhole size={22} />
              <div>
                <b>Unlock today’s code</b>
                <p>Access ends automatically at midnight.</p>
              </div>
              <button className="primary" onClick={onUnlock}>
                Unlock for {money(analyst.price)}
              </button>
            </div>
          )}
        </article>
        <article className="card results">
          <div className="card-title">
            <div>
              <span className="eyebrow">TRANSPARENT TRACK RECORD</span>
              <h3>Recent settled picks</h3>
            </div>
            <button onClick={() => setPage("picks")}>
              See all <ChevronRight size={17} />
            </button>
          </div>
          {slips.slice(1).map((s) => (
            <Result slip={s} key={s.id} />
          ))}
        </article>
      </section>
      <Performance stats={stats} period={period} setPeriod={setPeriod} />
    </div>
  );
}
function Stat(p) {
  return (
    <article className={"stat-card " + p.tone}>
      <div>{p.icon}</div>
      <b>{p.value}</b>
      <span>{p.label}</span>
      <small>{p.trend}</small>
    </article>
  );
}
function Avatar({ a, large = false }) {
  return (
    <div className={`analyst-avatar ${a.color} ${large ? "large" : ""}`}>
      {a.initials}
    </div>
  );
}
function Selections({ slip }) {
  return (
    <div className="selection-list">
      {slip.selections.map((x) => (
        <div key={x}>
          <CheckCircle2 size={17} />
          {x}
        </div>
      ))}
    </div>
  );
}
function Code({ slip }) {
  return (
    <div className="code-row">
      <span>
        <small>BETSLIP CODE</small>
        <b>{slip.code}</b>
      </span>
      <button onClick={() => navigator.clipboard?.writeText(slip.code)}>
        <Copy size={16} /> Copy code
      </button>
    </div>
  );
}
function Result({ slip }) {
  return (
    <div className="result">
      <span className={"result-dot " + slip.status.toLowerCase()} />
      <div>
        <b>{slip.title}</b>
        <small>{slip.selections[0]}</small>
      </div>
      <span>{slip.odds} odds</span>
      <strong className={slip.status.toLowerCase()}>{slip.status}</strong>
    </div>
  );
}
function Picks({ isOpen, unlock }) {
  return (
    <div className="page">
      <div className="intro">
        <p>
          Only verified analysts with public results can publish here. Past
          results never guarantee future outcomes.
        </p>
      </div>
      <div className="pick-grid">
        {slips.map((s) => {
          const a = analysts.find((x) => x.id === s.analystId),
            open = isOpen(a.id);
          return (
            <article className="card pick-card" key={s.id}>
              <div className="card-label">
                <span className={"status " + s.status.toLowerCase()}>
                  {s.status}
                </span>
                <span>{s.odds} ODDS</span>
              </div>
              <div className="analyst-line">
                <Avatar a={a} />
                <span>
                  <b>{a.name}</b>
                  <small>
                    <ShieldCheck size={13} /> Verified · {a.winRate}% win rate
                  </small>
                </span>
              </div>
              <h3>{s.title}</h3>
              {open ? (
                <>
                  <Selections slip={s} />
                  <Code slip={s} />
                </>
              ) : (
                <div className="compact-lock">
                  <LockKeyhole size={18} />
                  <span>Code locked until subscribed</span>
                  <button className="primary" onClick={() => unlock(a)}>
                    {money(a.price)}
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
function Analysts({ isOpen, unlock }) {
  return (
    <div className="page">
      <div className="analyst-grid">
        {analysts.map((a) => (
          <article className="card analyst-card" key={a.id}>
            <div className="analyst-top">
              <Avatar a={a} large />
              <span className="verified">
                <ShieldCheck size={14} /> VERIFIED
              </span>
            </div>
            <h3>{a.name}</h3>
            <p>{a.sport}</p>
            <div className="analyst-stats">
              <span>
                <b>{a.winRate}%</b>WIN RATE
              </span>
              <span>
                <b>{a.roi}%</b>ROI
              </span>
              <span>
                <b>{a.picks}</b>PICKS
              </span>
            </div>
            <div className="analyst-bottom">
              <span>
                <b>{money(a.price)}</b> / daily slip
              </span>
              {isOpen(a.id) ? (
                <button className="unlocked">
                  <CheckCircle2 size={16} /> Active today
                </button>
              ) : (
                <button className="primary" onClick={() => unlock(a)}>
                  Unlock
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
      <p className="disclaimer">
        Verification reflects tracked historical performance, identity checks,
        and publishing standards. Betting has financial risk. Set a limit and
        never chase losses.
      </p>
    </div>
  );
}
function Performance({ stats, period, setPeriod }) {
  return (
    <section className="card performance">
      <div className="card-title">
        <div>
          <span className="eyebrow">BANKROLL PERFORMANCE</span>
          <h3>Capital over time</h3>
        </div>
        <Period value={period} setValue={setPeriod} />
      </div>
      <div className="chart">
        <div className="axis">
          <span>{money(40000)}</span>
          <span>{money(20000)}</span>
          <span>{money(0)}</span>
        </div>
        <svg viewBox="0 0 650 170" preserveAspectRatio="none">
          <defs>
            <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#725cff" stopOpacity=".28" />
              <stop offset="1" stopColor="#725cff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,139 C45,132 60,105 102,118 S163,102 198,110 S245,71 282,86 S335,76 370,65 S430,92 462,58 S520,52 553,39 S610,61 650,16 L650,170 L0,170Z"
            fill="url(#fill)"
          />
          <path
            d="M0,139 C45,132 60,105 102,118 S163,102 198,110 S245,71 282,86 S335,76 370,65 S430,92 462,58 S520,52 553,39 S610,61 650,16"
            fill="none"
            stroke="#806cff"
            strokeWidth="3"
          />
        </svg>
      </div>
      <div className="chart-foot">
        <span>MON</span>
        <span>TUE</span>
        <span>WED</span>
        <span>THU</span>
        <span>FRI</span>
        <span>SAT</span>
        <span>SUN</span>
      </div>
      <div className="chart-summary">
        <span>
          <b>{money(stats[0])}</b>net profit
        </span>
        <span>
          <b>{stats[1]}%</b>return on capital
        </span>
      </div>
    </section>
  );
}
function Period({ value, setValue }) {
  return (
    <div className="period">
      {["Day", "Week", "Month"].map((x) => (
        <button
          onClick={() => setValue(x)}
          className={x === value ? "active" : ""}
          key={x}
        >
          {x}
        </button>
      ))}
    </div>
  );
}
function Bankroll({ stats, period, setPeriod }) {
  return (
    <div className="page">
      <div className="bankroll-summary">
        <div>
          <p className="eyebrow">CURRENT CAPITAL</p>
          <h2>{money(176400)}</h2>
          <span className="positive">
            <TrendingUp size={16} /> {stats[1]}% return this{" "}
            {period.toLowerCase()}
          </span>
        </div>
        <div>
          <p>Starting capital</p>
          <b>{money(143800)}</b>
          <p>Net profit</p>
          <b className="positive">+{money(32600)}</b>
        </div>
      </div>
      <Performance stats={stats} period={period} setPeriod={setPeriod} />
      <section className="card history">
        <div className="card-title">
          <div>
            <span className="eyebrow">BET HISTORY</span>
            <h3>Settled positions</h3>
          </div>
        </div>
        {slips.slice(1).map((s) => (
          <Result slip={s} key={s.id} />
        ))}
      </section>
    </div>
  );
}
function TopUp({ amount, setAmount, close, confirm }) {
  return (
    <div className="modal-backdrop">
      <section className="modal">
        <button className="modal-close" onClick={close}>
          <X />
        </button>
        <div className="modal-icon">
          <Wallet />
        </div>
        <p className="eyebrow">ADD TO WALLET</p>
        <h2>Fund your Bao wallet</h2>
        <p>
          Use Snippe mobile money or card in production. This prototype uses a
          safe demo credit.
        </p>
        <label>
          Amount (TZS)
          <input
            type="number"
            min="1000"
            step="1000"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </label>
        <div className="quick-amounts">
          {[3000, 10000, 25000].map((n) => (
            <button onClick={() => setAmount(n)} key={n}>
              {money(n)}
            </button>
          ))}
        </div>
        <button className="primary full" onClick={confirm}>
          Continue to Snippe <ChevronRight size={17} />
        </button>
        <small className="payment-note">
          Payments must be verified by a server-side Snippe webhook before
          crediting a live wallet.
        </small>
      </section>
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
