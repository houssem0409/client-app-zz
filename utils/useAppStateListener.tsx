import { useEffect } from 'react';
import { AppState } from 'react-native';

const useAppStateListener = (onAppStateChange, isBackground) => {
  
  useEffect(() => {
    const handleAppStateChange = (nextAppState) => {
      if (!isBackground) return; // If isBackground is false, do nothing

      if (onAppStateChange) {
        onAppStateChange(nextAppState);
      }
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);

    return () => {
      subscription.remove();
    };
  }, [onAppStateChange, isBackground]);
};

export default useAppStateListener;
