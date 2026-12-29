
const GUMROAD_API =
  "https://madu-products-official.madihamadu515.workers.dev/products";

async function loadGumroadProducts() {
  const productContainer = document.querySelector(".products");

  if (!productContainer) return;

  productContainer.innerHTML =
    "<p>Loading our lovely products... 💗</p>";

  try {
    const response = await fetch(GUMROAD_API);

    if (!response.ok) {
      throw new Error("Unable to load products.");
    }

    const result = await response.json();

    if (!result.success || !Array.isArray(result.products)) {
      throw new Error("Invalid product information.");
    }

    productContainer.replaceChildren();

    if (result.products.length === 0) {
      productContainer.textContent = "New products coming soon! 💗";
      return;
    }

    result.products.forEach((product) => {
      const card = document.createElement("article");
      card.className = "product";

      if (product.image) {
        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name || "Digital product";
        image.loading = "lazy";
        image.style.width = "100%";
        image.style.maxHeight = "260px";
        image.style.objectFit = "contain";
        image.style.borderRadius = "14px";
        card.appendChild(image);
      } else {
        const emoji = document.createElement("div");
        emoji.textContent = "📚✨";
        emoji.style.fontSize = "40px";
        card.appendChild(emoji);
      }

      const title = document.createElement("h3");
      title.textContent = product.name || "Digital Product";
      card.appendChild(title);

      const price = document.createElement("p");
      price.textContent = product.price || "";
      card.appendChild(price);

      const buyButton = document.createElement("a");
      buyButton.className = "button";
      buyButton.textContent = "Buy Now";
      buyButton.href = product.url || "#";
      buyButton.target = "_blank";
      buyButton.rel = "noopener noreferrer";

      if (!product.url) {
        buyButton.removeAttribute("href");
      }

      card.appendChild(buyButton);
      productContainer.appendChild(card);
    });

  } catch (error) {
    console.error("Gumroad product loading error:", error);

    productContainer.textContent =
      "Our products could not load right now. Please visit our Gumroad store.";
  }
}

document.addEventListener("DOMContentLoaded", loadGumroadProducts);
