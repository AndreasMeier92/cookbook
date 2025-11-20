document.addEventListener('DOMContentLoaded', () => {
    const gridContainer = document.getElementById('photo-grid');

    // Render Grid
    recipes.forEach(recipe => {
        const gridItem = document.createElement('div');
        gridItem.classList.add('grid-item');

        // Link to recipe.html with ID
        gridItem.innerHTML = `
            <a href="recipe.html?id=${recipe.id}">
                <img src="${recipe.image}" alt="${recipe.title}">
                <div class="grid-item-details">
                    <div class="grid-item-title">${recipe.title}</div>
                </div>
            </a>
        `;

        gridContainer.appendChild(gridItem);
    });
});

