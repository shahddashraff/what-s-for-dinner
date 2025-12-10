 var recipes = [
        {
          recName: "Beef Tacos",
          description: "Flavorful Mexican tacos with seasoned ground beef",
          image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=800&auto=format&fit=crop",
          prepTime: "15 min",
          cookTime: "20 min",
          totalTime: 35,
          people: "4 people",
          rating: "4.6 ",
          num:"(278 reviews)",
          defcult: "Easy",
          type: "American",
          ingr: [
            "500g ground beef",
            "8 taco shells",
            "1 onion, diced",
            "2 tablespoons taco seasoning",
            "Shredded lettuce",
            "Diced tomatoes",
            "Shredded cheddar cheese",
            "Sour cream",
            "Salsa"
          ],
          instr: [
            "Heat a large skillet over medium-high heat. Cook ground beef until browned.",
            "Add diced onion and cook until softened, about 5 minutes.",
            "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
            "Warm taco shells according to package directions.",
            "Fill each shell with seasoned beef.",
            "Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately."
          ],
        nutri: [
            { icon: "fa-fire", label: "Calories", value: "420 kcal" },
            { icon: "fa-dumbbell", label: "Protein", value: "26g" },
            { icon: "fa-wheat-awn", label: "Carbohydrates", value: "32g" },
            { icon: "fa-droplet", label: "Fat", value: "20g" },
            { icon: "fa-seedling", label: "Fiber", value: "4g" },
            { icon: "fa-cube", label: "Sodium", value: "780mg" }
          ],
          tips: [
            "Drain excess fat from beef for healthier tacos",
            "Warm shells in oven for better texture",
            "Prepare all toppings before cooking beef",
            "Use ground turkey for a lighter option"
          ]
        },
        {
          recName: "Caesar Salad",
          description: "Classic salad with crispy romaine and creamy dressing",
          image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?q=80&w=800&auto=format&fit=crop",
          prepTime: "15 min",
          cookTime: "0 min",
          totalTime: 15,
          people: "2 people",
          rating: "4.4",
         num:"(198 reviews)",
          defcult: "Easy",
          type: "Mediterranean",
          ingr: [
            "1 large romaine lettuce",
            "1/2 cup Caesar dressing",
            "1/2 cup parmesan cheese, shaved",
            "1 cup croutons",
            "2 anchovy fillets (optional)",
            "Lemon wedges",
            "Black pepper"
          ],
          instr: [
            "Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.",
            "Place lettuce in a large salad bowl.",
            "Add Caesar dressing and toss until evenly coated.",
            "Add croutons and half the parmesan cheese. Toss gently.",
            "Top with remaining parmesan shavings and anchovies if using.",
            "Serve immediately with lemon wedges and fresh black pepper."
          ],
           nutri: [
            { icon: "fa-fire", label: "Calories", value: "320 kcal" },
            { icon: "fa-dumbbell", label: "Protein", value: "12g" },
            { icon: "fa-wheat-awn", label: "Carbohydrates", value: "18g" },
            { icon: "fa-droplet", label: "Fat", value: "22g" },
            { icon: "fa-seedling", label: "Fiber", value: "3g" },
            { icon: "fa-cube", label: "Sodium", value: "680mg" }
          ],
          tips: [
            "Use cold, crisp lettuce for best texture",
            "Make homemade croutons for better flavor",
            "Add grilled chicken for a complete meal",
            "Don't dress salad until ready to serve"
          ]
        },
        {
          recName: "Chicken Tikka Masala",
          description: "Rich and creamy Indian curry with tender chicken pieces",
          image: "images/photo-1565557623262-b51c2513a641.avif",
          prepTime: "20 min",
          cookTime: "30 min",
          totalTime: 50,
          people: "4 people",
          rating: "4.7 ",
          num:"(412 reviews)",
          defcult: "Intermediate",
          type: "Asian", 
          ingr: [
            "600g chicken breast, cubed",
            "1 cup plain yogurt",
            "2 tablespoons tikka masala paste",
            "400ml coconut cream",
            "1 onion, diced",
            "4 cloves garlic, minced",
            "2 tablespoons ginger, grated",
            "400g canned tomatoes",
            "Fresh cilantro for garnish"
          ],
          instr: [
            "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
            "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
            "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
            "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
            "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
            "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice."
          ],
          nutri: [
            { icon: "fa-fire", label: "Calories", value: "450 kcal" },
            { icon: "fa-dumbbell", label: "Protein", value: "38g" },
            { icon: "fa-wheat-awn", label: "Carbohydrates", value: "24g" },
            { icon: "fa-droplet", label: "Fat", value: "22g" },
            { icon: "fa-seedling", label: "Fiber", value: "4g" },
            { icon: "fa-cube", label: "Sodium", value: "760mg" }
          ],
         
          tips: [
            "Marinate chicken overnight for deeper flavor",
            "Use full-fat coconut cream for richest sauce",
            "Adjust spice level by varying the tikka paste amount",
            "Serve with naan bread and basmati rice"
          ]
        },
        {
          recName: "Lasagna Bolognese",
          description: "Layered Italian pasta with rich meat sauce and béchamel",
          image: "images/bolognse.avif",
          prepTime: "30 min",
          cookTime: "90 min",
          totalTime: 110,
          people: "4 people",
          rating: "4.9 ",
          num:"(478 reviews)",
          defcult: "Intermediate",
          type: "Italian", 
          ingr: [
            "12 lasagna sheets",
            "500g ground beef",
            "400g canned tomatoes",
            "1 onion, diced",
            "2 carrots, diced",
            "500ml béchamel sauce",
            "200g mozzarella, grated",
            "100g parmesan cheese",
            "Fresh basil"
          ],
          instr: [
            "Cook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes.",
            "Cook lasagna sheets according to package directions. Drain and set aside.",
            "Preheat oven to 180°C (350°F).",
            "In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.",
            "Top final layer with béchamel, mozzarella, and parmesan cheese.",
            "Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving."
          ],
          nutri: [
            { icon: "fa-fire", label: "Calories", value: "680 kcal" },
            { icon: "fa-dumbbell", label: "Protein", value: "42g" },
            { icon: "fa-wheat-awn", label: "Carbohydrates", value: "58g" },
            { icon: "fa-droplet", label: "Fat", value: "28g" },
            { icon: "fa-seedling", label: "Fiber", value: "6g" },
            { icon: "fa-cube", label: "Sodium", value: "920mg" }
          ],
         
          tips: [
            "Make bolognese sauce a day ahead for better flavor",
            "Don't skip the resting time after baking",
            "Use fresh pasta sheets for best texture",
            "Freeze leftovers in individual portions"
          ]
        },
        {
          recName: "Shrimp Scampi",
          description: "Garlicky shrimp in white wine butter sauce",
          image: "images/shrimp.avif",
          prepTime: "10 min",
          cookTime: "15 min",
          totalTime: 35,
          people: "2 people",
          rating: "4.8 ",
          num:"(356 reviews)",
          defcult: "Easy",
          type: "Seafood", 
          ingr: [
            "400g large shrimp, peeled",
            "300g linguine pasta",
            "6 cloves garlic, minced",
            "1/2 cup white wine",
            "4 tablespoons butter",
            "2 tablespoons olive oil",
            "Fresh parsley, chopped",
            "Lemon juice and zest",
            "Red pepper flakes"
          ],
          instr: [
            "Cook linguine according to package directions. Reserve 1 cup pasta water.",
            "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
            "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
            "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
            "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
            "Garnish with parsley, lemon zest, and serve immediately."
          ],
          nutri: [
            { icon: "fa-fire", label: "Calories", value: "520 kcal" },
            { icon: "fa-dumbbell", label: "Protein", value: "36g" },
            { icon: "fa-wheat-awn", label: "Carbohydrates", value: "54g" },
            { icon: "fa-droplet", label: "Fat", value: "18g" },
            { icon: "fa-seedling", label: "Fiber", value: "3g" },
            { icon: "fa-cube", label: "Sodium", value: "620mg" }
          ],
         
          tips: [
            "Don't overcook shrimp - they cook very quickly",
            "Use good quality white wine for best flavor",
            "Toss pasta in sauce for maximum flavor absorption",
            "Add extra lemon for bright, fresh taste"
          ]
        },
        {
          recName: "Caprese Sandwich",
          description: "Fresh Italian sandwich with mozzarella, tomato, and basil",
          image: "images/sandwich.avif",
          prepTime: "10 min",
          cookTime: "5 min",
          totalTime: 15,
          people: "2 people",
          rating: "4.5 ",
          num:"(189 reviews)",
          defcult: "Easy",
          type: "Italian", 
          ingr: [
            "1 ciabatta bread",
            "200g fresh mozzarella, sliced",
            "2 large tomatoes, sliced",
            "Fresh basil leaves",
            "3 tablespoons pesto",
            "2 tablespoons balsamic glaze",
            "Olive oil",
            "Salt and pepper",
          ],
          instr: [
            "Slice ciabatta bread in half horizontally.",
            "Toast bread lightly until just crispy.",
            "Spread pesto on both sides of bread.",
            "Layer mozzarella slices, tomato slices, and fresh basil leaves.",
            "Drizzle with olive oil and balsamic glaze. Season with salt and pepper.",
            "Close sandwich, cut in half, and serve immediately."
          ],
          nutri: [
            { icon: "fa-fire", label: "Calories", value: "480 kcal" },
            { icon: "fa-dumbbell", label: "Protein", value: "22g" },
            { icon: "fa-wheat-awn", label: "Carbohydrates", value: "48g" },
            { icon: "fa-droplet", label: "Fat", value: "22g" },
            { icon: "fa-seedling", label: "Fiber", value: "3g" },
            { icon: "fa-cube", label: "Sodium", value: "680mg" }
          ],
         
          tips: [
            "Use ripe, in-season tomatoes for best flavor",
            "Buffalo mozzarella is traditional but harder to slice",
            "Toast bread lightly - not too crispy",
            "Add prosciutto or salami for a heartier sandwich"
          ]
        },
      ];

      var currentIndex = 0;

      function getRandomRecipe() {
        var newIndex;
        do {
          newIndex = Math.floor(Math.random() * recipes.length);
        } while (newIndex === currentIndex && recipes.length > 1);

        currentIndex = newIndex;
        displayRecipe(recipes[currentIndex]);
      }

      function displayRecipe(recipe) {
        document.getElementById("recipeImg").src = recipe.image;
        document.getElementById("recipeName").textContent = recipe.recName;
        document.getElementById("recipeDescription").textContent = recipe.description;
        document.getElementById("rating").textContent = recipe.rating;
        document.getElementById("number").textContent = recipe.num;
        document.getElementById("prepTime").textContent = recipe.prepTime;
        document.getElementById("cookTime").textContent = recipe.cookTime;
        document.getElementById("serve").textContent = recipe.people;
        document.getElementById("defeculty").textContent = recipe.defcult;
        document.getElementById("type").textContent = recipe.type;

        var warningBox = document.getElementById("warningBox");
        if (recipe.totalTime > 45) {
          warningBox.classList.remove("d-none");
        } else {
          warningBox.classList.add("d-none");
        }

 var ingredientsHTML = "";
for (var i = 0; i < recipe.ingr.length; i++) {
  ingredientsHTML += `
    <div class="d-flex gap-2 mt-3 align-items-center">
      <span class="circle">${i + 1}</span>
      <p class="mb-0">${recipe.ingr[i]}</p>
    </div>
  `;
}
document.getElementById("ingredientsList").innerHTML = ingredientsHTML;

var instructionsHTML = "";
for (var i = 0; i < recipe.instr.length; i++) {
  instructionsHTML += `
    <div class="d-flex gap-2 mt-3 align-items-center">
      <span class="square">${i + 1}</span>
      <p class="mb-0">${recipe.instr[i]}</p>
    </div>
  `;
}
document.getElementById("instructionsList").innerHTML = instructionsHTML;

var nutritionHTML = "";

for (var i = 0; i < recipe.nutri.length; i++) {
  nutritionHTML += `
    <div class="col-md-6">
      <div class="d-flex justify-content-between align-items-center nutri">
        <div class="d-flex align-items-center gap-2">
          <i class="fa-solid ${recipe.nutri[i].icon} mx-2"></i>
          <span>${recipe.nutri[i].label}</span>
        </div>
        <div class="fw-bold">${recipe.nutri[i].value}</div>
      </div>
    </div>
  `;
}

document.getElementById("nutrition").innerHTML = nutritionHTML;

var tipsHTML = "";
        for (var i = 0; i < recipe.tips.length; i++) {
          tipsHTML = tipsHTML + "<div class='col-md-12'><div class='p-4 rec'><i class='fa-solid fa-check mx-1'></i><span class='gr'>" + recipe.tips[i] + "</span></div></div>";
        }
        document.getElementById("tipsList").innerHTML = tipsHTML;

      }

      function showTab(tabName) {
        document.getElementById("ingred-tab-pane").classList.add("d-none");
        document.getElementById("ins-tab-pane").classList.add("d-none");
        document.getElementById("nutri-tab-pane").classList.add("d-none");
        document.getElementById("tip-tab-pane").classList.add("d-none");

        var tabs = document.querySelectorAll(".nav-link");
        for (var i = 0; i < tabs.length; i++) {
          tabs[i].classList.remove("active");
        }

        if (tabName === "ingredients") {
          document.getElementById("ingred-tab-pane").classList.remove("d-none");
          tabs[0].classList.add("active");
        } else if (tabName === "instructions") {
          document.getElementById("ins-tab-pane").classList.remove("d-none");
          tabs[1].classList.add("active");
        } else if (tabName === "nutrition") {
          document.getElementById("nutri-tab-pane").classList.remove("d-none");
          tabs[2].classList.add("active");
        } else if (tabName === "tips") {
          document.getElementById("tip-tab-pane").classList.remove("d-none");
          tabs[3].classList.add("active");
        }
      }

     
    