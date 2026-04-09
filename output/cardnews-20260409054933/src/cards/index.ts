import {Card01} from "./Card01";
import {Card02} from "./Card02";

export type CardComponentProps = {
  durationInFrames: number;
};

export const CARD_COMPONENTS = [
  Card01,
  Card02,
];

export const CARD_ASSETS = [
  "card-01.png",
  "card-02.png",
];
