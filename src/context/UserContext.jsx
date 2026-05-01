import React, { createContext, useState, useContext } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [userData, setUserData] = useState({
    basicInfo: null,
    consultationHistory: [],
    healthPlan: null,
    recommendedHospitals: [],
  });

  const updateBasicInfo = (info) => {
    setUserData(prev => ({
      ...prev,
      basicInfo: { ...prev.basicInfo, ...info }
    }));
  };

  const addConsultationMessage = (message) => {
    setUserData(prev => ({
      ...prev,
      consultationHistory: [...prev.consultationHistory, message]
    }));
  };

  const clearConsultationHistory = () => {
    setUserData(prev => ({
      ...prev,
      consultationHistory: []
    }));
  };

  const setHealthPlan = (plan) => {
    setUserData(prev => ({
      ...prev,
      healthPlan: plan
    }));
  };

  const setRecommendedHospitals = (hospitals) => {
    setUserData(prev => ({
      ...prev,
      recommendedHospitals: hospitals
    }));
  };

  const resetAll = () => {
    setUserData({
      basicInfo: null,
      consultationHistory: [],
      healthPlan: null,
      recommendedHospitals: [],
    });
  };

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
