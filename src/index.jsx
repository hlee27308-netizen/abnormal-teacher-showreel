import React, { useLayoutEffect, useRef } from "react";
import {
  AbsoluteFill,
  Audio,
  Composition,
  registerRoot,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { drawFrame } from "./scenes";

function Showreel() {
  const frame = useCurrentFrame();
  const canvas = useRef(null);
  useLayoutEffect(() => {
    drawFrame(canvas.current.getContext("2d"), frame / 60);
  }, [frame]);
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <canvas ref={canvas} width={1920} height={1080} />
      <Audio src={staticFile("score.wav")} />
    </AbsoluteFill>
  );
}

const Root = () => (
  <Composition
    id="Showreel"
    component={Showreel}
    width={1920}
    height={1080}
    durationInFrames={950}
    fps={60}
  />
);
registerRoot(Root);
