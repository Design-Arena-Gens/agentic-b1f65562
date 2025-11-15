import styles from "./page.module.css";

type Stat = {
  label: string;
  value: string;
  change: number;
  changeLabel: string;
};

type PipelineStage = {
  name: string;
  value: string;
  progress: number;
  deals: number;
};

type Deal = {
  name: string;
  value: string;
  company: string;
  stage: string;
};

type Task = {
  name: string;
  summary: string;
  due: string;
  channel: string[];
  completed?: boolean;
};

type Activity = {
  agent: string;
  initials: string;
  action: string;
  tag: string;
  timeAgo: string;
};

const stats: Stat[] = [
  {
    label: "Monthly Recurring Revenue",
    value: "$92.4K",
    change: 8.2,
    changeLabel: "vs last month"
  },
  {
    label: "Deals Won",
    value: "36",
    change: 12,
    changeLabel: "closed in last 30 days"
  },
  {
    label: "New Leads",
    value: "128",
    change: 18,
    changeLabel: "qualified this week"
  },
  {
    label: "Avg. Sales Cycle",
    value: "23 days",
    change: -6,
    changeLabel: "faster than last quarter"
  }
];

const pipelineStages: PipelineStage[] = [
  {
    name: "Qualified",
    value: "$164K",
    progress: 72,
    deals: 41
  },
  {
    name: "Proposal Sent",
    value: "$126K",
    progress: 54,
    deals: 28
  },
  {
    name: "Negotiation",
    value: "$89K",
    progress: 38,
    deals: 16
  },
  {
    name: "Commit",
    value: "$51K",
    progress: 24,
    deals: 9
  }
];

const topDeals: Deal[] = [
  {
    name: "Acme Analytics Expansion",
    value: "$42,800",
    company: "Acme Analytics",
    stage: "Negotiation"
  },
  {
    name: "Northwind Retainer Renewal",
    value: "$31,200",
    company: "Northwind Co.",
    stage: "Proposal Sent"
  },
  {
    name: "Blue Ridge Pilot",
    value: "$18,450",
    company: "Blue Ridge Holdings",
    stage: "Qualified"
  }
];

const tasks: Task[] = [
  {
    name: "Executive QBR with Nimbus",
    summary: "Finalize FY25 roadmap and renewal terms",
    due: "Today 15:00",
    channel: ["Zoom", "Deck"],
    completed: false
  },
  {
    name: "Follow up: Delta Systems",
    summary: "Share security questionnaire responses",
    due: "Tomorrow",
    channel: ["Email"],
    completed: false
  },
  {
    name: "Send onboarding checklist",
    summary: "Acme Analytics implementation kickoff",
    due: "Friday",
    channel: ["Notion", "Checklist"],
    completed: true
  }
];

const activities: Activity[] = [
  {
    agent: "Mia Chen",
    initials: "MC",
    action: "Logged demo feedback for Lumen Labs · CSAT 9.2",
    tag: "Product",
    timeAgo: "12m ago"
  },
  {
    agent: "Andre Baker",
    initials: "AB",
    action: "Moved Northwind renewal to Negotiation stage",
    tag: "Pipeline",
    timeAgo: "33m ago"
  },
  {
    agent: "Lara Quinn",
    initials: "LQ",
    action: "Connected with Nimbus CIO on LinkedIn",
    tag: "Engagement",
    timeAgo: "1h ago"
  }
];

const secondaryMetrics = [
  {
    label: "Win Rate",
    value: "42%",
    trend: "+4.1%"
  },
  {
    label: "Churn Risk",
    value: "3.6%",
    trend: "-1.2%"
  },
  {
    label: "NPS",
    value: "61",
    trend: "+6"
  }
];

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.titleGroup}>
          <span className={styles.title}>RevOps Command Center</span>
          <span className={styles.subtitle}>
            Pipeline, retention, and customer health snapshots for your revenue team.
          </span>
        </div>
        <div className={styles.controls}>
          <div className={styles.control}>Q2 · Fiscal 2024</div>
          <div className={`${styles.control} ${styles.controlPrimary}`}>Live Sync Enabled</div>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.column}>
          <section className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.cardTitle}>Revenue Pulse</span>
              <span className={styles.badge}>Rolling 30 days</span>
            </div>

            <div className={styles.statGrid}>
              {stats.map((stat) => (
                <div key={stat.label} className={styles.stat}>
                  <span className={styles.statLabel}>{stat.label}</span>
                  <span className={styles.statValue}>{stat.value}</span>
                  <span
                    className={`${styles.statChange} ${
                      stat.change >= 0 ? styles.statChangePositive : styles.statChangeNegative
                    }`}
                  >
                    {stat.change >= 0 ? `▲ ${Math.abs(stat.change)}%` : `▼ ${Math.abs(stat.change)}%`}
                    <span className={styles.subtitle}>{stat.changeLabel}</span>
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.cardTitle}>Pipeline Momentum</span>
              <span className={styles.badge}>Team target: $430K</span>
            </div>

            <div className={styles.pipelineStage}>
              {pipelineStages.map((stage) => (
                <div key={stage.name}>
                  <div className={styles.stageHeader}>
                    <span>
                      {stage.name} · {stage.value}
                    </span>
                    <span>{stage.deals} deals</span>
                  </div>
                  <div className={styles.progressStrip}>
                    <div className={styles.progressFill} style={{ width: `${stage.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.cardTitle}>Priority Deals</span>
              <span className={styles.badge}>Next 14 days</span>
            </div>

            <div className={styles.dealList}>
              {topDeals.map((deal) => (
                <div key={deal.name} className={styles.dealRow}>
                  <div className={styles.dealInfo}>
                    <span className={styles.dealName}>{deal.name}</span>
                    <span className={styles.dealMeta}>
                      {deal.company} · {deal.stage}
                    </span>
                  </div>
                  <span className={styles.pill}>{deal.value}</span>
                </div>
              ))}
            </div>
          </section>
        </section>

        <aside className={styles.column}>
          <section className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.cardTitle}>Health Snapshot</span>
              <span className={styles.badge}>Customer Success</span>
            </div>

            <div className={styles.miniCards}>
              {secondaryMetrics.map((metric) => (
                <div key={metric.label} className={styles.miniCard}>
                  <span className={styles.miniLabel}>{metric.label}</span>
                  <span className={styles.miniValue}>{metric.value}</span>
                  <span className={styles.miniTrend}>{metric.trend}</span>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.cardTitle}>Focus Queue</span>
              <span className={styles.badge}>Top priorities</span>
            </div>

            <div className={styles.tasks}>
              {tasks.map((task) => (
                <div key={task.name} className={styles.taskRow}>
                  <div className={styles.taskCheckbox}>{task.completed ? "✓" : ""}</div>
                  <div className={styles.taskContent}>
                    <span className={styles.taskName}>{task.name}</span>
                    <span className={styles.taskMeta}>{task.summary}</span>
                    <div className={styles.channels}>
                      {task.channel.map((label) => (
                        <span key={label} className={styles.channel}>
                          {label}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className={styles.taskDue}>{task.due}</span>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.cardTitle}>Team Stream</span>
              <span className={styles.badge}>Live update</span>
            </div>

            <div className={styles.activityList}>
              {activities.map((activity) => (
                <div key={activity.action} className={styles.activityRow}>
                  <div className={styles.avatar}>{activity.initials}</div>
                  <div className={styles.activityDetails}>
                    <span className={styles.dealName}>{activity.agent}</span>
                    <span className={styles.activityMeta}>
                      {activity.action} ·{" "}
                      <span className={`${styles.activityTag}`}>{activity.tag}</span>
                    </span>
                    <span className={styles.activityTime}>{activity.timeAgo}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </main>
    </div>
  );
}
