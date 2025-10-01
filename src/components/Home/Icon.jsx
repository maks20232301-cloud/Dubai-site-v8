import React from "react";
import SecurityIcon from "../assets/security.svg";
import InvestmentIcon from "../assets/investment.svg";
import ArchitectureIcon from "../assets/architecture.svg";
import QualityOfLifeIcon from "../assets/quality_of_life.svg";
import TechnologyIcon from "../assets/technology.svg";
import CultureIcon from "../assets/culture.svg";

const icons = {
  security: SecurityIcon,
  investment: InvestmentIcon,
  architecture: ArchitectureIcon,
  quality_of_life: QualityOfLifeIcon,
  technology: TechnologyIcon,
  culture: CultureIcon,
};

const Icon = ({ name, width = 40, height = 40, className = "" }) => {
  const Svg = icons[name];
  if (!Svg) return null;
  return <Svg width={width} height={height} className={className} />;
};

export default Icon;