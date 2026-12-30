import React from 'react';

const S = {
  font: 'Inter, system-ui, sans-serif',
  mono: 'JetBrains Mono, monospace',
  dark: '#0f172a',
  mid: '#334155',
  muted: '#64748b',
  line: '#cbd5e1',
  blue: '#1d4ed8',
  blueFill: '#eff6ff',
  teal: '#0f766e',
  tealFill: '#f0fdfa',
  amber: '#b45309',
  amberFill: '#fffbeb',
  rose: '#be123c',
  roseFill: '#fff1f2',
  violet: '#6d28d9',
  violetFill: '#f5f3ff',
  green: '#15803d',
  greenFill: '#f0fdf4',
};

const ArrowMarker: React.FC<{ id: string; color?: string }> = ({ id, color = S.dark }) => (
  <defs>
    <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill={color} />
    </marker>
  </defs>
);

export function getTheoryDiagram(id: string): React.ReactNode | null {
  switch (id) {
    /* =========================== PM MODULE 1 =========================== */
    case 'pm-lifecycle':
      return (
        <svg viewBox="0 0 760 220" className="w-full max-w-[740px]" fontFamily={S.font}>
          <ArrowMarker id="pm-lc-arr" color={S.blue} />
          <text x="380" y="24" textAnchor="middle" fontSize="14" fontWeight="800" fill={S.dark}>
            Software Project Management Life Cycle (5 Phases + Continuous Control)
          </text>
          {[
            { x: 20, label: '1. Initiation', sub: 'Charter, Business Case,\nStakeholders', fill: S.blueFill, stroke: S.blue },
            { x: 168, label: '2. Planning', sub: 'Scope, WBS, Schedule,\nBudget, Risk Plan', fill: S.tealFill, stroke: S.teal },
            { x: 316, label: '3. Execution', sub: 'Build, Code, Teams,\nCommunication', fill: S.violetFill, stroke: S.violet },
            { x: 464, label: '4. Monitoring', sub: 'EVM, Change Control,\nQuality Audit', fill: S.amberFill, stroke: S.amber },
            { x: 612, label: '5. Closure', sub: 'Sign-off, Lessons,\nFinancial Close', fill: S.greenFill, stroke: S.green },
          ].map((p, idx) => (
            <g key={idx}>
              <rect x={p.x} y="58" width="128" height="86" rx="10" fill={p.fill} stroke={p.stroke} strokeWidth="2" />
              <text x={p.x + 64} y="82" textAnchor="middle" fontSize="12.5" fontWeight="800" fill={p.stroke}>{p.label}</text>
              {p.sub.split('\n').map((ln, li) => (
                <text key={li} x={p.x + 64} y={104 + li * 16} textAnchor="middle" fontSize="10.5" fill={S.mid}>{ln}</text>
              ))}
              {idx < 4 && (
                <line x1={p.x + 128} y1="101" x2={p.x + 146} y2="101" stroke={S.blue} strokeWidth="2.2" markerEnd="url(#pm-lc-arr)" />
              )}
            </g>
          ))}
          <rect x="60" y="168" width="640" height="34" rx="8" fill="#f8fafc" stroke={S.dark} strokeWidth="1.6" strokeDasharray="5 4" />
          <text x="380" y="189" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={S.dark}>
            Feedback Control Loop: Actual Progress → Compare vs Plan → Corrective Action → Updated Baseline
          </text>
          <path d="M 528 144 L 528 168" stroke={S.dark} strokeWidth="1.6" markerEnd="url(#pm-lc-arr)" />
          <path d="M 232 168 L 232 146" stroke={S.dark} strokeWidth="1.6" markerEnd="url(#pm-lc-arr)" />
        </svg>
      );

    case 'pm-stepwise-planning':
      return (
        <svg viewBox="0 0 760 270" className="w-full max-w-[740px]" fontFamily={S.font}>
          <ArrowMarker id="pm-sw-arr" color={S.dark} />
          <text x="380" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fill={S.dark}>
            Hughes &amp; Cotterell Stepwise Project Planning (Steps 0 to 10)
          </text>
          {[
            { x: 20, y: 44, t: '0. Select Project', s: 'Portfolio fit' },
            { x: 170, y: 44, t: '1. Scope & Objectives', s: 'Stakeholders, goals' },
            { x: 320, y: 44, t: '2. Infrastructure', s: 'Standards, tools' },
            { x: 470, y: 44, t: '3. Characteristics', s: 'Risk & type analysis' },
            { x: 615, y: 44, t: '4. Products & Acts', s: 'PBS → PFD → WBS' },
            { x: 615, y: 128, t: '5. Estimate Effort', s: 'Bottom-up / FP' },
            { x: 470, y: 128, t: '6. Identify Risks', s: 'Mitigation plans' },
            { x: 320, y: 128, t: '7. Allocate Resource', s: 'Staff & budget' },
            { x: 170, y: 128, t: '8. Review & Publicize', s: 'Quality sign-off' },
            { x: 20, y: 128, t: '9–10. Execute Plan', s: 'Lower-level plans' },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y={b.y} width="128" height="58" rx="8" fill={i < 5 ? S.blueFill : S.tealFill} stroke={i < 5 ? S.blue : S.teal} strokeWidth="1.8" />
              <text x={b.x + 64} y={b.y + 24} textAnchor="middle" fontSize="11" fontWeight="800" fill={S.dark}>{b.t}</text>
              <text x={b.x + 64} y={b.y + 42} textAnchor="middle" fontSize="10" fill={S.mid}>{b.s}</text>
            </g>
          ))}
          {[148, 298, 448, 598].map((x, idx) => (
            <line key={idx} x1={x} y1="73" x2={x + 20} y2="73" stroke={S.dark} strokeWidth="1.8" markerEnd="url(#pm-sw-arr)" />
          ))}
          <line x1="679" y1="102" x2="679" y2="126" stroke={S.dark} strokeWidth="1.8" markerEnd="url(#pm-sw-arr)" />
          {[615, 470, 320, 170].map((x, idx) => (
            <line key={idx} x1={x} y1="157" x2={x - 15} y2="157" stroke={S.dark} strokeWidth="1.8" markerEnd="url(#pm-sw-arr)" />
          ))}
          <rect x="115" y="210" width="530" height="40" rx="8" fill={S.amberFill} stroke={S.amber} strokeWidth="1.6" />
          <text x="380" y="228" textAnchor="middle" fontSize="11" fontWeight="700" fill={S.amber}>
            Iterative Refinement Loop: Repeat Steps 4–8 for every major milestone / sprint
          </text>
          <text x="380" y="242" textAnchor="middle" fontSize="10" fill={S.mid}>
            Ensures rolling-wave planning adapts when requirements, staff, or risks change.
          </text>
          <path d="M 84 186 L 84 230 L 113 230" fill="none" stroke={S.amber} strokeWidth="1.6" markerEnd="url(#pm-sw-arr)" />
          <path d="M 645 230 L 728 230 L 728 188" fill="none" stroke={S.amber} strokeWidth="1.6" markerEnd="url(#pm-sw-arr)" />
        </svg>
      );

    /* =========================== PM MODULE 2 =========================== */
    case 'pm-cpm-aoa':
      return (
        <svg viewBox="0 0 760 250" className="w-full max-w-[740px]" fontFamily={S.font}>
          <ArrowMarker id="cpm-red" color={S.rose} />
          <ArrowMarker id="cpm-blk" color={S.mid} />
          <text x="380" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fill={S.dark}>
            Activity-on-Arrow (AOA) Network Showing Critical Path (Total Float = 0)
          </text>
          {/* Arrows */}
          <line x1="100" y1="125" x2="225" y2="75" stroke={S.rose} strokeWidth="3" markerEnd="url(#cpm-red)" />
          <line x1="100" y1="125" x2="225" y2="180" stroke={S.mid} strokeWidth="2" markerEnd="url(#cpm-blk)" />
          <line x1="275" y1="70" x2="435" y2="70" stroke={S.rose} strokeWidth="3" markerEnd="url(#cpm-red)" />
          <line x1="275" y1="185" x2="435" y2="185" stroke={S.mid} strokeWidth="2" markerEnd="url(#cpm-blk)" />
          <line x1="460" y1="95" x2="460" y2="160" stroke={S.mid} strokeWidth="1.6" strokeDasharray="5 4" markerEnd="url(#cpm-blk)" />
          <line x1="485" y1="75" x2="625" y2="120" stroke={S.rose} strokeWidth="3" markerEnd="url(#cpm-red)" />
          <line x1="485" y1="180" x2="625" y2="132" stroke={S.mid} strokeWidth="2" markerEnd="url(#cpm-blk)" />

          {/* Edge labels */}
          <text x="150" y="88" fontSize="11" fontWeight="800" fill={S.rose}>A (4d)</text>
          <text x="148" y="170" fontSize="11" fontWeight="700" fill={S.mid}>B (3d)</text>
          <text x="355" y="58" textAnchor="middle" fontSize="11" fontWeight="800" fill={S.rose}>C (6d)</text>
          <text x="355" y="205" textAnchor="middle" fontSize="11" fontWeight="700" fill={S.mid}>D (4d)</text>
          <text x="470" y="132" fontSize="9.5" fontStyle="italic" fill={S.mid}>Dummy (0d)</text>
          <text x="560" y="86" fontSize="11" fontWeight="800" fill={S.rose}>E (5d)</text>
          <text x="560" y="172" fontSize="11" fontWeight="700" fill={S.mid}>F (2d)</text>

          {/* Nodes */}
          {[
            { cx: 75, cy: 125, n: '1', es: '0', lf: '0', crit: true },
            { cx: 250, cy: 70, n: '2', es: '4', lf: '4', crit: true },
            { cx: 250, cy: 185, n: '3', es: '3', lf: '9', crit: false },
            { cx: 460, cy: 70, n: '4', es: '10', lf: '10', crit: true },
            { cx: 460, cy: 185, n: '5', es: '10', lf: '13', crit: false },
            { cx: 650, cy: 125, n: '6', es: '15', lf: '15', crit: true },
          ].map((nd) => (
            <g key={nd.n}>
              <circle cx={nd.cx} cy={nd.cy} r="26" fill={nd.crit ? S.roseFill : '#f8fafc'} stroke={nd.crit ? S.rose : S.dark} strokeWidth={nd.crit ? 2.6 : 1.8} />
              <line x1={nd.cx - 26} y1={nd.cy} x2={nd.cx + 26} y2={nd.cy} stroke={S.dark} strokeWidth="1" />
              <line x1={nd.cx} y1={nd.cy} x2={nd.cx} y2={nd.cy + 26} stroke={S.dark} strokeWidth="1" />
              <text x={nd.cx} y={nd.cy - 6} textAnchor="middle" fontSize="12" fontWeight="800" fill={S.dark}>{nd.n}</text>
              <text x={nd.cx - 10} y={nd.cy + 14} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={S.blue}>{nd.es}</text>
              <text x={nd.cx + 10} y={nd.cy + 14} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={S.rose}>{nd.lf}</text>
            </g>
          ))}
          <text x="380" y="236" textAnchor="middle" fontSize="11" fontWeight="700" fill={S.dark}>
            Critical Path (Red): 1 → 2 → 4 → 6 (A → C → E) = 15 days  |  Top = Node ID, Bottom-Left = EST, Bottom-Right = LFT
          </text>
        </svg>
      );

    case 'pm-evm-curves':
      return (
        <svg viewBox="0 0 760 250" className="w-full max-w-[740px]" fontFamily={S.font}>
          <text x="380" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fill={S.dark}>
            Earned Value Analysis (EVM) S-Curve — Cost Overrun &amp; Schedule Delay Example
          </text>
          {/* Axes */}
          <line x1="70" y1="205" x2="660" y2="205" stroke={S.dark} strokeWidth="2" />
          <line x1="70" y1="205" x2="70" y2="42" stroke={S.dark} strokeWidth="2" />
          <text x="365" y="232" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={S.mid}>Time (Project Duration)</text>
          <text x="26" y="128" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={S.mid} transform="rotate(-90 26 128)">Cumulative Cost (₹)</text>
          {/* Status date */}
          <line x1="370" y1="45" x2="370" y2="205" stroke={S.muted} strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="370" y="220" textAnchor="middle" fontSize="10" fontWeight="700" fill={S.dark}>Status Date</text>
          {/* BAC line */}
          <line x1="70" y1="62" x2="630" y2="62" stroke={S.line} strokeWidth="1.5" strokeDasharray="6 4" />
          <text x="635" y="66" fontSize="11" fontWeight="700" fill={S.dark}>BAC</text>
          {/* PV curve */}
          <path d="M 70 205 C 180 198, 280 140, 370 112 C 460 84, 530 66, 610 62" fill="none" stroke={S.blue} strokeWidth="2.8" />
          {/* AC curve (above PV = over budget) */}
          <path d="M 70 205 C 160 190, 265 120, 370 86" fill="none" stroke={S.rose} strokeWidth="2.8" />
          {/* EV curve (below PV = behind schedule) */}
          <path d="M 70 205 C 180 202, 280 165, 370 142" fill="none" stroke={S.green} strokeWidth="2.8" />
          {/* Dots */}
          <circle cx="370" cy="86" r="5" fill={S.rose} />
          <circle cx="370" cy="112" r="5" fill={S.blue} />
          <circle cx="370" cy="142" r="5" fill={S.green} />
          {/* Annotations */}
          <text x="382" y="88" fontSize="11" fontWeight="800" fill={S.rose}>AC (Actual Cost)</text>
          <text x="382" y="114" fontSize="11" fontWeight="800" fill={S.blue}>PV (Planned Value)</text>
          <text x="382" y="145" fontSize="11" fontWeight="800" fill={S.green}>EV (Earned Value)</text>
          {/* Variance brackets */}
          <rect x="520" y="118" width="215" height="72" rx="8" fill="#f8fafc" stroke={S.line} strokeWidth="1.5" />
          <text x="532" y="138" fontSize="10.5" fontWeight="800" fill={S.dark}>Key Variances at Status Date:</text>
          <text x="532" y="155" fontSize="10.5" fill={S.rose}>CV = EV − AC &lt; 0 (Over Budget)</text>
          <text x="532" y="170" fontSize="10.5" fill={S.amber}>SV = EV − PV &lt; 0 (Behind Schedule)</text>
          <text x="532" y="185" fontSize="10.5" fill={S.blue}>CPI = EV/AC &lt; 1 | SPI = EV/PV &lt; 1</text>
        </svg>
      );

    /* =========================== CS MODULE 1 =========================== */
    case 'cs-defense-in-depth':
      return (
        <svg viewBox="0 0 760 280" className="w-full max-w-[720px]" fontFamily={S.font}>
          <text x="380" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fill={S.dark}>
            Defense in Depth (Layered / Onion Security Model)
          </text>
          {[
            { r: 120, fill: '#f1f5f9', stroke: '#475569', label: 'Policies, Procedures & Awareness', y: 42 },
            { r: 100, fill: '#eff6ff', stroke: S.blue, label: 'Physical Security (Locks, CCTV, Guards)', y: 66 },
            { r: 80, fill: '#f0fdfa', stroke: S.teal, label: 'Perimeter (Firewalls, DMZ, VPN)', y: 90 },
            { r: 60, fill: '#fffbeb', stroke: S.amber, label: 'Internal Network (VLANs, IDS/IPS, NAC)', y: 114 },
            { r: 40, fill: '#f5f3ff', stroke: S.violet, label: 'Host / Endpoint & Application Controls', y: 138 },
          ].map((l, idx) => (
            <g key={idx}>
              <ellipse cx="235" cy="155" rx={l.r * 1.45} ry={l.r * 0.92} fill={l.fill} stroke={l.stroke} strokeWidth="2" />
            </g>
          ))}
          <ellipse cx="235" cy="155" rx="48" ry="26" fill={S.roseFill} stroke={S.rose} strokeWidth="2.4" />
          <text x="235" y="159" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={S.rose}>CORE DATA</text>
          {/* Legend callouts right side */}
          {[
            { c: '#475569', t: 'Layer 1: Policies & Security Training', s: 'Weakest-link human defense' },
            { c: S.blue, t: 'Layer 2: Physical Security', s: 'Biometrics, mantraps, site locks' },
            { c: S.teal, t: 'Layer 3: Perimeter Security', s: 'Packet filter, NGFW, DMZ, VPN' },
            { c: S.amber, t: 'Layer 4: Internal Network', s: 'Segmentation, ACLs, NIDS/SIEM' },
            { c: S.violet, t: 'Layer 5: Host & Application', s: 'Patching, AV/EDR, OWASP checks' },
            { c: S.rose, t: 'Layer 6: Data (Crown Jewels)', s: 'AES-256 encryption, RBAC, backup' },
          ].map((item, i) => (
            <g key={i}>
              <rect x="445" y={48 + i * 36} width="12" height="12" rx="3" fill={item.c} />
              <text x="466" y={58 + i * 36} fontSize="11.5" fontWeight="800" fill={S.dark}>{item.t}</text>
              <text x="466" y={71 + i * 36} fontSize="10" fill={S.mid}>{item.s}</text>
            </g>
          ))}
        </svg>
      );

    case 'cs-dmz-firewall':
      return (
        <svg viewBox="0 0 760 220" className="w-full max-w-[740px]" fontFamily={S.font}>
          <ArrowMarker id="dmz-arr" color={S.dark} />
          <text x="380" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fill={S.dark}>
            Screened Subnet (DMZ) Three-Tier Firewall Architecture
          </text>
          {/* Internet */}
          <ellipse cx="75" cy="115" rx="52" ry="34" fill={S.roseFill} stroke={S.rose} strokeWidth="2" />
          <text x="75" y="112" textAnchor="middle" fontSize="11" fontWeight="800" fill={S.rose}>Internet</text>
          <text x="75" y="126" textAnchor="middle" fontSize="9.5" fill={S.mid}>Untrusted Zone</text>
          {/* External Firewall */}
          <rect x="165" y="75" width="76" height="80" rx="8" fill={S.amberFill} stroke={S.amber} strokeWidth="2.2" />
          <text x="203" y="110" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={S.amber}>External</text>
          <text x="203" y="124" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={S.amber}>Firewall</text>
          <text x="203" y="139" textAnchor="middle" fontSize="8.5" fill={S.mid}>Perimeter</text>
          {/* DMZ */}
          <rect x="280" y="45" width="180" height="145" rx="12" fill={S.tealFill} stroke={S.teal} strokeWidth="2" strokeDasharray="6 3" />
          <text x="370" y="65" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={S.teal}>DMZ (Semi-Trusted)</text>
          {['Web Server (80/443)', 'Email Server (SMTP)', 'Public DNS (53)'].map((sv, i) => (
            <g key={i}>
              <rect x="298" y={78 + i * 35} width="144" height="27" rx="6" fill="#fff" stroke={S.teal} strokeWidth="1.4" />
              <text x="370" y={96 + i * 35} textAnchor="middle" fontSize="10" fontWeight="700" fill={S.dark}>{sv}</text>
            </g>
          ))}
          {/* Internal Firewall */}
          <rect x="498" y="75" width="76" height="80" rx="8" fill={S.amberFill} stroke={S.amber} strokeWidth="2.2" />
          <text x="536" y="110" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={S.amber}>Internal</text>
          <text x="536" y="124" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={S.amber}>Firewall</text>
          <text x="536" y="139" textAnchor="middle" fontSize="8.5" fill={S.mid}>Strict Filter</text>
          {/* Internal LAN */}
          <rect x="612" y="60" width="130" height="110" rx="10" fill={S.blueFill} stroke={S.blue} strokeWidth="2" />
          <text x="677" y="88" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={S.blue}>Internal LAN</text>
          <text x="677" y="106" textAnchor="middle" fontSize="9.5" fill={S.mid}>Trusted Zone</text>
          <rect x="628" y="118" width="98" height="36" rx="6" fill="#fff" stroke={S.blue} strokeWidth="1.4" />
          <text x="677" y="140" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={S.dark}>DB / AD / Staff PCs</text>
          {/* Arrows */}
          <line x1="127" y1="115" x2="163" y2="115" stroke={S.dark} strokeWidth="2" markerEnd="url(#dmz-arr)" />
          <line x1="241" y1="115" x2="278" y2="115" stroke={S.dark} strokeWidth="2" markerEnd="url(#dmz-arr)" />
          <line x1="460" y1="115" x2="496" y2="115" stroke={S.dark} strokeWidth="2" markerEnd="url(#dmz-arr)" />
          <line x1="574" y1="115" x2="610" y2="115" stroke={S.dark} strokeWidth="2" markerEnd="url(#dmz-arr)" />
          <text x="380" y="210" textAnchor="middle" fontSize="10" fill={S.mid}>
            Compromise of a public web server in DMZ does NOT directly expose internal databases behind the internal firewall.
          </text>
        </svg>
      );

    /* =========================== CS MODULE 2 =========================== */
    case 'cs-ids-siem':
      return (
        <svg viewBox="0 0 760 225" className="w-full max-w-[740px]" fontFamily={S.font}>
          <ArrowMarker id="siem-arr" color={S.dark} />
          <text x="380" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fill={S.dark}>
            IDS / IPS Deployment &amp; SIEM Central Log Correlation Architecture
          </text>
          {[
            { x: 24, y: 52, t: 'Firewall / Router', s: 'ACL / Drop logs', c: S.amber, f: S.amberFill },
            { x: 24, y: 112, t: 'NIDS Sensor', s: 'SPAN / TAP mirror', c: S.blue, f: S.blueFill },
            { x: 24, y: 172, t: 'HIDS Agent', s: 'OS / File integrity', c: S.teal, f: S.tealFill },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y={b.y} width="155" height="44" rx="8" fill={b.f} stroke={b.c} strokeWidth="1.8" />
              <text x={b.x + 77} y={b.y + 19} textAnchor="middle" fontSize="11" fontWeight="800" fill={S.dark}>{b.t}</text>
              <text x={b.x + 77} y={b.y + 34} textAnchor="middle" fontSize="9.5" fill={S.mid}>{b.s}</text>
              <line x1="179" y1={b.y + 22} x2="255" y2="128" stroke={S.dark} strokeWidth="1.6" markerEnd="url(#siem-arr)" />
            </g>
          ))}
          {/* SIEM Box */}
          <rect x="260" y="54" width="265" height="148" rx="12" fill={S.violetFill} stroke={S.violet} strokeWidth="2.4" />
          <text x="392" y="78" textAnchor="middle" fontSize="12.5" fontWeight="800" fill={S.violet}>SIEM Platform</text>
          {['1. Log Collection & Parsing (Syslog/API)', '2. Normalization (Common Schema)', '3. Correlation Rules & Threat Intel', '4. Alerting, Dashboards & Retention'].map((st, i) => (
            <g key={i}>
              <rect x="278" y={90 + i * 26} width="229" height="21" rx="5" fill="#fff" stroke={S.violet} strokeWidth="1.2" />
              <text x="392" y={104 + i * 26} textAnchor="middle" fontSize="10" fontWeight="700" fill={S.dark}>{st}</text>
            </g>
          ))}
          <line x1="525" y1="128" x2="578" y2="128" stroke={S.dark} strokeWidth="2" markerEnd="url(#siem-arr)" />
          <rect x="582" y="72" width="155" height="112" rx="10" fill={S.greenFill} stroke={S.green} strokeWidth="2" />
          <text x="659" y="100" textAnchor="middle" fontSize="12" fontWeight="800" fill={S.green}>SOC Team</text>
          <text x="659" y="120" textAnchor="middle" fontSize="10" fill={S.mid}>Triage alerts</text>
          <text x="659" y="136" textAnchor="middle" fontSize="10" fill={S.mid}>Incident response</text>
          <text x="659" y="152" textAnchor="middle" fontSize="10" fill={S.mid}>Forensics &amp; audits</text>
          <text x="659" y="168" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={S.green}>SOAR Playbooks</text>
        </svg>
      );

    case 'cs-bell-lapadula-biba':
      return (
        <svg viewBox="0 0 760 220" className="w-full max-w-[740px]" fontFamily={S.font}>
          <ArrowMarker id="blp-red" color={S.rose} />
          <ArrowMarker id="blp-grn" color={S.green} />
          <text x="380" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fill={S.dark}>
            Bell-LaPadula (Confidentiality) vs Biba (Integrity) Access Rules
          </text>
          {/* Left: Bell-LaPadula */}
          <rect x="30" y="42" width="335" height="162" rx="12" fill={S.blueFill} stroke={S.blue} strokeWidth="2" />
          <text x="197" y="64" textAnchor="middle" fontSize="12.5" fontWeight="800" fill={S.blue}>Bell-LaPadula (Confidentiality)</text>
          <rect x="65" y="80" width="120" height="32" rx="6" fill="#fff" stroke={S.dark} strokeWidth="1.5" />
          <text x="125" y="100" textAnchor="middle" fontSize="11" fontWeight="700" fill={S.dark}>Top Secret</text>
          <rect x="65" y="148" width="120" height="32" rx="6" fill="#fff" stroke={S.dark} strokeWidth="1.5" />
          <text x="125" y="168" textAnchor="middle" fontSize="11" fontWeight="700" fill={S.dark}>Secret / Low</text>
          <line x1="215" y1="148" x2="215" y2="85" stroke={S.rose} strokeWidth="2.2" markerEnd="url(#blp-red)" />
          <text x="225" y="102" fontSize="10.5" fontWeight="800" fill={S.rose}>✗ No Read Up</text>
          <text x="225" y="116" fontSize="9.5" fill={S.mid}>(Simple Security)</text>
          <line x1="215" y1="112" x2="215" y2="175" stroke={S.rose} strokeWidth="2.2" markerEnd="url(#blp-red)" />
          <text x="225" y="158" fontSize="10.5" fontWeight="800" fill={S.rose}>✗ No Write Down</text>
          <text x="225" y="172" fontSize="9.5" fill={S.mid}>(*-Property)</text>

          {/* Right: Biba */}
          <rect x="395" y="42" width="335" height="162" rx="12" fill={S.tealFill} stroke={S.teal} strokeWidth="2" />
          <text x="562" y="64" textAnchor="middle" fontSize="12.5" fontWeight="800" fill={S.teal}>Biba Model (Integrity)</text>
          <rect x="430" y="80" width="120" height="32" rx="6" fill="#fff" stroke={S.dark} strokeWidth="1.5" />
          <text x="490" y="100" textAnchor="middle" fontSize="11" fontWeight="700" fill={S.dark}>High Integrity</text>
          <rect x="430" y="148" width="120" height="32" rx="6" fill="#fff" stroke={S.dark} strokeWidth="1.5" />
          <text x="490" y="168" textAnchor="middle" fontSize="11" fontWeight="700" fill={S.dark}>Low Integrity</text>
          <line x1="580" y1="112" x2="580" y2="175" stroke={S.green} strokeWidth="2.2" markerEnd="url(#blp-grn)" />
          <text x="590" y="102" fontSize="10.5" fontWeight="800" fill={S.green}>✗ No Write Up</text>
          <text x="590" y="116" fontSize="9.5" fill={S.mid}>(*-Integrity)</text>
          <line x1="580" y1="148" x2="580" y2="85" stroke={S.green} strokeWidth="2.2" markerEnd="url(#blp-grn)" />
          <text x="590" y="158" fontSize="10.5" fontWeight="800" fill={S.green}>✗ No Read Down</text>
          <text x="590" y="172" fontSize="9.5" fill={S.mid}>(Simple Integrity)</text>
        </svg>
      );

    /* =========================== DA&BI MODULE 1 =========================== */
    case 'dabi-analytics-spectrum':
      return (
        <svg viewBox="0 0 760 220" className="w-full max-w-[740px]" fontFamily={S.font}>
          <ArrowMarker id="dabi-arr" color={S.dark} />
          <text x="380" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fill={S.dark}>
            Gartner Four Types of Business Analytics (Value vs Complexity)
          </text>
          <line x1="65" y1="185" x2="710" y2="185" stroke={S.dark} strokeWidth="2" markerEnd="url(#dabi-arr)" />
          <line x1="65" y1="185" x2="65" y2="38" stroke={S.dark} strokeWidth="2" markerEnd="url(#dabi-arr)" />
          <text x="390" y="208" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={S.mid}>Analytical Complexity &amp; Difficulty →</text>
          <text x="28" y="115" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={S.mid} transform="rotate(-90 28 115)">Business Value →</text>
          {[
            { x: 95, y: 125, h: 52, t: 'Descriptive', q: 'What happened?', f: S.blueFill, s: S.blue },
            { x: 250, y: 98, h: 79, t: 'Diagnostic', q: 'Why did it happen?', f: S.tealFill, s: S.teal },
            { x: 405, y: 68, h: 109, t: 'Predictive', q: 'What will happen?', f: S.amberFill, s: S.amber },
            { x: 560, y: 42, h: 135, t: 'Prescriptive', q: 'What should we do?', f: S.violetFill, s: S.violet },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y={b.y} width="132" height={b.h} rx="10" fill={b.f} stroke={b.s} strokeWidth="2" />
              <text x={b.x + 66} y={b.y + 22} textAnchor="middle" fontSize="12.5" fontWeight="800" fill={b.s}>{b.t}</text>
              <text x={b.x + 66} y={b.y + 40} textAnchor="middle" fontSize="10.5" fontWeight="600" fill={S.dark}>{b.q}</text>
            </g>
          ))}
        </svg>
      );

    case 'dabi-eda-pipeline':
      return (
        <svg viewBox="0 0 760 180" className="w-full max-w-[740px]" fontFamily={S.font}>
          <ArrowMarker id="eda-arr" color={S.teal} />
          <text x="380" y="24" textAnchor="middle" fontSize="14" fontWeight="800" fill={S.dark}>
            Business Analytics Data Pre-Processing &amp; EDA Pipeline
          </text>
          {[
            { x: 18, t: '1. Data Collection', s: 'SQL, CSV, APIs,\nLogs, Social', c: S.blue, f: S.blueFill },
            { x: 168, t: '2. Data Cleaning', s: 'Missing values,\nOutliers, Dupes', c: S.amber, f: S.amberFill },
            { x: 318, t: '3. Transformation', s: 'Min-Max, Z-Score,\nEncoding', c: S.violet, f: S.violetFill },
            { x: 468, t: '4. EDA & Stats', s: 'Mean, SD, r, Cov,\nPivotTables', c: S.teal, f: S.tealFill },
            { x: 618, t: '5. Visualization', s: 'Bar, Histogram,\nPower BI, Tableau', c: S.green, f: S.greenFill },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y="54" width="126" height="86" rx="10" fill={b.f} stroke={b.c} strokeWidth="2" />
              <text x={b.x + 63} y="79" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={b.c}>{b.t}</text>
              {b.s.split('\n').map((ln, li) => (
                <text key={li} x={b.x + 63} y={102 + li * 16} textAnchor="middle" fontSize="10.5" fill={S.mid}>{ln}</text>
              ))}
              {i < 4 && (
                <line x1={b.x + 126} y1="97" x2={b.x + 148} y2="97" stroke={S.teal} strokeWidth="2.2" markerEnd="url(#eda-arr)" />
              )}
            </g>
          ))}
          <text x="380" y="165" textAnchor="middle" fontSize="10.5" fill={S.muted}>
            &ldquo;Garbage In, Garbage Out&rdquo; — Clean &amp; scaled data yields reliable models and executive dashboards.
          </text>
        </svg>
      );

    /* =========================== DA&BI MODULE 2 =========================== */
    case 'dabi-decision-tree':
      return (
        <svg viewBox="0 0 760 250" className="w-full max-w-[740px]" fontFamily={S.font}>
          <ArrowMarker id="dt-arr" color={S.dark} />
          <text x="380" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fill={S.dark}>
            Decision Tree Structure (Root Node → Internal Node → Leaf Node)
          </text>
          {/* Edges */}
          <line x1="380" y1="78" x2="210" y2="132" stroke={S.dark} strokeWidth="2" markerEnd="url(#dt-arr)" />
          <line x1="380" y1="78" x2="550" y2="132" stroke={S.dark} strokeWidth="2" markerEnd="url(#dt-arr)" />
          <line x1="210" y1="168" x2="120" y2="205" stroke={S.dark} strokeWidth="1.8" markerEnd="url(#dt-arr)" />
          <line x1="210" y1="168" x2="300" y2="205" stroke={S.dark} strokeWidth="1.8" markerEnd="url(#dt-arr)" />
          <line x1="550" y1="168" x2="465" y2="205" stroke={S.dark} strokeWidth="1.8" markerEnd="url(#dt-arr)" />
          <line x1="550" y1="168" x2="640" y2="205" stroke={S.dark} strokeWidth="1.8" markerEnd="url(#dt-arr)" />
          {/* Edge Labels */}
          <text x="275" y="100" fontSize="10.5" fontWeight="700" fill={S.blue}>Age &lt; 30</text>
          <text x="462" y="100" fontSize="10.5" fontWeight="700" fill={S.blue}>Age ≥ 30</text>
          <text x="142" y="190" fontSize="10" fill={S.mid}>No</text>
          <text x="260" y="190" fontSize="10" fill={S.mid}>Yes</text>
          <text x="488" y="190" fontSize="10" fill={S.mid}>Low</text>
          <text x="605" y="190" fontSize="10" fill={S.mid}>High</text>
          {/* Root */}
          <rect x="290" y="42" width="180" height="36" rx="8" fill={S.blueFill} stroke={S.blue} strokeWidth="2.2" />
          <text x="380" y="64" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={S.blue}>Root: Customer Age?</text>
          {/* Internal */}
          <rect x="125" y="132" width="170" height="36" rx="8" fill={S.amberFill} stroke={S.amber} strokeWidth="2" />
          <text x="210" y="154" textAnchor="middle" fontSize="11" fontWeight="800" fill={S.amber}>Internal: Student?</text>
          <rect x="465" y="132" width="170" height="36" rx="8" fill={S.amberFill} stroke={S.amber} strokeWidth="2" />
          <text x="550" y="154" textAnchor="middle" fontSize="11" fontWeight="800" fill={S.amber}>Internal: Credit Score?</text>
          {/* Leaves */}
          {[
            { x: 60, t: 'Buy: NO', f: S.roseFill, s: S.rose },
            { x: 240, t: 'Buy: YES', f: S.greenFill, s: S.green },
            { x: 405, t: 'Buy: NO', f: S.roseFill, s: S.rose },
            { x: 580, t: 'Buy: YES', f: S.greenFill, s: S.green },
          ].map((lf, i) => (
            <g key={i}>
              <rect x={lf.x} y="205" width="120" height="32" rx="16" fill={lf.f} stroke={lf.s} strokeWidth="2" />
              <text x={lf.x + 60} y="225" textAnchor="middle" fontSize="11" fontWeight="800" fill={lf.s}>{lf.t}</text>
            </g>
          ))}
        </svg>
      );

    case 'dabi-kmeans-flow':
      return (
        <svg viewBox="0 0 760 225" className="w-full max-w-[740px]" fontFamily={S.font}>
          <ArrowMarker id="km-arr" color={S.dark} />
          <text x="380" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fill={S.dark}>
            K-Means Clustering Iterative Algorithm (Centroid Assignment &amp; Update)
          </text>
          {[
            { x: 20, t: '1. Choose K', s: 'Pick K clusters\n(Elbow method)', c: S.blue, f: S.blueFill },
            { x: 170, t: '2. Init Centroids', s: 'Randomly pick\nK starting points', c: S.violet, f: S.violetFill },
            { x: 320, t: '3. Assign Points', s: 'Nearest centroid\n(Euclidean dist.)', c: S.amber, f: S.amberFill },
            { x: 470, t: '4. Update Means', s: 'Recompute mean\nof each cluster', c: S.teal, f: S.tealFill },
            { x: 620, t: '5. Converged?', s: 'No change → Stop\nElse → Step 3', c: S.green, f: S.greenFill },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y="56" width="124" height="82" rx="10" fill={b.f} stroke={b.c} strokeWidth="2" />
              <text x={b.x + 62} y="80" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={b.c}>{b.t}</text>
              {b.s.split('\n').map((ln, li) => (
                <text key={li} x={b.x + 62} y={102 + li * 16} textAnchor="middle" fontSize="10" fill={S.mid}>{ln}</text>
              ))}
              {i < 4 && (
                <line x1={b.x + 124} y1="97" x2={b.x + 148} y2="97" stroke={S.dark} strokeWidth="1.8" markerEnd="url(#km-arr)" />
              )}
            </g>
          ))}
          <path d="M 682 138 L 682 182 L 382 182 L 382 140" fill="none" stroke={S.rose} strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#km-arr)" />
          <text x="532" y="198" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={S.rose}>Repeat until centroids stabilize (minimize WCSS)</text>
        </svg>
      );

    /* =========================== ISM MODULE 1 =========================== */
    case 'ism-four-dimensions':
      return (
        <svg viewBox="0 0 760 255" className="w-full max-w-[740px]" fontFamily={S.font}>
          <text x="380" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fill={S.dark}>
            ITIL 4 — Four Dimensions of Service Management + PESTLE External Factors
          </text>
          <rect x="30" y="40" width="700" height="198" rx="18" fill="#f8fafc" stroke={S.dark} strokeWidth="1.8" strokeDasharray="7 4" />
          <text x="380" y="59" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={S.muted}>
            EXTERNAL FACTORS (PESTLE): Political • Economic • Social • Technological • Legal • Environmental
          </text>
          <rect x="75" y="76" width="235" height="60" rx="10" fill={S.blueFill} stroke={S.blue} strokeWidth="2" />
          <text x="192" y="102" textAnchor="middle" fontSize="12" fontWeight="800" fill={S.blue}>1. Organizations &amp; People</text>
          <text x="192" y="120" textAnchor="middle" fontSize="10" fill={S.mid}>Roles, culture, skills, leadership</text>

          <rect x="450" y="76" width="235" height="60" rx="10" fill={S.tealFill} stroke={S.teal} strokeWidth="2" />
          <text x="567" y="102" textAnchor="middle" fontSize="12" fontWeight="800" fill={S.teal}>2. Information &amp; Technology</text>
          <text x="567" y="120" textAnchor="middle" fontSize="10" fill={S.mid}>Data, cloud, AI, knowledge, tools</text>

          <rect x="75" y="160" width="235" height="60" rx="10" fill={S.amberFill} stroke={S.amber} strokeWidth="2" />
          <text x="192" y="186" textAnchor="middle" fontSize="12" fontWeight="800" fill={S.amber}>3. Partners &amp; Suppliers</text>
          <text x="192" y="204" textAnchor="middle" fontSize="10" fill={S.mid}>Contracts, SLAs, SIAM, vendors</text>

          <rect x="450" y="160" width="235" height="60" rx="10" fill={S.violetFill} stroke={S.violet} strokeWidth="2" />
          <text x="567" y="186" textAnchor="middle" fontSize="12" fontWeight="800" fill={S.violet}>4. Value Streams &amp; Processes</text>
          <text x="567" y="204" textAnchor="middle" fontSize="10" fill={S.mid}>Workflows, activities, integration</text>

          <circle cx="380" cy="148" r="46" fill={S.greenFill} stroke={S.green} strokeWidth="2.4" />
          <text x="380" y="144" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={S.green}>Products &amp;</text>
          <text x="380" y="159" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={S.green}>Services</text>
          <text x="380" y="173" textAnchor="middle" fontSize="9.5" fill={S.mid}>→ Value</text>
        </svg>
      );

    case 'ism-svs-svc':
      return (
        <svg viewBox="0 0 760 250" className="w-full max-w-[740px]" fontFamily={S.font}>
          <ArrowMarker id="svs-arr" color={S.dark} />
          <text x="380" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fill={S.dark}>
            ITIL 4 Service Value System (SVS) &amp; Service Value Chain (SVC)
          </text>
          {/* Left Input */}
          <rect x="18" y="102" width="110" height="64" rx="10" fill={S.blueFill} stroke={S.blue} strokeWidth="2" />
          <text x="73" y="129" textAnchor="middle" fontSize="11" fontWeight="800" fill={S.blue}>Opportunity</text>
          <text x="73" y="145" textAnchor="middle" fontSize="11" fontWeight="800" fill={S.blue}>&amp; Demand</text>
          <line x1="128" y1="134" x2="158" y2="134" stroke={S.dark} strokeWidth="2" markerEnd="url(#svs-arr)" />
          {/* Center SVS container */}
          <rect x="162" y="42" width="436" height="190" rx="14" fill="#f8fafc" stroke={S.dark} strokeWidth="2" />
          <rect x="182" y="54" width="396" height="28" rx="6" fill={S.amberFill} stroke={S.amber} strokeWidth="1.5" />
          <text x="380" y="72" textAnchor="middle" fontSize="11" fontWeight="800" fill={S.amber}>7 ITIL Guiding Principles  •  Governance</text>
          {/* SVC Core */}
          <rect x="182" y="92" width="396" height="86" rx="10" fill={S.violetFill} stroke={S.violet} strokeWidth="2" />
          <text x="380" y="110" textAnchor="middle" fontSize="11" fontWeight="800" fill={S.violet}>Service Value Chain (6 Interconnected Activities)</text>
          {['Plan', 'Improve', 'Engage', 'Design &\nTransition', 'Obtain /\nBuild', 'Deliver &\nSupport'].map((act, i) => (
            <g key={i}>
              <rect x={192 + i * 63} y="120" width="58" height="46" rx="6" fill="#fff" stroke={S.violet} strokeWidth="1.4" />
              {act.split('\n').map((ln, li) => (
                <text key={li} x={221 + i * 63} y={act.includes('\n') ? 139 + li * 13 : 147} textAnchor="middle" fontSize="9.2" fontWeight="700" fill={S.dark}>{ln}</text>
              ))}
            </g>
          ))}
          <rect x="182" y="188" width="396" height="30" rx="6" fill={S.tealFill} stroke={S.teal} strokeWidth="1.5" />
          <text x="380" y="207" textAnchor="middle" fontSize="11" fontWeight="800" fill={S.teal}>34 ITIL Management Practices  •  Continual Improvement</text>
          {/* Right Output */}
          <line x1="598" y1="134" x2="628" y2="134" stroke={S.dark} strokeWidth="2" markerEnd="url(#svs-arr)" />
          <rect x="632" y="102" width="110" height="64" rx="10" fill={S.greenFill} stroke={S.green} strokeWidth="2" />
          <text x="687" y="139" textAnchor="middle" fontSize="13" fontWeight="800" fill={S.green}>VALUE</text>
        </svg>
      );

    /* =========================== ISM MODULE 2 =========================== */
    case 'ism-customer-journey':
      return (
        <svg viewBox="0 0 760 190" className="w-full max-w-[740px]" fontFamily={S.font}>
          <ArrowMarker id="cj-arr" color={S.blue} />
          <text x="380" y="24" textAnchor="middle" fontSize="14" fontWeight="800" fill={S.dark}>
            ITIL 4 Drive Stakeholder Value — 7-Step Customer Journey
          </text>
          {[
            { n: '1', t: 'Explore', s: 'Markets & needs' },
            { n: '2', t: 'Engage', s: 'Build trust' },
            { n: '3', t: 'Offer', s: 'Shape proposal' },
            { n: '4', t: 'Agree', s: 'SLA & scope' },
            { n: '5', t: 'Onboard', s: 'Enable users' },
            { n: '6', t: 'Co-create', s: 'Deliver & use' },
            { n: '7', t: 'Realize', s: 'Measure value' },
          ].map((st, i) => (
            <g key={st.n}>
              <rect x={16 + i * 105} y="58" width="90" height="82" rx="10" fill={i === 5 ? S.greenFill : S.blueFill} stroke={i === 5 ? S.green : S.blue} strokeWidth="2" />
              <circle cx={61 + i * 105} cy="78" r="12" fill={i === 5 ? S.green : S.blue} />
              <text x={61 + i * 105} y="82" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">{st.n}</text>
              <text x={61 + i * 105} y="108" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={S.dark}>{st.t}</text>
              <text x={61 + i * 105} y="126" textAnchor="middle" fontSize="9.2" fill={S.mid}>{st.s}</text>
              {i < 6 && (
                <line x1={106 + i * 105} y1="99" x2={119 + i * 105} y2="99" stroke={S.blue} strokeWidth="2" markerEnd="url(#cj-arr)" />
              )}
            </g>
          ))}
          <text x="380" y="168" textAnchor="middle" fontSize="10.5" fill={S.muted}>
            Each touchpoint shapes customer experience (CX) and reinforces ongoing value co-creation.
          </text>
        </svg>
      );

    case 'ism-shift-left':
      return (
        <svg viewBox="0 0 760 215" className="w-full max-w-[740px]" fontFamily={S.font}>
          <ArrowMarker id="sl-arr" color={S.teal} />
          <text x="380" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fill={S.dark}>
            CDS Shift-Left Approach — Moving Resolution Closer to the User
          </text>
          {[
            { x: 30, t: 'Tier 0: Self-Help', s: 'Knowledge Base,\nFAQ, Chatbots', c: S.green, f: S.greenFill, cost: '₹ Low Cost / Fast' },
            { x: 212, t: 'Tier 1: Service Desk', s: 'First contact\nresolution (FCR)', c: S.teal, f: S.tealFill, cost: '₹₹ Moderate' },
            { x: 394, t: 'Tier 2: Specialist IT', s: 'Deep technical\ndiagnosis', c: S.amber, f: S.amberFill, cost: '₹₹₹ High Cost' },
            { x: 576, t: 'Tier 3: Dev / Vendor', s: 'Code fix, bug\npatches, OEM', c: S.rose, f: S.roseFill, cost: '₹₹₹₹ Highest' },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y="54" width="154" height="84" rx="10" fill={b.f} stroke={b.c} strokeWidth="2" />
              <text x={b.x + 77} y="78" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={b.c}>{b.t}</text>
              {b.s.split('\n').map((ln, li) => (
                <text key={li} x={b.x + 77} y={99 + li * 15} textAnchor="middle" fontSize="10" fill={S.mid}>{ln}</text>
              ))}
              <text x={b.x + 77} y="156" textAnchor="middle" fontSize="10" fontWeight="700" fill={b.c}>{b.cost}</text>
            </g>
          ))}
          <line x1="650" y1="184" x2="105" y2="184" stroke={S.teal} strokeWidth="3.2" markerEnd="url(#sl-arr)" />
          <text x="380" y="203" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={S.teal}>
            ← SHIFT-LEFT: Move knowledge, scripts, and automation left to lower cost &amp; speed up resolution ←
          </text>
        </svg>
      );

    /* =========================== NM-II MODULE 1 =========================== */
    case 'nm2-interpolation-curve':
      return (
        <svg viewBox="0 0 760 230" className="w-full max-w-[740px]" fontFamily={S.font}>
          <ArrowMarker id="nm-ax" color={S.dark} />
          <text x="380" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fill={S.dark}>
            Polynomial Interpolation vs Piecewise Linear vs Least Squares Approximation
          </text>
          {/* Axes */}
          <line x1="60" y1="190" x2="700" y2="190" stroke={S.dark} strokeWidth="1.8" markerEnd="url(#nm-ax)" />
          <line x1="60" y1="190" x2="60" y2="42" stroke={S.dark} strokeWidth="1.8" markerEnd="url(#nm-ax)" />
          {/* Exact smooth interpolating polynomial */}
          <path d="M 110 155 C 185 80, 260 68, 340 120 S 495 162, 595 72" fill="none" stroke={S.blue} strokeWidth="2.6" />
          {/* Piecewise linear dashed */}
          <polyline points="110,155 240,86 380,136 500,148 595,72" fill="none" stroke={S.teal} strokeWidth="2" strokeDasharray="6 4" />
          {/* Least square straight line */}
          <line x1="95" y1="150" x2="615" y2="85" stroke={S.rose} strokeWidth="2" strokeDasharray="3 3" />
          {/* Nodes */}
          {[{ x: 110, y: 155 }, { x: 240, y: 86 }, { x: 380, y: 136 }, { x: 500, y: 148 }, { x: 595, y: 72 }].map((pt, i) => (
            <g key={i}>
              <circle cx={pt.x} cy={pt.y} r="5.5" fill="#fff" stroke={S.dark} strokeWidth="2.2" />
              <text x={pt.x} y={pt.y + 18} textAnchor="middle" fontSize="10" fontWeight="700" fill={S.dark}>(x{i}, y{i})</text>
            </g>
          ))}
          {/* Legend */}
          <line x1="90" y1="215" x2="120" y2="215" stroke={S.blue} strokeWidth="2.6" />
          <text x="126" y="219" fontSize="10.5" fontWeight="700" fill={S.blue}>Smooth Polynomial (Lagrange/Newton)</text>
          <line x1="335" y1="215" x2="365" y2="215" stroke={S.teal} strokeWidth="2" strokeDasharray="6 4" />
          <text x="371" y="219" fontSize="10.5" fontWeight="700" fill={S.teal}>Piecewise Linear</text>
          <line x1="485" y1="215" x2="515" y2="215" stroke={S.rose} strokeWidth="2" strokeDasharray="3 3" />
          <text x="521" y="219" fontSize="10.5" fontWeight="700" fill={S.rose}>Least Squares Fit (Best Trend)</text>
        </svg>
      );

    case 'nm2-difference-table':
      return (
        <svg viewBox="0 0 760 220" className="w-full max-w-[740px]" fontFamily={S.font}>
          <text x="380" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fill={S.dark}>
            Forward (Δ — Top Diagonal) vs Backward (∇ — Bottom Diagonal) Difference Table
          </text>
          {/* Headers */}
          <rect x="65" y="42" width="630" height="28" rx="6" fill={S.blueFill} stroke={S.blue} strokeWidth="1.4" />
          {['x', 'y', 'Δy (1st)', 'Δ²y (2nd)', 'Δ³y (3rd)'].map((h, i) => (
            <text key={h} x={128 + i * 126} y="61" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={S.blue}>{h}</text>
          ))}
          {/* Highlight diagonals */}
          <path d="M 220 82 L 660 132" stroke={S.teal} strokeWidth="20" strokeOpacity="0.16" strokeLinecap="round" />
          <path d="M 220 182 L 660 132" stroke={S.rose} strokeWidth="20" strokeOpacity="0.16" strokeLinecap="round" />
          {/* Sample text values */}
          {[
            { x: 128, y: 88, t: 'x₀' }, { x: 254, y: 88, t: 'y₀', c: S.teal },
            { x: 128, y: 120, t: 'x₁' }, { x: 254, y: 120, t: 'y₁' }, { x: 380, y: 104, t: 'Δy₀', c: S.teal },
            { x: 128, y: 152, t: 'x₂' }, { x: 254, y: 152, t: 'y₂' }, { x: 380, y: 136, t: 'Δy₁' }, { x: 506, y: 120, t: 'Δ²y₀', c: S.teal },
            { x: 128, y: 184, t: 'x₃' }, { x: 254, y: 184, t: 'y₃', c: S.rose }, { x: 380, y: 168, t: '∇y₃', c: S.rose }, { x: 506, y: 152, t: '∇²y₃', c: S.rose }, { x: 632, y: 136, t: 'Δ³y₀ = ∇³y₃', c: S.violet },
          ].map((cell, i) => (
            <text key={i} x={cell.x} y={cell.y} textAnchor="middle" fontSize="11.5" fontWeight={cell.c ? '800' : '600'} fill={cell.c || S.dark} fontFamily={S.mono}>
              {cell.t}
            </text>
          ))}
          <text x="380" y="210" textAnchor="middle" fontSize="10.5" fill={S.mid}>
            Teal Diagonal → Gregory-Newton Forward (near x₀)   |   Rose Diagonal → Gregory-Newton Backward (near xₙ)
          </text>
        </svg>
      );

    /* =========================== NM-II MODULE 2 =========================== */
    case 'nm2-rk4-slopes':
      return (
        <svg viewBox="0 0 760 220" className="w-full max-w-[740px]" fontFamily={S.font}>
          <ArrowMarker id="rk-arr" color={S.dark} />
          <text x="380" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fill={S.dark}>
            Runge-Kutta 4th Order (RK4) — Four Weighted Slopes Over Step [x₀, x₀ + h]
          </text>
          <line x1="70" y1="185" x2="660" y2="185" stroke={S.dark} strokeWidth="1.8" markerEnd="url(#rk-arr)" />
          <line x1="70" y1="185" x2="70" y2="42" stroke={S.dark} strokeWidth="1.8" markerEnd="url(#rk-arr)" />
          <path d="M 110 160 Q 340 130, 560 58" fill="none" stroke={S.dark} strokeWidth="2.4" />
          {/* Slope marks */}
          <line x1="110" y1="160" x2="185" y2="145" stroke={S.blue} strokeWidth="2.6" />
          <line x1="295" y1="128" x2="375" y2="108" stroke={S.teal} strokeWidth="2.6" />
          <line x1="295" y1="118" x2="375" y2="96" stroke={S.amber} strokeWidth="2.6" />
          <line x1="510" y1="74" x2="585" y2="48" stroke={S.rose} strokeWidth="2.6" />
          {/* Guides */}
          <line x1="110" y1="160" x2="110" y2="185" stroke={S.line} strokeDasharray="4 3" />
          <line x1="335" y1="115" x2="335" y2="185" stroke={S.line} strokeDasharray="4 3" />
          <line x1="560" y1="58" x2="560" y2="185" stroke={S.line} strokeDasharray="4 3" />
          <text x="110" y="200" textAnchor="middle" fontSize="11" fontWeight="700" fill={S.dark}>x₀</text>
          <text x="335" y="200" textAnchor="middle" fontSize="11" fontWeight="700" fill={S.dark}>x₀ + h/2</text>
          <text x="560" y="200" textAnchor="middle" fontSize="11" fontWeight="700" fill={S.dark}>x₀ + h</text>
          <circle cx="110" cy="160" r="5" fill={S.blue} />
          <circle cx="560" cy="58" r="5" fill={S.rose} />
          <rect x="470" y="118" width="255" height="58" rx="8" fill={S.violetFill} stroke={S.violet} strokeWidth="1.6" />
          <text x="597" y="138" textAnchor="middle" fontSize="11" fontWeight="800" fill={S.violet}>RK4 Weighted Average Slope</text>
          <text x="597" y="158" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={S.dark} fontFamily={S.mono}>
            Δy = (k₁ + 2k₂ + 2k₃ + k₄) / 6
          </text>
          <text x="150" y="138" fontSize="10.5" fontWeight="800" fill={S.blue}>k₁ (start)</text>
          <text x="340" y="134" fontSize="10.5" fontWeight="800" fill={S.teal}>k₂ (mid 1)</text>
          <text x="340" y="90" fontSize="10.5" fontWeight="800" fill={S.amber}>k₃ (mid 2)</text>
          <text x="590" y="54" fontSize="10.5" fontWeight="800" fill={S.rose}>k₄ (end)</text>
        </svg>
      );

    case 'nm2-predictor-corrector':
      return (
        <svg viewBox="0 0 760 190" className="w-full max-w-[740px]" fontFamily={S.font}>
          <ArrowMarker id="pc-arr" color={S.dark} />
          <text x="380" y="24" textAnchor="middle" fontSize="14" fontWeight="800" fill={S.dark}>
            Multi-Step Predictor-Corrector Cycle (Milne&apos;s &amp; Adams-Bashforth-Moulton)
          </text>
          {[
            { x: 24, t: '1. Starting Values', s: 'Get y₀, y₁, y₂, y₃\n(RK4 / Taylor / Picard)', c: S.blue, f: S.blueFill },
            { x: 204, t: '2. Predictor (P)', s: 'Compute initial\nestimate y₄^(p)', c: S.amber, f: S.amberFill },
            { x: 384, t: '3. Evaluate (E)', s: 'Calculate slope\nf₄^(p) = f(x₄, y₄^(p))', c: S.violet, f: S.violetFill },
            { x: 564, t: '4. Corrector (C)', s: 'Refine y₄^(c)\nuntil convergence', c: S.green, f: S.greenFill },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y="56" width="156" height="78" rx="10" fill={b.f} stroke={b.c} strokeWidth="2" />
              <text x={b.x + 78} y="80" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={b.c}>{b.t}</text>
              {b.s.split('\n').map((ln, li) => (
                <text key={li} x={b.x + 78} y={102 + li * 15} textAnchor="middle" fontSize="10" fill={S.mid}>{ln}</text>
              ))}
              {i < 3 && (
                <line x1={b.x + 156} y1="95" x2={b.x + 178} y2="95" stroke={S.dark} strokeWidth="2" markerEnd="url(#pc-arr)" />
              )}
            </g>
          ))}
          <path d="M 642 134 L 642 164 L 462 164 L 462 136" fill="none" stroke={S.teal} strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#pc-arr)" />
          <text x="552" y="180" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={S.teal}>PECE Iteration until |y₄^(c,new) − y₄^(c,old)| &lt; ε</text>
        </svg>
      );

    /* =========================== EE-II MODULE 1 =========================== */
    case 'ee2-mumbai-swm':
      return (
        <svg viewBox="0 0 760 215" className="w-full max-w-[740px]" fontFamily={S.font}>
          <ArrowMarker id="swm-arr" color={S.green} />
          <text x="380" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fill={S.dark}>
            Solid Waste Management Cycle in Mumbai (MCGM / BMC Framework)
          </text>
          {[
            { x: 18, t: '1. Source Segregation', s: 'Green: Wet Waste\nBlue: Dry Waste\nRed: Sanitary', c: S.green, f: S.greenFill },
            { x: 168, t: '2. Collection', s: 'ALM, DWC, Ghanta\nGaadi & Ward\nCollection Vans', c: S.blue, f: S.blueFill },
            { x: 318, t: '3. Transfer Stations', s: 'Mahalaxmi, Kurla,\nGorai, Versova\nCompactors', c: S.amber, f: S.amberFill },
            { x: 468, t: '4. Processing', s: 'Kanjurmarg Bioreactor,\nComposting, MRF,\nWaste-to-Energy', c: S.teal, f: S.tealFill },
            { x: 618, t: '5. Final Disposal', s: 'Scientific Landfill\n(Residual Inert)\nDeonar/Mulund Rehab', c: S.rose, f: S.roseFill },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y="54" width="128" height="106" rx="10" fill={b.f} stroke={b.c} strokeWidth="2" />
              <text x={b.x + 64} y="76" textAnchor="middle" fontSize="11" fontWeight="800" fill={b.c}>{b.t}</text>
              {b.s.split('\n').map((ln, li) => (
                <text key={li} x={b.x + 64} y={99 + li * 16} textAnchor="middle" fontSize="9.8" fill={S.mid}>{ln}</text>
              ))}
              {i < 4 && (
                <line x1={b.x + 128} y1="107" x2={b.x + 148} y2="107" stroke={S.green} strokeWidth="2.2" markerEnd="url(#swm-arr)" />
              )}
            </g>
          ))}
          <text x="380" y="190" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={S.mid}>
            Zero Waste Goal: Bulk generators (&gt;100 kg/day) compost wet waste on-site to cut dumping-ground load by ~60–70%.
          </text>
        </svg>
      );

    case 'ee2-waste-hierarchy':
      return (
        <svg viewBox="0 0 760 225" className="w-full max-w-[740px]" fontFamily={S.font}>
          <text x="380" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fill={S.dark}>
            Integrated Solid Waste Management Hierarchy (Most → Least Preferred)
          </text>
          {[
            { w: 560, y: 40, t: '1. Refuse & Reduce (Source Prevention — Most Preferred)', c: '#15803d', f: '#dcfce7' },
            { w: 470, y: 74, t: '2. Reuse (Extend Product Life & Repair)', c: '#0f766e', f: '#ccfbf1' },
            { w: 380, y: 108, t: '3. Recycle & Compost (Dry Recovery & Wet Bio-Compost)', c: '#1d4ed8', f: '#dbeafe' },
            { w: 290, y: 142, t: '4. Energy Recovery (Biogas / WtE)', c: '#b45309', f: '#fef3c7' },
            { w: 200, y: 176, t: '5. Landfill (Least Preferred)', c: '#be123c', f: '#ffe4e6' },
          ].map((lvl, i) => (
            <g key={i}>
              <rect x={380 - lvl.w / 2} y={lvl.y} width={lvl.w} height="28" rx="6" fill={lvl.f} stroke={lvl.c} strokeWidth="2" />
              <text x="380" y={lvl.y + 18} textAnchor="middle" fontSize="11" fontWeight="800" fill={lvl.c}>{lvl.t}</text>
            </g>
          ))}
        </svg>
      );

    /* =========================== EE-II MODULE 2 =========================== */
    case 'ee2-greenhouse-ozone':
      return (
        <svg viewBox="0 0 760 220" className="w-full max-w-[740px]" fontFamily={S.font}>
          <text x="380" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fill={S.dark}>
            Three Global Industrial Atmospheric Crises at a Glance
          </text>
          {[
            {
              x: 20, t: 'Global Warming', c: S.rose, f: S.roseFill,
              lines: ['Gases: CO₂, CH₄, N₂O', 'Trap outgoing IR heat', 'Sea-level rise, floods,', 'heatwaves, glacier melt', 'Fix: Renewables, Net-Zero'],
            },
            {
              x: 266, t: 'Ozone Layer Depletion', c: S.violet, f: S.violetFill,
              lines: ['Gases: CFCs, Halons, HCFCs', 'Cl radicals destroy O₃', 'Harmful UV-B reaches Earth', 'Skin cancer, cataracts', 'Fix: Montreal Protocol (1987)'],
            },
            {
              x: 512, t: 'Acid Rain', c: S.amber, f: S.amberFill,
              lines: ['Gases: SO₂, NOₓ + H₂O', 'Forms H₂SO₄ & HNO₃', 'pH < 5.6 damages lakes,', 'crops & Taj Mahal marble', 'Fix: Scrubbers, low-S fuel'],
            },
          ].map((card, i) => (
            <g key={i}>
              <rect x={card.x} y="44" width="228" height="156" rx="12" fill={card.f} stroke={card.c} strokeWidth="2" />
              <text x={card.x + 114} y="70" textAnchor="middle" fontSize="12.5" fontWeight="800" fill={card.c}>{card.t}</text>
              <line x1={card.x + 20} y1="80" x2={card.x + 208} y2="80" stroke={card.c} strokeWidth="1" strokeOpacity="0.4" />
              {card.lines.map((ln, li) => (
                <text key={li} x={card.x + 114} y={102 + li * 20} textAnchor="middle" fontSize="10.8" fontWeight={li === 4 ? '800' : '500'} fill={li === 4 ? card.c : S.dark}>
                  {ln}
                </text>
              ))}
            </g>
          ))}
        </svg>
      );

    case 'ee2-sustainable-agri-industry':
      return (
        <svg viewBox="0 0 760 220" className="w-full max-w-[740px]" fontFamily={S.font}>
          <ArrowMarker id="ee-s-arr" color={S.green} />
          <text x="380" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fill={S.dark}>
            Triple Bottom Line Sustainability Model (Agriculture &amp; Green Industry)
          </text>
          <circle cx="320" cy="112" r="68" fill={S.greenFill} stroke={S.green} strokeWidth="2.2" fillOpacity="0.7" />
          <circle cx="440" cy="112" r="68" fill={S.blueFill} stroke={S.blue} strokeWidth="2.2" fillOpacity="0.7" />
          <circle cx="380" cy="158" r="56" fill={S.amberFill} stroke={S.amber} strokeWidth="2.2" fillOpacity="0.7" />
          <text x="275" y="102" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={S.green}>PLANET</text>
          <text x="275" y="117" textAnchor="middle" fontSize="9.5" fill={S.mid}>Organic, Zero-Waste</text>
          <text x="485" y="102" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={S.blue}>PROFIT</text>
          <text x="485" y="117" textAnchor="middle" fontSize="9.5" fill={S.mid}>Green Business, ESG</text>
          <text x="380" y="192" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={S.amber}>PEOPLE</text>
          <text x="380" y="206" textAnchor="middle" fontSize="9.5" fill={S.mid}>Food Security &amp; CSR</text>
          <text x="380" y="132" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={S.dark}>SUSTAINABLE</text>
          <text x="380" y="145" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={S.dark}>DEVELOPMENT</text>
        </svg>
      );

    default:
      return null;
  }
}
