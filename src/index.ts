import React from "react";
import { registerRoot } from "remotion";
import { RemotionRoot } from "./Root";
import { DancingPlagueComposition } from "./DancingPlague";

const Root = () =>
  React.createElement(
    React.Fragment,
    null,
    React.createElement(RemotionRoot),
    React.createElement(DancingPlagueComposition)
  );

registerRoot(Root);
