document.addEventListener('DOMContentLoaded', () => {
    const recipeGrid = document.getElementById('recipe-grid');

    recipes.forEach(recipe => {
        const card = document.createElement('article');
        card.classList.add('recipe-card');

        card.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.title}" class="recipe-image">
            <div class="recipe-content">
                <h3 class="recipe-title">${recipe.title}</h3>
                <p class="recipe-description">${recipe.description}</p>
                <a href="${recipe.link}" class="recipe-link">Zum Rezept</a>
            </div>
        `;

        recipeGrid.appendChild(card);
    });
});
