export type DeviceType = "Mobile" | "Desktop";
export type DeviceSource = "mSite" | "WebApp";

export interface DeviceTypeResult {
  type: DeviceType | null;
  source: DeviceSource | null;
}

const getDeviceType = (): DeviceTypeResult => {
    if (typeof window === "undefined") {
      return { type: null as DeviceType | null, source: null as DeviceSource | null };
    } else if (window.navigator.userAgent.match(/mobile|iPad|Android|Touch/i)) {
      return { type: "Mobile" as DeviceType, source: "mSite" as DeviceSource };
    } else {
      return { type: "Desktop" as DeviceType, source: "WebApp" as DeviceSource };
    }
  };
  
  export { getDeviceType };
  