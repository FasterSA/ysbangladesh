// Any unknown URL (e.g. when the web build is opened from a file) starts at the splash screen.
import { Redirect } from "expo-router";

export default function NotFound() {
  return <Redirect href="/" />;
}
