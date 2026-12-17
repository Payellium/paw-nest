
"use client";

import React, { useState } from "react";
import Link from "next/link";

interface FormData {
  name: string;
  breed: string;
  ageInMonths: string;
  gender: string;
  location: string;
  personality: string;
  description: string;
  vaccinated: boolean;
  neutered: boolean;
  specialNeeds: boolean;
}

const initialForm: FormData = {
  name: "",
  breed: "",
  ageInMonths: "",
  gender: "",
  location: "",
  personality: "",
  description: "",
  vaccinated: false,
  neutered: false,
  specialNeeds: false,
};

export default function PutForAdoptionPage() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };

  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) {
      setImageFile(null);
      return;
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setError("Please select a JPG, PNG, or WebP image.");
      setImageFile(null);
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be 5 MB or less.");
      setImageFile(null);
      e.target.value = "";
      return;
    }

    setError("");
    setImageFile(file);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!imageFile) {
      setError("Please upload a photo of your cat.");
      return;
    }

    const personalities = form.personality
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    if (personalities.length === 0) {
      setError("Please enter at least one personality trait.");
      return;
    }

    try {
      setLoading(true);

      // Step 1: Upload the cat image
      const imageFormData = new FormData();
      imageFormData.append("image", imageFile);

      const uploadResponse = await fetch(
        "/api/cats/upload-image",
        {
          method: "POST",
          body: imageFormData,
        }
      );

      const uploadData = await uploadResponse.json();

      if (!uploadResponse.ok || !uploadData.success || !uploadData.image) {
        throw new Error(
          uploadData.message || "Failed to upload the cat image."
        );
      }

      // Step 2: Submit the cat listing
      const catResponse = await fetch("/api/cats", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          breed: form.breed.trim(),
          ageInMonths: Number(form.ageInMonths),
          gender: form.gender,
          location: form.location.trim(),
          image: uploadData.image,
          personality: personalities,
          description: form.description.trim(),
          vaccinated: form.vaccinated,
          neutered: form.neutered,
          specialNeeds: form.specialNeeds,
        }),
      });

      const catData = await catResponse.json();

      if (!catResponse.ok || !catData.success) {
        throw new Error(
          catData.message || "Failed to submit your rehoming listing."
        );
      }

      setSubmitted(true);
      setForm(initialForm);
      setImageFile(null);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-purple-100 bg-white px-4 py-3 text-gray-700 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100";

  if (submitted) {
    return (
      <main className="min-h-screen bg-[#F8FAFC] px-4 py-16">
        <div className="mx-auto max-w-xl rounded-3xl bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl">
            ✓
          </div>

          <h1 className="mb-3 text-3xl font-bold text-[#292044]">
            Listing Submitted!
          </h1>

          <p className="mb-6 text-gray-600">
            Thank you for helping a cat find a loving home.
            Your listing has been submitted and is waiting for
            admin review. It will appear on the adoption page
            after approval.
          </p>

          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/my-account/my-rehoming"
              className="rounded-xl bg-[#7C3AED] px-6 py-3 font-semibold text-white transition hover:bg-[#6D28D9]"
            >
              View My Listings
            </Link>

            <Link
              href="/adopt"
              className="rounded-xl border border-purple-200 px-6 py-3 font-semibold text-[#7C3AED] transition hover:bg-purple-50"
            >
              Browse Cats
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8FAFC] px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <span className="mb-3 inline-block rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-[#7C3AED]">
            Give Them a New Beginning
          </span>

          <h1 className="mb-4 text-3xl font-bold text-[#292044] sm:text-4xl">
            Put Your Cat Up for Rehoming
          </h1>

          <p className="mx-auto max-w-2xl text-gray-600">
            Share your cat&apos;s details with us. We&apos;ll
            review your listing before making it visible to
            potential adopters.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-8 rounded-3xl bg-white p-6 shadow-sm sm:p-10 lg:p-12"
        >
          {/* Basic Information */}
          <section>
            <h2 className="mb-5 text-2xl font-bold text-[#292044]">
              Cat Information
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block font-semibold text-gray-700">
                  Cat&apos;s Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter cat's name"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className="mb-2 block font-semibold text-gray-700">
                  Breed *
                </label>
                <input
                  type="text"
                  name="breed"
                  value={form.breed}
                  onChange={handleChange}
                  placeholder="e.g. Persian, Domestic Shorthair"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className="mb-2 block font-semibold text-gray-700">
                  Age (in months) *
                </label>
                <input
                  type="number"
                  name="ageInMonths"
                  value={form.ageInMonths}
                  onChange={handleChange}
                  placeholder="e.g. 12"
                  min="0"
                  step="1"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className="mb-2 block font-semibold text-gray-700">
                  Gender *
                </label>
                <select
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                  className={inputClass}
                  required
                >
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block font-semibold text-gray-700">
                  Location *
                </label>
                <input
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="e.g. Uttara, Dhaka"
                  className={inputClass}
                  required
                />
              </div>
            </div>
          </section>

          <div className="border-t border-purple-100" />

          {/* Cat Image */}
          <section>
            <h2 className="mb-3 text-2xl font-bold text-[#292044]">
              Cat Photo
            </h2>

            <p className="mb-4 text-gray-600">
              Upload a clear photo so potential adopters can
              see your cat.
            </p>

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-purple-200 bg-purple-50/50 p-8 text-center transition hover:bg-purple-50">
              <span className="mb-2 text-3xl">📷</span>

              <span className="font-semibold text-[#7C3AED]">
                {imageFile ? imageFile.name : "Choose a cat photo"}
              </span>

              <span className="mt-2 text-sm text-gray-500">
                JPG, PNG or WebP · Maximum 5 MB
              </span>

              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          </section>

          <div className="border-t border-purple-100" />

          {/* Personality and Description */}
          <section>
            <h2 className="mb-5 text-2xl font-bold text-[#292044]">
              Personality & Description
            </h2>

            <div className="space-y-5">
              <div>
                <label className="mb-2 block font-semibold text-gray-700">
                  Personality Traits *
                </label>

                <input
                  type="text"
                  name="personality"
                  value={form.personality}
                  onChange={handleChange}
                  placeholder="e.g. Friendly, Playful, Calm"
                  className={inputClass}
                  required
                />

                <p className="mt-2 text-sm text-gray-500">
                  Separate multiple traits with commas.
                </p>
              </div>

              <div>
                <label className="mb-2 block font-semibold text-gray-700">
                  Additional Description
                </label>

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Tell potential adopters more about your cat..."
                  rows={5}
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          <div className="border-t border-purple-100" />

          {/* Health Information */}
          <section>
            <h2 className="mb-5 text-2xl font-bold text-[#292044]">
              Health Information
            </h2>

            <div className="space-y-4">
              <label className="flex cursor-pointer items-center gap-3 text-gray-700">
                <input
                  type="checkbox"
                  name="vaccinated"
                  checked={form.vaccinated}
                  onChange={handleCheckbox}
                  className="h-5 w-5 accent-[#7C3AED]"
                />
                Vaccinated
              </label>

              <label className="flex cursor-pointer items-center gap-3 text-gray-700">
                <input
                  type="checkbox"
                  name="neutered"
                  checked={form.neutered}
                  onChange={handleCheckbox}
                  className="h-5 w-5 accent-[#7C3AED]"
                />
                Neutered / Spayed
              </label>

              <label className="flex cursor-pointer items-center gap-3 text-gray-700">
                <input
                  type="checkbox"
                  name="specialNeeds"
                  checked={form.specialNeeds}
                  onChange={handleCheckbox}
                  className="h-5 w-5 accent-[#7C3AED]"
                />
                Has special needs
              </label>
            </div>
          </section>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-600">
              {error}
            </div>
          )}

          <div className="rounded-xl bg-purple-50 p-4 text-sm text-gray-600">
            <strong className="text-[#7C3AED]">
              Please note:
            </strong>{" "}
            Your listing will remain pending until an
            administrator reviews and approves it.
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#7C3AED] px-6 py-4 text-lg font-bold text-white transition hover:bg-[#6D28D9] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Submitting Your Listing..." : "Submit Rehoming Listing"}
          </button>
        </form>
      </div>
    </main>
  );
}
