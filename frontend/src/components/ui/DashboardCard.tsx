import { LucideIcon } from 'lucide-react';

interface DashboardCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  color?: 'blue' | 'green' | 'red' | 'amber' | 'purple' | 'cyan';
  trend?: { value: number; label: string };
}

const colorMap = {
  blue:   { bg: 'rgba(26,102,175,0.15)',  border: 'rgba(90,166,227,0.2)',  icon: 'rgba(26,102,175,0.3)',  text: '#5aa6e3' },
  green:  { bg: 'rgba(34,197,94,0.12)',   border: 'rgba(34,197,94,0.2)',   icon: 'rgba(34,197,94,0.25)',  text: '#86efac' },
  red:    { bg: 'rgba(239,68,68,0.12)',   border: 'rgba(239,68,68,0.2)',   icon: 'rgba(239,68,68,0.25)',  text: '#fca5a5' },
  amber:  { bg: 'rgba(234,179,8,0.12)',   border: 'rgba(234,179,8,0.2)',   icon: 'rgba(234,179,8,0.25)',  text: '#fde047' },
  purple: { bg: 'rgba(168,85,247,0.12)',  border: 'rgba(168,85,247,0.2)', icon: 'rgba(168,85,247,0.25)', text: '#c084fc' },
  cyan:   { bg: 'rgba(6,182,212,0.12)',   border: 'rgba(6,182,212,0.2)',   icon: 'rgba(6,182,212,0.25)',  text: '#67e8f9' },
};

export default function DashboardCard({ title, value, subtitle, icon: Icon, color = 'blue', trend }: DashboardCardProps) {
  const c = colorMap[color as keyof typeof colorMap] || colorMap.blue;

  return (
    <div className="stat-card animate-fade-in" style={{ borderColor: c.border }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div style={{
          width: 44, height: 44, borderRadius: 12,
          background: c.icon,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          border: `1px solid ${c.border}`,
        }}>
          <Icon size={20} color={c.text} />
        </div>
        {trend && (
          <span style={{
            fontSize: '0.7rem', fontWeight: 600,
            color: trend.value >= 0 ? '#86efac' : '#fca5a5',
            background: trend.value >= 0 ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
            padding: '0.2rem 0.5rem', borderRadius: 999,
          }}>
            {trend.value >= 0 ? '↑' : '↓'} {Math.abs(trend.value)}%
          </span>
        )}
      </div>
      <div style={{ fontSize: '1.875rem', fontWeight: 800, color: '#f1f5f9', lineHeight: 1, marginBottom: '0.25rem' }}>
        {value}
      </div>
      <div style={{ fontSize: '0.8rem', fontWeight: 500, color: '#94a3b8' }}>{title}</div>
      {subtitle && <div style={{ fontSize: '0.7rem', color: '#64748b', marginTop: '0.25rem' }}>{subtitle}</div>}
    </div>
  );
}
