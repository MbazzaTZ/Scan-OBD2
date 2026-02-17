import { TcpSocket } from 'react-native-tcp-socket';

class WiFiOBD2Service {
  constructor() {
    this.socket = null;
    this.isConnecting = false;
    this.host = null;
    this.port = null;
  }

  /**
   * Connect to WiFi OBD2 adapter
   */
  async connect(host, port = 35000) {
    if (this.isConnecting) {
      throw new Error('Connection already in progress');
    }

    try {
      this.isConnecting = true;

      return new Promise((resolve, reject) => {
        this.socket = TcpSocket.createConnection({
          port: port,
          host: host,
          timeout: 10000,
        }, () => {
          this.host = host;
          this.port = port;
          console.log('WiFi OBD2 Connected');
          resolve(true);
        });

        this.socket.on('error', (error) => {
          console.error('Socket error:', error);
          this.socket = null;
          reject(error);
        });

        this.socket.on('close', () => {
          console.log('Socket closed');
          this.socket = null;
        });
      });
    } catch (error) {
      console.error('WiFi connection error:', error);
      throw error;
    } finally {
      this.isConnecting = false;
    }
  }

  /**
   * Disconnect from WiFi OBD2 adapter
   */
  async disconnect() {
    try {
      if (this.socket) {
        this.socket.destroy();
        this.socket = null;
      }
      this.host = null;
      this.port = null;
    } catch (error) {
      console.error('Disconnect error:', error);
    }
  }

  /**
   * Send command to OBD2 device
   */
  async sendCommand(command) {
    return new Promise((resolve, reject) => {
      try {
        if (!this.socket) {
          reject(new Error('Socket not connected'));
          return;
        }

        const fullCommand = `${command}\r`;

        this.socket.write(fullCommand);

        const timeout = setTimeout(() => {
          reject(new Error('Response timeout'));
        }, 5000);

        const onData = (data) => {
          clearTimeout(timeout);
          this.socket.removeListener('data', onData);
          resolve(data.toString('utf-8'));
        };

        this.socket.on('data', onData);
      } catch (error) {
        reject(error);
      }
    });
  }

  /**
   * Initialize OBD2 connection
   */
  async initializeOBD2() {
    try {
      await this.sendCommand('ATZ');
      await this.sendCommand('ATSP0');
      await this.sendCommand('ATH0');
      await this.sendCommand('ATS0');
      await this.sendCommand('ATE0');
      return true;
    } catch (error) {
      console.error('OBD2 initialization error:', error);
      throw error;
    }
  }

  /**
   * Get live data from OBD2 device
   */
  async getLiveData() {
    try {
      const data = {};

      data.speed = await this.getPIDValue('010D');
      data.rpm = await this.getPIDValue('010C');
      data.temperature = await this.getPIDValue('0105');
      data.fuel = await this.getPIDValue('012F');
      data.voltage = await this.getPIDValue('0142');
      data.engineLoad = await this.getPIDValue('0104');
      data.throttlePosition = await this.getPIDValue('0111');
      data.intakeAirTemp = await this.getPIDValue('010F');

      return data;
    } catch (error) {
      console.error('Error getting live data:', error);
      throw error;
    }
  }

  /**
   * Get single PID value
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
   * Parse PID response (same as Bluetooth service)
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
        case '010C':
          return ((byte1 * 256) + byte2) / 4;
        case '010D':
          return byte1;
        case '0105':
          return byte1 - 40;
        case '012F':
          return (byte1 / 255) * 100;
        case '0142':
          return ((byte1 * 256) + byte2) / 1000;
        case '0104':
          return (byte1 / 255) * 100;
        case '0111':
          return (byte1 / 255) * 100;
        case '010F':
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
   * Parse fault codes
   */
  parseFaultCodes(response) {
    try {
      const codes = [];
      const cleaned = response.replace(/\s/g, '').toUpperCase();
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
      'P0300': 'Random Misfire',
      'P0301': 'Cylinder 1 Misfire',
      'P0302': 'Cylinder 2 Misfire',
      'P0303': 'Cylinder 3 Misfire',
      'P0304': 'Cylinder 4 Misfire',
      'P0400': 'EGR System',
      'P0420': 'Catalyst System Efficiency Below Threshold',
      'P0500': 'Vehicle Speed Sensor',
      'P0600': 'CAN Bus Communication Error',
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
    return 'warning';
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
  isConnected() {
    return this.socket !== null;
  }
}

export default new WiFiOBD2Service();
