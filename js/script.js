document.addEventListener("DOMContentLoaded", () => {
    const totalEl = document.querySelector(".total");

    // Function to update total price
    function updateTotal() {
        let total = 0;
        document.querySelectorAll(".card-body").forEach(card => {
            const priceText = card.querySelector(".unit-price").textContent;
            const unitPrice = parseFloat(priceText.replace("$", "").trim());
            const quantity = parseInt(card.querySelector(".quantity").textContent);
            total += unitPrice * quantity;
        });
        totalEl.textContent = total + " $";
    }

    // Handle plus button
    document.querySelectorAll(".fa-plus-circle").forEach(btn => {
        btn.addEventListener("click", () => {
            const quantityEl = btn.parentElement.querySelector(".quantity");
            let quantity = parseInt(quantityEl.textContent);
            quantity++;
            quantityEl.textContent = quantity;
            updateTotal();
        });
    });

    // Handle minus button
    document.querySelectorAll(".fa-minus-circle").forEach(btn => {
        btn.addEventListener("click", () => {
            const quantityEl = btn.parentElement.querySelector(".quantity");
            let quantity = parseInt(quantityEl.textContent);
            if (quantity > 0) {
                quantity--;
                quantityEl.textContent = quantity;
                updateTotal();
            }
        });
    });

    // Handle delete button
    document.querySelectorAll(".fa-trash-alt").forEach(btn => {
        btn.addEventListener("click", () => {
            btn.closest(".card-body").remove();
            updateTotal();
        });
    });

    // Handle heart like button
    document.querySelectorAll(".fa-heart").forEach(btn => {
        btn.addEventListener("click", () => {
            btn.classList.toggle("text-danger"); // toggle red when liked
        });
    });

    // Initial total
    updateTotal();
});
