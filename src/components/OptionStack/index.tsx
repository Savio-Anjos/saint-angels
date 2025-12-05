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
  stacks: Stack[];
  title?: string;
}

export function OptionStack({
  stacks,
  title = "Nossas stacks",
}: OptionStackProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className={localStyles.wrapper}>
      <div className={localStyles.containerTitleOpition}>
        <h1 className={localStyles.titleOpition}>{title}</h1>
      </div>

      <div className={localStyles.containerOpition}>
        {stacks.map((stack) => (
          <div key={stack.id} className={localStyles.stackItem}>
            <div
              className={`${localStyles.header} ${stack.headerClass}`}
              onClick={() => toggle(stack.id)}
              role="button"
              tabIndex={0}
              aria-expanded={openId === stack.id}
              onKeyDown={(e) => e.key === "Enter" && toggle(stack.id)}
            >
              <h2 className={stack.textClass}>{stack.title}</h2>
              <ChevronDown
                className={localStyles.chevron}
                style={{
                  transform:
                    openId === stack.id ? "rotate(180deg)" : "rotate(0deg)",
                }}
              />
            </div>

            {openId === stack.id && (
              <div
                className={localStyles.description}
                style={{ backgroundColor: stack.descriptionBg }}
              >
                <p>{stack.description}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
