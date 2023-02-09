import { NavigationContext } from '@react-navigation/native';
import React, {useEffect, useState} from 'react';
import {SafeAreaView, Text, StyleSheet , Button} from 'react-native';

import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import { verifCode } from '../services/User.service';
import saveToSecureStorage from '../utils/secure-storage/saveToSecureStorage';

const styles = StyleSheet.create({
  root: {flex: 1, padding: 20},
  codeFieldRoot: {marginTop: 20},
  cell: {
    width: 45,
    height: 60,
    lineHeight: 38,
    fontSize: 24,
    borderWidth: 2,
    borderRadius : 5,
    borderColor: '#00000030',
    textAlign: 'center',
    justifyContent : "center",
    textAlignVertical : "center"

    
  },
  focusCell: {
    textAlign : "center",
    borderColor: '#000',
    textAlignVertical : "center"
  },
});

const CELL_COUNT = 6;

const ConfirmCode = ({phoneNumber} : any) => {
  const [value, setValue] = useState('');
  const ref = useBlurOnFulfill({value, cellCount: CELL_COUNT});
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });
  const navigation: any = React.useContext(NavigationContext);


console.log(typeof phoneNumber)
 

  useEffect(() => {
    const confirmedCode = () => {
      if(value.length > 5){
        verifCode({"otp" : value , "phoneNumber" : phoneNumber}).then((response) => {
          console.log("res",response)
          if(response.status == 200){
           console.log(response) 
           console.log("acount status =>>>>>>>>>",response.content.AccountStatus)
            saveToSecureStorage("phoneNumber", phoneNumber);
            saveToSecureStorage("publicKey", response.content.publicKey);
            saveToSecureStorage("privateKey", response.content.privateKey);
            saveToSecureStorage("token", response.content.token);
            saveToSecureStorage("accountStatus", response.content.AccountStatus);

            navigation.navigate("Autorisation")
          }else{
            console.log("confirm code error",response.message)
          }
        })
      }

      
    }
    confirmedCode()
    

  } , [value])
  
  return (
    <SafeAreaView testID='ConfirmCode-test-id' style={styles.root}>
     
      <CodeField
        ref={ref}
        {...props}
        // Use `caretHidden={false}` when users can't paste a text value, because context menu doesn't appear
        // caretHidden={false}
        value={value}
        onChangeText={setValue}
        cellCount={CELL_COUNT}
        rootStyle={styles.codeFieldRoot}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        renderCell={({index, symbol, isFocused}) => (
          <Text
            key={index}
            style={[styles.cell, isFocused && styles.focusCell]}
            onLayout={getCellOnLayoutHandler(index)}>
            {symbol || (isFocused ? <Cursor /> : null)}
          </Text>
        )}
      
      />
    </SafeAreaView>
  );
};

export default ConfirmCode;