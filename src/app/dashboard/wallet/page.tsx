import { 
  CreditCard, Bitcoin, Wallet as WalletIcon, ArrowDownToLine, 
  ArrowUpRight, RefreshCcw, Building, FileText, CheckCircle2,
  TrendingDown, ShieldAlert, Download, Activity, Plus
} from "lucide-react";
import styles from "./page.module.css";

const MOCK_TRANSACTIONS = [
  { id: "TX-9921", date: "Oct 14, 2026", type: "Campaign Escrow", detail: "Campaign LBL-892", amount: "-$150.00", status: "Completed" },
  { id: "TX-9920", date: "Oct 12, 2026", type: "Deposit", detail: "Stripe •••• 4242", amount: "+$2,000.00", status: "Completed" },
  { id: "TX-9919", date: "Oct 08, 2026", type: "Campaign Refund", detail: "Unused budget LBL-811", amount: "+$42.50", status: "Completed" },
  { id: "TX-9918", date: "Oct 01, 2026", type: "Auto-Recharge", detail: "USDC Transfer", amount: "+$5,000.00", status: "Completed" },
];

const MOCK_INVOICES = [
  { id: "INV-2026-10", date: "Oct 01, 2026", amount: "$5,000.00", status: "Paid" },
  { id: "INV-2026-09", date: "Sep 01, 2026", amount: "$3,500.00", status: "Paid" },
];

export default function WalletPage() {
  return (
    <div className={`animate-fade-in ${styles.walletPage}`}>
      
      <div className={styles.header}>
        <h1 className="h1">Wallet & Finance</h1>
        <p className="text-secondary">Manage capital, track burn rates, and automate funding.</p>
      </div>

      <div className={styles.heroGrid}>
        
        {/* Massive Glassy Balance Card */}
        <div className={styles.heroCard}>
          <div className={styles.heroBgGlow} />
          <div className={styles.heroContent}>
            <div className={styles.heroTop}>
              <div className={styles.heroLabel}>Available Liquid Balance</div>
              <div className={styles.runwayBadge}>
                <Activity size={14} /> Est. Runway: 14 Days
              </div>
            </div>
            
            <div className={styles.heroAmount}>$4,520<span className={styles.heroCents}>.00</span></div>
            
            <div className={styles.burnRateInfo}>
              <TrendingDown size={16} className="text-danger" />
              <span>Current burn rate: <strong>$320.00 / day</strong> across 4 campaigns</span>
            </div>

            {/* Micro SVG Sparkline for balance history */}
            <div className={styles.sparklineWrapper}>
              <svg viewBox="0 0 400 60" className={styles.sparkline} preserveAspectRatio="none">
                <defs>
                  <linearGradient id="sparkGrad" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="var(--text-primary)" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="var(--text-primary)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0,50 L50,45 L100,55 L150,30 L200,35 L250,15 L300,40 L350,10 L400,20 L400,60 L0,60 Z" fill="url(#sparkGrad)" />
                <path d="M0,50 L50,45 L100,55 L150,30 L200,35 L250,15 L300,40 L350,10 L400,20" fill="none" stroke="var(--text-primary)" strokeWidth="2" strokeLinejoin="round" />
                <circle cx="400" cy="20" r="4" fill="var(--bg-color)" stroke="var(--text-primary)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>

        {/* Escrow Breakdown */}
        <div className={styles.escrowCard}>
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>Funds in Escrow</h3>
            <span className={styles.escrowTotal}>$1,240.00</span>
          </div>
          <p className={styles.cardDesc}>Capital locked for active task fulfillment.</p>
          
          <div className={styles.escrowList}>
            <div className={styles.escrowItem}>
              <div className={styles.escrowDot} style={{background: '#3291ff'}} />
              <div className={styles.escrowName}>LBL-892 (Categorize)</div>
              <div className={styles.escrowVal}>$840.00</div>
            </div>
            <div className={styles.escrowItem}>
              <div className={styles.escrowDot} style={{background: '#F5A623'}} />
              <div className={styles.escrowName}>COL-901 (Dashboards)</div>
              <div className={styles.escrowVal}>$300.00</div>
            </div>
            <div className={styles.escrowItem}>
              <div className={styles.escrowDot} style={{background: '#30a46c'}} />
              <div className={styles.escrowName}>LBL-893 (Bounding Box)</div>
              <div className={styles.escrowVal}>$100.00</div>
            </div>
          </div>
          
          <div className={styles.escrowBar}>
            <div style={{width: '67%', background: '#3291ff'}} />
            <div style={{width: '24%', background: '#F5A623'}} />
            <div style={{width: '9%', background: '#30a46c'}} />
          </div>
        </div>

      </div>

      <div className={styles.middleGrid}>
        
        {/* Deposit & Methods */}
        <div className={styles.depositSection}>
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>Add Capital</h3>
            <button className={styles.linkBtn}><Plus size={14}/> New Method</button>
          </div>
          
          <div className={styles.savedMethods}>
            <div className={`${styles.methodCard} ${styles.methodActive}`}>
              <div className={styles.methodIcon}><CreditCard size={20} /></div>
              <div className={styles.methodInfo}>
                <div className={styles.methodName}>Corporate Card</div>
                <div className={styles.methodDetail}>Visa ending in 4242</div>
              </div>
              <CheckCircle2 size={18} className="text-primary" />
            </div>
            
            <div className={styles.methodCard}>
              <div className={styles.methodIcon} style={{background: 'rgba(39, 117, 202, 0.1)', color: '#2775ca'}}><Bitcoin size={20} /></div>
              <div className={styles.methodInfo}>
                <div className={styles.methodName}>Web3 Wallet</div>
                <div className={styles.methodDetail}>0x8a...4b (USDC)</div>
              </div>
            </div>
          </div>

          <div className={styles.depositAction}>
            <div className={styles.amountInputWrapper}>
              <span className={styles.currencyPrefix}>$</span>
              <input type="number" className={styles.amountInput} placeholder="1000.00" />
            </div>
            <button className={styles.depositBtn}>Deposit Instantly</button>
          </div>
        </div>

        {/* Automation Engine */}
        <div className={styles.automationSection}>
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>Funding Automation</h3>
            <div className={styles.toggleSwitch}>
              <div className={styles.toggleKnob} />
            </div>
          </div>
          <p className={styles.cardDesc}>Rule-based automated capital injection.</p>

          <div className={styles.automationBuilder}>
            <div className={styles.autoRule}>
              <span className={styles.ruleKeyword}>WHEN</span>
              <span>Available balance falls strictly below</span>
              <input type="text" className={styles.ruleInput} value="$500.00" readOnly />
            </div>
            <div className={styles.autoRuleLine} />
            <div className={styles.autoRule}>
              <span className={styles.ruleKeyword}>THEN</span>
              <span>Recharge exact amount</span>
              <input type="text" className={styles.ruleInput} value="$2,000.00" readOnly />
            </div>
            <div className={styles.autoRuleLine} />
            <div className={styles.autoRule}>
              <span className={styles.ruleKeyword}>USING</span>
              <span>Saved payment method</span>
              <div className={styles.ruleDropdown}>Visa •••• 4242</div>
            </div>
          </div>
        </div>

      </div>

      {/* Ledger & Invoices */}
      <div className={styles.ledgerSection}>
        <div className={styles.ledgerHeader}>
          <div className={styles.ledgerTabs}>
            <button className={`${styles.ledgerTab} ${styles.ledgerTabActive}`}>Transactions</button>
            <button className={styles.ledgerTab}>Monthly Invoices</button>
          </div>
          <button className={styles.exportBtn}><Download size={14} /> Export CSV</button>
        </div>
        
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Date</th>
                <th>Type</th>
                <th>Details</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_TRANSACTIONS.map((tx, i) => (
                <tr key={i}>
                  <td className={styles.tdId}>{tx.id}</td>
                  <td className={styles.tdDate}>{tx.date}</td>
                  <td><span className={styles.txType}>{tx.type}</span></td>
                  <td className={styles.tdDetail}>{tx.detail}</td>
                  <td>
                    <span className={styles.statusBadge}>{tx.status}</span>
                  </td>
                  <td className={`${styles.tdAmount} ${tx.amount.startsWith('+') ? styles.textSuccess : ''}`}>
                    {tx.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
