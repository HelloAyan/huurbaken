import { describe, expect, it } from "vitest";
import { type LeadInput, leadSchema, normalizePostcode, toFieldErrors } from "@/features/lead/schema";

const validLead: LeadInput = {
  country: "NL",
  postcode: "1012 AB",
  houseNumber: "12A",
  propertyType: "building",
  units: 6,
  tenancy: "full",
  name: "Jan de Vries",
  email: "jan@example.nl",
  phone: "+31 6 1234 5678",
  preferredContact: "phone",
  message: "",
  consent: true,
  website: "",
};

const errorsFor = (input: Partial<LeadInput>) => {
  const result = leadSchema.safeParse({ ...validLead, ...input });
  return result.success ? {} : toFieldErrors(result.error);
};

describe("leadSchema", () => {
  it("accepts a complete lead", () => {
    expect(leadSchema.safeParse(validLead).success).toBe(true);
  });

  it.each(["1012AB", "1012 ab", "9999 ZZ"])("accepts Dutch postcode %s", (postcode) => {
    expect(errorsFor({ country: "NL", postcode })).toEqual({});
  });

  it.each(["0123 AB", "40213", "1012 A"])("rejects Dutch postcode %s", (postcode) => {
    expect(errorsFor({ country: "NL", postcode })).toEqual({ postcode: "postcodeNL" });
  });

  it("validates German postcodes as five digits", () => {
    expect(errorsFor({ country: "DE", postcode: "40213" })).toEqual({});
    expect(errorsFor({ country: "DE", postcode: "1012 AB" })).toEqual({ postcode: "postcodeDE" });
  });

  it("checks the postcode even while the contact step is still empty", () => {
    // Step 1 is validated before the visitor reaches step 2.
    const errors = errorsFor({
      country: "NL",
      postcode: "40213",
      name: "",
      email: "",
      phone: "",
      consent: false,
    });
    expect(errors.postcode).toBe("postcodeNL");
    expect(errors.name).toBe("required");
  });

  it("returns error codes that the form can translate", () => {
    expect(
      errorsFor({
        postcode: "",
        propertyType: "castle" as never,
        units: 0,
        email: "not-an-email",
        consent: false,
      }),
    ).toEqual({
      postcode: "required",
      propertyType: "choice",
      units: "units",
      email: "email",
      consent: "consent",
    });
  });

  it("requires at least 8 digits in a phone number", () => {
    expect(errorsFor({ phone: "12 34 56" })).toEqual({ phone: "phone" });
    expect(errorsFor({ phone: "+49 (0)211 000 00 00" })).toEqual({});
  });

  it("limits the free-text message", () => {
    expect(errorsFor({ message: "x".repeat(1001) })).toEqual({ message: "tooLong" });
  });
});

describe("normalizePostcode", () => {
  it("formats Dutch postcodes as `1234 AB`", () => {
    expect(normalizePostcode("NL", "1012ab")).toBe("1012 AB");
    expect(normalizePostcode("NL", " 1012  AB ")).toBe("1012 AB");
  });

  it("keeps German postcodes as digits", () => {
    expect(normalizePostcode("DE", " 40213 ")).toBe("40213");
  });
});
