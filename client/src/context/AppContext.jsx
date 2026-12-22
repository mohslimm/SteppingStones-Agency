import React, { createContext, useState, useEffect } from 'react';
import api from '../api';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
 const [user, setUser] = useState(null);
 const [nicheData, setNicheData] = useState(null);
 const [loading, setLoading] = useState(true);

 useEffect(() => {
 const fetchInitialData = async () => {
 try {
 // Mocking an API call for niche content / auth setup
 // const data = await api.get('/init');
 // setNicheData(data.nicheContent);
 // setUser(data.user);
 
 // Simulating loading
 setTimeout(() => setLoading(false), 500);
 } catch (error) {
 console.error("Failed to fetch initial context data", error);
 setLoading(false);
 }
 };
 
 fetchInitialData();
 }, []);

 return (
 <AppContext.Provider value={{ user, setUser, nicheData, loading }}>
 {children}
 </AppContext.Provider>
 );
};


