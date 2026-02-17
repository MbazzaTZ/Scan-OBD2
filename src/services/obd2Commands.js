// OBD2 Commands Reference

export const OBD2Commands = {
  // System Information
  SHOW_CURRENT_DATA: '01',
  SHOW_FREEZE_FRAME: '02',
  SHOW_STORED_DTCS: '03',
  CLEAR_DTCS: '04',
  TEST_RESULTS: '05',
  SHOW_PENDING_DTCS: '07',
  CONTROL_OPTION_RECORD: '08',
  REQUEST_VEHICLE_INFO: '09',
  PERMANENT_DTCS: '0A',

  // Mode 1 PIDs (Current Data)
  PID_SUPPORT_01_20: '0100',
  ENGINE_RUNTIME: '010F',
  DISTANCE_WITH_MIL_ON: '0121',
  FUEL_RAIL_PRESSURE_PETROL: '0123',
  OXYGEN_SENSOR_B2S1: '0125',
  OXYGEN_SENSOR_B2S2: '0126',
  OIL_TEMP: '0127',
  ENGINE_FUEL_RATE: '012E',

  // Common PIDs
  PIDS: {
    '0104': { name: 'Engine Load', unit: '%' },
    '0105': { name: 'Engine Coolant Temp', unit: '°C' },
    '010C': { name: 'Engine RPM', unit: 'RPM' },
    '010D': { name: 'Vehicle Speed', unit: 'km/h' },
    '0111': { name: 'Throttle Position', unit: '%' },
    '012F': { name: 'Fuel Level', unit: '%' },
    '0142': { name: 'Control Module Voltage', unit: 'V' },
    '010F': { name: 'Intake Air Temp', unit: '°C' },
    '010B': { name: 'Intake Manifold Pressure', unit: 'kPa' },
    '010E': { name: 'Timing Advance', unit: '°' },
  },

  // AT Commands (Attention Commands - ELM327)
  ATZ: 'ATZ',           // Reset
  ATE0: 'ATE0',         // Echo Off
  ATE1: 'ATE1',         // Echo On
  ATL0: 'ATL0',         // Linefeeds Off
  ATL1: 'ATL1',         // Linefeeds On
  ATS0: 'ATS0',         // Spaces Off
  ATS1: 'ATS1',         // Spaces On
  ATH0: 'ATH0',         // Headers Off
  ATH1: 'ATH1',         // Headers On
  ATI: 'ATI',           // Print device ID
  ATDP: 'ATDP',         // Display protocol
  ATSP0: 'ATSP0',       // Auto Select Protocol
  ATSP1: 'ATSP1',       // Protocol 1 (PWM)
  ATSP2: 'ATSP2',       // Protocol 2 (VPW)
  ATSP3: 'ATSP3',       // Protocol 3 (ISO 9141-2)
  ATSP4: 'ATSP4',       // Protocol 4 (ISO 14230-4 KWP)
  ATSP5: 'ATSP5',       // Protocol 5 (ISO 15765-4 CAN 11 bit)
  ATSP6: 'ATSP6',       // Protocol 6 (ISO 15765-4 CAN 29 bit)
};

/**
 * Parse DTC codes with descriptions
 */
export const DTCDatabase = {
  'P0101': {
    code: 'P0101',
    description: 'Mass Air Flow (MAF) Sensor Range/Performance',
    severity: 'warning',
    solution: 'Check MAF sensor, clean if necessary, or replace if faulty',
  },
  'P0102': {
    code: 'P0102',
    description: 'Mass Air Flow (MAF) Sensor Low Input',
    severity: 'warning',
    solution: 'Clean or replace MAF sensor',
  },
  'P0103': {
    code: 'P0103',
    description: 'Mass Air Flow (MAF) Sensor High Input',
    severity: 'warning',
    solution: 'Check for vacuum leaks, clean or replace MAF sensor',
  },
  'P0104': {
    code: 'P0104',
    description: 'Mass Air Flow (MAF) Sensor Intermittent',
    severity: 'normal',
    solution: 'Check MAF sensor connections and wiring',
  },
  'P0110': {
    code: 'P0110',
    description: 'Intake Air Temperature (IAT) Sensor Circuit',
    severity: 'warning',
    solution: 'Check IAT sensor connections and replace if faulty',
  },
  'P0115': {
    code: 'P0115',
    description: 'Engine Coolant Temperature (ECT) Circuit',
    severity: 'warning',
    solution: 'Check ECT sensor connections and replace if necessary',
  },
  'P0120': {
    code: 'P0120',
    description: 'Throttle Position Sensor (TPS) Circuit',
    severity: 'warning',
    solution: 'Adjust TPS, check wiring or replace sensor',
  },
  'P0125': {
    code: 'P0125',
    description: 'Excessive Time to Enter Closed Loop Fuel Control',
    severity: 'warning',
    solution: 'Check thermostat, fuel pressure, and ignition timing',
  },
  'P0128': {
    code: 'P0128',
    description: 'Coolant Thermostat (Coolant Temp Malfunction)',
    severity: 'critical',
    solution: 'Replace thermostat',
  },
  'P0130': {
    code: 'P0130',
    description: 'O2 Sensor Circuit (Bank 1)',
    severity: 'warning',
    solution: 'Check O2 sensor wiring and replace sensor if faulty',
  },
  'P0133': {
    code: 'P0133',
    description: 'O2 Sensor Circuit Slow Response',
    severity: 'warning',
    solution: 'Replace O2 sensor or check exhaust system',
  },
  'P0135': {
    code: 'P0135',
    description: 'O2 Sensor Heater Circuit',
    severity: 'warning',
    solution: 'Check heater circuit or replace O2 sensor',
  },
  'P0171': {
    code: 'P0171',
    description: 'System Too Lean (Bank 1)',
    severity: 'warning',
    solution: 'Check fuel injectors, fuel pressure, oxygen sensors, and vacuum leaks',
  },
  'P0172': {
    code: 'P0172',
    description: 'System Too Rich (Bank 1)',
    severity: 'warning',
    solution: 'Check oxygen sensors, fuel pressure, and injector operation',
  },
  'P0200': {
    code: 'P0200',
    description: 'Fuel Injector Circuit',
    severity: 'critical',
    solution: 'Check injector wiring and replace faulty injector',
  },
  'P0300': {
    code: 'P0300',
    description: 'Random/Multiple Cylinder Misfire',
    severity: 'critical',
    solution: 'Check spark plugs, ignition coils, fuel injectors, and fuel pressure',
  },
  'P0301': {
    code: 'P0301',
    description: 'Cylinder 1 Misfire',
    severity: 'critical',
    solution: 'Check spark plug, ignition coil, fuel injector for cylinder 1',
  },
  'P0302': {
    code: 'P0302',
    description: 'Cylinder 2 Misfire',
    severity: 'critical',
    solution: 'Check spark plug, ignition coil, fuel injector for cylinder 2',
  },
  'P0303': {
    code: 'P0303',
    description: 'Cylinder 3 Misfire',
    severity: 'critical',
    solution: 'Check spark plug, ignition coil, fuel injector for cylinder 3',
  },
  'P0304': {
    code: 'P0304',
    description: 'Cylinder 4 Misfire',
    severity: 'critical',
    solution: 'Check spark plug, ignition coil, fuel injector for cylinder 4',
  },
  'P0305': {
    code: 'P0305',
    description: 'Cylinder 5 Misfire',
    severity: 'critical',
    solution: 'Check spark plug, ignition coil, fuel injector for cylinder 5',
  },
  'P0306': {
    code: 'P0306',
    description: 'Cylinder 6 Misfire',
    severity: 'critical',
    solution: 'Check spark plug, ignition coil, fuel injector for cylinder 6',
  },
  'P0400': {
    code: 'P0400',
    description: 'EGR System',
    severity: 'warning',
    solution: 'Check EGR valve, solenoid, or pipes',
  },
  'P0420': {
    code: 'P0420',
    description: 'Catalyst System Efficiency Below Threshold',
    severity: 'warning',
    solution: 'Check catalytic converter or oxygen sensors',
  },
  'P0500': {
    code: 'P0500',
    description: 'Vehicle Speed Sensor',
    severity: 'warning',
    solution: 'Check speed sensor connections and replace if faulty',
  },
  'P0600': {
    code: 'P0600',
    description: 'CAN Bus Communication Error',
    severity: 'critical',
    solution: 'Check CAN bus wiring and connections',
  },
};

export default {
  OBD2Commands,
  DTCDatabase,
};
