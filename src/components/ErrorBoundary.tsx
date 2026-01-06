import React from "react";
import { View, Text, StyleSheet } from "react-native";

type Props = {
  children: React.ReactNode;
};

type State = {
  hasError: boolean;
  error?: any;
};

export default class ErrorBoundary extends React.Component<Props, State> { // Error boundary component to catch runtime errors
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: any) { // Update state so the next render shows the fallback UI.
    return { hasError: true, error };
  }

  componentDidCatch(error: any, info: any) { // Can also log the error to an error reporting service
    console.log(" ERROR CAUGHT BY BOUNDARY:", error);
    console.log(" COMPONENT STACK:", info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.container}>
          <Text style={styles.title}>Something went wrong</Text>
          <Text style={styles.text}>Restart the app to continue.</Text>
        </View>
      );
    }

    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    color: "#fff",
    fontSize: 20,
    marginBottom: 8,
  },
  text: {
    color: "#aaa",
  },
});
