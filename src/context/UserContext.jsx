import React, { createContext, useState, useContext, useCallback } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [userData, setUserData] = useState({
    basicInfo: null,
    consultationHistory: [],
    healthPlan: null,
    recommendedHospitals: [],
  });

  const updateBasicInfo = useCallback((info) => {
    setUserData(prev => ({
      ...prev,
      basicInfo: { ...prev.basicInfo, ...info }
    }));
  }, []);

  const addConsultationMessage = useCallback((message) => {
    setUserData(prev => ({
      ...prev,
      consultationHistory: [...prev.consultationHistory, message]
    }));
  }, []);

  const clearConsultationHistory = useCallback(() => {
    setUserData(prev => ({
      ...prev,
      consultationHistory: []
    }));
  }, []);

  const setHealthPlan = useCallback((plan) => {
    setUserData(prev => ({
      ...prev,
      healthPlan: plan
    }));
  }, []);

  const setRecommendedHospitals = useCallback((hospitals) => {
    setUserData(prev => ({
      ...prev,
      recommendedHospitals: hospitals
    }));
  }, []);

  const resetAll = useCallback(() => {
    setUserData({
      basicInfo: null,
      consultationHistory: [],
      healthPlan: null,
      recommendedHospitals: [],
    });
  }, []);

  return (
    <UserContext.Provider value={{
      userData,
      updateBasicInfo,
      addConsultationMessage,
      clearConsultationHistory,
      setHealthPlan,
      setRecommendedHospitals,
      resetAll,
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
