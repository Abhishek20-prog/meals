import { useEffect, useMemo, useState } from "react";
import { useStore } from "../store";

function Meals() {
  const {
    meals,
    searchQuery,
    setMeals,
    setSearchQuery,
  } = useStore();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch seafood meals
  useEffect(() => {
    const fetchMeals = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch meals");
        }

        const data = await response.json();

        setMeals(data.meals || []);
      } catch (error) {
        console.error("Error fetching meals:", error);
        setError("Couldn't load recipes. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchMeals();
  }, [setMeals]);

  // Search algorithm
  const filteredMeals = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return meals;
    }

    return meals.filter((meal) =>
      meal.strMeal.toLowerCase().includes(query)
    );
  }, [meals, searchQuery]);

  return (
    <main className="min-h-screen bg-[#FFF8ED] text-[#3B2922]">

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        {/* =========================
            HEADER
        ========================== */}

        <header className="mb-10">

          <div className="mb-4 flex items-center gap-2">

            <span className="text-2xl">
              🍴
            </span>

            <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#B84A39]">
              The Recipe Table
            </span>

          </div>

          <div className="max-w-3xl">

            <h1 className="
              text-4xl
              font-black
              tracking-tight
              text-[#3B2922]
              sm:text-6xl
            ">
              Seafood worth
              <span className="text-[#C75B39]">
                {" "}cooking.
              </span>
            </h1>

            <p className="
              mt-4
              max-w-2xl
              text-lg
              leading-relaxed
              text-[#806C61]
            ">
              Discover delicious seafood recipes and find
              something new for your next meal.
            </p>

          </div>

        </header>


        {/* =========================
            SEARCH
        ========================== */}

        <section className="mb-10">

          <div className="
            flex
            max-w-2xl
            items-center
            gap-3
            rounded-2xl
            border
            border-[#E8D8C7]
            bg-white
            px-5
            py-1
            shadow-sm
            transition
            focus-within:border-[#C75B39]
            focus-within:shadow-md
          ">

            <span className="text-xl text-[#A88C7D]">
              🔎
            </span>

            <input
              type="text"
              placeholder="Search for a seafood recipe..."
              value={searchQuery}
              onChange={(e) =>
                setSearchQuery(e.target.value)
              }
              className="
                w-full
                bg-transparent
                py-4
                text-[#3B2922]
                placeholder:text-[#B5A49A]
                outline-none
              "
            />

            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="
                  rounded-full
                  px-2
                  text-[#A88C7D]
                  transition
                  hover:text-[#C75B39]
                "
              >
                ✕
              </button>
            )}

          </div>

        </section>


        {/* =========================
            RESULT COUNT
        ========================== */}

        {!loading && !error && (
          <div className="mb-6 flex items-center justify-between">

            <p className="text-sm font-medium text-[#806C61]">
              {filteredMeals.length}{" "}
              {filteredMeals.length === 1
                ? "recipe"
                : "recipes"}{" "}
              found
            </p>

            <span className="
              rounded-full
              bg-[#E8F0E3]
              px-3
              py-1
              text-xs
              font-bold
              text-[#58734C]
            ">
              🌿 Seafood
            </span>

          </div>
        )}


        {/* =========================
            LOADING
        ========================== */}

        {loading && (

          <div className="
            flex
            flex-col
            items-center
            justify-center
            py-24
          ">

            <div className="
              mb-5
              text-5xl
              animate-bounce
            ">
              🍳
            </div>

            <p className="font-medium text-[#806C61]">
              Preparing the recipes...
            </p>

          </div>

        )}


        {/* =========================
            ERROR
        ========================== */}

        {!loading && error && (

          <div className="
            rounded-2xl
            border
            border-[#E8B8AD]
            bg-[#FFF0EC]
            p-8
            text-center
          ">

            <div className="mb-3 text-4xl">
              😕
            </div>

            <p className="font-semibold text-[#B84A39]">
              {error}
            </p>

          </div>

        )}


        {/* =========================
            MEAL GRID
        ========================== */}

        {!loading &&
          !error &&
          filteredMeals.length > 0 && (

            <div className="
              grid
              grid-cols-1
              gap-7
              sm:grid-cols-2
              lg:grid-cols-3
              xl:grid-cols-4
            ">

              {filteredMeals.map((meal) => (

                <article
                  key={meal.idMeal}
                  className="
                    group
                    overflow-hidden
                    rounded-3xl
                    border
                    border-[#E8D8C7]
                    bg-white
                    shadow-sm
                    transition
                    duration-300
                    hover:-translate-y-2
                    hover:shadow-xl
                  "
                >

                  {/* IMAGE */}

                  <div className="
                    relative
                    aspect-[4/3]
                    overflow-hidden
                  ">

                    <img
                      src={meal.strMealThumb}
                      alt={meal.strMeal}
                      loading="lazy"
                      className="
                        h-full
                        w-full
                        object-cover
                        transition
                        duration-700
                        group-hover:scale-110
                      "
                    />

                    {/* Image overlay */}

                    <div className="
                      absolute
                      inset-x-0
                      bottom-0
                      h-24
                      bg-gradient-to-t
                      from-black/50
                      to-transparent
                    " />

                    {/* Category */}

                    <span className="
                      absolute
                      left-4
                      top-4
                      rounded-full
                      bg-[#FFF8ED]/95
                      px-3
                      py-1
                      text-xs
                      font-bold
                      text-[#B84A39]
                      shadow-sm
                    ">
                      🐟 Seafood
                    </span>

                  </div>


                  {/* CONTENT */}

                  <div className="p-5">

                    <h2 className="
                      line-clamp-2
                      text-xl
                      font-bold
                      leading-snug
                      text-[#3B2922]
                      transition
                      group-hover:text-[#B84A39]
                    ">
                      {meal.strMeal}
                    </h2>

                    <div className="
                      mt-5
                      flex
                      items-center
                      justify-between
                    ">

                      <span className="
                        text-sm
                        font-medium
                        text-[#A88C7D]
                      ">
                        🍽️ Recipe
                      </span>

                      <button className="
                        rounded-full
                        bg-[#C75B39]
                        px-4
                        py-2
                        text-sm
                        font-bold
                        text-white
                        transition
                        hover:bg-[#B84A39]
                      ">
                        View
                      </button>

                    </div>

                  </div>

                </article>

              ))}

            </div>

          )}


        {/* =========================
            NO RESULTS
        ========================== */}

        {!loading &&
          !error &&
          filteredMeals.length === 0 && (

            <div className="
              rounded-3xl
              border
              border-[#E8D8C7]
              bg-white
              px-6
              py-20
              text-center
            ">

              <div className="mb-5 text-6xl">
                🥣
              </div>

              <h2 className="
                text-2xl
                font-bold
                text-[#3B2922]
              ">
                Nothing on the menu
              </h2>

              <p className="
                mx-auto
                mt-2
                max-w-md
                text-[#806C61]
              ">
                We couldn't find a seafood recipe
                matching your search.
              </p>

              <button
                onClick={() => setSearchQuery("")}
                className="
                  mt-6
                  rounded-full
                  bg-[#C75B39]
                  px-6
                  py-3
                  font-bold
                  text-white
                  transition
                  hover:bg-[#B84A39]
                "
              >
                Show All Recipes
              </button>

            </div>

          )}

      </div>

    </main>
  );
}

export default Meals;