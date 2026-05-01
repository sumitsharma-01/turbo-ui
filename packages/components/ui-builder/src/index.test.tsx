import React from "react";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import Uibuilder from "./index";
// import { createDefaultRegistry, getRegistryResource } from "./registry";
import type { SchemaNode } from "./types";
// import { MODULE_IMPORTERS } from "../../../../utils/widget-types";

class TestErrorBoundary extends React.Component<
  React.PropsWithChildren<{ fallbackText?: string }>,
  { hasError: boolean }
> {
  constructor(props: React.PropsWithChildren<{ fallbackText?: string }>) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {}

  render() {
    if (this.state.hasError) {
      return <div>{this.props.fallbackText || "Error occurred"}</div>;
    }
    return this.props.children;
  }
}

const ImageLoader = () => <img src="" alt="" />;

// Silence expected console errors/warnings for intentional throw/Suspense tests
let originalConsoleError: (...args: unknown[]) => void;
let consoleErrorSpy: jest.SpyInstance;

beforeAll(() => {
  originalConsoleError = console.error;
  consoleErrorSpy = jest
    .spyOn(console, "error")
    .mockImplementation((...args: unknown[]) => {
      const text = String(args[0] ?? "");
      if (
        text.includes("A suspended resource finished loading inside a test") ||
        text.includes("Uncaught [Error: boom]") ||
        text.includes("Uncaught [Error: load fail]") ||
        text.includes("The above error occurred in the") ||
        text.includes(
          "React will try to recreate this component tree from scratch",
        ) ||
        text.includes("Consider adding an error boundary")
      ) {
        return;
      }
      originalConsoleError(...args);
    });
});

afterAll(() => {
  consoleErrorSpy?.mockRestore();
});

describe("UiBuilder Uibuilder", () => {
  it("renders eager components without Suspense errors", async () => {
    const schema: SchemaNode[] = [
      {
        type: "BUTTON",
        props: { cta: { text: "Demo" }, onClick: () => {} },
        lazy: false,
      },
    ];
    render(
      <React.Suspense fallback={<div>Loading...</div>}>
        <Uibuilder
          schema={schema}
          errorBoundary={TestErrorBoundary}
          ImageLoader={ImageLoader}
        />
      </React.Suspense>,
    );
    expect(await screen.findByText("Demo")).toBeTruthy();
  });

  // it("renders lazy components within Suspense", async () => {
  //   const schema: SchemaNode[] = [
  //     {
  //       type: "BUTTON",
  //       props: { cta: { text: "Lazy Demo" } },
  //       lazy: true,
  //     },
  //   ];
  //   render(
  //     <React.Suspense fallback={<div>Loading...</div>}>
  //       <Uibuilder schema={schema} errorBoundary={TestErrorBoundary} />
  //     </React.Suspense>,
  //   );
  //   expect(await screen.findByText("Lazy Demo")).toBeTruthy();
  // });

  // it("renders fallback when child component throws (ErrorBoundary path)", async () => {
  //   const original = MODULE_IMPORTERS.BUTTON;
  //   MODULE_IMPORTERS.BUTTON = {
  //     node: async () => ({
  //       default: () => {
  //         throw new Error("boom");
  //       },
  //     }),
  //   } as unknown as typeof MODULE_IMPORTERS.BUTTON;

  //   const schema: SchemaNode[] = [{ type: "BUTTON", lazy: false }];

  //   const ErrorBoundaryWithOops: React.FC<React.PropsWithChildren> = ({
  //     children,
  //   }) => <TestErrorBoundary fallbackText="Oops">{children}</TestErrorBoundary>;

  //   render(
  //     <React.Suspense fallback={<div>Loading...</div>}>
  //       <Uibuilder schema={schema} errorBoundary={ErrorBoundaryWithOops} />
  //     </React.Suspense>,
  //   );

  //   expect(await screen.findByText("Oops")).toBeInTheDocument();

  //   MODULE_IMPORTERS.BUTTON = original;
  // });

  // it("handles registry import failure (error branch in resource.read)", async () => {
  //   class TestBoundary extends React.Component<
  //     { children?: React.ReactNode },
  //     { hasError: boolean }
  //   > {
  //     constructor(props: { children?: React.ReactNode }) {
  //       super(props);
  //       this.state = { hasError: false };
  //     }
  //     static getDerivedStateFromError() {
  //       return { hasError: true };
  //     }
  //     render() {
  //       if (this.state.hasError) return <div>RegFail</div>;
  //       return this.props.children as React.ReactElement;
  //     }
  //   }

  //   const original = MODULE_IMPORTERS.BUTTON;
  //   MODULE_IMPORTERS.BUTTON = {
  //     node: () => Promise.reject(new Error("load fail")),
  //   } as unknown as typeof MODULE_IMPORTERS.BUTTON;

  //   const schema: SchemaNode[] = [{ type: "BUTTON", lazy: false }];

  //   render(
  //     <React.Suspense fallback={<div>Loading...</div>}>
  //       <TestBoundary>
  //         <Uibuilder schema={schema} errorBoundary={TestErrorBoundary} />
  //       </TestBoundary>
  //     </React.Suspense>,
  //   );

  //   expect(await screen.findByText("RegFail")).toBeInTheDocument();

  //   MODULE_IMPORTERS.BUTTON = original;
  // });

  // it("renders null when child throws and no fallback is provided", async () => {
  //   const original = MODULE_IMPORTERS.BUTTON;
  //   MODULE_IMPORTERS.BUTTON = {
  //     node: async () => ({
  //       default: () => {
  //         throw new Error("boom");
  //       },
  //     }),
  //   } as unknown as typeof MODULE_IMPORTERS.BUTTON;

  //   const schema: SchemaNode[] = [{ type: "BUTTON", lazy: false }];

  //   const { container } = render(
  //     <Uibuilder schema={schema} errorBoundary={TestErrorBoundary} />,
  //   );
  //   expect(container.innerHTML).toBe("");

  //   MODULE_IMPORTERS.BUTTON = original;
  // });

  // it("renders lazy component with inner Suspense null fallback when fallback prop is undefined", async () => {
  //   const original = MODULE_IMPORTERS.BUTTON;
  //   MODULE_IMPORTERS.BUTTON = {
  //     node: async () => ({
  //       default: () => <div>Lazy Bare</div>,
  //     }),
  //   } as unknown as typeof MODULE_IMPORTERS.BUTTON;

  //   const schema: SchemaNode[] = [{ type: "BUTTON", lazy: true }];

  //   render(
  //     <React.Suspense fallback={<div>Outer</div>}>
  //       {/* no fallback prop passed -> inner Suspense uses null */}
  //       <Uibuilder schema={schema} errorBoundary={TestErrorBoundary} />
  //     </React.Suspense>,
  //   );
  //   expect(await screen.findByText("Lazy Bare")).toBeTruthy();

  //   MODULE_IMPORTERS.BUTTON = original;
  // });

  // it("renders empty output if importer default export is not a component (ensureComponent else branch)", async () => {
  //   const original = MODULE_IMPORTERS.BUTTON;
  //   MODULE_IMPORTERS.BUTTON = {
  //     node: async () => ({ default: 42 as unknown as never }),
  //   } as unknown as typeof MODULE_IMPORTERS.BUTTON;

  //   const schema: SchemaNode[] = [{ type: "BUTTON", lazy: false }];
  //   const { container } = render(
  //     <Uibuilder schema={schema} errorBoundary={TestErrorBoundary} />,
  //   );
  //   expect(container.innerHTML).toBe("");

  //   MODULE_IMPORTERS.BUTTON = original;
  // });

  // it("createDefaultRegistry yields null-rendering component when importer default is not a function", async () => {
  //   const original = MODULE_IMPORTERS.BUTTON;
  //   MODULE_IMPORTERS.BUTTON = {
  //     node: async () => ({ default: 0 as unknown as never }),
  //   } as unknown as typeof MODULE_IMPORTERS.BUTTON;

  //   const registry = await createDefaultRegistry([
  //     { type: "BUTTON", lazy: false },
  //   ]);
  //   const Comp = (registry.BUTTON as { node: React.ComponentType })
  //     .node as React.ComponentType;
  //   const { container } = render(<Comp />);
  //   expect(container.innerHTML).toBe("");

  //   MODULE_IMPORTERS.BUTTON = original;
  // });

  // it("createDefaultRegistry ignores unknown and missing types", async () => {
  //   const regUnknown = await createDefaultRegistry([
  //     { type: "not-registered" } as unknown as SchemaNode,
  //   ]);
  //   expect(Object.keys(regUnknown)).toHaveLength(0);

  //   const regMissing = await createDefaultRegistry([
  //     {} as unknown as SchemaNode,
  //   ]);
  //   expect(Object.keys(regMissing)).toHaveLength(0);
  // });

  // it("getRegistryResource fast path returns empty registry for unknown types without suspending", () => {
  //   const resource = getRegistryResource([
  //     { type: "not-registered" } as unknown as SchemaNode,
  //   ]);
  //   expect(resource.read()).toEqual({});
  // });

  // it("getRegistryResource caches resource by schema reference", () => {
  //   const schemaRef = [{ type: "not-registered" } as unknown as SchemaNode];
  //   const r1 = getRegistryResource(schemaRef as unknown as SchemaNode[]);
  //   const r2 = getRegistryResource(schemaRef as unknown as SchemaNode[]);
  //   expect(r1).toBe(r2);
  //   expect(r1.read()).toEqual({});
  // });

  // it("createDefaultRegistry returns empty registry when called with no schema (default param)", async () => {
  //   const reg = await createDefaultRegistry();
  //   expect(Object.keys(reg)).toHaveLength(0);
  // });

  // it("getRegistryResource returns empty registry when called with no schema (default param)", () => {
  //   const res = getRegistryResource();
  //   expect(res.read()).toEqual({});
  // });

  // it("getRegistryResource returns cached successful resource for known types", async () => {
  //   const original = MODULE_IMPORTERS.BUTTON;
  //   MODULE_IMPORTERS.BUTTON = {
  //     node: async () => ({
  //       default: () => <div>Btn OK</div>,
  //     }),
  //   } as unknown as typeof MODULE_IMPORTERS.BUTTON;

  //   const schemaRef = [
  //     { type: "BUTTON", lazy: false } as unknown as SchemaNode,
  //   ];

  //   render(
  //     <React.Suspense fallback={<div>Loading...</div>}>
  //       <Uibuilder schema={schemaRef} errorBoundary={TestErrorBoundary} />
  //     </React.Suspense>,
  //   );
  //   expect(await screen.findByText("Btn OK")).toBeInTheDocument();

  //   const resource = getRegistryResource(schemaRef as unknown as SchemaNode[]);
  //   const reg = resource.read();
  //   expect(typeof (reg.BUTTON as { node: unknown }).node).toBe("function");

  //   MODULE_IMPORTERS.BUTTON = original;
  // });

  // it("getRegistryResource handles undefined nodes alongside known types", async () => {
  //   const original = MODULE_IMPORTERS.BUTTON;
  //   MODULE_IMPORTERS.BUTTON = {
  //     node: async () => ({
  //       default: () => <div>Btn Mixed</div>,
  //     }),
  //   } as unknown as typeof MODULE_IMPORTERS.BUTTON;

  //   const schemaMix = [
  //     undefined,
  //     { type: "BUTTON", lazy: false } as unknown as SchemaNode,
  //   ] as unknown as SchemaNode[];

  //   render(
  //     <React.Suspense fallback={<div>Loading...</div>}>
  //       <Uibuilder schema={schemaMix} errorBoundary={TestErrorBoundary} />
  //     </React.Suspense>,
  //   );
  //   expect(await screen.findByText("Btn Mixed")).toBeInTheDocument();

  //   MODULE_IMPORTERS.BUTTON = original;
  // });

  // it("observes node and triggers onInview with key and type once", async () => {
  //   const original = MODULE_IMPORTERS.BUTTON;
  //   MODULE_IMPORTERS.BUTTON = {
  //     node: async () => ({
  //       default: () => <div>Observed Btn</div>,
  //     }),
  //   } as unknown as typeof MODULE_IMPORTERS.BUTTON;

  //   const onInview = jest.fn();

  //   let lastObserver: {
  //     observe: jest.Mock;
  //     unobserve: jest.Mock;
  //     disconnect: jest.Mock;
  //   } | null = null;

  //   const originalIO = (window as unknown as { IntersectionObserver?: unknown })
  //     .IntersectionObserver as unknown;

  //   (
  //     window as unknown as { IntersectionObserver: unknown }
  //   ).IntersectionObserver = jest.fn().mockImplementation(() => {
  //     lastObserver = {
  //       observe: jest.fn(),
  //       unobserve: jest.fn(),
  //       disconnect: jest.fn(),
  //     };
  //     // store cb on the mock via closure; we'll retrieve it from mock.calls later
  //     return lastObserver as unknown as IntersectionObserver;
  //   });

  //   const schema: SchemaNode[] = [
  //     {
  //       type: "BUTTON",
  //       key: "MyBtn",
  //       observer: {
  //         enabled: true,
  //         threshold: 0,
  //         once: true,
  //       },
  //       lazy: false,
  //       props: {
  //         children: "Click",
  //         actions: { onInview },
  //       },
  //     } as unknown as SchemaNode,
  //   ];

  //   render(<Uibuilder schema={schema} errorBoundary={TestErrorBoundary} />);

  //   expect(await screen.findByText("Observed Btn")).toBeInTheDocument();

  //   // Simulate intersection
  //   const ioMock = (window as unknown as { IntersectionObserver: jest.Mock })
  //     .IntersectionObserver as unknown as jest.Mock;
  //   const cbFn = ioMock.mock.calls[0][0] as (
  //     entries: IntersectionObserverEntry[],
  //     observer: IntersectionObserver,
  //   ) => void;
  //   expect(typeof cbFn).toBe("function");
  //   expect(lastObserver).toBeTruthy();
  //   cbFn(
  //     [
  //       {
  //         isIntersecting: true,
  //         target: document.createElement("div"),
  //       } as unknown as IntersectionObserverEntry,
  //     ],
  //     lastObserver as unknown as IntersectionObserver,
  //   );

  //   expect(onInview).toHaveBeenCalledTimes(1);
  //   expect(onInview).toHaveBeenCalledWith({
  //     entries: [
  //       {
  //         isIntersecting: true,
  //         target: expect.any(HTMLElement),
  //       },
  //     ],
  //     key: "MyBtn",
  //     type: "BUTTON",
  //   });
  //   cbFn(
  //     [
  //       {
  //         isIntersecting: true,
  //         target: document.createElement("div"),
  //       } as unknown as IntersectionObserverEntry,
  //     ],
  //     lastObserver as unknown as IntersectionObserver,
  //   );
  //   expect(onInview).toHaveBeenCalledTimes(1);

  //   // Cleanup
  //   (
  //     window as unknown as { IntersectionObserver?: unknown }
  //   ).IntersectionObserver = originalIO;
  //   MODULE_IMPORTERS.BUTTON = original;
  // });
});
