import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { ImageBackground, Text, View } from "react-native";
import Animated, {
  interpolate,
  useAnimatedRef,
  useAnimatedStyle,
  useScrollOffset,
} from "react-native-reanimated";

const IMAGE_HEIGHT = 300;

const Home = () => {
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const scrollOffset = useScrollOffset(scrollRef);

  const imageAnimationStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: interpolate(
            scrollOffset.value,
            [-IMAGE_HEIGHT, 0, IMAGE_HEIGHT],
            [-IMAGE_HEIGHT / 2, 0, -IMAGE_HEIGHT * 0.75]
          ),
        },
      ],
    };
  });

  return (
    <View className="flex-1 bg-[#121212]">
      <Animated.ScrollView ref={scrollRef}>
        <Animated.View className={`h-[300px] `} style={imageAnimationStyle}>
          <ImageBackground
            source={require("@/assets/images/gr63.jpg")}
            className={`w-full h-full`}
          >
            <LinearGradient
              colors={["transparent", "rgba(0, 0, 0, 0.9)"]}
              className="absolute top-0 left-0 right-0 bottom-0"
            />
          </ImageBackground>
        </Animated.View>

        <View className="p-4 h-[500px]">
          <Text className="text-white text-2xl font-bold">Item Title</Text>
          <Text className="text-gray-300 mt-2">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias
            sed, eveniet fugit illum veniam ab cum iusto rem voluptatum fugiat
            quidem doloribus ipsa nam saepe nostrum dolorem modi animi natus.
          </Text>
        </View>
      </Animated.ScrollView>
    </View>
  );
};

export default Home;
