import type { NativeStackScreenProps } from "@react-navigation/native-stack";

// export type RootStackParamList = {
//   Home: undefined;
//   Details: { id: string };
//   Login: undefined;
//   Register: undefined;
// };
export type RootStackParamList = {
  Home: undefined;
  Details: { reportId: string; name: string }; 
  Login: undefined;
  Register: undefined;
};

export type HomeScreenProps = NativeStackScreenProps<RootStackParamList, "Home">;
export type DetailsScreenProps = NativeStackScreenProps<RootStackParamList, "Details">;
export type LoginScreenProps = NativeStackScreenProps<RootStackParamList, "Login">;
export type RegisterScreenProps = NativeStackScreenProps<RootStackParamList, "Register">;