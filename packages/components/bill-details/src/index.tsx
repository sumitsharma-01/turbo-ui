import React from "react";
import { cn } from "@/utils/cn";
import { widgetContainerClass } from "@/utils/widget-common-styles";
import Text from "@cspl/text";
import {
  containerClass,
  titleWrapperClass,
  titleClass,
  listContainerClass,
  separatorClass,
  listItemClass,
  labelWrapperClass,
  valueWrapperClass,
  lineItemTextClass,
} from "./styles";

export type BillLineItemState = "success" | "default" | "bold";

export interface BillLineItem {
  /** Label for the line item */
  label: string;
  /** Value/price to display */
  value: string;
  /** State for styling: 'success' (green), 'bold' (total row), 'default' */
  state?: BillLineItemState;
  /** Whether to show top divider before this item */
  showTopDivider?: boolean;
}

export interface BillDetailsConfiguration {
  /** Theme for the widget container */
  theme?: "light" | "dark";
  /** Whether to add extra vertical padding */
  addExtraPadding?: boolean;
  /** Custom background color */
  backgroundColor?: string;
}

export interface BillDetailsProps {
  /** Title of the bill details section */
  title?: string;
  /** Array of line items */
  lineItems: BillLineItem[];
  /** Widget key identifier */
  widgetKey?: string;
  /** Component type */
  type?: string;
  /** Component ID */
  componentId?: string;
  /** Configuration for the widget container */
  configuration?: BillDetailsConfiguration;
  /** Additional CSS classes */
  className?: string;
}

const BillDetails: React.FC<BillDetailsProps> = ({
  title = "Bill details",
  lineItems,
  configuration,
  className,
}) => {
  const getItemState = (item: BillLineItem) =>
    item.showTopDivider ? "bold" : item.state || "default";

  return (
    <section
      className={cn(
        widgetContainerClass({
          theme: configuration?.theme,
          addExtraPadding: configuration?.addExtraPadding,
        }),
        className,
      )}
      style={
        configuration?.backgroundColor
          ? { backgroundColor: configuration.backgroundColor }
          : {}
      }
    >
      <div className={containerClass()}>
        <div className={titleWrapperClass()}>
          <Text text={title} className={titleClass()} />
        </div>

        <div className={listContainerClass()}>
          {lineItems.map((item, index) => (
            <React.Fragment key={index}>
              {item.showTopDivider && <div className={separatorClass()} />}
              <div
                className={listItemClass({
                  hasTopDivider: item.showTopDivider,
                })}
              >
                <div className={labelWrapperClass()}>
                  <Text
                    text={item.label}
                    className={cn(
                      "whitespace-nowrap",
                      lineItemTextClass({
                        state: getItemState(item),
                        isLabel: true,
                      }),
                    )}
                  />
                </div>

                <div className={valueWrapperClass()}>
                  <Text
                    text={item.value}
                    className={lineItemTextClass({
                      state: getItemState(item),
                      isLabel: false,
                    })}
                  />
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BillDetails;
