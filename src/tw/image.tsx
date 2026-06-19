import { Image as ExpoImage } from "expo-image";
import { cssInterop } from "nativewind";
import type React from "react";

cssInterop(ExpoImage, {
  className: {
    target: "style",
    nativeStyleToProp: {
      objectFit: "contentFit",
    },
  },
});

export const Image = ExpoImage;
export type ImageProps = React.ComponentProps<typeof Image>;
