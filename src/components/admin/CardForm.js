"use client";

import { createCardAction, updateCardAction } from "@/actions/cards";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { BLOOD_GROUPS, DISTRICTS } from "@/utils/constants";
import { cn } from "@/utils/cn";
import { zodResolver } from "@hookform/resolvers/zod";
import { ImagePlus, Upload } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const formSchema = z.object({
  name: z.string().min(1, "Name is required").min(2, "Name must be at least 2 characters"),
  district: z.string().min(1, "District is required"),
  address: z.string().min(1, "Address is required"),
  phoneNumber: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^[0-9+\-\s()]{10,15}$/, "Please enter a valid phone number"),
  bloodGroup: z.string().min(1, "Blood group is required"),
  facebook: z.string().optional(),
  instagram: z.string().optional(),
  linkedin: z.string().optional(),
  email: z.string().optional(),
});

const compressImage = (file, maxWidth = 1000, maxHeight = 1000, quality = 0.85) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new window.Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error("Canvas to Blob conversion failed"));
              return;
            }
            const compressedFile = new File([blob], file.name.substring(0, file.name.lastIndexOf('.')) + ".jpg", {
              type: "image/jpeg",
              lastModified: Date.now(),
            });
            resolve(compressedFile);
          },
          "image/jpeg",
          quality
        );
      };
      img.onerror = (err) => reject(err);
    };
    reader.onerror = (err) => reject(err);
  });
};

export default function CardForm({ card = null, mode = "create" }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState(card?.imageUrl || null);
  const [selectedFile, setSelectedFile] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: card?.name || "",
      district: card?.district || "",
      address: card?.address || "",
      phoneNumber: card?.phoneNumber || "",
      bloodGroup: card?.bloodGroup || "",
      facebook: card?.facebook || "",
      instagram: card?.instagram || "",
      linkedin: card?.linkedin || "",
      email: card?.email || "",
    },
  });

  useEffect(() => {
    if (card) {
      reset({
        name: card.name || "",
        district: card.district || "",
        address: card.address || "",
        phoneNumber: card.phoneNumber || "",
        bloodGroup: card.bloodGroup || "",
        facebook: card.facebook || "",
        instagram: card.instagram || "",
        linkedin: card.linkedin || "",
        email: card.email || "",
      });
      setImagePreview(card.imageUrl || null);
    }
  }, [card, reset]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (data) => {
    if (mode === "create" && !selectedFile) {
      toast.error("Please upload an image");
      return;
    }

    if (mode === "edit" && !selectedFile && !card?.imageUrl) {
      toast.error("Please upload an image");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("district", data.district);
    formData.append("address", data.address);
    formData.append("phoneNumber", data.phoneNumber);
    formData.append("bloodGroup", data.bloodGroup);
    formData.append("facebook", data.facebook || "");
    formData.append("instagram", data.instagram || "");
    formData.append("linkedin", data.linkedin || "");
    formData.append("email", data.email || "");

    if (selectedFile) {
      let fileToUpload = selectedFile;
      // Compress if it is an image and is larger than 200KB or to optimize overall upload speed
      if (selectedFile.type.startsWith("image/") && selectedFile.size > 200 * 1024) {
        try {
          fileToUpload = await compressImage(selectedFile, 1000, 1000, 0.85);
        } catch (err) {
          console.error("Failed to compress image, using original file:", err);
        }
      }
      formData.append("image", fileToUpload);
    }

    if (mode === "edit") {
      formData.append("id", card.id);
      formData.append("existingImageUrl", card.imageUrl || "");
    }

    const result =
      mode === "edit"
        ? await updateCardAction(formData)
        : await createCardAction(formData);

    if (result.success) {
      toast.success(
        mode === "edit" ? "Card updated successfully!" : "Card created successfully!"
      );
      router.push("/admin/manage");
      router.refresh();
    } else {
      if (result.errors) {
        Object.values(result.errors).flat().forEach((msg) => toast.error(msg));
      } else {
        toast.error(result.message || "Something went wrong");
      }
    }

    setLoading(false);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-2xl border border-slate-200/60 bg-white/60 p-6 shadow-soft backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-900/60 sm:p-8"
    >
      <div className="mb-8">
        <label className="mb-3 block text-sm font-medium text-slate-700 dark:text-slate-200">
          Profile Image {mode === "create" && <span className="text-red-500">*</span>}
        </label>
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <div
            className={cn(
              "relative flex h-32 w-32 items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 dark:border-slate-600 dark:bg-slate-800",
              imagePreview && "border-solid border-brand-500"
            )}
          >
            {imagePreview ? (
              <Image
                src={imagePreview}
                alt="Preview"
                fill
                className="object-cover"
                unoptimized
              />
            ) : (
              <ImagePlus className="h-10 w-10 text-slate-400" />
            )}
          </div>
          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-all hover:border-brand-500 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <Upload className="h-4 w-4" />
            Upload Image
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />
          </label>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Name *"
          placeholder="Full name"
          error={errors.name?.message}
          {...register("name")}
        />

        <Select
          label="District *"
          error={errors.district?.message}
          defaultValue={card?.district || ""}
          {...register("district")}
        >
          <option value="">Select district</option>
          {DISTRICTS.map((district) => (
            <option key={district} value={district}>
              {district}
            </option>
          ))}
        </Select>

        <div className="sm:col-span-2">
          <Textarea
            label="Address *"
            placeholder="Full address"
            error={errors.address?.message}
            {...register("address")}
          />
        </div>

        <Input
          label="Phone Number *"
          placeholder="+880 1XXX-XXXXXX"
          error={errors.phoneNumber?.message}
          {...register("phoneNumber")}
        />

        <Select
          label="Blood Group *"
          error={errors.bloodGroup?.message}
          defaultValue={card?.bloodGroup || ""}
          {...register("bloodGroup")}
        >
          <option value="">Select blood group</option>
          {BLOOD_GROUPS.map((group) => (
            <option key={group} value={group}>
              {group}
            </option>
          ))}
        </Select>

        <Input
          label="Facebook Link"
          placeholder="https://facebook.com/username"
          error={errors.facebook?.message}
          {...register("facebook")}
        />

        <Input
          label="Instagram Link"
          placeholder="https://instagram.com/username"
          error={errors.instagram?.message}
          {...register("instagram")}
        />

        <Input
          label="LinkedIn Link"
          placeholder="https://linkedin.com/in/username"
          error={errors.linkedin?.message}
          {...register("linkedin")}
        />

        <Input
          label="Gmail / Email"
          type="email"
          placeholder="email@example.com"
          error={errors.email?.message}
          {...register("email")}
        />
      </div>

      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button
          type="button"
          variant="secondary"
          onClick={() => router.back()}
        >
          Cancel
        </Button>
        <Button type="submit" loading={loading}>
          {mode === "edit" ? "Update Card" : "Create Card"}
        </Button>
      </div>
    </form>
  );
}
