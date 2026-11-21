"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { FaHeart, FaMapMarkerAlt, FaPaw } from "react-icons/fa";

type Cat = {
  _id: string;
  name: string;
  breed: string;
  gender: "Male" | "Female";
  ageInMonths: number;
  location: string;
  image: string;
  featured?: boolean;
};

const breeds = [
  "All",
  "Persian",
  "Siamese",
  "Maine Coon",
  "Ragdoll",
  "Bengal",
];

export default function FeaturedPets() {
  const router = useRouter();
  const [cats, setCats] = useState<Cat[]>([]);
  const [activeBreed, setActiveBreed] = useState("All");

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedCats = async () => {
      try {
        const response = await fetch("/api/cats?featured=true");
        const data = await response.json();

        if (data.success) {
          setCats(data.cats);
        }
      } catch (error) {
        console.error("Error fetching featured cats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedCats();
  }, []);

  const filteredCats =
    activeBreed === "All"
      ? cats
      : cats.filter((cat) => cat.breed === activeBreed);

  return (
    <section className="bg-[#F5F8FC] px-5 py-20 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-[1810px]">

        {/* ================= HEADER ================= */}

        <div className="text-center">

          <p className="text-sm font-extrabold uppercase tracking-[4px] text-[#0795D5]">
            READY TO ADOPT
          </p>

          <h2 className="mt-3 text-[36px] font-extrabold tracking-[-1.5px] text-[#1E293B] sm:text-[48px]">
            Featured <span className="text-purple-500">Cats</span>
          </h2>

          <p className="mx-auto mt-4 max-w-[760px] text-[18px] leading-8 text-[#637A9B] sm:text-[21px]">
            Every cat deserves a loving home. Browse our featured cats and
            find your new best friend today.
          </p>

        </div>

        {/* ================= BREED FILTER ================= */}

        <div className="mt-10 flex flex-wrap justify-center gap-3 sm:gap-4">

          {breeds.map((breed) => {
            const isActive = activeBreed === breed;

            return (
              <button
                key={breed}
                onClick={() => setActiveBreed(breed)}
                className={`
                  rounded-full px-7 py-3.5
                  text-[16px] font-extrabold
                  transition-all duration-300
                  sm:px-8 sm:text-[18px]

                  ${isActive
                    ? "bg-[#7C20FF] text-white shadow-[0_10px_25px_rgba(124,32,255,0.25)]"
                    : "border border-[#E4E8F5] bg-white text-[#485A75] hover:-translate-y-1 hover:border-[#CDBBFF] hover:text-[#7C20FF] hover:shadow-md"
                  }
                `}
              >
                {breed}
              </button>
            );
          })}

        </div>

        {/* ================= CARDS ================= */}

        <div className="mt-16 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">

          {loading ? (
            <p className="col-span-full py-12 text-center text-lg font-semibold text-[#7085A2]">
              Loading our adorable featured cats...
            </p>
          ) : filteredCats.length === 0 ? (
            <p className="col-span-full py-12 text-center text-lg font-semibold text-[#7085A2]">
              No featured cats available right now. Please check back soon!
            </p>
          ) : (
            filteredCats.map((cat) => (
              <article
                key={cat._id}
                className="
                group
                overflow-hidden
                rounded-[25px]
                bg-white
                shadow-[0_5px_15px_rgba(15,23,42,0.12)]
                transition-all
                duration-500
                hover:-translate-y-2
                hover:shadow-[0_20px_35px_rgba(15,23,42,0.18)]
              "
              >

                {/* ================= IMAGE ================= */}

                <div className="relative h-[325px] overflow-hidden">

                  <Image
                    src={cat.image}
                    alt={`${cat.name} - ${cat.breed}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* subtle image overlay */}

                  <div className="absolute inset-0 bg-linear-to-t from-black/10 via-transparent to-transparent" />

                  {/* ================= HEART ================= */}

                  <button
                    aria-label={`Favorite ${cat.name}`}
                    className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-full bg-white/95   text-[#8AA0BC] shadow-md transition-all duration-300 hover:scale-110 hover:text-[#EC4899]"
                  >
                    <FaHeart className="text-[16px]" />
                  </button>

                  {/* ================= BADGES ================= */}

                  <div className="absolute bottom-2 left-5 flex items-center gap-2">

                    {/* Gender */}

                    <span className={`rounded-full px-4 py-1.5 text-[12px] font-extrabold

                      ${cat.gender === "Female"
                        ? "bg-[#FCE7F3] text-[#DB2777]"
                        : "bg-[#E0F2FE] text-[#0284C7]"
                      }
                    `}
                    >
                      {cat.gender}
                    </span>

                    {/* Breed */}

                    <span className="rounded-full bg-white px-3 py-1.5 text-[12px] font-extrabold text-[#40516B]">
                      {cat.breed}
                    </span>

                  </div>

                </div>

                {/* ================= CONTENT ================= */}

                <div className="px-6 pb-5 pt-5">

                  {/* NAME + AGE */}

                  <div className="flex items-start justify-between gap-3">

                    <div>
                      <h3 className="text-[24px] font-extrabold leading-tight text-[#26354D]">
                        {cat.name}
                      </h3>

                      <p className="mt-1 text-[16px] font-medium text-[#7085A2]">
                        {cat.breed}
                      </p>

                    </div>

                    {/* AGE */}

                    <span className="mt-1 shrink-0 rounded-full bg-[#F3EEFF] px-3 py-1.5 text-[14px] font-extrabold text-[#7C20FF]">
                      {cat.ageInMonths < 12
                        ? `${cat.ageInMonths} months`
                        : cat.ageInMonths % 12 === 0
                          ? `${cat.ageInMonths / 12} yrs`
                          : `${Math.floor(cat.ageInMonths / 12)} yrs ${cat.ageInMonths % 12} months`}
                    </span>

                  </div>

                  {/* ================= LOCATION ================= */}

                  <div className="mt-4 flex items-center gap-2 text-[15px] font-medium text-[#8AA0BC]">
                    <FaMapMarkerAlt className="text-[15px]" />

                    <span>{cat.location}</span>
                  </div>

                  {/* ================= ADOPT BUTTON ================= */}

                  <button
                    type="button"
                    onClick={() => router.push(`/adopt/${cat._id}`)}
                    className="mt-3 flex h-16 w-full items-center justify-center gap-2 rounded-[18px] bg-linear-to-r from-[#8B4DFF] to-[#08A7E8] text-[18px] font-extrabold text-white shadow-[0_7px_18px_rgba(99,102,241,0.20)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_25px_rgba(99,102,241,0.30)]">
                    <span>Adopt {cat.name}</span>

                    <FaPaw className="text-[13px]" />
                  </button>

                </div>

              </article>
            ))
          )}

        </div>

      </div>
    </section>
  );
}