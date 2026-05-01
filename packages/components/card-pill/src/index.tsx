import React from "react";
import type { CardPillProps } from "./types";
import { cardPillClass } from "./styles";

const CardPill: React.FC<CardPillProps> = ({ children, tone = "purple" }) => {
  return <div className={cardPillClass({ tone })}>{children}</div>;
};

export type { CardPillProps };

export default CardPill;
