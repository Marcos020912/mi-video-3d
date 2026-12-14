/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";

Config.setRspack(true);
// Software WebGL keeps headless 3D renders working without GPU acceleration.
Config.setChromiumOpenGlRenderer("swangle");
Config.setVideoImageFormat("jpeg");
