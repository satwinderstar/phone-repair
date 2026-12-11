export interface VoltageItem {
  label: string;
  value: string;
}

export interface VoltageSection {
  id: number;
  title: string;
  titleUrdu?: string;
  items: VoltageItem[];
  note?: string;
  noteUrdu?: string;
  status: 'success' | 'warning' | 'info';
  statusText?: string;
  statusTextUrdu?: string;
}

export const voltageSections: VoltageSection[] = [
  {
    id: 1,
    title: "VBAT / Battery Section",
    items: [
      { label: "VBAT", value: "3.7 – 4.4V" },
      { label: "VPH_PWR", value: "3.7 – 4.4V" },
      { label: "SYS", value: "3.7 – 4.4V" },
    ],
    status: 'success',
    statusText: "عموماً درست",
    statusTextUrdu: "Usually Correct",
  },
  {
    id: 2,
    title: "PMIC (Buck & LDO) Output",
    items: [
      { label: "VDD_CORE", value: "0.80V" },
      { label: "VDD_CPU", value: "0.80V" },
      { label: "VDD_G3D", value: "0.95V" },
    ],
    status: 'info',
    statusText: "مختلف ماڈل پر",
    statusTextUrdu: "Varies by Model",
  },
  {
    id: 3,
    title: "CPU / AP Section",
    items: [
      { label: "VDD_CPU", value: "0.90V" },
      { label: "VDD_MEM", value: "1.05V" },
      { label: "VDD_G3D", value: "0.95V" },
    ],
    status: 'success',
    statusText: "ماڈل کے مطابق",
    statusTextUrdu: "According to Model",
  },
  {
    id: 4,
    title: "RAM (LPDDR) Section",
    items: [
      { label: "VDD1 (Core)", value: "0.85V" },
      { label: "VDD2 (Core)", value: "0.85V" },
      { label: "VDDQ", value: "1.10V" },
    ],
    status: 'success',
    statusText: "درست ہو سکتا ہے",
    statusTextUrdu: "Can be Correct",
  },
  {
    id: 5,
    title: "UFS / eMMC Section",
    items: [
      { label: "UFS VCC", value: "2.8V" },
      { label: "UFS VCCQ", value: "1.2V" },
      { label: "UFS VCCQ2", value: "1.8V ?" },
    ],
    status: 'warning',
    statusText: "VCCQ2 اٹھے 1.2V یا 1.8V ہو سکتا ہے",
    statusTextUrdu: "VCCQ2 can be 1.2V or 1.8V",
  },
  {
    id: 6,
    title: "Display Section",
    items: [
      { label: "LCD VDD", value: "3.0V" },
      { label: "LCD VDDIO", value: "1.8V" },
      { label: "LCD AVEE", value: "-6.0V" },
      { label: "LCD VGH", value: "15.0V" },
    ],
    status: 'success',
    statusText: "ماڈل کے مطابق",
    statusTextUrdu: "According to Model",
  },
  {
    id: 7,
    title: "Charging Section",
    items: [
      { label: "USB VBUS", value: "5.00V" },
      { label: "CHG IC VIN", value: "5.00V" },
      { label: "CHG IC SYS", value: "4.20V" },
    ],
    status: 'success',
    statusText: "درست وولٹیج",
    statusTextUrdu: "Correct Voltage",
  },
  {
    id: 8,
    title: "Audio Section",
    items: [
      { label: "SPK AMP VDD", value: "6.00V" },
      { label: "SPK AMP PRO", value: "7.00V" },
      { label: "CODEC AVDD", value: "1.20V" },
    ],
    status: 'success',
    statusText: "درست ہو سکتا ہے",
    statusTextUrdu: "Can be Correct",
  },
  {
    id: 9,
    title: "Camera Section",
    items: [
      { label: "CAM AVDD", value: "2.80V" },
      { label: "CAM DVDD", value: "1.20V" },
      { label: "CAM AF VDD", value: "2.80V" },
    ],
    status: 'success',
    statusText: "ماڈل کے مطابق",
    statusTextUrdu: "According to Model",
  },
  {
    id: 10,
    title: "Network / RF Section",
    items: [
      { label: "RF VDD", value: "1.80V" },
      { label: "RF VDDIO", value: "1.80V" },
      { label: "PA VBAT", value: "3.70 – 4.40V" },
    ],
    status: 'success',
    statusText: "درست ہو سکتا ہے",
    statusTextUrdu: "Can be Correct",
  },
  {
    id: 11,
    title: "Sensors Section",
    items: [
      { label: "ACCELEROMETER VDD", value: "1.80V" },
      { label: "GYRO VDD", value: "1.80V" },
      { label: "PROXIMITY VDD", value: "1.80V" },
    ],
    status: 'warning',
    statusText: "عام طور پر درست",
    statusTextUrdu: "Generally Correct",
  },
  {
    id: 12,
    title: "Important Signals",
    items: [
      { label: "PWRKEY", value: "1.80V" },
      { label: "RESET_N", value: "1.80V" },
      { label: "AP_S_HOLD", value: "1.80V" },
    ],
    status: 'success',
    statusText: "درست",
    statusTextUrdu: "Correct",
  },
];

export interface DCReadingItem {
  issue: string;
  ampRange: string;
  description: string;
  color: 'red' | 'orange' | 'blue' | 'green' | 'purple';
}

export const dcReadings: DCReadingItem[] = [
  {
    issue: "CPU + eMMC",
    ampRange: "0.10 to 0.20 Amp",
    description: "Stuck Reading → CPU + eMMC issue",
    color: 'red',
  },
  {
    issue: "Software",
    ampRange: "0.20 to 1.00 Amp",
    description: "Then Release → Power then Amp goes to zero (0)",
    color: 'orange',
  },
  {
    issue: "Power IC",
    ampRange: "0.2 to 0.4 Amp",
    description: "Reading → Power IC issue",
    color: 'red',
  },
  {
    issue: "Charging IC",
    ampRange: "0.1 to 0.2 Amp",
    description: "Reading → Show then charge, Charging IC",
    color: 'blue',
  },
  {
    issue: "Half Shorting",
    ampRange: "Direct Amper Show",
    description: "Means Half shorting on board",
    color: 'purple',
  },
  {
    issue: "Full Shorting",
    ampRange: "Beep Sound",
    description: "All values zero - zero",
    color: 'red',
  },
  {
    issue: "eMMC Programming / Crafting",
    ampRange: "0.40 to 1 Amp",
    description: "Value comes in machine → eMMC programming/Crafting",
    color: 'green',
  },
];

export interface TroubleshootStep {
  title: string;
  titleUrdu: string;
  steps: string[];
}

export const troubleshootSteps: TroubleshootStep[] = [
  {
    title: "What to check first?",
    titleUrdu: "خرابی سب سے پہلے کیا چیک کریں؟",
    steps: [
      "Battery → Connector → Fuse",
      "Main Supply → PMIC Input",
      "Pull-up → Resistor → Track",
      "Coil → Enable → PMIC",
      "LDO Output → Short",
    ],
  },
  {
    title: "If any line has fault?",
    titleUrdu: "اگر کسی لائن میں خرابی ہو تو؟",
    steps: [
      "Power: Main Supply چیک کریں",
      "Clock: Crystal & Supply",
      "Reset: Reset Circuit",
      "RAM: Supply & Clock",
      "UFS/eMMC: Supply & Data",
    ],
  },
];

export const importantNote = {
  title: "اہم بات",
  titleEn: "Important Note",
  text: "کسی لائن پر Voltage نہ ملے تو فوراً PMIC یا سکیمیٹک کے مطابق چیک کریں۔",
  textEn: "If voltage is not found on any line, immediately check PMIC or according to schematic.",
};
