export function SystemSchematic() {
  return (
    <figure className="mt-8 border-y border-border py-6">
      <div className="overflow-x-auto">
      <svg viewBox="0 0 960 490" role="img" aria-labelledby="schematic-title schematic-description" className="w-full min-w-[720px]">
        <title id="schematic-title">Donkey Racers power and signal schematic</title>
        <desc id="schematic-description">The LiPo powers a buck converter and ESC. Regulated 5 volt power supplies the Raspberry Pi. The Pi sends I2C commands to the PCA9685, which sends PWM signals to the ESC and steering servo. The ESC powers the motor. All devices share a common ground. Peripheral supply wiring is omitted. This is a system-level diagram, not a pin-level wiring plan.</desc>
        <defs>
          <marker id="power-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="var(--primary)" /></marker>
          <marker id="signal-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="var(--signal)" /></marker>
        </defs>
        <g fill="none" stroke="var(--primary)" strokeWidth="3" markerEnd="url(#power-arrow)">
          <path d="M200 100 H270" />
          <path d="M460 100 H530" />
          <path d="M225 100 V270 H720" />
          <path d="M810 305 V350" />
        </g>
        <g fill="none" stroke="var(--signal)" strokeWidth="3" markerEnd="url(#signal-arrow)">
          <path d="M720 100 H765 V190 H460" />
          <path d="M460 205 H665 V250 H720" />
          <path d="M365 235 V350" />
        </g>
        <g fill="var(--card)" stroke="var(--border)" strokeWidth="2">
          <rect x="20" y="65" width="180" height="70" rx="4" />
          <rect x="270" y="65" width="190" height="70" rx="4" />
          <rect x="530" y="65" width="190" height="70" rx="4" stroke="var(--signal)" />
          <rect x="270" y="165" width="190" height="70" rx="4" />
          <rect x="720" y="235" width="180" height="70" rx="4" />
          <rect x="270" y="350" width="190" height="70" rx="4" />
          <rect x="720" y="350" width="180" height="70" rx="4" />
        </g>
        <g fill="var(--foreground)" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="20" fontWeight="600">
          <text x="110" y="94">2S LiPo</text><text x="365" y="94">Buck converter</text>
          <text x="625" y="94">Raspberry Pi</text><text x="365" y="194">PCA9685</text>
          <text x="810" y="264">ESC</text><text x="365" y="379">Steering servo</text><text x="810" y="379">DC motor</text>
        </g>
        <g fill="var(--muted-foreground)" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="14">
          <text x="110" y="116">7.4–8.4V</text><text x="365" y="116">regulated 5V</text>
          <text x="625" y="116">vision code</text><text x="365" y="216">PWM controller</text>
          <text x="810" y="286">battery-side power</text><text x="365" y="401">steering</text><text x="810" y="401">throttle</text>
        </g>
        <g fontFamily="var(--font-mono)" fontSize="14">
          <text x="480" y="86" fill="var(--primary)">5V</text>
          <text x="475" y="178" fill="var(--signal)">I²C · SDA / SCL</text>
          <text x="245" y="290" fill="var(--primary)">battery power</text>
          <text x="480" y="226" fill="var(--signal)">PWM · throttle</text>
          <text x="382" y="321" fill="var(--signal)">PWM · steering</text>
          <text x="625" y="44" textAnchor="middle" fill="var(--signal)">MY PRIMARY CONTRIBUTION</text>
        </g>
        <path d="M20 458 H900" stroke="var(--muted-foreground)" strokeWidth="2" strokeDasharray="6 6" />
        <text x="460" y="482" textAnchor="middle" fill="var(--muted-foreground)" fontFamily="var(--font-mono)" fontSize="14">GND · shared reference across all boards</text>
      </svg>
      </div>
      <figcaption className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-muted-foreground">
        <span className="flex items-center gap-2"><span className="h-0.5 w-6 bg-primary" /> Power</span>
        <span className="flex items-center gap-2"><span className="h-0.5 w-6 bg-signal" /> Commands</span>
        <span>System-level schematic · peripheral supply wiring omitted</span>
      </figcaption>
    </figure>
  );
}