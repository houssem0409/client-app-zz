type ButtonProps = {
  title: string;
  onPress: () => void;
  color?: string;
  style?: any;
  textColor?: string;
};

type TwoButtonsProps = {
  leftButton: ButtonProps;
  rightButton: ButtonProps;
};

type OneButtonProps = {
  title: string;
  onPress?: () => void;
  color?: string;
  style?: any;
  width?: string;
  textColor?: string;
};

export type PopUpButtonPropsType = {
  twoButtons?: TwoButtonsProps;
  oneButton?: OneButtonProps;
};
