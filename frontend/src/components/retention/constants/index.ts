import type { BusinessId, SampleBusiness } from "../types";
import { supplierBusiness } from "./supplier";
import { tennisBusiness } from "./tennis";

export * from "./copy";

export const sampleBusinesses: Record<BusinessId, SampleBusiness> = {
  tennis: tennisBusiness,
  supplier: supplierBusiness,
};
