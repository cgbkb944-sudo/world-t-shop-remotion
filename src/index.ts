import React from "react";
import { registerRoot } from "remotion";
import { RemotionRoot } from "./Root";
import { DancingPlagueComposition } from "./DancingPlague";

const Root = () => (
  <>
    <RemotionRoot />
    <DancingPlagueComposition />
  </>
);

registerRoot(Root);
