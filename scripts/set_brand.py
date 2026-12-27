p = "src/Transitions.tsx"
head = open(p).read().split("export const TerminalBar")[0]
bar = """export const TerminalBar: React.FC<{ command: string; accent: string }> = ({ command, accent }) => (
  <div style={{ background: 'rgba(15,23,42,0.94)', border: `2px solid ${accent}88`, borderRadius: 22, padding: '14px 24px', boxShadow: '0 14px 36px rgba(0,0,0,0.5)' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
      <span style={{ color: accent, fontSize: 24, fontWeight: 900, letterSpacing: 2.5 }}>● AI PULSE TEXAS</span>
      <span style={{ color: '#94A3B8', fontSize: 19, fontWeight: 800, letterSpacing: 1.5 }}>GITHUB DROPS</span>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontFamily: 'monospace', fontSize: 25, whiteSpace: 'nowrap', overflow: 'hidden' }}>
      <span style={{ color: '#22C55E', fontWeight: 900 }}>$</span>
      <span style={{ color: '#F8FAFC', fontWeight: 700 }}>{command}</span>
    </div>
  </div>
);
"""
open(p, "w").write(head + bar)
print("TOP BAR UPDATED: AI PULSE TEXAS")
