export interface VoltageItem {
  label: string;
  value: string;
}

export interface VoltageSection {
  id: number;
  title: string;
  items: VoltageItem[];
  status: string;
}

export const voltageSectionsPunjabi: VoltageSection[] = [
  {
    id: 1,
    title: "VBAT / ਬੈਟਰੀ ਸੈਕਸ਼ਨ",
    items: [
      { label: "VBAT", value: "3.7 – 4.4V" },
      { label: "VPH_PWR", value: "3.7 – 4.4V" },
      { label: "SYS", value: "3.7 – 4.4V" },
    ],
    status: "ਆਮ ਤੌਰ 'ਤੇ ਸਹੀ",
  },
  {
    id: 2,
    title: "PMIC (Buck & LDO) ਆਉਟਪੁੱਟ",
    items: [
      { label: "VDD_CORE", value: "0.80V" },
      { label: "VDD_CPU", value: "0.80V" },
      { label: "VDD_G3D", value: "0.95V" },
    ],
    status: "ਮਾਡਲ ਦੇ ਹਿਸਾਬ ਨਾਲ ਵੱਖ",
  },
  {
    id: 3,
    title: "CPU / AP ਸੈਕਸ਼ਨ",
    items: [
      { label: "VDD_CPU", value: "0.90V" },
      { label: "VDD_MEM", value: "1.05V" },
      { label: "VDD_G3D", value: "0.95V" },
    ],
    status: "ਮਾਡਲ ਦੇ ਅਨੁਸਾਰ",
  },
  {
    id: 4,
    title: "RAM (LPDDR) ਸੈਕਸ਼ਨ",
    items: [
      { label: "VDD1 (Core)", value: "0.85V" },
      { label: "VDD2 (Core)", value: "0.85V" },
      { label: "VDDQ", value: "1.10V" },
    ],
    status: "ਸਹੀ ਹੋ ਸਕਦਾ ਹੈ",
  },
  {
    id: 5,
    title: "UFS / eMMC ਸੈਕਸ਼ਨ",
    items: [
      { label: "UFS VCC", value: "2.8V" },
      { label: "UFS VCCQ", value: "1.2V" },
      { label: "UFS VCCQ2", value: "1.8V ?" },
    ],
    status: "VCCQ2 1.2V ਜਾਂ 1.8V ਹੋ ਸਕਦਾ ਹੈ",
  },
  {
    id: 6,
    title: "ਡਿਸਪਲੇਅ ਸੈਕਸ਼ਨ",
    items: [
      { label: "LCD VDD", value: "3.0V" },
      { label: "LCD VDDIO", value: "1.8V" },
      { label: "LCD AVEE", value: "-6.0V" },
      { label: "LCD VGH", value: "15.0V" },
    ],
    status: "ਮਾਡਲ ਦੇ ਅਨੁਸਾਰ",
  },
  {
    id: 7,
    title: "ਚਾਰਜਿੰਗ ਸੈਕਸ਼ਨ",
    items: [
      { label: "USB VBUS", value: "5.00V" },
      { label: "CHG IC VIN", value: "5.00V" },
      { label: "CHG IC SYS", value: "4.20V" },
    ],
    status: "ਸਹੀ ਵੋਲਟੇਜ",
  },
  {
    id: 8,
    title: "ਆਡੀਓ ਸੈਕਸ਼ਨ",
    items: [
      { label: "SPK AMP VDD", value: "6.00V" },
      { label: "SPK AMP PRO", value: "7.00V" },
      { label: "CODEC AVDD", value: "1.20V" },
    ],
    status: "ਸਹੀ ਹੋ ਸਕਦਾ ਹੈ",
  },
  {
    id: 9,
    title: "ਕੈਮਰਾ ਸੈਕਸ਼ਨ",
    items: [
      { label: "CAM AVDD", value: "2.80V" },
      { label: "CAM DVDD", value: "1.20V" },
      { label: "CAM AF VDD", value: "2.80V" },
    ],
    status: "ਮਾਡਲ ਦੇ ਅਨੁਸਾਰ",
  },
  {
    id: 10,
    title: "ਨੈੱਟਵਰਕ / RF ਸੈਕਸ਼ਨ",
    items: [
      { label: "RF VDD", value: "1.80V" },
      { label: "RF VDDIO", value: "1.80V" },
      { label: "PA VBAT", value: "3.70 – 4.40V" },
    ],
    status: "ਸਹੀ ਹੋ ਸਕਦਾ ਹੈ",
  },
  {
    id: 11,
    title: "ਸੈਂਸਰ ਸੈਕਸ਼ਨ",
    items: [
      { label: "ਐਕਸਲੇਰੋਮੀਟਰ", value: "1.80V" },
      { label: "ਜਾਇਰੋ", value: "1.80V" },
      { label: "ਪ੍ਰੌਕਸੀਮਿਟੀ", value: "1.80V" },
    ],
    status: "ਆਮ ਤੌਰ 'ਤੇ ਸਹੀ",
  },
  {
    id: 12,
    title: "ਜ਼ਰੂਰੀ ਸਿਗਨਲ",
    items: [
      { label: "PWRKEY", value: "1.80V" },
      { label: "RESET_N", value: "1.80V" },
      { label: "AP_S_HOLD", value: "1.80V" },
    ],
    status: "ਸਹੀ",
  },
];

export const dcReadingsPunjabi = [
  {
    issue: "CPU + eMMC",
    amp: "0.10 ਤੋਂ 0.20 ਐਂਪੀਅਰ",
    desc: "ਸਟੱਕ ਰੀਡਿੰਗ → CPU ਜਾਂ eMMC ਦੀ ਖ਼ਰਾਬੀ",
    color: "red",
  },
  {
    issue: "ਸਾਫਟਵੇਅਰ",
    amp: "0.20 ਤੋਂ 1.00 ਐਂਪੀਅਰ",
    desc: "ਛੱਡਣ ਤੇ ਰੀਡਿੰਗ ਜ਼ੀਰੋ (0) ਹੋ ਜਾਵੇ",
    color: "orange",
  },
  {
    issue: "ਪਾਵਰ ਆਈ.ਸੀ. (Power IC)",
    amp: "0.2 ਤੋਂ 0.4 ਐਂਪੀਅਰ",
    desc: "ਰੀਡਿੰਗ → ਪਾਵਰ ਆਈ.ਸੀ. ਦੀ ਖ਼ਰਾਬੀ",
    color: "red",
  },
  {
    issue: "ਚਾਰਜਿੰਗ ਆਈ.ਸੀ.",
    amp: "0.1 ਤੋਂ 0.2 ਐਂਪੀਅਰ",
    desc: "ਰੀਡਿੰਗ ਦਿਖਾ ਕੇ ਚਾਰਜ ਹੋਣਾ → ਚਾਰਜਿੰਗ ਆਈ.ਸੀ.",
    color: "blue",
  },
  {
    issue: "ਹਾਫ ਸ਼ਾਰਟਿੰਗ (Half Short)",
    amp: "ਡਾਇਰੈਕਟ ਐਂਪੀਅਰ",
    desc: "ਬੋਰਡ ਵਿੱਚ ਹਾਫ ਸ਼ਾਰਟਿੰਗ ਹੈ",
    color: "purple",
  },
  {
    issue: "ਫੁੱਲ ਸ਼ਾਰਟਿੰਗ (Full Short)",
    amp: "ਬੀਪ (Beep) ਦੀ ਆਵਾਜ਼",
    desc: "ਸਾਰੀਆਂ ਵੈਲਿਊਜ਼ ਜ਼ੀਰੋ - ਜ਼ੀਰੋ",
    color: "red",
  },
  {
    issue: "eMMC ਪ੍ਰੋਗਰਾਮਿੰਗ",
    amp: "0.40 ਤੋਂ 1 ਐਂਪੀਅਰ",
    desc: "ਮਸ਼ੀਨ ਵਿੱਚ ਰੀਡਿੰਗ ਆਉਣਾ → eMMC ਪ੍ਰੋਗਰਾਮਿੰਗ ਦੀ ਲੋੜ",
    color: "green",
  },
];

export const troubleshootPunjabi = [
  {
    title: "ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਕੀ ਚੈੱਕ ਕਰੀਏ?",
    steps: [
      "ਬੈਟਰੀ → ਕਨੈਕਟਰ → ਫਿਊਜ਼ (Fuse)",
      "ਮੇਨ ਸਪਲਾਈ → PMIC ਇਨਪੁਟ",
      "ਪੁੱਲ-ਅੱਪ → ਰਜ਼ਿਸਟਰ → ਟ੍ਰੈਕ",
      "ਕੋਇਲ (Coil) → ਇਨੇਬਲ → PMIC",
      "LDO ਆਉਟਪੁੱਟ → ਸ਼ਾਰਟਿੰਗ",
    ],
  },
  {
    title: "ਜੇ ਕਿਸੇ ਲਾਈਨ ਵਿੱਚ ਖ਼ਰਾਬੀ ਹੋਵੇ?",
    steps: [
      "ਪਾਵਰ: ਮੇਨ ਸਪਲਾਈ ਚੈੱਕ ਕਰੋ",
      "ਕਲਾਕ (Clock): ਕ੍ਰਿਸਟਲ ਅਤੇ ਸਪਲਾਈ",
      "ਰੀਸੈੱਟ: ਰੀਸੈੱਟ ਸਰਕਟ",
      "RAM: ਸਪਲਾਈ ਅਤੇ ਕਲਾਕ",
      "UFS/eMMC: ਸਪਲਾਈ ਅਤੇ ਡੇਟਾ",
    ],
  },
];

export const importantNotePunjabi = {
  title: "ਜ਼ਰੂਰੀ ਗੱਲ",
  text: "ਜੇਕਰ ਕਿਸੇ ਲਾਈਨ 'ਤੇ ਵੋਲਟੇਜ ਨਾ ਮਿਲੇ, ਤਾਂ ਤੁਰੰਤ PMIC ਜਾਂ ਸਕੀਮੈਟਿਕ (Schematic) ਦੇ ਅਨੁਸਾਰ ਚੈੱਕ ਕਰੋ।",
};
