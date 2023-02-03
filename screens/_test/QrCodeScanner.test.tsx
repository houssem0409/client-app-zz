import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { BarCodeScanner } from 'expo-barcode-scanner';
import { QrCodeScanner } from '../QrCodeScanner';

jest.mock('expo-barcode-scanner', () => ({
  requestPermissionsAsync: jest.fn().mockResolvedValue({ status: 'granted' }),
}));

describe('QrCodeScanner', () => {


  it('should show the text "Requesting for Camera Permission" if hasPermission is null', () => {
    const { getByText } = render(<QrCodeScanner />);
    expect(getByText('Requesting for Camera Permission')).toBeDefined();
  });


})