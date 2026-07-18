import { useContext } from 'react';
import { AppContext } from '../context/AppContext';

export const useFinance = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useFinance must be used within an AppProvider');
  }
  return context;
};
export default useFinance;
