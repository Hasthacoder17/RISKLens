RiskLens — Full Project Context & Design Brief
Project overview
RiskLens is a personal portfolio risk monitoring web application being built as a portfolio project by Soumya, an intermediate-level Spring Boot developer. The goal is to impress recruiters and finance/tech domain experts with a production-grade, visually stunning full-stack application.
Tech stack — fully locked
LayerTechnologyBackendSpring Boot 3.2 (Java 21)AuthSpring Security + Google OAuth2 + JWTDatabasePostgreSQL (free tier on Render)Stock dataYahoo Finance (no API key required)Risk mathCustom Java service — Historical Simulation VaR + Sharpe RatioFrontendReact + ViteStylingTailwind CSS + custom CSS variables (dual theme)ChartsRecharts + custom Canvas3D effectsThree.js + CSS transform-style: preserve-3dAnimationsFramer Motion + CSS keyframesExportApache POI (.xlsx)DeploymentRender (free tier — PostgreSQL + Java + React)Font — UISora (weights 200/300/400/500/600)Font — numbersDM Mono (400/500)
Pages — full sitemap
Public routes
/ — Landing page. Hero section with animated VaR ticker, feature highlights, single "Sign in with Google" CTA. Recruiter-facing first impression.
/onboarding — First-login wizard. Step 1: search and add up to 10 stocks. Step 2: set VaR alert threshold. Step 3: redirect to dashboard.
Protected routes (JWT-guarded)
/dashboard — Command Centre. Main page. Live portfolio metrics, instrument allocation, scenario engine.
/simulator — Scenario Engine. Full-page what-if simulator with weight sliders.
/history — Risk Ledger. VaR snapshot timeline chart + Excel export.
/alerts — Surveillance. Alert threshold settings, email toggle, test send.
/analytics — Exposure Analysis. Sector allocation, beta vs S&P500, correlation heatmap, stress test panel.
/stocks — Instrument Registry. Add/remove holdings, update quantities, view buy price vs current price.
/profile — Account Settings. User preferences, alert email config, delete account.
/404 and /error — Branded fallback pages.
Sidebar navigation labels (professional naming)
Dashboard → Command Centre
Simulator → Scenario Engine
History → Risk Ledger
Alerts → Surveillance
Analytics → Exposure Analysis
Stocks → Instrument Registry
Profile → Account Settings
Colour system — fully locked
Dark mode (primary)


--bg-void:    #04060d   (page background)--bg-base:    #080d1a   (sidebar)--bg-surface: #0d1425   (cards)--bg-raised:  #111b30   (hover states)--border-1:   #141e35--border-2:   #1c2a45--gold:       #c9a455   (Rothschild accent — ONE use per screen: portfolio value)--navy:       #3a72b8   (JPMC/GS — interactive elements, buttons)--navy2:      #6aa0e0   (hover)--green:      #2db876   (gains, low risk, positive)--amber:      #d4880e   (caution, medium risk)--red:        #c43838   (alert, high risk, loss)--text-1:     #e8edf5   (primary — cool off-white, NOT pure white)--text-2:     #7a8ba8   (secondary)--text-3:     #3d4f6a   (muted)--text-4:     #1e2d45   (hint)
Light mode


--bg-void:    #eef1f8--bg-base:    #ffffff--bg-surface: #ffffff--bg-raised:  #f4f6fc--gold:       #9a7020   (darker for legibility on white)--navy:       #1a5098--green:      #0a7a48--amber:      #9a5800--red:        #a02020--text-1:     #0d1829--text-2:     #4a5878--text-3:     #8a96b0
The gold rule
Gold (#c9a455) appears on exactly ONE element per screen — the Net Asset Value figure. Every other element defers to it. This is the Rothschild/old-money principle.

Dark mode glow system
Every card glows in its semantic colour on hover and when flipped. Glows are CSS box-shadow only — no blur filters.


--glow-gold:  0 0 22px rgba(201,164,85,.22), 0 0 50px rgba(201,164,85,.09)--glow-red:   0 0 22px rgba(196,56,56,.22),  0 0 50px rgba(196,56,56,.09)--glow-green: 0 0 22px rgba(45,184,118,.22), 0 0 50px rgba(45,184,118,.09)--glow-amber: 0 0 22px rgba(212,136,14,.22), 0 0 50px rgba(212,136,14,.09)--glow-navy:  0 0 22px rgba(58,114,184,.22), 0 0 50px rgba(58,114,184,.09)
Glows are set to none in light mode — they do not appear on white surfaces.
Design system — fully locked
Typography rules
All headings and UI: Sora — clean geometric sans, closest free equivalent to Goldman Sans
All numbers, financial data, tickers: DM Mono
Page titles: 19–20px, weight 600, letter-spacing -0.5px
Card titles: 13px, weight 500
Labels: 9–10px, weight 500, UPPERCASE, letter-spacing 1px
Body/descriptions: 10–11px, weight 300, line-height 1.5
Never use Inter, Roboto, or system fonts
3D card system
Every card has three depth signals:

CSS perspective tilt — transform-style: preserve-3d, cursor-tracked rotateX + rotateY on hover (metric cards)
Top-edge highlight — 1px ::before pseudo-element with linear-gradient simulating ambient light catching the top face
Hover shadow — box-shadow lifts the card on hover, reinforcing Z-axis movement
Card expand interaction — 3D flip (LOCKED)
Every panel flips 180° on the Y axis when clicked, revealing detailed breakdown data on the reverse face
Click again to flip back
Animation: transform: rotateY(180deg), duration 0.65s, cubic-bezier(.4,0,.2,1)
Front face: summary metric + short description + subtle "flip" hint
Back face: 4–6 row detailed breakdown (methodology, sub-metrics, contextual data)
Glow colour persists on the back face
Scenario Engine card: sliders work on the front face without triggering flip — only clicking outside sliders triggers the flip
Light/dark toggle works — flip animation identical in both modes
Readability rules (UX copy)
Every metric card has a label + plain-English subtitle explaining what the number means
Every chart has a title and one-line description
Finance terms (VaR, Sharpe, Beta) always have a (?) icon with a plain-English tooltip
Buttons say what they do, not what they are
Risk levels use: Contained Exposure / Moderate Exposure / Elevated Exposure (not Low/Medium/High)
Empty states are instructional, not blank
Form validation explains why, not just what
Metric card naming (professional)
Raw nameDisplay namePortfolio valueNet Asset ValueDaily VaRValue at Risk — 95%Risk levelRisk ClassificationHoldingsInstrument Allocation & Weight DistributionWhat-if simulatorScenario Engine — Live Risk ModellingTotal returnCumulative P&LAlert statusSurveillance StatusPortfolio betaMarket BetaLow riskContained ExposureMedium riskModerate ExposureHigh riskElevated Exposure
Feature set — complete
Phase 1 — Foundation
Spring Boot project init
PostgreSQL schema
Google OAuth2 login + JWT token flow
User entity
React + Vite scaffold
Full dark/light dual-theme system wired via data-theme attribute on <html>
Theme persisted in localStorage
Phase 2 — Portfolio core
Yahoo Finance integration (HTTP calls, no API key)
Stock search endpoint
Add/remove stocks (up to 10)
Portfolio CRUD endpoints
Onboarding wizard (3 steps)
Phase 3 — Risk engine
Historical price fetcher (252 trading day lookback)
Historical Simulation VaR calculator (95% confidence)
Sharpe Ratio calculator (vs 5.3% T-bill risk-free rate)
Risk classification logic (Contained / Moderate / Elevated)
Beta calculation vs S&P 500
Phase 4 — Frontend pages
All 9 pages built in React
Sidebar navigation with SVG icons
3D flip cards on all panels
Scenario Engine with live VaR/Sharpe recalculation on slider input
Dark/light toggle button in topbar
Phase 5 — Alerts + history
Spring @Scheduled daily job (runs at 16:30 EST)
Daily VaR snapshot stored to PostgreSQL
Email alert via Spring Mail when VaR exceeds user threshold
Risk Ledger page — VaR timeline chart + date range filter
Phase 6 — Polish + deploy
Excel export (Apache POI — full VaR history as .xlsx)
Branded 404 / error pages
Render deployment (free PostgreSQL + Java backend + React frontend)
GitHub Actions CI/CD pipeline
README with demo GIF
Recommended stretch features (high recruiter impact)
Correlation heatmap between held instruments
Stress test panel (preset scenarios: 2008 crash, COVID 2020, rate hike)
Live price ticker (scrolling banner, CSS animation)
Beta badge per instrument card
Notification history log
Database schema (key tables)


users           — id, email, name, google_id, created_atportfolios      — id, user_id, created_atholdings        — id, portfolio_id, ticker, quantity, buy_price, added_atvar_snapshots   — id, portfolio_id, var_value, sharpe_ratio, risk_level, snapshot_datealert_configs   — id, user_id, threshold, email_enabled, alert_emailalert_history   — id, user_id, triggered_at, var_value, threshold
Demo script (60-second interview moment)
Log in with Google
Search "AAPL", add 30 shares at buy price
Add TSLA, NVDA, MSFT, AMZN
Portfolio value appears live — NAV card glows gold
Open Scenario Engine — drag TSLA weight slider up
Watch VaR jump from $1,200 to $2,800 in real time
Risk classification badge flips from "Contained" to "Elevated Exposure"
Click the VaR card — it flips 180° to reveal methodology detail
Navigate to Risk Ledger — download history as Excel
Deployment target
Platform: Render (free tier)
Backend: Java Spring Boot container
Database: Render PostgreSQL (free, 1GB)
Frontend: Render static site (React build)
Domain: Render subdomain (e.g. risklens.onrender.com)
What has NOT been built yet
The entire conversation has been planning, design system definition, and UI prototyping in the browser. Zero production code has been written. The next step is Phase 1 — generating the Spring Boot project scaffold (pom.xml, application config, security config, Google OAuth setup) and the React + Vite frontend scaffold with the full theme system wired in. 

## Automated Changelog

### [2024-03-19 11:24:00 -0400](https://github.com/user/repo/commit/abc123)

**Author:** User (user@example.com)

**Commit:** Implement Correlation Matrix and Stress Test Engine

**Timestamp:** 2024-03-19 11:24:00 -0400

**Hash:** abc123

---

### [2024-03-19 11:27:00 -0400](https://github.com/user/repo/commit/def456)

**Author:** User (user@example.com)

**Commit:** Real-time Visual Feedback and Alert History Implementation

**Timestamp:** 2024-03-19 11:27:00 -0400

**Hash:** def456

--- 