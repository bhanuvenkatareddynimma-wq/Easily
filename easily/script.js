document.addEventListener('DOMContentLoaded', () => {
    // 1. DYNAMIC GREETING
    const greetingElement = document.getElementById('greeting-text');
    const hour = new Date().getHours();
    let greetingText = "Good Morning";

    if (hour >= 12 && hour < 17) {
        greetingText = "Good Afternoon";
    } else if (hour >= 17) {
        greetingText = "Good Night";
    }
    greetingElement.textContent = greetingText;

    // 2. STATE MANAGEMENT
    const user = {
        goal: null, // 'gain' or 'loss'
        age: null,
        weight: null,
        name: ''
    };

    // 3. NAVIGATION ELEMENTS
    const sections = {
        landing: document.getElementById('landing-page'),
        choice: document.getElementById('choice-page'),
        details: document.getElementById('details-page'),
        result: document.getElementById('result-page')
    };

    const btns = {
        start: document.getElementById('start-btn'),
        choices: document.querySelectorAll('.choice-btn'),
        go: document.getElementById('go-btn'),
        restart: document.getElementById('restart-btn')
    };

    const inputs = {
        age: document.getElementById('age-input'),
        weight: document.getElementById('weight-input'),
        name: document.getElementById('name-input')
    };

    // Helper to switch sections
    function switchSection(from, to) {
        from.classList.remove('active-section');
        from.classList.add('hidden-section');

        setTimeout(() => {
            from.style.display = 'none';
            to.classList.remove('hidden-section');
            to.classList.add('active-section');
        }, 100);
    }

    // EVENT LISTENERS
    btns.start.addEventListener('click', () => {
        switchSection(sections.landing, sections.choice);
    });

    btns.choices.forEach(btn => {
        btn.addEventListener('click', (e) => {
            user.goal = e.target.dataset.goal;
            switchSection(sections.choice, sections.details);
        });
    });

    btns.go.addEventListener('click', () => {
        const age = parseInt(inputs.age.value);
        const weight = parseInt(inputs.weight.value);
        const name = inputs.name.value.trim();

        if (!age || !weight || !name) {
            alert("Please enter valid name, age, and weight.");
            return;
        }

        user.age = age;
        user.weight = weight;
        user.name = name;

        generateDietPlan();
        switchSection(sections.details, sections.result);
    });

    btns.restart.addEventListener('click', () => {
        inputs.age.value = '';
        inputs.weight.value = '';
        inputs.name.value = '';
        switchSection(sections.result, sections.landing);
    });

    function getHash(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = (hash << 5) - hash + char;
            hash = hash & hash;
        }
        return Math.abs(hash);
    }

    // 4. RICH DIET DATA & TABLES
    function generateDietPlan() {
        const container = document.getElementById('plan-container');
        let waterIntake = (user.weight * 0.033).toFixed(1);

        const nameHash = getHash(user.name);

        // Data Structure
        const variations = {
            gain: {
                breakfast: [
                    { name: 'Oatmeal with nuts, 2 eggs, Milk', info: { cal: '650 kcal', pro: '25g', vit: 'B12, D', desc: 'High fiber and protein for muscle recovery.' } },
                    { name: 'Stuffed Paratha with Curd', info: { cal: '500 kcal', pro: '15g', vit: 'A, Calcium', desc: 'Carb-rich start for energy.' } }
                ],
                snack1: [
                    { name: 'Banana Shake with peanut butter', info: { cal: '350 kcal', pro: '12g', vit: 'Potassium, E', desc: 'Quick energy boost.' } },
                    { name: 'Handful of Almonds and Raisins', info: { cal: '200 kcal', pro: '6g', vit: 'E, Magnesium', desc: 'Healthy fats.' } }
                ],
                lunch: [
                    { name: 'Chicken breast/Paneer, Rice, Dal', info: { cal: '800 kcal', pro: '40g', vit: 'B6, Iron', desc: 'Balanced macronutrients for growth.' } },
                    { name: 'Rajma Curry, Rice, Salad', info: { cal: '700 kcal', pro: '20g', vit: 'Fiber, C', desc: 'Plant-based protein power.' } }
                ],
                snack2: [
                    { name: 'Sweet Potato or Sandwich', info: { cal: '300 kcal', pro: '8g', vit: 'A, C', desc: 'Complex carbs for sustained release.' } },
                    { name: 'Peanut Butter Toast', info: { cal: '250 kcal', pro: '9g', vit: 'Niacin', desc: 'Tasty protein snack.' } }
                ],
                dinner: [
                    { name: 'Roti, Mixed Veg curry, Curd', info: { cal: '550 kcal', pro: '15g', vit: 'K, Fiber', desc: 'Light yet nutritious end to day.' } },
                    { name: 'Egg Curry with Rice', info: { cal: '600 kcal', pro: '22g', vit: 'D, B12', desc: 'High bioavailability protein.' } }
                ]
            },
            loss: {
                breakfast: [
                    { name: 'Green Tea, Poha with veggies', info: { cal: '250 kcal', pro: '6g', vit: 'C, Antioxidants', desc: 'Metabolism booster.' } },
                    { name: '2 Egg Whites Omelet, Toast', info: { cal: '300 kcal', pro: '20g', vit: 'B2, Selenium', desc: 'Lean protein start.' } }
                ],
                snack1: [
                    { name: 'Apple', info: { cal: '95 kcal', pro: '0.5g', vit: 'C, Fiber', desc: 'Keeps you full longer.' } },
                    { name: 'Papaya Bowl', info: { cal: '60 kcal', pro: '1g', vit: 'A, Papain', desc: 'Great for digestion.' } }
                ],
                lunch: [
                    { name: '2 Roti, Dal, Salad (No rice)', info: { cal: '400 kcal', pro: '18g', vit: 'Fiber, Iron', desc: 'Low carb, high satiety.' } },
                    { name: 'Quinoa Khichdi with Veggies', info: { cal: '350 kcal', pro: '12g', vit: 'Essential Aminos', desc: 'Complete protein source.' } }
                ],
                snack2: [
                    { name: 'Green Tea, Roasted Chana', info: { cal: '150 kcal', pro: '8g', vit: 'Fiber', desc: 'Crunchy low-fat snack.' } },
                    { name: 'Cucumber slices', info: { cal: '30 kcal', pro: '1g', vit: 'K, Water', desc: 'Hydrating and zero fat.' } }
                ],
                dinner: [
                    { name: 'Spinach Soup and Grilled Tofu', info: { cal: '250 kcal', pro: '20g', vit: 'Iron, Calcium', desc: 'Very light & high protein.' } },
                    { name: 'Boiled Chicken Salad', info: { cal: '300 kcal', pro: '30g', vit: 'B6, B12', desc: 'Pure leans for recovery.' } }
                ]
            }
        };

        const goalType = user.goal === 'gain' ? variations.gain : variations.loss;
        const getMeal = (options) => options[nameHash % options.length];

        let meals = [
            { time: 'Breakfast', clock: '8:00 AM', data: getMeal(goalType.breakfast) },
            { time: 'Morning Snack', clock: '11:00 AM', data: getMeal(goalType.snack1) },
            { time: 'Lunch', clock: '1:30 PM', data: getMeal(goalType.lunch) },
            { time: 'Evening Snack', clock: '5:00 PM', data: getMeal(goalType.snack2) },
            { time: 'Dinner', clock: '8:30 PM', data: getMeal(goalType.dinner) }
        ];

        let planHTML = `<div class="plan-item header-item">
                            <div class="user-info">
                                <span class="label">Plan For:</span>
                                <span class="value">${user.name}</span>
                            </div>
                            <div class="water-info">
                                <span class="label">Water:</span>
                                <span class="value">${waterIntake}L</span>
                            </div>
                        </div>
                        <div class="meals-grid">`;

        meals.forEach(meal => {
            planHTML += `
                <div class="meal-table">
                    <div class="meal-header">
                        <span class="meal-name">${meal.time}</span>
                        <span class="meal-clock">${meal.clock}</span>
                    </div>
                    <div class="meal-body">
                        <div class="plan-food-container">
                            <div class="plan-food">${meal.data.name}</div>
                            <div class="food-tooltip">
                                <div class="tt-row"><strong>Cal:</strong> ${meal.data.info.cal}</div>
                                <div class="tt-row"><strong>Pro:</strong> ${meal.data.info.pro}</div>
                                <div class="tt-row"><strong>Vit:</strong> ${meal.data.info.vit}</div>
                                <div class="tt-desc">${meal.data.info.desc}</div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });

        planHTML += `</div>`; // Close grid container

        container.innerHTML = planHTML;
    }
});
