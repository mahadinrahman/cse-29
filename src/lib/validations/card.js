import { z } from "zod";
import { BLOOD_GROUPS, DISTRICTS } from "@/utils/constants";

const optionalUrl = z
  .string()
  .optional()
  .or(z.literal(""))
  .refine(
    (val) => !val || val.startsWith("http://") || val.startsWith("https://"),
    { message: "Must be a valid URL starting with http:// or https://" }
  );

const optionalEmail = z
  .string()
  .optional()
  .or(z.literal(""))
  .refine((val) => !val || z.string().email().safeParse(val).success, {
    message: "Please enter a valid email address",
  });

export const cardSchema = z.object({
  imageUrl: z.string().min(1, "Image is required"),
  name: z
    .string()
    .min(1, "Name is required")
    .min(2, "Name must be at least 2 characters"),
  district: z
    .string()
    .min(1, "District is required")
    .refine((val) => DISTRICTS.includes(val), {
      message: "Please select a valid district",
    }),
  address: z.string().min(1, "Address is required"),
  phoneNumber: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^[0-9+\-\s()]{10,15}$/, "Please enter a valid phone number"),
  bloodGroup: z
    .string()
    .min(1, "Blood group is required")
    .refine((val) => BLOOD_GROUPS.includes(val), {
      message: "Please select a valid blood group",
    }),
  facebook: optionalUrl,
  instagram: optionalUrl,
  linkedin: optionalUrl,
  email: optionalEmail,
});

export const cardFormSchema = cardSchema.omit({ imageUrl: true }).extend({
  image: z.any().refine((file) => file instanceof File && file.size > 0, {
    message: "Image is required",
  }),
});

export const cardUpdateSchema = cardSchema.extend({
  id: z.string().min(1, "Card ID is required"),
});

export const cardUpdateFormSchema = cardUpdateSchema
  .omit({ imageUrl: true })
  .extend({
    image: z.any().optional(),
    existingImageUrl: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.image instanceof File && data.image.size > 0) return true;
      return Boolean(data.existingImageUrl);
    },
    {
      message: "Image is required",
      path: ["image"],
    }
  );
