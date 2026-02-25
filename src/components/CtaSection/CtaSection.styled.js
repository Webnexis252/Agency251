'use client'

import styled, { keyframes } from 'styled-components'

/* ════════════════════════════════════════════════
   CTA / Contact Section — styled-components
   White background, black text — inverse of hero
════════════════════════════════════════════════ */

/* ── Section shell ─────────────────────────────── */
export const CtaSection = styled.section`
  position: relative;
  width: 100%;
  height: 100vh;
  background: #FAFAF8;
  color: #0a0a0a;
  overflow: hidden;
  font-family: 'DM Sans', sans-serif;
`

/* ── Top-right CTA copy wrapper ────────────────── */
export const CtaCopy = styled.div`
  position: absolute;
  top: 36px;
  right: 48px;
  text-align: right;
  z-index: 10;

  @media (max-width: 768px) {
    right: 24px;
    top: 40px;
  }
`

/* ── Headline stack ("START / YOUR PROJECT") ───── */
export const HeadlineStack = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0;
  line-height: 0.88;

  .line {
    display: block;
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(72px, 9vw, 116px);
    letter-spacing: 0.01em;
    color: #0a0a0a;
    line-height: 0.92;
  }
`

/* ── "NOW" pill CTA button ─────────────────────── */
export const NowButton = styled.a`
  display: inline-block;
  margin-top: 4px;
  border: 3px solid #0a0a0a;
  border-radius: 999px;
  padding: 8px 52px 6px;
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(72px, 9vw, 116px);
  line-height: 0.92;
  letter-spacing: 0.01em;
  color: #0a0a0a;
  text-decoration: none;
  background: transparent;
  cursor: pointer;

  /* Smooth fill-on-hover */
  transition:
    background 0.32s ease,
    color      0.32s ease;

  &:hover {
    background: #0a0a0a;
    color: #FAFAF8;
  }
`

/* ── Mid-left subtext ──────────────────────────── */
export const Subtext = styled.p`
  position: absolute;
  left: 48px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 13px;
  font-weight: 300;
  line-height: 1.75;
  color: rgba(10, 10, 10, 0.52);
  z-index: 10;

  @media (max-width: 768px) { 
    left: 24px; 
    top: 45%; 
  }
`

/* ── Card anchor point (dead center of section) ── */
export const CardAnchor = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  /* GSAP positions cards relative to this center point */
  z-index: 5;
  pointer-events: none;
`

/* ── Individual card (GSAP controls transform) ─── */
export const CardEl = styled.div`
  position: absolute;
  overflow: hidden;
  /* No border-radius — raw photo prints */
  box-shadow:
    0 8px 24px  rgba(0, 0, 0, 0.14),
    0 2px  6px  rgba(0, 0, 0, 0.08);
  will-change: transform;
  /* Centre each card on the anchor point */
  transform: translate(-50%, -50%);
`

/* ── Footer bar ────────────────────────────────── */
export const FooterBar = styled.footer`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 110px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 48px;
  border-top: 1px solid rgba(10, 10, 10, 0.1);
  z-index: 20;

  .email-block {
    display: flex;
    align-items: center;
  }

  .email-address {
    /* Hidden on mobile, inline on desktop */
  }

  .bottom-row {
    display: flex;
    align-items: center;
    gap: 20px;
  }

  .privacy-link {
    display: none; /* Hidden on desktop */
  }

  @media (max-width: 768px) { 
    padding: 24px; 
    height: auto;
    flex-direction: column;
    align-items: flex-start;
    border-top: none;
    
    .email-block {
      flex-direction: column;
      align-items: flex-start;
      margin-bottom: 24px;
    }

    .bottom-row {
      width: 100%;
      justify-content: space-between;
    }

    .privacy-link {
      display: block;
      font-size: 11px;
      font-weight: 400;
      color: #0a0a0a;
      text-decoration: none;
    }
  }
`

/* ── Email mailto link ─────────────────────────── */
export const EmailCta = styled.a`
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(42px, 5.5vw, 80px);
  letter-spacing: 0.02em;
  color: #0a0a0a;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 20px;
  line-height: 0.9;

  .arrow {
    display: inline-block;
    font-size: 0.65em;
    transition: transform 0.3s ease;
  }

  &:hover .arrow {
    transform: translateX(12px);
  }

  @media (max-width: 768px) {
    font-size: 52px;
    
    .arrow {
      /* Arrow matches the design in the image */
      font-size: 0.8em;
      margin-left: 10px;
      transform: translateY(-4px);
    }
  }
`

/* ── Social links ──────────────────────────────── */
export const SocialLinks = styled.div`
  display: flex;
  gap: 20px;

  a {
    font-size: 11px;
    font-weight: 400;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: rgba(10, 10, 10, 0.45);
    text-decoration: none;
    transition: color 0.22s ease;

    &:hover { color: #0a0a0a; }
  }

  @media (max-width: 768px) {
    gap: 16px;
    
    a {
      color: #0a0a0a; /* Solid black on mobile as per design */
      letter-spacing: 0.05em;
    }
  }
`
