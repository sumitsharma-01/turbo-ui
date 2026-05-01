import React from "react";
import type {
  BreakdownItem,
  CalculatorField,
  LoanCalculatorValues,
} from "./types";
import { breakdownItemClass } from "./styles";
import RangeInput from "./RangeInput";

// Render all breakdown items
export const renderBreakdownItems = (breakdown: BreakdownItem[]) =>
  breakdown.map((item, index) =>
    renderBreakdownItem(item, index, breakdown.length),
  );

// Render all calculator fields
export const renderCalculatorFields = (
  fields: CalculatorField[],
  values: LoanCalculatorValues,
  onValueChange: (fieldId: string, value: number) => void,
) => fields.map((field) => renderCalculatorField(field, values, onValueChange));

// Render a single breakdown item (exported for testing)
export const renderBreakdownItem = (
  item: BreakdownItem,
  index: number,
  breakdownLength: number,
) => (
  <React.Fragment key={index}>
    {item.isTotal && breakdownLength > 1 && (
      <div className="h-0 w-full">
        <div className="border-b border-dashed border-b-slate-400 w-full" />
      </div>
    )}
    <div className={breakdownItemClass({ isTotal: item.isTotal })}>
      <div className="flex flex-col justify-center">
        <p className="leading-210">{item.label}</p>
      </div>
      <div className="flex flex-col justify-center">
        <p className="leading-210">{item.value}</p>
      </div>
    </div>
  </React.Fragment>
);

// Create onChange handler for a field
export const createFieldOnChangeHandler =
  (fieldId: string, onValueChange: (fieldId: string, value: number) => void) =>
  (value: number) => {
    onValueChange(fieldId, value);
  };

// Render a single calculator field (exported for testing)
export const renderCalculatorField = (
  field: CalculatorField,
  values: LoanCalculatorValues,
  onValueChange: (fieldId: string, value: number) => void,
) => {
  if (!field?.visible) return null;

  return (
    <RangeInput
      key={field.key}
      label={field.item_data?.label}
      value={
        values[field.key as keyof LoanCalculatorValues] ??
        field.item_data.defaultValue
      }
      min={field.item_data.min}
      max={field.item_data.max}
      step={field.item_data.step}
      prefix={field.item_data.prefix}
      suffix={field.item_data.suffix}
      icon={field.item_data.icon}
      showTooltip={!!field.item_data.info}
      tooltipText={field.item_data.info}
      hideInput={field.item_data.hideInput}
      onChange={createFieldOnChangeHandler(field.key, onValueChange)}
    />
  );
};
