"use client";

import { useState } from "react";
import { ChevronDown } from "react-feather";
import localStyles from "./styles.module.css";

interface Stack {
  id: string;
  title: string;
  description: string;
  headerClass: string;
  textClass: string;
  descriptionBg: string;
}

interface OptionStackProps {
  stacks?: Stack[];
  only?: "design" | "frontend" | "backend";
}

export function OptionStack({ stacks = [], only }: OptionStackProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const stacksToRender = only ? stacks.filter((s) => s.id === only) : stacks;

  return (
    <div className={localStyles.wrapper}>
      <div className={localStyles.containerOpition}>
        {stacksToRender.map((stack) => (
          <div key={stack.id} className={localStyles.stackItem}>
            <div
              className={`
                ${localStyles.header}
                ${stack.headerClass}
                ${openId === stack.id ? localStyles.headerOpen : ""}
              `}
              onClick={() => toggle(stack.id)}
              role="button"
              tabIndex={0}
              aria-expanded={openId === stack.id}
              onKeyDown={(e) => e.key === "Enter" && toggle(stack.id)}
            >
              <h2 className={stack.textClass}>{stack.title}</h2>

              <div className={localStyles.containerChevron}>
                <ChevronDown
                  className={localStyles.chevron}
                  style={{
                    transform:
                      openId === stack.id ? "rotate(180deg)" : "rotate(0deg)",
                  }}
                />
              </div>
            </div>

            <div
              className={`
                ${localStyles.description}
                ${openId === stack.id ? localStyles.descriptionOpen : ""}
              `}
              style={{ backgroundColor: stack.descriptionBg }}
            >
              <p>{stack.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
