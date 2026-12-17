"use client";

import * as React from "react";

interface SectionIntroProps {
  /** Título principal (array de strings/ReactNode; itens são unidos com <br />) */
  title: (string | React.ReactNode)[];
  /** Texto de apoio opcional */
  subtitle?: React.ReactNode;
  /** Alinhamento do título: "left" | "center" */
  align?: "left" | "center";
  /** Gap entre colunas (padrão: 70px) */
  gap?: string;
  /** Classes customizadas */
  className?: string;
}

function renderTitleParts(parts: (string | React.ReactNode)[]) {
  return parts.map((part, i) => (
    <React.Fragment key={i}>
      {part}
      {i < parts.length - 1 && <br />}
    </React.Fragment>
  ));
}

export function SectionIntro({
  title,
  subtitle,
  align = "left",
  gap = "70px",
  className = "",
}: SectionIntroProps) {
  return (
    <div
      className={`section-intro ${className}`}
      style={{ gridTemplateColumns: align === "center" ? "1fr" : "1fr 1fr", gap }}
    >
      <div>
        <h2>{renderTitleParts(title)}</h2>
      </div>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}