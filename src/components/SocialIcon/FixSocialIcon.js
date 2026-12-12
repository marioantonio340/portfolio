import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import styled from "@emotion/styled";
import { profile } from "../../data/portfolioData";

const SocialContainer = styled.div`
  position: fixed;
  top: 50%;
  left: 1.25rem;
  transform: translateY(-50%);
  z-index: 40;
  display: none;

  @media (min-width: 1320px) {
    display: block;
  }

  ul {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    padding: 0.5rem;
    border-radius: 8px;
    background: #151B1C;
    border: 1px solid #222C2E;
  }

  a {
    width: 36px;
    height: 36px;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.1rem;
    color: #95A3A6;
    transition: color 0.2s ease, background-color 0.2s ease;

    &:hover {
      color: #38A39D;
      background: #132626;
    }
  }
`;

export default function FixSocialIcon() {
  return (
    <SocialContainer aria-label="Redes sociais">
      <ul>
        <li>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <FaLinkedin />
          </a>
        </li>
        <li>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
          >
            <FaGithub />
          </a>
        </li>
        <li>
          <a
            href={`mailto:${profile.email}`}
            aria-label="E-mail"
            title={profile.email}
          >
            <FiMail />
          </a>
        </li>
      </ul>
    </SocialContainer>
  );
}
