import { View } from "react-native";
import { OrderStatus } from "../../utils/interfaces/OrdersStatus";
import AppText from "../Buttons/AppText";
import OrderPlacedImageSmall from "../../assets/OrderPlacedImageSmall.svg";
import OrderAcceptedImageSmall from "../../assets/OrderAcceptedImageSmall.svg";
import OrderConfirmedImageSmall from "../../assets/OrderConfirmedImageSmall.svg";
import OrderReadyImageSmall from "../../assets/OrderReadyImageSmall.svg";
import OrderPickedImageSmall from "../../assets/OrderPickedImageSmall.svg";
import OrderDeliveredImageSmall from "../../assets/OrderDeliveredImageSmall.svg";
const getImageComponent = (imageName) => {
  switch (imageName) {
    case "OrderPlacedImageSmall":
      return <OrderPlacedImageSmall />;
    case "OrderAcceptedImageSmall":
      return <OrderAcceptedImageSmall />;
    case "OrderConfirmedImageSmall":
      return <OrderConfirmedImageSmall />;
    case "OrderReadyImageSmall":
      return <OrderReadyImageSmall />;
    case "OrderPickedImageSmall":
      return <OrderPickedImageSmall />;
    case "OrderDeliveredImageSmall":
      return <OrderDeliveredImageSmall />;
    default:
      return null;
  }
};
import React from "react";

const OneStepTrackImage = ({ LastStatus, step }) => {
  const StepImage = getImageComponent(step.image);

  return (
    <View style={{ justifyContent: "flex-end" }}>
      {StepImage}

      <AppText
        color={LastStatus.status == OrderStatus.DELIVERED ? "#fff" : "#000"}
        style={{ marginTop: 5 }}
        fontSize={7}
        fontWeight={700}
      >
        {step.title}
      </AppText>
    </View>
  );
};

export default OneStepTrackImage;
