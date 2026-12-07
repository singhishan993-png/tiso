import { createContext, useCallback, useContext, useMemo, useState } from "react";

const EnquiryContext = createContext(null);

const empty = { package: "", websiteType: "", nonce: 0 };

export function EnquiryProvider({ children }) {
  const [selection, setSelection] = useState(empty);

  const requestEnquiry = useCallback((payload = {}) => {
    setSelection((prev) => ({ ...prev, ...payload, nonce: prev.nonce + 1 }));
    if (typeof window === "undefined") return;
    window.setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  }, []);

  const value = useMemo(() => ({ selection, requestEnquiry }), [selection, requestEnquiry]);

  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}

export function useEnquiry() {
  return useContext(EnquiryContext) ?? { selection: empty, requestEnquiry: () => {} };
}