import RNBluetoothClassic from 'react-native-bluetooth-classic';
import { OBD2Commands } from './obd2Commands';

class BluetoothService {
  constructor() {
    this.device = null;
    this.isConnecting = false;
    this.onDataReceived = null;
    this.onConnectionLost = null;
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
  }

  /**
   * Get list of paired Bluetooth devices
   */
  async getPairedDevices() {
    try {
      const isEnabled = await RNBluetoothClassic.isBluetoothEnabled();
      if (!isEnabled) {
        throw new Error('Bluetooth is not enabled');
      }

      const devices = await RNBluetoothClassic.getBondedDevices();
      
      // Filter for OBD2 devices (usually ELM327 or similar)
      const obd2Devices = devices.filter(device => 
        device.name && (
          device.name.toUpperCase().includes('ELM') ||
          device.name.toUpperCase().includes('OBD') ||
          device.name.toUpperCase().includes('VGATE')
        )
      );
      
      return obd2Devices.length > 0 ? obd2Devices : devices;
    } catch (error) {
      console.error('Error getting paired devices:', error);
      throw error;
    }
  }

  /**
   * Connect to OBD2 device via Bluetooth
   */
  async connect(device) {
    if (this.isConnecting) {
      throw new Error('Connection already in progress');
    }

    try {
      this.isConnecting = true;
      
      if (this.device) {
        await this.disconnect();
      }

      // Connect to device
      await RNBluetoothClassic.connectToDevice(device.address);
      this.device = device;
      this.reconnectAttempts = 0;
      
      // Initialize OBD2 connection
      await this.initializeOBD2();
      
      return true;
    } catch (error) {
      console.error('Bluetooth connection error:', error);
      this.device = null;
      throw error;
    } finally {
      this.isConnecting = false;
    }
  }

  /**
   * Disconnect from device
   */
  async disconnect() {
    try {
      if (this.device) {
        await RNBluetoothClassic.disconnectFromDevice();
        this.device = null;
      }
    } catch (error) {
      console.error('Disconnect error:', error);
    }
  }

  /**
   * Initialize OBD2 connection
   */
  async initializeOBD2() {
    try {
      // Reset device
      await this.sendCommand('ATZ');
      
      // Set protocol to auto-detect
      await this.sendCommand('ATSP0');
      
      // Turn off headers
      await this.sendCommand('ATH0');
      
      // Turn off spaces
      await this.sendCommand('ATS0');
      
      // Set echo off
      await this.sendCommand('ATE0');
      
      // Read VIN (Vehicle Identification Number)
      const vin = await this.sendCommand('0902');
      
      return true;
    } catch (error) {
      console.error('OBD2 initialization error:', error);
      throw error;
    }
  }

  /**
   * Send command to OBD2 device
   */
  async sendCommand(command) {
    try {
      if (!this.device) {
        throw new Error('Device not connected');
      }

      const fullCommand = `${command}\r`;
      await RNBluetoothClassic.writeToDevice(fullCommand);
      
      // Wait for response
      return await this.readResponse();
    } catch (error) {
      console.error('Command error:', error);
      throw error;
    }
  }

  /**
   * Read response from device
   */
  async readResponse() {
    try {
      return new Promise((resolve, reject) => {
        const timeout = setTimeout(() => {
          reject(new Error('Response timeout'));
        }, 5000);

        RNBluetoothClassic.readFromDevice()
          .then(data => {
            clearTimeout(timeout);
            resolve(data);
          })
          .catch(error => {
            clearTimeout(timeout);
            reject(error);
          });
      });
    } catch (error) {
      console.error('Read response error:', error);
      throw error;
    }
  }

  /**
   * Get real-time OBD2 data
   */
  async getLiveData() {
    try {
      const data = {};

      // Get Speed (PID 0x0D)
      data.speed = await this.getPIDValue('010D');
      
      // Get RPM (PID 0x0C)
      data.rpm = await this.getPIDValue('010C');
      
      // Get Engine Temperature (PID 0x05)
      data.temperature = await this.getPIDValue('0105');
      
      // Get Fuel Level (PID 0x2F)
      data.fuel = await this.getPIDValue('012F');
      
      // Get Voltage (PID 0x42)
      data.voltage = await this.getPIDValue('0142');
      
      // Get Engine Load (PID 0x04)
      data.engineLoad = await this.getPIDValue('0104');
      
      // Get Throttle Position (PID 0x11)
      data.throttlePosition = await this.getPIDValue('0111');
      
      // Get Intake Air Temperature (PID 0x0F)
      data.intakeAirTemp = await this.getPIDValue('010F');

      return data;
    } catch (error) {
      console.error('Error getting live data:', error);
      throw error;
    }
  }

  /**
   * Get PID value from OBD2 device
   */
  async getPIDValue(pid) {
    try {
      const response = await this.sendCommand(pid);
      return this.parsePIDResponse(pid, response);
    } catch (error) {
      console.error(`Error getting PID ${pid}:`, error);
      return 0;
    }
  }

  /**
   * Parse PID response
   */
  parsePIDResponse(pid, response) {
    try {
      const cleaned = response.replace(/\s/g, '').toUpperCase();
      
      if (!cleaned.includes(pid.substring(2))) {
        return 0;
      }

      const dataStart = cleaned.indexOf(pid.substring(2)) + pid.substring(2).length;
      const data = cleaned.substring(dataStart).substring(0, 4);

      if (data.length < 4) {
        return 0;
      }

      const byte1 = parseInt(data.substring(0, 2), 16);
      const byte2 = parseInt(data.substring(2, 4), 16);

      switch (pid) {
        case '010C': // RPM
          return ((byte1 * 256) + byte2) / 4;
        case '010D': // Speed
          return byte1;
        case '0105': // Temperature
          return byte1 - 40;
        case '012F': // Fuel Level
          return (byte1 / 255) * 100;
        case '0142': // Voltage
          return ((byte1 * 256) + byte2) / 1000;
        case '0104': // Engine Load
          return (byte1 / 255) * 100;
        case '0111': // Throttle Position
          return (byte1 / 255) * 100;
        case '010F': // Intake Air Temp
          return byte1 - 40;
        default:
          return byte1;
      }
    } catch (error) {
      console.error('Error parsing PID response:', error);
      return 0;
    }
  }

  /**
   * Read fault codes
   */
  async readFaultCodes() {
    try {
      const response = await this.sendCommand('0101');
      return this.parseFaultCodes(response);
    } catch (error) {
      console.error('Error reading fault codes:', error);
      return [];
    }
  }

  /**
   * Parse fault codes from response
   */
  parseFaultCodes(response) {
    try {
      const codes = [];
      const cleaned = response.replace(/\s/g, '').toUpperCase();

      // Extract DTC codes from response
      const dtcPattern = /[PBC]\d{4}/g;
      const matches = cleaned.match(dtcPattern);

      if (matches) {
        matches.forEach(code => {
          codes.push({
            code: code,
            description: this.getDTCDescription(code),
            severity: this.getDTCSeverity(code),
          });
        });
      }

      return codes;
    } catch (error) {
      console.error('Error parsing fault codes:', error);
      return [];
    }
  }

  /**
   * Get DTC description
   */
  getDTCDescription(code) {
    const descriptions = {
      'P0101': 'Mass Air Flow (MAF) Sensor Range/Performance',
      'P0102': 'Mass Air Flow (MAF) Sensor Low Input',
      'P0103': 'Mass Air Flow (MAF) Sensor High Input',
      'P0104': 'Mass Air Flow (MAF) Sensor Intermittent',
      'P0105': 'Manifold Absolute Pressure/Barometric Pressure Circuit',
      'P0106': 'Manifold Absolute Pressure/Barometric Pressure Circuit Range',
      'P0107': 'Manifold Absolute Pressure/Barometric Pressure Circuit Low',
      'P0108': 'Manifold Absolute Pressure/Barometric Pressure Circuit High',
      'P0110': 'Intake Air Temperature Sensor Circuit',
      'P0111': 'Intake Air Temperature Sensor Circuit Range',
      'P0112': 'Intake Air Temperature Sensor Circuit Low',
      'P0113': 'Intake Air Temperature Sensor Circuit High',
      'P0114': 'Intake Air Temperature Sensor Circuit Intermittent',
      'P0115': 'Engine Coolant Temperature Circuit',
      'P0116': 'Engine Coolant Temperature Circuit Range',
      'P0117': 'Engine Coolant Temperature Circuit Low',
      'P0118': 'Engine Coolant Temperature Circuit High',
      'P0119': 'Engine Coolant Temperature Circuit Intermittent',
      'P0120': 'Throttle Position Sensor Circuit',
      'P0125': 'Excessive Time to Enter Closed Loop Fuel Control',
      'P0128': 'Coolant Thermostat Malfunction',
      'P0130': 'O2 Sensor Circuit',
      'P0131': 'O2 Sensor Circuit Low Voltage',
      'P0132': 'O2 Sensor Circuit High Voltage',
      'P0133': 'O2 Sensor Circuit Slow Response',
      'P0134': 'O2 Sensor Circuit No Activity',
      'P0135': 'O2 Sensor Heater Circuit',
      'P0200': 'Injector Circuit',
      'P0300': 'Random Misfire',
      'P0301': 'Cylinder 1 Misfire',
      'P0302': 'Cylinder 2 Misfire',
      'P0303': 'Cylinder 3 Misfire',
      'P0304': 'Cylinder 4 Misfire',
      'P0305': 'Cylinder 5 Misfire',
      'P0306': 'Cylinder 6 Misfire',
      'P0400': 'EGR System',
      'P0420': 'Catalyst System Efficiency Below Threshold',
      'P0500': 'Vehicle Speed Sensor',
      'P0600': 'CAN Bus Communication Error',
      'C0100': 'ABS Wheel Speed Sensor Circuit',
    };

    return descriptions[code] || 'Unknown Code';
  }

  /**
   * Get DTC severity
   */
  getDTCSeverity(code) {
    if (code.startsWith('C') || code.startsWith('B')) {
      return 'warning';
    }
    if (code[1] === '0' && parseInt(code[2]) <= 1) {
      return 'critical';
    }
    if (code[1] === '0' && parseInt(code[2]) <= 3) {
      return 'warning';
    }
    return 'normal';
  }

  /**
   * Clear fault codes
   */
  async clearFaultCodes() {
    try {
      await this.sendCommand('04');
      return true;
    } catch (error) {
      console.error('Error clearing fault codes:', error);
      return false;
    }
  }

  /**
   * Is connected
   */
  isConnectedToDevice() {
    return this.device !== null;
  }

  /**
   * Auto-reconnect
   */
  async tryReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts && this.device) {
      this.reconnectAttempts++;
      try {
        await this.connect(this.device);
        return true;
      } catch (error) {
        console.error('Reconnect attempt failed:', error);
        return false;
      }
    }
    return false;
  }
}

export default new BluetoothService();
