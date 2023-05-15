import React from 'react';
import { ScrollView, View, TouchableOpacity, Text } from 'react-native';
import { useScrollToTop } from '@react-navigation/native';
import { ScrollView as GestureScrollView } from 'react-native-gesture-handler';

const BoxList = () => {
    const scrollViewRef = React.useRef(null);
    const onPressBox = (index) => {
      scrollViewRef.current.scrollTo({ x: index * boxWidth, animated: true });
    };
  
    const boxWidth = 100; // Adjust this value according to your box size
    const numBoxes = 10; // Adjust this value based on your box count
  
    return (
      <View style={{ flex: 1 }}>
        <GestureScrollView
          ref={scrollViewRef}
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          <View style={{ flexDirection: 'row' }}>
            {[...Array(numBoxes)].map((_, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => onPressBox(index)}
                style={{ width: boxWidth, height: 100, backgroundColor: 'blue', margin: 5 }}
              >
                <Text style={{ color: 'white' }}>{`Box ${index + 1}`}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </GestureScrollView>
      </View>
    );
  };
  export default BoxList
  