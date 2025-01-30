import * as Location from "expo-location";
import { useEffect, useRef, useState } from "react";
import { AppState, AppStateStatus } from "react-native";
import { useDispatch } from "react-redux";
import { checkLocationServices } from ".";

const useLocationWatcher = () => {
  const locationSubscription = useRef<Location.LocationSubscription | null>(null);
  const lastDispatchedLocation = useRef<{ latitude: number; longitude: number } | null>(null);
  const appState = useRef(AppState.currentState);
  const [isAppActive, setIsAppActive] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    const handleAppStateChange = (nextAppState: AppStateStatus) => {
      const isActive = nextAppState === "active";
      setIsAppActive(isActive);

      if (!isActive && locationSubscription.current) {
        // Stop location updates when the app is inactive
        locationSubscription.current.remove();
        locationSubscription.current = null;
      }
    };

    // Add listener for app state changes
    const subscription = AppState.addEventListener("change", handleAppStateChange);

    // Cleanup the subscription on unmount
    return () => {
      subscription.remove();
    };
  }, []);

  useEffect(() => {
    const startWatchingLocation = async () => {
      
      try {
        // Check and request location permissions
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
          alert("Location permission is required to fetch your address.");
          await checkLocationServices();
          return;
        }

        // Start watching the location
        locationSubscription.current = await Location.watchPositionAsync(
          {
            accuracy: Location.Accuracy.High,
            timeInterval: 5000, // Update interval (ms)
            distanceInterval: 10, // Update distance (meters)
          },
          async (location) => {
            const { latitude, longitude } = location.coords;

            // Avoid redundant dispatches for minor location changes
            if (
              lastDispatchedLocation.current &&
              Math.abs(lastDispatchedLocation.current.latitude - latitude) < 0.0001 &&
              Math.abs(lastDispatchedLocation.current.longitude - longitude) < 0.0001
            ) {
              return;
            }

            // Get the address using reverse geocoding
            try {
              const [address] = await Location.reverseGeocodeAsync({ latitude, longitude });
              const completeAddress = [
                address?.name,
                address?.street,
                address?.city,
                address?.region,
                address?.country,
              ]
                .filter(Boolean)
                .join(", ");


              // Dispatch the location to Redux
              dispatch({
                type: "locationSlice/setLocation",
                payload: {
                  latitude,
                  longtitude : longitude,
                  name: completeAddress,
                },
              });

              // Update the last dispatched location
              lastDispatchedLocation.current = { latitude, longitude };
            } catch (reverseGeocodeError) {
              console.error("Reverse geocoding error:", reverseGeocodeError.message);
            }
          }
        );
      } catch (error) {
        console.error("Error starting location watcher:", error.message);
      }
    };

    if (isAppActive) {
      startWatchingLocation();
    }

    // Cleanup when app becomes inactive or component unmounts
    return () => {
      if (locationSubscription.current) {
        locationSubscription.current.remove();
        locationSubscription.current = null;
      }
    };
  }, [ dispatch ]); // React only when app state or dispatch changes
};

export default useLocationWatcher;
