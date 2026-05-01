import React from "react";
import type { InlineButtonGroupProps, CTAProps } from "./types";
import { wrapperClass, buttonItemClass, labelClass } from "./styles";
import IconButton from "@cspl/icon-button";

const InlineButtonGroup: React.FC<InlineButtonGroupProps> = ({
  buttons = [],
  onClick = () => {},
  size = "sm",
  style = "square",
}) => {
  if (!buttons || buttons.length === 0) {
    return <></>;
  }

  return (
    <div
      className={`${wrapperClass()} ${buttons.length < 3 ? "justify-evenly" : "justify-between"}`}
    >
      {buttons.length > 0 &&
        buttons?.map((item: CTAProps) => (
          <div className={buttonItemClass()} key={item.text}>
            {item?.icon && (
              <IconButton
                icon={item?.icon}
                theme={item.theme || "gray-secondary"}
                style={style}
                iconSize={size}
                onClick={(e) => onClick(e, item)}
              />
            )}
            {item?.text && (
              <p className={`${labelClass()} line-clamp-2`}>{item.text}</p>
            )}
          </div>
        ))}
    </div>
  );
};

export default InlineButtonGroup;
