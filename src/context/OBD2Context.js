import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const OBD2Context = createContext();

export const OBD2Provider = ({ children }) => {
  // Connection State
  const [isConnected, setIsConnected] = useState(false);
  const [connectionType, setConnectionType] = useState(null); // 'bluetooth' or 'wifi'
  const [connectedDevice, setConnectedDevice] = useState(null);
  
  // Vehicle Data
  const [liveData, setLiveData] = useState({
    speed: 0,
    rpm: 0,
    temperature: 0,
    fuel: 100,
    voltage: 12.5,
    engineLoad: 0,
    throttlePosition: 0,
    intakeAirTemp: 25,
    tripDistance: 0,
  });
  
  // Diagnostic Data
  const [faultCodes, setFaultCodes] = useState([]);
  const [engineHealth, setEngineHealth] = useState(100);
  const [vehicleHealth, setVehicleHealth] = useState({
    engineHealth: 100,
    batteryStatus: 'Good',
    sensorStatus: 'Good',
    overallHealth: 100,
  });
  
  // Cars Management
  const [cars, setCars] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);
  
  // History
  const [scanHistory, setScanHistory] = useState([]);
  
  // Settings
  const [settings, setSettings] = useState({
    units: 'metric', // metric or imperial
    temperatureUnit: 'C', // C or F
    speedUnit: 'km/h', // km/h or mph
    soundAlerts: true,
    voiceAlerts: false,
    autoConnect: true,
    autoReconnect: true,
  });
  
  // Performance Data
  const [performanceData, setPerformanceData] = useState({
    acceleration0to100: null,
    fuelConsumption: 0,
    drivingScore: 0,
    maxSpeed: 0,
  });
  
  // Load data from storage on mount
  useEffect(() => {
    loadDataFromStorage();
  }, []);
  
  const loadDataFromStorage = async () => {
    try {
      const [carsData, settingsData, historyData] = await Promise.all([
        AsyncStorage.getItem('cars'),
        AsyncStorage.getItem('settings'),
        AsyncStorage.getItem('scanHistory'),
      ]);
      
      if (carsData) setCars(JSON.parse(carsData));
      if (settingsData) setSettings(JSON.parse(settingsData));
      if (historyData) setScanHistory(JSON.parse(historyData));
    } catch (error) {
      console.log('Error loading data:', error);
    }
  };
  
  // Save cars to storage
  const saveCars = async (carsList) => {
    try {
      await AsyncStorage.setItem('cars', JSON.stringify(carsList));
      setCars(carsList);
    } catch (error) {
      console.log('Error saving cars:', error);
    }
  };
  
  // Add a new car
  const addCar = async (carData) => {
    const newCar = {
      id: Date.now().toString(),
      ...carData,
      createdAt: new Date().toISOString(),
      history: [],
    };
    const updatedCars = [...cars, newCar];
    await saveCars(updatedCars);
    return newCar;
  };
  
  // Update car
  const updateCar = async (carId, carData) => {
    const updatedCars = cars.map(car => 
      car.id === carId ? { ...car, ...carData } : car
    );
    await saveCars(updatedCars);
  };
  
  // Delete car
  const deleteCar = async (carId) => {
    const updatedCars = cars.filter(car => car.id !== carId);
    await saveCars(updatedCars);
    if (selectedCar?.id === carId) {
      setSelectedCar(updatedCars[0] || null);
    }
  };
  
  // Save settings
  const saveSettings = async (newSettings) => {
    try {
      await AsyncStorage.setItem('settings', JSON.stringify(newSettings));
      setSettings(newSettings);
    } catch (error) {
      console.log('Error saving settings:', error);
    }
  };
  
  // Add scan to history
  const addScanToHistory = async (scanData) => {
    const newHistory = [{
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      carId: selectedCar?.id,
      ...scanData,
    }, ...scanHistory];
    
    try {
      await AsyncStorage.setItem('scanHistory', JSON.stringify(newHistory));
      setScanHistory(newHistory);
    } catch (error) {
      console.log('Error saving scan history:', error);
    }
  };
  
  // Clear fault codes
  const clearFaultCodes = () => {
    setFaultCodes([]);
  };
  
  const value = {
    // Connection
    isConnected,
    setIsConnected,
    connectionType,
    setConnectionType,
    connectedDevice,
    setConnectedDevice,
    
    // Live Data
    liveData,
    setLiveData,
    
    // Diagnostics
    faultCodes,
    setFaultCodes,
    engineHealth,
    setEngineHealth,
    vehicleHealth,
    setVehicleHealth,
    clearFaultCodes,
    
    // Cars
    cars,
    selectedCar,
    setSelectedCar,
    addCar,
    updateCar,
    deleteCar,
    
    // History
    scanHistory,
    addScanToHistory,
    
    // Settings
    settings,
    saveSettings,
    
    // Performance
    performanceData,
    setPerformanceData,
  };
  
  return (
    <OBD2Context.Provider value={value}>
      {children}
    </OBD2Context.Provider>
  );
};

export const useOBD2 = () => {
  const context = useContext(OBD2Context);
  if (!context) {
    throw new Error('useOBD2 must be used within OBD2Provider');
  }
  return context;
};
