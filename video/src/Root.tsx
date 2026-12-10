import React from "react";
import { Composition, } from "remotion";
import { Story } from "./Story";
import { FPS, TOTAL } from "./timeline";

export const Root: React.FC = () => (
  <>
    {/* Desktop and LinkedIn: 16:9 */}
    <Composition id="Story" component={Story} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} defaultProps={{ music: true }} />
    {/* Phones and LinkedIn feed: 4:5 */}
    <Composition id="StoryMobile" component={Story} durationInFrames={TOTAL} fps={FPS} width={1080} height={1350} defaultProps={{ music: true }} />
  </>
);
