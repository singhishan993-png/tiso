import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const enquirySchema = z.object({
  full_name: z.string().trim().min(2, "Please enter your full name").max(120),
  business_name: z.string().trim().max(160).optional().default(""),
  email: z.string().trim().email("Please enter a valid email address").max(200),
  phone: z.string().trim().min(7, "Please enter a reachable phone number").max(40),
  website_type: z.string().trim().min(2, "Please choose a website type").max(120),
  package: z.string().trim().max(60).optional().default("Not sure yet"),
  budget: z.string().trim().max(60).optional().default(""),
  requirements: z
    .string()
    .trim()
    .min(10, "Please tell us a little more about the project")
    .max(4000),
});

export const createEnquiry = createServerFn({ method: "POST" })
  .validator(enquirySchema)
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    const record = await base44.asServiceRole.entities.Enquiry.create({
      full_name: data.full_name,
      business_name: data.business_name || "",
      email: data.email,
      phone: data.phone,
      website_type: data.website_type,
      package: data.package || "Not sure yet",
      budget: data.budget || "",
      requirements: data.requirements,
      status: "New",
    });
    return { ok: true, id: record.id };
  });