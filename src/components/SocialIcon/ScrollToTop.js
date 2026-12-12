import React, { useEffect, useState } from "react";
import { IconButton, Tooltip } from "@mui/material";
import { MdKeyboardArrowUp } from "react-icons/md";
import styled from "@emotion/styled";
import { useLanguage } from "../../context/LanguageContext";
import { getPortfolioContent } from "../../data/portfolioData";

const StyledIconButton = styled(IconButton)`
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 45;
  border-radius: 6px !important;
  background-color: #151B1C !important;
  border: 1px solid #222C2E !important;
  transition: border-color 0.2s ease, background-color 0.2s ease !important;

  &:hover {
    background-color: #38A39D !important;
    border-color: #38A39D !important;
    svg {
      color: #081312 !important;
    }
  }
`;

export default function ScrollToTop() {
  const [shouldRender, setShouldRender] = useState(false);
  const { lang } = useLanguage();
  const { scrollToTop } = getPortfolioContent(lang);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const handleScroll = () => {
      setShouldRender(window.scrollY > 420);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!shouldRender) return null;

  return (
    <Tooltip title={scrollToTop} placement="left">
      <StyledIconButton size="medium" aria-label={scrollToTop} onClick={handleClick}>
        <MdKeyboardArrowUp size={24} color="#38A39D" />
      </StyledIconButton>
    </Tooltip>
  );
}
