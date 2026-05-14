"use client";

import { useState } from "react";
import { 
  Wallet, Lock, ArrowRight, ArrowDownRight, 
  ArrowUpRight, Building, Coins, ShieldCheck, 
  Settings, Clock, Activity, CheckCircle2 
} from "lucide-react";
import styles from "./page.module.css";

const TRANSACTIONS = [
  { id: "TXN-9021", date: "Today, 10:42 AM", desc: "Batch Accepted: Image Collection", type: "credit", amount: "+$12.50", status: "cleared" },
  { id: "TXN-9020", date: "Yesterday, 4:15 PM", desc: "Batch Pending Review", type: "escrow", amount: "+$8.00", status: "pending" },
  { id: "TXN-9019", date: "May 12, 09:00 AM", desc: "Solana Network Withdrawal", type: "debit", amount: "-$120.00", status: "cleared" },
  { id: "TXN-9018", date: "May 10, 02:20 PM", desc: "Quality Bonus: 98% Accuracy", type: "credit", amount: "+$5.00", status: "cleared" },
];

export default function WorkerWallet() {
  const [selectedMethod, setSelectedMethod] = useState<"stripe" | "solana">("solana");
  const [autoSweep, setAutoSweep] = useState(true);

  return (
    <div className={`animate-fade-in ${styles.walletPage}`}>
      
      {/* HEADER */}
      <div className={styles.header}>
        <div>
          <h1 className="h1">Wallet & Payouts</h1>
          <p className="text-secondary">Manage your earnings, set up auto-sweeps, and withdraw securely.</p>
        </div>
      </div>

      {/* VAULT HERO SECTION */}
      <div className={styles.vaultGrid}>
        
        {/* Main Balance Card */}
        <div className={styles.balanceCard}>
          <div className={styles.glowOrb} />
          
          <div className={styles.balanceTop}>
            <div className={styles.balanceHeader}>
              <Wallet size={16} className={styles.balanceIcon} />
              <span>Available to Withdraw</span>
            </div>
            <div className={styles.badgeSuccess}>Cleared</div>
          </div>
          
          <div className={styles.amountDisplay}>
            <span className={styles.currency}>$</span>
            <span className={styles.dollars}>420</span>
            <span className={styles.cents}>.00</span>
          </div>
          
          <div className={styles.balanceFooter}>
            <div className={styles.pendingBlock}>
              <div className={styles.pendingLabel}><Lock size={12}/> Pending Escrow</div>
              <div className={styles.pendingValue}>$142.50</div>
            </div>
            <div className={styles.velocityBlock}>
              <div className={styles.velocityLabel}><Activity size={12}/> 7-Day Velocity</div>
              <div className={styles.velocityValue}><ArrowUpRight size={14}/> +$85.20</div>
            </div>
          </div>
        </div>

        {/* Withdrawal Gateway */}
        <div className={styles.gatewayCard}>
          <h3 className={styles.gatewayTitle}>Request Payout</h3>
          
          <div className={styles.methodSelector}>
            <button 
              className={`${styles.methodBtn} ${selectedMethod === 'stripe' ? styles.methodActive : ''}`}
              onClick={() => setSelectedMethod('stripe')}
            >
              <div className={styles.methodIconWrapper} style={{color: '#635BFF', background: 'rgba(99, 91, 255, 0.1)'}}>
                <Building size={18} />
              </div>
              <div className={styles.methodInfo}>
                <span className={styles.methodName}>Bank Transfer</span>
                <span className={styles.methodDesc}>Via Stripe Connect (1-2 Days)</span>
              </div>
              {selectedMethod === 'stripe' && <CheckCircle2 size={16} className={styles.checkIcon} />}
            </button>
            
            <button 
              className={`${styles.methodBtn} ${selectedMethod === 'solana' ? styles.methodActive : ''}`}
              onClick={() => setSelectedMethod('solana')}
            >
              <div className={styles.methodIconWrapper} style={{color: '#14F195', background: 'rgba(20, 241, 149, 0.1)'}}>
                <Coins size={18} />
              </div>
              <div className={styles.methodInfo}>
                <span className={styles.methodName}>Crypto (Solana)</span>
                <span className={styles.methodDesc}>USDC on SPL Network (Instant)</span>
              </div>
              {selectedMethod === 'solana' && <CheckCircle2 size={16} className={styles.checkIcon} />}
            </button>
          </div>

          {selectedMethod === 'solana' && (
            <div className={styles.inputGroup}>
              <label>Destination Address (Base58)</label>
              <input type="text" placeholder="Enter your Solana wallet address..." defaultValue="7xKX...9qLz" className={styles.input} />
              <div className={styles.inputHelp}>Network fee: ~$0.001 USDC</div>
            </div>
          )}

          {selectedMethod === 'stripe' && (
            <div className={styles.stripeConnected}>
              <ShieldCheck size={16} className="text-success" />
              <span>Connected to Chase Bank (**** 4211)</span>
            </div>
          )}

          <button className={styles.withdrawBtn}>
            Withdraw Full Balance <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <div className={styles.bottomGrid}>
        
        {/* LEDGER */}
        <div className={styles.ledgerCard}>
          <div className={styles.cardHeader}>
            <h3 className="h3">Transaction Ledger</h3>
            <button className={styles.filterBtn}>Filter <ArrowDownRight size={14}/></button>
          </div>
          
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <tbody>
                {TRANSACTIONS.map((tx) => (
                  <tr key={tx.id}>
                    <td>
                      <div className={styles.txIconWrapper} data-type={tx.type}>
                        {tx.type === 'credit' && <ArrowUpRight size={14} />}
                        {tx.type === 'debit' && <ArrowDownRight size={14} />}
                        {tx.type === 'escrow' && <Clock size={14} />}
                      </div>
                    </td>
                    <td>
                      <div className={styles.txDesc}>{tx.desc}</div>
                      <div className={styles.txDate}>{tx.date}</div>
                    </td>
                    <td>
                      <div className={styles.txId}>{tx.id}</div>
                    </td>
                    <td style={{textAlign: 'right'}}>
                      <div className={`${styles.txAmount} ${styles[tx.type]}`}>{tx.amount}</div>
                      <div className={`${styles.txStatus} ${styles[tx.status]}`}>{tx.status}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* SMART SWEEP SETTINGS */}
        <div className={styles.settingsPanel}>
          <div className={styles.cardHeader}>
            <h3 className="h3">Smart Sweeps</h3>
            <Settings size={16} className="text-tertiary" />
          </div>
          <p className="text-secondary text-sm mb-6">Automate your cashflow. We will automatically execute a withdrawal when conditions are met.</p>
          
          <div className={styles.toggleCard} onClick={() => setAutoSweep(!autoSweep)}>
            <div className={styles.toggleInfo}>
              <span className={styles.toggleTitle}>Weekly Auto-Sweep</span>
              <span className={styles.toggleDesc}>Withdraw every Friday at 12:00 UTC</span>
            </div>
            <div className={`${styles.switch} ${autoSweep ? styles.switchOn : ''}`}>
              <div className={styles.switchKnob} />
            </div>
          </div>

          <div className={`${styles.conditionCard} ${!autoSweep ? styles.disabled : ''}`}>
            <label className={styles.conditionLabel}>Minimum threshold</label>
            <div className={styles.thresholdInput}>
              <span className={styles.currencyPrefix}>$</span>
              <input type="number" defaultValue={100} disabled={!autoSweep} />
            </div>
          </div>

          <div className={styles.securityNote}>
            <ShieldCheck size={14} className="text-success" />
            <span>Withdrawals are protected by 2FA.</span>
          </div>

        </div>

      </div>

    </div>
  );
}
