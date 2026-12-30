import React from 'react';

const S = {
  font: 'Inter, system-ui, sans-serif',
  mono: 'JetBrains Mono, monospace',
  dark: '#0f172a',
  mid: '#334155',
  muted: '#64748b',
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

const RouterIcon: React.FC<{ x: number; y: number; label: string; sub?: string }> = ({ x, y, label, sub }) => (
  <g>
    <circle cx={x} cy={y} r="22" fill={S.blueFill} stroke={S.blue} strokeWidth="2.2" />
    <path d={`M ${x - 10} ${y - 6} L ${x + 10} ${y - 6} M ${x + 10} ${y + 6} L ${x - 10} ${y + 6}`} stroke={S.blue} strokeWidth="2" />
    <text x={x} y={y + 36} textAnchor="middle" fontSize="11" fontWeight="800" fill={S.dark}>{label}</text>
    {sub && <text x={x} y={y + 49} textAnchor="middle" fontSize="9.5" fill={S.mid} fontFamily={S.mono}>{sub}</text>}
  </g>
);

const SwitchIcon: React.FC<{ x: number; y: number; label: string }> = ({ x, y, label }) => (
  <g>
    <rect x={x - 28} y={y - 13} width="56" height="26" rx="5" fill={S.tealFill} stroke={S.teal} strokeWidth="2" />
    <line x1={x - 16} y1={y - 4} x2={x + 16} y2={y - 4} stroke={S.teal} strokeWidth="1.8" />
    <line x1={x - 16} y1={y + 4} x2={x + 16} y2={y + 4} stroke={S.teal} strokeWidth="1.8" />
    <text x={x} y={y + 26} textAnchor="middle" fontSize="10" fontWeight="700" fill={S.dark}>{label}</text>
  </g>
);

const HostIcon: React.FC<{ x: number; y: number; label: string; ip: string; server?: boolean }> = ({ x, y, label, ip, server }) => (
  <g>
    <rect x={x - 24} y={y - 16} width="48" height="32" rx="5" fill={server ? S.amberFill : '#f8fafc'} stroke={server ? S.amber : S.dark} strokeWidth="1.8" />
    <text x={x} y={y + 4} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={server ? S.amber : S.dark}>{server ? 'SRV' : 'PC'}</text>
    <text x={x} y={y + 29} textAnchor="middle" fontSize="10" fontWeight="700" fill={S.dark}>{label}</text>
    <text x={x} y={y + 41} textAnchor="middle" fontSize="8.8" fill={S.mid} fontFamily={S.mono}>{ip}</text>
  </g>
);

export function getPracticalDiagram(id: string): React.ReactNode | null {
  switch (id) {
    case 'prac-dabi-olap-cubes':
      return (
        <svg viewBox="0 0 760 205" className="w-full max-w-[740px]" fontFamily={S.font}>
          <text x="380" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fill={S.dark}>
            OLAP Storage Architectures: ROLAP vs MOLAP vs HOLAP
          </text>
          {[
            { x: 24, t: 'ROLAP (Relational)', c: S.blue, f: S.blueFill, s1: 'Stores data in RDBMS', s2: 'Star / Snowflake Schema', s3: 'Dynamic SQL queries', s4: 'Best for Huge Data' },
            { x: 268, t: 'MOLAP (Multidimensional)', c: S.teal, f: S.tealFill, s1: 'Pre-aggregated MD Cube', s2: 'Sparse/Compressed arrays', s3: 'Fastest slice/dice', s4: 'Higher storage use' },
            { x: 512, t: 'HOLAP (Hybrid)', c: S.violet, f: S.violetFill, s1: 'Detail rows in RDBMS', s2: 'Summary cubes in MDDB', s3: 'Balances speed + scale', s4: 'Best of both worlds' },
          ].map((m, i) => (
            <g key={i}>
              <rect x={m.x} y="42" width="224" height="145" rx="12" fill={m.f} stroke={m.c} strokeWidth="2" />
              <text x={m.x + 112} y="68" textAnchor="middle" fontSize="12.5" fontWeight="800" fill={m.c}>{m.t}</text>
              <text x={m.x + 112} y="96" textAnchor="middle" fontSize="10.8" fill={S.dark}>{m.s1}</text>
              <text x={m.x + 112} y="118" textAnchor="middle" fontSize="10.8" fill={S.dark}>{m.s2}</text>
              <text x={m.x + 112} y="140" textAnchor="middle" fontSize="10.8" fill={S.dark}>{m.s3}</text>
              <text x={m.x + 112} y="166" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={m.c}>{m.s4}</text>
            </g>
          ))}
        </svg>
      );

    case 'prac-cs-lab1-topology':
      return (
        <svg viewBox="0 0 760 235" className="w-full max-w-[740px]" fontFamily={S.font}>
          <text x="380" y="20" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={S.dark}>
            Cisco Packet Tracer Topology — Lab 1 (OSPF MD5, NTP, Syslog &amp; SSH)
          </text>
          {/* Links */}
          <line x1="72" y1="68" x2="155" y2="145" stroke={S.dark} strokeWidth="2" />
          <line x1="155" y1="68" x2="155" y2="145" stroke={S.dark} strokeWidth="2" />
          <line x1="183" y1="145" x2="260" y2="145" stroke={S.dark} strokeWidth="2" />
          <line x1="282" y1="145" x2="380" y2="75" stroke={S.rose} strokeWidth="2.5" strokeDasharray="6 3" />
          <line x1="380" y1="75" x2="478" y2="145" stroke={S.rose} strokeWidth="2.5" strokeDasharray="6 3" />
          <line x1="500" y1="145" x2="585" y2="145" stroke={S.dark} strokeWidth="2" />
          <line x1="613" y1="145" x2="695" y2="145" stroke={S.dark} strokeWidth="2" />
          {/* Subnet Labels */}
          <text x="295" y="102" fontSize="9.2" fontWeight="700" fill={S.rose} fontFamily={S.mono}>S0/1/0: 10.1.1.1–.2/30</text>
          <text x="415" y="102" fontSize="9.2" fontWeight="700" fill={S.rose} fontFamily={S.mono}>S0/1/1–.1/0: 10.2.2.2–.1/30</text>
          <text x="220" y="137" textAnchor="middle" fontSize="8.8" fill={S.mid} fontFamily={S.mono}>G0/0</text>
          <text x="536" y="137" textAnchor="middle" fontSize="8.8" fill={S.mid} fontFamily={S.mono}>G0/0</text>
          {/* Nodes */}
          <HostIcon x={65} y={56} label="PC-A (NTP)" ip="192.168.1.5" server />
          <HostIcon x={158} y={56} label="PC-B (Syslog)" ip="192.168.1.6" server />
          <SwitchIcon x={155} y={145} label="Switch0 (2960)" />
          <RouterIcon x={282} y={145} label="R1 (1941)" sub="192.168.1.1" />
          <RouterIcon x={380} y={66} label="R2 (1941)" sub="Serial Core" />
          <RouterIcon x={478} y={145} label="R3 (1941)" sub="192.168.3.1" />
          <SwitchIcon x={585} y={145} label="Switch3 (2960)" />
          <HostIcon x={695} y={145} label="PC-C" ip="192.168.3.5" />
          <text x="380" y="220" textAnchor="middle" fontSize="10" fill={S.mid}>
            Red dashed links = Serial DCE/DTE (/30) • NTP Server = 192.168.1.5 • Syslog Server = 192.168.1.6 • OSPF Area 1 w/ MD5 key
          </text>
        </svg>
      );

    case 'prac-cs-lab2-topology':
      return (
        <svg viewBox="0 0 760 235" className="w-full max-w-[740px]" fontFamily={S.font}>
          <text x="380" y="20" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={S.dark}>
            Cisco Packet Tracer Topology — Lab 2 (Local AAA Authentication &amp; Authorization)
          </text>
          <line x1="100" y1="62" x2="215" y2="62" stroke={S.dark} strokeWidth="2" />
          <line x1="243" y1="62" x2="358" y2="62" stroke={S.dark} strokeWidth="2" />
          <line x1="365" y1="78" x2="290" y2="152" stroke={S.rose} strokeWidth="2.5" strokeDasharray="6 3" />
          <line x1="395" y1="78" x2="470" y2="152" stroke={S.rose} strokeWidth="2.5" strokeDasharray="6 3" />
          <line x1="88" y1="152" x2="180" y2="152" stroke={S.dark} strokeWidth="2" />
          <line x1="208" y1="152" x2="268" y2="152" stroke={S.dark} strokeWidth="2" />
          <line x1="492" y1="152" x2="575" y2="152" stroke={S.dark} strokeWidth="2" />
          <line x1="603" y1="152" x2="682" y2="152" stroke={S.dark} strokeWidth="2" />
          <HostIcon x={82} y={62} label="PC-B" ip="192.168.2.3" />
          <SwitchIcon x={215} y={62} label="Switch1" />
          <RouterIcon x={380} y={62} label="R2 (1941)" sub="192.168.2.1" />
          <HostIcon x={72} y={152} label="PC-A" ip="192.168.1.3" />
          <SwitchIcon x={180} y={152} label="Switch2" />
          <RouterIcon x={290} y={152} label="R1 (AAA)" sub="192.168.1.1" />
          <RouterIcon x={470} y={152} label="R3 (1941)" sub="192.168.3.1" />
          <SwitchIcon x={575} y={152} label="Switch3" />
          <HostIcon x={690} y={152} label="PC-C" ip="192.168.3.3" />
          <text x="380" y="220" textAnchor="middle" fontSize="10" fill={S.mid}>
            R1–R2: 10.1.1.2 ↔ 10.1.1.1/30  |  R2–R3: 10.2.2.1 ↔ 10.2.2.2/30  |  Local AAA tested on R1 Console &amp; SSH VTY
          </text>
        </svg>
      );

    case 'prac-cs-lab3-topology':
      return (
        <svg viewBox="0 0 760 230" className="w-full max-w-[740px]" fontFamily={S.font}>
          <text x="380" y="20" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={S.dark}>
            Cisco Packet Tracer Topology — Lab 3 (Extended Numbered 100 &amp; Named HTTP_ONLY ACLs)
          </text>
          <line x1="250" y1="62" x2="380" y2="62" stroke={S.dark} strokeWidth="2" />
          <line x1="380" y1="62" x2="380" y2="128" stroke={S.dark} strokeWidth="2" />
          <line x1="360" y1="138" x2="225" y2="175" stroke={S.dark} strokeWidth="2" />
          <line x1="197" y1="175" x2="95" y2="175" stroke={S.dark} strokeWidth="2" />
          <line x1="400" y1="138" x2="535" y2="175" stroke={S.dark} strokeWidth="2" />
          <line x1="563" y1="175" x2="665" y2="175" stroke={S.dark} strokeWidth="2" />
          <HostIcon x={225} y={62} label="Server0" ip="172.22.34.62/26" server />
          <SwitchIcon x={380} y={62} label="Switch0" />
          <RouterIcon x={380} y={134} label="Router1 (2911)" sub="G0/0: .61" />
          <SwitchIcon x={215} y={175} label="Switch1" />
          <HostIcon x={82} y={175} label="PC1 (ACL 100)" ip="172.22.34.66/27" />
          <SwitchIcon x={545} y={175} label="Switch2" />
          <HostIcon x={678} y={175} label="PC2 (HTTP_ONLY)" ip="172.22.34.98/28" />
          <text x="295" y="138" fontSize="9" fontWeight="700" fill={S.blue} fontFamily={S.mono}>G0/1: .65/27</text>
          <text x="415" y="138" fontSize="9" fontWeight="700" fill={S.teal} fontFamily={S.mono}>G0/2: .97/28</text>
        </svg>
      );

    case 'prac-cs-lab5-ipv6':
      return (
        <svg viewBox="0 0 760 230" className="w-full max-w-[740px]" fontFamily={S.font}>
          <text x="380" y="20" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={S.dark}>
            Cisco Packet Tracer Topology — Lab 5 (IPv6 ACLs: BLOCK-HTTP &amp; BLOCK-ICMP)
          </text>
          <line x1="380" y1="68" x2="380" y2="122" stroke={S.rose} strokeWidth="2.5" strokeDasharray="6 3" />
          <line x1="358" y1="130" x2="215" y2="165" stroke={S.dark} strokeWidth="2" />
          <line x1="402" y1="130" x2="545" y2="165" stroke={S.dark} strokeWidth="2" />
          <line x1="187" y1="165" x2="80" y2="145" stroke={S.dark} strokeWidth="1.8" />
          <line x1="187" y1="165" x2="105" y2="195" stroke={S.dark} strokeWidth="1.8" />
          <line x1="573" y1="165" x2="660" y2="145" stroke={S.dark} strokeWidth="1.8" />
          <line x1="573" y1="165" x2="665" y2="195" stroke={S.dark} strokeWidth="1.8" />
          <RouterIcon x={380} y={56} label="R0 (1941)" sub="A001::1/64" />
          <RouterIcon x={380} y={130} label="R1 (1941)" sub="A001::2/64" />
          <SwitchIcon x={200} y={165} label="Switch0" />
          <SwitchIcon x={560} y={165} label="Switch1" />
          <HostIcon x={65} y={135} label="PC0" ip="..1:1::2/64" />
          <HostIcon x={95} y={190} label="PC1" ip="..1:1::3/64" />
          <HostIcon x={680} y={135} label="PC2" ip="..1:2::2/64" />
          <HostIcon x={680} y={190} label="Server0" ip="..1:2::3/64" server />
          <text x="275" y="138" fontSize="9.2" fontWeight="700" fill={S.blue} fontFamily={S.mono}>G0/0: 2001:DB8:1:1::1/64</text>
          <text x="415" y="138" fontSize="9.2" fontWeight="700" fill={S.teal} fontFamily={S.mono}>G0/1: 2001:DB8:1:2::1/64</text>
        </svg>
      );

    case 'prac-cs-lab6-zpf':
      return (
        <svg viewBox="0 0 760 210" className="w-full max-w-[740px]" fontFamily={S.font}>
          <text x="380" y="20" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={S.dark}>
            Zone-Based Policy Firewall (ZPF) — Lab 6 (R3 IN-ZONE → OUT-ZONE Inspection)
          </text>
          <rect x="40" y="45" width="320" height="140" rx="12" fill={S.roseFill} stroke={S.rose} strokeWidth="2" strokeDasharray="6 3" />
          <text x="200" y="65" textAnchor="middle" fontSize="11" fontWeight="800" fill={S.rose}>OUT-ZONE (Untrusted / S0/1/0)</text>
          <rect x="430" y="45" width="290" height="140" rx="12" fill={S.greenFill} stroke={S.green} strokeWidth="2" />
          <text x="575" y="65" textAnchor="middle" fontSize="11" fontWeight="800" fill={S.green}>IN-ZONE (Trusted / G0/0)</text>
          <line x1="95" y1="120" x2="175" y2="120" stroke={S.dark} strokeWidth="2" />
          <line x1="203" y1="120" x2="275" y2="120" stroke={S.dark} strokeWidth="2" />
          <line x1="305" y1="120" x2="395" y2="120" stroke={S.rose} strokeWidth="2.5" strokeDasharray="5 3" />
          <line x1="425" y1="120" x2="545" y2="120" stroke={S.dark} strokeWidth="2" />
          <line x1="573" y1="120" x2="665" y2="120" stroke={S.dark} strokeWidth="2" />
          <HostIcon x={82} y={120} label="Server0 (PC-A)" ip="192.168.1.3" server />
          <SwitchIcon x={182} y={120} label="SW0" />
          <RouterIcon x={282} y={120} label="R1" sub=".1.1" />
          <RouterIcon x={402} y={120} label="R3 (ZPF)" sub=".3.1" />
          <SwitchIcon x={545} y={120} label="SW1" />
          <HostIcon x={665} y={120} label="PC0 (PC-C)" ip="192.168.3.3" />
          <text x="380" y="202" textAnchor="middle" fontSize="10" fontWeight="700" fill={S.dark}>
            PC-C → PC-A: PERMITTED (Inspect)   |   PC-A → PC-C: BLOCKED (Implicit Drop)
          </text>
        </svg>
      );

    case 'prac-cs-lab8-l2':
      return (
        <svg viewBox="0 0 760 235" className="w-full max-w-[740px]" fontFamily={S.font}>
          <text x="380" y="20" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={S.dark}>
            Layer 2 Security Topology — Lab 8/9 (Central Root Primary + STP Guard + Port Security)
          </text>
          <line x1="380" y1="54" x2="380" y2="96" stroke={S.dark} strokeWidth="2" />
          <line x1="358" y1="104" x2="215" y2="145" stroke={S.dark} strokeWidth="2" />
          <line x1="402" y1="104" x2="545" y2="145" stroke={S.dark} strokeWidth="2" />
          <line x1="215" y1="158" x2="155" y2="195" stroke={S.dark} strokeWidth="2" />
          <line x1="545" y1="158" x2="605" y2="195" stroke={S.dark} strokeWidth="2" />
          <RouterIcon x={380} y={44} label="R1 (1941)" />
          <rect x="315" y="92" width="130" height="32" rx="7" fill={S.amberFill} stroke={S.amber} strokeWidth="2.2" />
          <text x="380" y="108" textAnchor="middle" fontSize="10" fontWeight="800" fill={S.amber}>Central (3560-24PS)</text>
          <text x="380" y="119" textAnchor="middle" fontSize="8.8" fill={S.mid}>STP Root Primary</text>
          <SwitchIcon x={215} y={148} label="SW-1 (Root Sec / Guard)" />
          <SwitchIcon x={545} y={148} label="SW-2 (Root Guard)" />
          <SwitchIcon x={155} y={196} label="SW-A (PortFast + Sticky)" />
          <SwitchIcon x={605} y={196} label="SW-B (PortFast + Sticky)" />
          <text x="58" y="200" fontSize="9.5" fontWeight="700" fill={S.dark}>PC0–PC3</text>
          <text x="692" y="200" fontSize="9.5" fontWeight="700" fill={S.dark}>PC4–PC7</text>
          <line x1="100" y1="196" x2="127" y2="196" stroke={S.green} strokeWidth="2" />
          <line x1="633" y1="196" x2="682" y2="196" stroke={S.green} strokeWidth="2" />
        </svg>
      );

    case 'prac-cs-ipsec-asa':
      return (
        <svg viewBox="0 0 760 185" className="w-full max-w-[740px]" fontFamily={S.font}>
          <text x="380" y="22" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={S.dark}>
            Site-to-Site IPsec VPN Tunnel &amp; ASA Security Zones
          </text>
          <rect x="28" y="60" width="145" height="78" rx="10" fill={S.blueFill} stroke={S.blue} strokeWidth="2" />
          <text x="100" y="92" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={S.blue}>Branch LAN</text>
          <text x="100" y="110" textAnchor="middle" fontSize="10" fill={S.mid} fontFamily={S.mono}>192.168.1.0/24</text>
          <RouterIcon x={225} y={99} label="R1 / ASA" sub="sec-lvl 100↔0" />
          <rect x="290" y="66" width="180" height="66" rx="33" fill={S.amberFill} stroke={S.amber} strokeWidth="2.4" strokeDasharray="7 4" />
          <text x="380" y="95" textAnchor="middle" fontSize="11" fontWeight="800" fill={S.amber}>IPsec ESP Tunnel</text>
          <text x="380" y="112" textAnchor="middle" fontSize="9.5" fill={S.mid}>ISAKMP Ph.1 + AES/SHA Ph.2</text>
          <RouterIcon x={535} y={99} label="R3" sub="Crypto Map" />
          <rect x="588" y="60" width="145" height="78" rx="10" fill={S.greenFill} stroke={S.green} strokeWidth="2" />
          <text x="660" y="92" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={S.green}>HQ LAN</text>
          <text x="660" y="110" textAnchor="middle" fontSize="10" fill={S.mid} fontFamily={S.mono}>192.168.3.0/24</text>
          <line x1="173" y1="99" x2="203" y2="99" stroke={S.dark} strokeWidth="2" />
          <line x1="247" y1="99" x2="290" y2="99" stroke={S.amber} strokeWidth="2.5" />
          <line x1="470" y1="99" x2="513" y2="99" stroke={S.amber} strokeWidth="2.5" />
          <line x1="557" y1="99" x2="588" y2="99" stroke={S.dark} strokeWidth="2" />
          <text x="380" y="168" textAnchor="middle" fontSize="10" fill={S.mid}>
            UDP 500 (IKE) negotiates SA keys • ESP (IP Proto 50) encrypts &amp; authenticates site-to-site payload.
          </text>
        </svg>
      );

    case 'prac-cloudsim-arch':
      return (
        <svg viewBox="0 0 760 285" className="w-full max-w-[740px]" fontFamily={S.font}>
          <text x="380" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fill={S.dark}>
            CloudSim Layered Architecture (CLOUDS Lab, Univ. of Melbourne)
          </text>
          {/* User Code */}
          <rect x="60" y="38" width="640" height="44" rx="10" fill={S.violetFill} stroke={S.violet} strokeWidth="2.2" />
          <text x="380" y="57" textAnchor="middle" fontSize="12" fontWeight="800" fill={S.violet}>User Code Layer (Simulation Scenarios &amp; Scheduling Policies)</text>
          <text x="380" y="72" textAnchor="middle" fontSize="10" fill={S.mid}>VM Allocation Policies • Cloudlet Task Scheduling • SLA / Cost / Power Modeling</text>

          {/* CloudSim Core */}
          <rect x="60" y="92" width="640" height="104" rx="10" fill={S.blueFill} stroke={S.blue} strokeWidth="2.2" />
          <text x="380" y="110" textAnchor="middle" fontSize="12" fontWeight="800" fill={S.blue}>CloudSim Simulation Layer</text>
          <rect x="78" y="118" width="190" height="32" rx="6" fill="#fff" stroke={S.blue} strokeWidth="1.5" />
          <text x="173" y="138" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={S.dark}>DatacenterBroker</text>
          <rect x="284" y="118" width="190" height="32" rx="6" fill="#fff" stroke={S.blue} strokeWidth="1.5" />
          <text x="379" y="138" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={S.dark}>Cloudlet &amp; VM Mgmt</text>
          <rect x="490" y="118" width="190" height="32" rx="6" fill="#fff" stroke={S.blue} strokeWidth="1.5" />
          <text x="585" y="138" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={S.dark}>Network Topology</text>

          <rect x="78" y="156" width="190" height="30" rx="6" fill={S.tealFill} stroke={S.teal} strokeWidth="1.4" />
          <text x="173" y="175" textAnchor="middle" fontSize="10" fontWeight="700" fill={S.teal}>VmScheduler (Time/Space)</text>
          <rect x="284" y="156" width="190" height="30" rx="6" fill={S.tealFill} stroke={S.teal} strokeWidth="1.4" />
          <text x="379" y="175" textAnchor="middle" fontSize="10" fontWeight="700" fill={S.teal}>CloudletScheduler</text>
          <rect x="490" y="156" width="190" height="30" rx="6" fill={S.tealFill} stroke={S.teal} strokeWidth="1.4" />
          <text x="585" y="175" textAnchor="middle" fontSize="10" fontWeight="700" fill={S.teal}>Datacenter / Host / Pe</text>

          {/* CloudSim Core Engine */}
          <rect x="60" y="206" width="640" height="34" rx="8" fill={S.amberFill} stroke={S.amber} strokeWidth="2" />
          <text x="380" y="227" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={S.amber}>
            CloudSim Core Simulation Engine (Discrete Event Queue, SimEntity, SimEvent, Clock)
          </text>

          {/* Host Hardware / JVM */}
          <rect x="60" y="248" width="640" height="28" rx="8" fill="#f1f5f9" stroke={S.dark} strokeWidth="1.6" />
          <text x="380" y="266" textAnchor="middle" fontSize="10.8" fontWeight="700" fill={S.dark}>
            Java Virtual Machine (JVM) / Physical Host Operating System
          </text>
        </svg>
      );

    case 'prac-selenium-cucumber':
      return (
        <svg viewBox="0 0 760 185" className="w-full max-w-[740px]" fontFamily={S.font}>
          <text x="380" y="22" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={S.dark}>
            Cucumber BDD + Selenium WebDriver Test Automation Flow
          </text>
          {[
            { x: 20, t: '1. .feature File', s: 'Gherkin syntax\nGiven / When / Then', c: S.green, f: S.greenFill },
            { x: 202, t: '2. Step Definitions', s: 'Java @Given/@When\n@Then glue methods', c: S.blue, f: S.blueFill },
            { x: 384, t: '3. WebDriver / AutoIT', s: 'W3C Protocol +\nBrowser & OS dialogs', c: S.amber, f: S.amberFill },
            { x: 566, t: '4. TestNG / Reports', s: 'Assertions, Pass/Fail,\nHTML / Screenshots', c: S.violet, f: S.violetFill },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y="52" width="166" height="82" rx="10" fill={b.f} stroke={b.c} strokeWidth="2" />
              <text x={b.x + 83} y="78" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={b.c}>{b.t}</text>
              {b.s.split('\n').map((ln, li) => (
                <text key={li} x={b.x + 83} y={100 + li * 16} textAnchor="middle" fontSize="10" fill={S.mid}>{ln}</text>
              ))}
              {i < 3 && (
                <path d={`M ${b.x + 166} 93 L ${b.x + 186} 93`} stroke={S.dark} strokeWidth="2.2" />
              )}
            </g>
          ))}
          <text x="380" y="162" textAnchor="middle" fontSize="10.2" fill={S.mid}>
            Bridges Business Analysts (plain English Gherkin) with QA Engineers (Java Selenium assertions).
          </text>
        </svg>
      );

    case 'prac-gis-workflow':
      return (
        <svg viewBox="0 0 760 190" className="w-full max-w-[740px]" fontFamily={S.font}>
          <text x="380" y="22" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={S.dark}>
            QGIS 3.40 Vector &amp; Raster Spatial Analysis Workflow
          </text>
          {[
            { x: 18, t: '1. Data Input', s: 'SHP / GeoPackage\nDEM / Sentinel TIFF', c: S.blue, f: S.blueFill },
            { x: 168, t: '2. CRS & Topology', s: 'Reproject (UTM)\nSnapping & Checks', c: S.violet, f: S.violetFill },
            { x: 318, t: '3. Spatial Analysis', s: 'Buffer, Clip, Slope,\nAspect, Hillshade', c: S.teal, f: S.tealFill },
            { x: 468, t: '4. Styling & Class.', s: 'Jenks / Quantile\nChoropleth / Labels', c: S.amber, f: S.amberFill },
            { x: 618, t: '5. Print Layout', s: 'Legend, Scale Bar,\nNorth Arrow → PDF', c: S.green, f: S.greenFill },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y="52" width="126" height="84" rx="10" fill={b.f} stroke={b.c} strokeWidth="2" />
              <text x={b.x + 63} y="78" textAnchor="middle" fontSize="11.2" fontWeight="800" fill={b.c}>{b.t}</text>
              {b.s.split('\n').map((ln, li) => (
                <text key={li} x={b.x + 63} y={100 + li * 16} textAnchor="middle" fontSize="9.8" fill={S.mid}>{ln}</text>
              ))}
              {i < 4 && (
                <path d={`M ${b.x + 126} 94 L ${b.x + 148} 94`} stroke={S.dark} strokeWidth="2.2" />
              )}
            </g>
          ))}
          <text x="380" y="164" textAnchor="middle" fontSize="10.2" fill={S.mid}>
            Always reproject geographic (EPSG:4326 degrees) layers into a projected CRS (e.g., UTM Zone 43N EPSG:32643 for Mumbai) before buffering in meters.
          </text>
        </svg>
      );

    default:
      return null;
  }
}
