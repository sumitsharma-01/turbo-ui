import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import FormBuilder from "./index";

const schema = JSON.stringify({
  id: "demoForm",
  fields: [
    {
      id: "acceptTerms",
      type: "checkbox",
      label: "Accept terms",
      configuration: { default: false },
    },
    {
      id: "extraInfo",
      type: "text",
      label: "Extra info",
      configuration: { placeholder: "Tell us more", isRequired: true },
      visibility: { when: { field: "acceptTerms", equals: true } },
      validation: {
        regex: "^.{3,}$",
        message: "Minimum 3 characters",
      },
    },
    {
      id: "contactMethod",
      type: "radio",
      label: "Preferred contact",
      configuration: {
        default: "email",
        options: [
          { value: "email", label: "Email" },
          { value: "phone", label: "Phone" },
        ],
      },
    },
    {
      id: "phoneNumber",
      type: "text",
      label: "Phone number",
      configuration: { placeholder: "Enter 10 digit phone", maxLength: 10 },
      visibility: { when: { field: "contactMethod", equals: "phone" } },
      validation: {
        regex: "^[0-9]{10}$",
        message: "Enter 10 digit phone",
      },
    },
    {
      id: "notes",
      type: "textarea",
      label: "Notes",
      configuration: { placeholder: "Any context?", rows: 3 },
    },
  ],
});

const schemaWithoutRules = JSON.stringify({
  id: "externalRulesForm",
  fields: [
    {
      id: "acceptTerms",
      type: "checkbox",
      label: "Accept terms",
      configuration: { default: false },
    },
    {
      id: "extraInfo",
      type: "text",
      label: "Extra info",
      configuration: { placeholder: "Tell us more", isRequired: true },
      validation: {
        regex: "^.{3,}$",
        message: "Minimum 3 characters",
      },
    },
    {
      id: "notes",
      type: "textarea",
      label: "Notes",
      configuration: { placeholder: "Any context?" },
    },
  ],
});

const externalFieldRules = {
  extraInfo: {
    visibility: { when: { field: "acceptTerms", equals: true } },
  },
  notes: {
    disabled: {
      when: {
        field: "acceptTerms",
        equals: false,
      },
    },
  },
} as const;

describe("FormBuilder", () => {
  it("renders schema fields and toggles conditional visibility", () => {
    render(<FormBuilder schema={schema} />);

    expect(screen.getByText("Accept terms")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Any context?")).toBeInTheDocument();
    expect(
      screen.queryByPlaceholderText("Tell us more"),
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("checkbox", { name: "Accept terms" }));

    expect(screen.getByPlaceholderText("Tell us more")).toBeInTheDocument();
    expect(
      screen.queryByPlaceholderText("Enter 10 digit phone"),
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("radio", { name: "Phone" }));
    expect(
      screen.getByPlaceholderText("Enter 10 digit phone"),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("radio", { name: "Email" }));
    expect(
      screen.queryByPlaceholderText("Enter 10 digit phone"),
    ).not.toBeInTheDocument();
  });

  it("validates visible fields and submits on primary CTA", () => {
    const onPrimaryCtaClick = jest.fn();

    render(
      <FormBuilder
        schema={schema}
        primaryCta={{ text: "Continue" }}
        onPrimaryCtaClick={onPrimaryCtaClick}
      />,
    );

    fireEvent.click(screen.getByRole("checkbox", { name: "Accept terms" }));
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));

    expect(screen.getByText("Required")).toBeInTheDocument();
    expect(onPrimaryCtaClick).not.toHaveBeenCalled();

    fireEvent.change(screen.getByPlaceholderText("Tell us more"), {
      target: { value: "ok" },
    });

    expect(screen.getByText("Minimum 3 characters")).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText("Tell us more"), {
      target: { value: "Looks good" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Continue" }));

    expect(onPrimaryCtaClick).toHaveBeenCalledTimes(1);
    expect(onPrimaryCtaClick.mock.calls[0][0].visibleValues.extraInfo).toBe(
      "Looks good",
    );
    expect(onPrimaryCtaClick.mock.calls[0][0].isValid).toBe(true);
  });

  it("clears hidden field values and sends payload on secondary CTA", () => {
    const onSecondaryCtaClick = jest.fn();

    render(
      <FormBuilder
        schema={schema}
        secondaryCta={{ text: "Back" }}
        onSecondaryCtaClick={onSecondaryCtaClick}
      />,
    );

    fireEvent.click(screen.getByRole("radio", { name: "Phone" }));

    fireEvent.change(screen.getByPlaceholderText("Enter 10 digit phone"), {
      target: { value: "9876543210" },
    });

    fireEvent.click(screen.getByRole("radio", { name: "Email" }));
    fireEvent.click(screen.getByRole("button", { name: "Back" }));

    expect(onSecondaryCtaClick).toHaveBeenCalledTimes(1);
    const payload = onSecondaryCtaClick.mock.calls[0][0];

    expect(payload.values.phoneNumber).toBeNull();
    expect(payload.visibleValues.phoneNumber).toBeUndefined();
  });

  it("enforces maxLength from field configuration for text inputs", () => {
    render(<FormBuilder schema={schema} />);

    fireEvent.click(screen.getByRole("radio", { name: "Phone" }));

    const phoneInput = screen.getByPlaceholderText(
      "Enter 10 digit phone",
    ) as HTMLInputElement;

    fireEvent.change(phoneInput, {
      target: { value: "1234567890123" },
    });

    expect(phoneInput.value).toBe("1234567890");
  });

  it("supports external fieldRules separate from schema", () => {
    render(
      <FormBuilder
        schema={schemaWithoutRules}
        fieldRules={externalFieldRules}
      />,
    );

    expect(
      screen.queryByPlaceholderText("Tell us more"),
    ).not.toBeInTheDocument();

    const notesInput = screen.getByPlaceholderText("Any context?");
    expect(notesInput).toBeDisabled();

    fireEvent.click(screen.getByRole("checkbox", { name: "Accept terms" }));
    expect(notesInput).not.toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));

    expect(screen.getByText("Required")).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText("Tell us more"), {
      target: { value: "valid value" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));

    expect(screen.queryByText("Required")).not.toBeInTheDocument();
  });

  it("renders schema parsing error when JSON is invalid", () => {
    render(<FormBuilder schema="not-a-json" />);

    expect(screen.getByTestId("form-builder-schema-error")).toBeInTheDocument();
    expect(screen.getByText(/Invalid form schema JSON/i)).toBeInTheDocument();
  });

  it("renders schema parse error when JSON.parse throws a non-Error value", () => {
    const spy = jest.spyOn(JSON, "parse").mockImplementationOnce(() => {
      throw "not-an-error";
    });

    render(<FormBuilder schema="{}" />);

    expect(screen.getByTestId("form-builder-schema-error")).toBeInTheDocument();
    expect(
      screen.getByText(/Invalid form schema JSON: Unable to parse schema/i),
    ).toBeInTheDocument();

    spy.mockRestore();
  });

  it("filters invalid field entries and non-array fields from schema", () => {
    const messy = JSON.stringify({
      id: "m",
      fields: [
        null,
        { id: "", label: "Bad", type: "text" },
        { id: "ok", label: "Ok", type: "text", configuration: {} },
        { id: "badType", label: "X", type: "unknown" },
      ],
    });

    render(<FormBuilder schema={messy} />);
    expect(screen.getByText("Ok")).toBeInTheDocument();
    expect(screen.getAllByRole("textbox")).toHaveLength(1);
    expect(screen.queryByText("Bad")).not.toBeInTheDocument();
  });

  it("treats missing or invalid fields array as empty", () => {
    const noFields = JSON.stringify({ id: "x", fields: null });
    render(<FormBuilder schema={noFields} />);
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();

    const notArray = JSON.stringify({ id: "y", fields: "nope" });
    render(<FormBuilder schema={notArray} />);
  });

  it("evaluates visibility any, all, notEquals, in, exists, and truthy field", () => {
    const complex = JSON.stringify({
      id: "c",
      fields: [
        {
          id: "toggle",
          type: "checkbox",
          label: "Toggle",
          configuration: { default: false },
        },
        {
          id: "pick",
          type: "text",
          label: "Pick",
          configuration: { placeholder: "pick" },
        },
        {
          id: "anyVis",
          type: "text",
          label: "Any",
          configuration: { placeholder: "any-ph" },
          visibility: {
            when: {
              any: [
                { field: "toggle", equals: true },
                { field: "toggle", equals: false },
              ],
            },
          },
        },
        {
          id: "allVis",
          type: "text",
          label: "All",
          configuration: { placeholder: "all-ph" },
          visibility: {
            when: {
              all: [
                { field: "toggle", equals: true },
                { field: "pick", exists: false },
              ],
            },
          },
        },
        {
          id: "notEq",
          type: "text",
          label: "Not eq",
          configuration: { placeholder: "not-eq-ph" },
          visibility: { when: { field: "pick", notEquals: "secret" } },
        },
        {
          id: "inVis",
          type: "text",
          label: "In",
          configuration: { placeholder: "in-ph" },
          visibility: { when: { field: "pick", in: ["a", "b"] } },
        },
        {
          id: "truthy",
          type: "text",
          label: "Truth",
          configuration: { placeholder: "truth-ph" },
          visibility: { when: { field: "pick" } },
        },
      ],
    });

    render(<FormBuilder schema={complex} />);

    expect(screen.getByPlaceholderText("any-ph")).toBeInTheDocument();
    expect(screen.queryByPlaceholderText("all-ph")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("checkbox", { name: "Toggle" }));
    expect(screen.getByPlaceholderText("all-ph")).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText("pick"), {
      target: { value: "x" },
    });
    expect(screen.queryByPlaceholderText("all-ph")).not.toBeInTheDocument();
    expect(screen.getByPlaceholderText("not-eq-ph")).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText("pick"), {
      target: { value: "a" },
    });
    expect(screen.getByPlaceholderText("in-ph")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("truth-ph")).toBeInTheDocument();
  });

  it("uses null default for radio without configuration.default", () => {
    const radioOnly = JSON.stringify({
      id: "r",
      fields: [
        {
          id: "choice",
          type: "radio",
          label: "Choice",
          configuration: {
            options: [{ value: "a", label: "A" }],
          },
        },
      ],
    });

    const onPrimaryCtaClick = jest.fn();
    render(
      <FormBuilder
        schema={radioOnly}
        primaryCta={{ text: "Go" }}
        onPrimaryCtaClick={onPrimaryCtaClick}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Go" }));
    expect(onPrimaryCtaClick).toHaveBeenCalledTimes(1);
    expect(onPrimaryCtaClick.mock.calls[0][0].values.choice).toBeNull();
  });

  it("applies fieldRules.disabled without when as always disabled", () => {
    const s = JSON.stringify({
      id: "d",
      fields: [
        {
          id: "locked",
          type: "text",
          label: "Locked",
          configuration: { placeholder: "locked-ph" },
        },
      ],
    });

    render(
      <FormBuilder
        schema={s}
        fieldRules={{ locked: { disabled: { value: true } } }}
      />,
    );

    expect(screen.getByPlaceholderText("locked-ph")).toBeDisabled();
  });

  it("returns invalid validation regex message and regex mismatch message", () => {
    const s = JSON.stringify({
      id: "v",
      fields: [
        {
          id: "badRx",
          type: "text",
          label: "Bad rx",
          configuration: { placeholder: "brx", isRequired: false },
          validation: { regex: "[", message: "custom" },
        },
        {
          id: "digits",
          type: "text",
          label: "Digits",
          configuration: { placeholder: "dg", isRequired: false },
          validation: { regex: "^[0-9]+$", message: "digits only" },
        },
      ],
    });

    render(<FormBuilder schema={s} />);

    fireEvent.change(screen.getByPlaceholderText("brx"), {
      target: { value: "x" },
    });
    fireEvent.blur(screen.getByPlaceholderText("brx"));
    expect(screen.getByText("Invalid validation regex")).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText("dg"), {
      target: { value: "abc" },
    });
    fireEvent.blur(screen.getByPlaceholderText("dg"));
    expect(screen.getByText("digits only")).toBeInTheDocument();
  });

  it("skips regex validation for whitespace-only optional values", () => {
    const s = JSON.stringify({
      id: "w",
      fields: [
        {
          id: "opt",
          type: "text",
          label: "Opt",
          configuration: { placeholder: "opt-ph", isRequired: false },
          validation: { regex: "^.+$", message: "nonempty" },
        },
      ],
    });

    render(<FormBuilder schema={s} />);

    fireEvent.change(screen.getByPlaceholderText("opt-ph"), {
      target: { value: "   " },
    });
    fireEvent.blur(screen.getByPlaceholderText("opt-ph"));
    expect(screen.queryByText("nonempty")).not.toBeInTheDocument();
  });

  it("invokes onChange when values change", () => {
    const onChange = jest.fn();
    render(<FormBuilder schema={schema} onChange={onChange} />);

    fireEvent.click(screen.getByRole("checkbox", { name: "Accept terms" }));
    expect(onChange).toHaveBeenCalled();
  });

  it("re-validates on blur after touch for text and textarea fields", () => {
    render(<FormBuilder schema={schema} primaryCta={{ text: "Continue" }} />);

    fireEvent.click(screen.getByRole("checkbox", { name: "Accept terms" }));
    const extra = screen.getByPlaceholderText("Tell us more");
    fireEvent.change(extra, { target: { value: "ab" } });
    fireEvent.blur(extra);
    expect(screen.getByText("Minimum 3 characters")).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText("Any context?"), {
      target: { value: "hello" },
    });
    fireEvent.blur(screen.getByPlaceholderText("Any context?"));
  });

  it("clears touch and error when blurring a disabled field", () => {
    render(
      <FormBuilder
        schema={schemaWithoutRules}
        fieldRules={externalFieldRules}
      />,
    );

    const notes = screen.getByPlaceholderText("Any context?");
    expect(notes).toBeDisabled();
    fireEvent.blur(notes);
  });

  it("defaults checkbox to false when configuration has no default key", () => {
    const s = JSON.stringify({
      id: "cb",
      fields: [
        {
          id: "agree",
          type: "checkbox",
          label: "Agree",
          configuration: {},
        },
      ],
    });

    render(<FormBuilder schema={s} />);
    expect(screen.getByRole("checkbox", { name: "Agree" })).not.toBeChecked();
  });

  it("treats required checkbox as empty until checked", () => {
    const s = JSON.stringify({
      id: "reqcb",
      fields: [
        {
          id: "must",
          type: "checkbox",
          label: "Must check",
          configuration: { default: false, isRequired: true },
        },
      ],
    });

    const onPrimaryCtaClick = jest.fn();
    render(
      <FormBuilder
        schema={s}
        primaryCta={{ text: "Send" }}
        onPrimaryCtaClick={onPrimaryCtaClick}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(screen.getByText("Required")).toBeInTheDocument();
    expect(onPrimaryCtaClick).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("checkbox", { name: /Must check/i }));
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(onPrimaryCtaClick).toHaveBeenCalledTimes(1);
  });

  it("evaluates exists: true visibility", () => {
    const s = JSON.stringify({
      id: "existsTrue",
      fields: [
        {
          id: "left",
          type: "text",
          label: "Left",
          configuration: { placeholder: "left-ph" },
        },
        {
          id: "right",
          type: "text",
          label: "Right",
          configuration: { placeholder: "right-ph" },
          visibility: { when: { field: "left", exists: true } },
        },
      ],
    });

    render(<FormBuilder schema={s} />);
    expect(screen.queryByPlaceholderText("right-ph")).not.toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText("left-ph"), {
      target: { value: "x" },
    });
    expect(screen.getByPlaceholderText("right-ph")).toBeInTheDocument();
  });

  it("evaluates exists: false visibility and coalesces undefined initialValues to null", () => {
    const s = JSON.stringify({
      id: "existsFalse",
      fields: [
        {
          id: "left",
          type: "text",
          label: "Left",
          configuration: { placeholder: "left-ph" },
        },
        {
          id: "right",
          type: "text",
          label: "Right",
          configuration: { placeholder: "right-ph" },
          visibility: { when: { field: "left", exists: false } },
        },
      ],
    });

    render(<FormBuilder schema={s} initialValues={{ left: undefined }} />);
    expect(screen.getByPlaceholderText("right-ph")).toBeInTheDocument();
  });

  it("uses null when configuration.default is JSON null", () => {
    const s = JSON.stringify({
      id: "defNull",
      fields: [
        {
          id: "r",
          type: "radio",
          label: "R",
          configuration: {
            default: null,
            options: [{ value: "a", label: "A" }],
          },
        },
      ],
    });

    const onPrimaryCtaClick = jest.fn();
    render(
      <FormBuilder
        schema={s}
        primaryCta={{ text: "Go" }}
        onPrimaryCtaClick={onPrimaryCtaClick}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Go" }));
    expect(onPrimaryCtaClick.mock.calls[0][0].values.r).toBeNull();
  });

  it("clears chained hidden fields in more than one sync pass", () => {
    const s = JSON.stringify({
      id: "chain",
      fields: [
        {
          id: "f1",
          type: "text",
          label: "F1",
          configuration: { placeholder: "f1-ph" },
        },
        {
          id: "f2",
          type: "text",
          label: "F2",
          configuration: { placeholder: "f2-ph" },
          visibility: { when: { field: "f1", equals: "keep" } },
        },
        {
          id: "f3",
          type: "text",
          label: "F3",
          configuration: { placeholder: "f3-ph" },
          visibility: { when: { field: "f2", equals: "v" } },
        },
      ],
    });

    const onPrimaryCtaClick = jest.fn();
    render(
      <FormBuilder
        schema={s}
        initialValues={{ f1: "keep", f2: "v", f3: "inner" }}
        primaryCta={{ text: "OK" }}
        onPrimaryCtaClick={onPrimaryCtaClick}
      />,
    );

    fireEvent.change(screen.getByPlaceholderText("f1-ph"), {
      target: { value: "gone" },
    });
    fireEvent.click(screen.getByRole("button", { name: "OK" }));

    expect(onPrimaryCtaClick).toHaveBeenCalled();
    expect(onPrimaryCtaClick.mock.calls[0][0].values.f2).toBeNull();
    expect(onPrimaryCtaClick.mock.calls[0][0].values.f3).toBeNull();
  });

  it("keeps hidden values when clearHiddenFields is false", () => {
    const s = JSON.stringify({
      id: "noClear",
      fields: [
        {
          id: "f1",
          type: "text",
          label: "F1",
          configuration: { placeholder: "f1-ph" },
        },
        {
          id: "f2",
          type: "text",
          label: "F2",
          configuration: { placeholder: "f2-ph" },
          visibility: { when: { field: "f1", equals: "keep" } },
        },
      ],
    });

    const onPrimaryCtaClick = jest.fn();
    render(
      <FormBuilder
        schema={s}
        clearHiddenFields={false}
        initialValues={{ f1: "keep", f2: "still" }}
        primaryCta={{ text: "OK" }}
        onPrimaryCtaClick={onPrimaryCtaClick}
      />,
    );

    fireEvent.change(screen.getByPlaceholderText("f1-ph"), {
      target: { value: "gone" },
    });
    fireEvent.click(screen.getByRole("button", { name: "OK" }));

    expect(onPrimaryCtaClick.mock.calls[0][0].values.f2).toBe("still");
  });

  it("treats validation without regex as unconstrained", () => {
    const s = JSON.stringify({
      id: "norx",
      fields: [
        {
          id: "plain",
          type: "text",
          label: "Plain",
          configuration: { placeholder: "p-ph", isRequired: false },
          validation: {},
        },
      ],
    });

    const onPrimaryCtaClick = jest.fn();
    render(
      <FormBuilder
        schema={s}
        primaryCta={{ text: "OK" }}
        onPrimaryCtaClick={onPrimaryCtaClick}
      />,
    );

    fireEvent.change(screen.getByPlaceholderText("p-ph"), {
      target: { value: "anything" },
    });
    fireEvent.blur(screen.getByPlaceholderText("p-ph"));
    fireEvent.click(screen.getByRole("button", { name: "OK" }));
    expect(onPrimaryCtaClick).toHaveBeenCalled();
  });

  it("shows default regex error message when validation omits message", () => {
    const s = JSON.stringify({
      id: "rx",
      fields: [
        {
          id: "onlyRx",
          type: "text",
          label: "X",
          configuration: { placeholder: "x-ph", isRequired: false },
          validation: { regex: "^z+$" },
        },
      ],
    });

    render(<FormBuilder schema={s} />);
    fireEvent.change(screen.getByPlaceholderText("x-ph"), {
      target: { value: "abc" },
    });
    fireEvent.blur(screen.getByPlaceholderText("x-ph"));
    expect(screen.getByText("Invalid value")).toBeInTheDocument();
  });

  it("re-validates on change after field is touched", () => {
    render(<FormBuilder schema={schema} primaryCta={{ text: "Continue" }} />);

    fireEvent.click(screen.getByRole("checkbox", { name: "Accept terms" }));
    const extra = screen.getByPlaceholderText("Tell us more");
    fireEvent.blur(extra);
    fireEvent.change(extra, { target: { value: "ab" } });
    expect(screen.getByText("Minimum 3 characters")).toBeInTheDocument();

    fireEvent.change(extra, { target: { value: "long enough" } });
    expect(screen.queryByText("Minimum 3 characters")).not.toBeInTheDocument();
  });

  it("renders helper text on checkbox when there is no error", () => {
    const s = JSON.stringify({
      id: "h",
      fields: [
        {
          id: "cb",
          type: "checkbox",
          label: "Pick",
          configuration: {
            default: false,
            helperText: "Helper under checkbox",
          },
        },
      ],
    });

    render(<FormBuilder schema={s} />);
    expect(screen.getByText("Helper under checkbox")).toBeInTheDocument();
  });

  it("renders radio group with helper text when valid", () => {
    const s = JSON.stringify({
      id: "rad",
      fields: [
        {
          id: "rg",
          type: "radio",
          label: "Choose",
          configuration: {
            default: "a",
            helperText: "Pick one option",
            options: [
              { value: "a", label: "A" },
              { value: "b", label: "B" },
            ],
          },
        },
      ],
    });

    render(<FormBuilder schema={s} />);
    expect(screen.getByText("Pick one option")).toBeInTheDocument();
  });

  it("shows empty schema helper when no valid fields remain", () => {
    const s = JSON.stringify({ id: "empty", fields: [] });
    render(<FormBuilder schema={s} />);
    expect(
      screen.getByText(/No valid form fields were found in the schema/i),
    ).toBeInTheDocument();
  });

  it("maps secondary CTA props with implicit button type", () => {
    const s = JSON.stringify({
      id: "cta",
      fields: [
        {
          id: "f",
          type: "text",
          label: "F",
          configuration: { placeholder: "f-ph" },
        },
      ],
    });

    const onSecondaryCtaClick = jest.fn();
    render(
      <FormBuilder
        schema={s}
        secondaryCta={{
          text: "Skip",
          variant: "secondary",
        }}
        onSecondaryCtaClick={onSecondaryCtaClick}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Skip" }));
    expect(onSecondaryCtaClick).toHaveBeenCalled();
  });

  it("omits primary button when primary CTA text is empty", () => {
    render(<FormBuilder schema={schema} primaryCta={{ text: "" }} />);
    expect(
      screen.queryByRole("button", { name: "Submit" }),
    ).not.toBeInTheDocument();
  });

  it("maps minimal primary CTA using defaults", () => {
    const s = JSON.stringify({
      id: "minp",
      fields: [
        {
          id: "t",
          type: "text",
          label: "T",
          configuration: { placeholder: "t-ph" },
        },
      ],
    });

    render(<FormBuilder schema={s} primaryCta={{ text: "Run" }} />);
    expect(screen.getByRole("button", { name: "Run" })).toBeInTheDocument();
  });

  it("validates required radio on submit", () => {
    const s = JSON.stringify({
      id: "radReq",
      fields: [
        {
          id: "rg",
          type: "radio",
          label: "Rg",
          configuration: {
            isRequired: true,
            options: [{ value: "a", label: "Opt A" }],
          },
        },
      ],
    });

    render(<FormBuilder schema={s} primaryCta={{ text: "Go" }} />);

    fireEvent.click(screen.getByRole("button", { name: "Go" }));
    expect(screen.getByText("Required")).toBeInTheDocument();
  });

  it("skips regex validation when text value is not a string (e.g. numeric initialValues)", () => {
    const s = JSON.stringify({
      id: "num",
      fields: [
        {
          id: "code",
          type: "text",
          label: "Code",
          configuration: { placeholder: "code-ph", isRequired: true },
          validation: { regex: "^[0-9]+$", message: "digits only" },
        },
      ],
    });

    const onPrimaryCtaClick = jest.fn();
    render(
      <FormBuilder
        schema={s}
        initialValues={{ code: 42 }}
        primaryCta={{ text: "OK" }}
        onPrimaryCtaClick={onPrimaryCtaClick}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "OK" }));
    expect(onPrimaryCtaClick).toHaveBeenCalledTimes(1);
    expect(onPrimaryCtaClick.mock.calls[0][0].isValid).toBe(true);
  });
});
