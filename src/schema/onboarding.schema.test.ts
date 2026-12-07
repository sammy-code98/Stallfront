import { describe, expect, it } from "vitest";
import {
  BusinessContactSchema,
  BusinessRegistrationSchema,
  PersonalDetailsSchema,
  StoreTaxSchema,
} from "./onboarding.schema";

const contact = {
  emailAddress: "hello@adirehouse.ng",
  website: "",
  socialMedia: "",
};

describe("onboarding schemas", () => {
  it("accepts Nigerian phone numbers in the usual formats", () => {
    for (const phoneNumber of [
      "08031234567",
      "0803 123 4567",
      "+2348031234567",
      "234 803 123 4567",
    ]) {
      expect(
        BusinessContactSchema.safeParse({ ...contact, phoneNumber }).success,
      ).toBe(true);
    }
    for (const phoneNumber of ["0803123", "+447700900123", "05031234567"]) {
      expect(
        BusinessContactSchema.safeParse({ ...contact, phoneNumber }).success,
      ).toBe(false);
    }
  });

  it("only asks for a NAFDAC number when products need one", () => {
    const base = { nafDacReg: "", nafdacDoc: null, chargesVat: "no" };
    expect(
      StoreTaxSchema.safeParse({ ...base, needsNafdac: "no" }).success,
    ).toBe(true);
    const missing = StoreTaxSchema.safeParse({ ...base, needsNafdac: "yes" });
    expect(missing.success).toBe(false);
    expect(missing.error?.issues[0].path).toEqual(["nafDacReg"]);
    expect(
      StoreTaxSchema.safeParse({
        ...base,
        needsNafdac: "yes",
        nafDacReg: "A1-1234",
      }).success,
    ).toBe(true);
  });

  it("checks CAC numbers and requires the confirmation", () => {
    const valid = {
      bizRegNumber: "RC 1234567",
      taxIdNumber: "12345678-0001",
      registrationDoc: null,
      role: "owner",
      soleOwner: "yes",
      confirmed: true,
    };
    expect(BusinessRegistrationSchema.safeParse(valid).success).toBe(true);
    expect(
      BusinessRegistrationSchema.safeParse({ ...valid, bizRegNumber: "123" })
        .success,
    ).toBe(false);
    expect(
      BusinessRegistrationSchema.safeParse({ ...valid, confirmed: false })
        .success,
    ).toBe(false);
  });

  it("only lets adults sign up", () => {
    const person = { photo: null, nationality: "Nigerian", gender: "female" };
    const year = new Date().getFullYear();
    expect(
      PersonalDetailsSchema.safeParse({
        ...person,
        dateOfBirth: `${year - 30}-01-15`,
      }).success,
    ).toBe(true);
    expect(
      PersonalDetailsSchema.safeParse({
        ...person,
        dateOfBirth: `${year - 10}-01-15`,
      }).success,
    ).toBe(false);
  });
});
