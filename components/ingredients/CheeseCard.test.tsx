import React from 'react';
import { render, fireEvent, cleanup } from '@testing-library/react-native';
import CheeseCard from './CheeseCard';

afterEach(cleanup);

describe('CheeseCard component', () => {
  it('renders correctly', () => {
    const props = {
      name: 'Gruyère',
      price: 20
    };

    const { getByTestId, queryByTestId } = render(<CheeseCard props={props} />);

    expect(getByTestId('container')).toBeTruthy();
    expect(getByTestId('cheese-name').children[0]).toBe(props.name);
    expect(getByTestId('cheese-price').children[0]).toBe(`${props.price}`);
  });

  it('shows the quantity when clicked', () => {
    const props = {
      name: 'Gruyère',
      price: 20
    };

    const { getByTestId, queryByTestId } = render(<CheeseCard props={props} clickedCheese={props} />);

    expect(getByTestId('myQuantity').children[0]).toBe('1');
    expect(getByTestId('minusButton-test-id')).toBeTruthy();
    expect(getByTestId('plusButton-test-id')).toBeTruthy();
  });

  it('updates the quantity when plus button is pressed', () => {
    const props = {
      name: 'Gruyère',
      price: 20
    };

    const { getByTestId } = render(<CheeseCard props={props} clickedCheese={props} />);

    fireEvent.press(getByTestId('plusButton-test-id'));

    expect(getByTestId('myQuantity').children[0]).toBe('2');
  });

  it('updates the quantity when minus button is pressed', () => {
    const props = {
      name: 'Gruyère',
      price: 20
    };

    const { getByTestId } = render(<CheeseCard props={props} clickedCheese={props} />);

    fireEvent.press(getByTestId('minusButton-test-id'));

    expect(getByTestId('myQuantity').children[0]).toBe('0');
  });
});