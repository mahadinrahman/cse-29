"use server";

import { getCardsCollection } from "@/database/mongodb";
import { fileToBase64, uploadToImageBB } from "@/lib/imagebb";
import { requireAdmin } from "@/lib/session";
import { cardSchema } from "@/lib/validations/card";
import { ObjectId } from "mongodb";
import { revalidatePath } from "next/cache";

async function verifyAdmin() {
  await requireAdmin();
}

function sanitizeOptional(value) {
  if (!value || value.trim() === "") {
    return null;
  }
  return value.trim();
}

export async function createCardAction(formData) {
  try {
    await verifyAdmin();

    const imageFile = formData.get("image");
    let imageUrl = formData.get("imageUrl");

    if (imageFile instanceof File && imageFile.size > 0) {
      const base64 = await fileToBase64(imageFile);
      imageUrl = await uploadToImageBB(base64, formData.get("name") || "card");
    }

    const rawData = {
      imageUrl,
      name: formData.get("name"),
      district: formData.get("district"),
      address: formData.get("address"),
      phoneNumber: formData.get("phoneNumber"),
      bloodGroup: formData.get("bloodGroup"),
      facebook: formData.get("facebook"),
      instagram: formData.get("instagram"),
      linkedin: formData.get("linkedin"),
      email: formData.get("email"),
    };

    const parsed = cardSchema.safeParse(rawData);

    if (!parsed.success) {
      return {
        success: false,
        errors: parsed.error.flatten().fieldErrors,
        message: "Validation failed",
      };
    }

    const cards = await getCardsCollection();
    const now = new Date();

    const result = await cards.insertOne({
      ...parsed.data,
      facebook: sanitizeOptional(parsed.data.facebook),
      instagram: sanitizeOptional(parsed.data.instagram),
      linkedin: sanitizeOptional(parsed.data.linkedin),
      email: sanitizeOptional(parsed.data.email),
      createdAt: now,
      updatedAt: now,
    });

    revalidatePath("/cards");
    revalidatePath("/admin/manage");

    return {
      success: true,
      cardId: result.insertedId.toString(),
    };
  } catch (error) {
    return {
      success: false,
      message: error.message || "Failed to create card",
    };
  }
}

export async function updateCardAction(formData) {
  try {
    await verifyAdmin();

    const cardId = formData.get("id");

    if (!cardId || !ObjectId.isValid(cardId)) {
      return { success: false, message: "Invalid card ID" };
    }

    const imageFile = formData.get("image");
    let imageUrl = formData.get("existingImageUrl");

    if (imageFile instanceof File && imageFile.size > 0) {
      const base64 = await fileToBase64(imageFile);
      imageUrl = await uploadToImageBB(base64, formData.get("name") || "card");
    }

    const rawData = {
      id: cardId,
      imageUrl,
      name: formData.get("name"),
      district: formData.get("district"),
      address: formData.get("address"),
      phoneNumber: formData.get("phoneNumber"),
      bloodGroup: formData.get("bloodGroup"),
      facebook: formData.get("facebook"),
      instagram: formData.get("instagram"),
      linkedin: formData.get("linkedin"),
      email: formData.get("email"),
    };

    const validation = cardSchema.safeParse({
      imageUrl: rawData.imageUrl,
      name: rawData.name,
      district: rawData.district,
      address: rawData.address,
      phoneNumber: rawData.phoneNumber,
      bloodGroup: rawData.bloodGroup,
      facebook: rawData.facebook,
      instagram: rawData.instagram,
      linkedin: rawData.linkedin,
      email: rawData.email,
    });

    if (!validation.success) {
      return {
        success: false,
        errors: validation.error.flatten().fieldErrors,
        message: "Validation failed",
      };
    }

    const cards = await getCardsCollection();
    const result = await cards.updateOne(
      { _id: new ObjectId(cardId) },
      {
        $set: {
          ...validation.data,
          facebook: sanitizeOptional(validation.data.facebook),
          instagram: sanitizeOptional(validation.data.instagram),
          linkedin: sanitizeOptional(validation.data.linkedin),
          email: sanitizeOptional(validation.data.email),
          updatedAt: new Date(),
        },
      }
    );

    if (result.matchedCount === 0) {
      return { success: false, message: "Card not found" };
    }

    revalidatePath("/cards");
    revalidatePath("/admin/manage");

    return { success: true };
  } catch (error) {
    return {
      success: false,
      message: error.message || "Failed to update card",
    };
  }
}

export async function deleteCardAction(cardId) {
  try {
    await verifyAdmin();

    if (!cardId || !ObjectId.isValid(cardId)) {
      return { success: false, message: "Invalid card ID" };
    }

    const cards = await getCardsCollection();
    const result = await cards.deleteOne({ _id: new ObjectId(cardId) });

    if (result.deletedCount === 0) {
      return { success: false, message: "Card not found" };
    }

    revalidatePath("/cards");
    revalidatePath("/admin/manage");

    return { success: true };
  } catch (error) {
    return {
      success: false,
      message: error.message || "Failed to delete card",
    };
  }
}

function serializeDoc(doc) {
  if (!doc) return null;
  const serialized = { ...doc };
  if (serialized._id) {
    serialized.id = serialized._id.toString();
    delete serialized._id;
  }
  if (serialized.createdAt instanceof Date) {
    serialized.createdAt = serialized.createdAt.toISOString();
  }
  if (serialized.updatedAt instanceof Date) {
    serialized.updatedAt = serialized.updatedAt.toISOString();
  }
  return serialized;
}

export async function getCards(search = "", district = "") {
  const cards = await getCardsCollection();
  const query = {};

  if (district) {
    query.district = district;
  }

  if (search) {
    query.name = { $regex: search, $options: "i" };
  }

  const results = await cards
    .find(query)
    .sort({ createdAt: 1 })
    .toArray();

  return results.map(serializeDoc);
}

export async function getCardById(cardId) {
  if (!cardId || !ObjectId.isValid(cardId)) {
    return null;
  }

  const cards = await getCardsCollection();
  const card = await cards.findOne({ _id: new ObjectId(cardId) });

  if (!card) {
    return null;
  }

  return serializeDoc(card);
}

export async function getDistrictsFromCards() {
  const cards = await getCardsCollection();
  const districts = await cards.distinct("district");
  return districts.sort();
}
