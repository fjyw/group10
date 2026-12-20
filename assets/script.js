document.addEventListener("DOMContentLoaded", function() {

    // 訂購資訊選宅配到家顯示填地址的欄位，選門市自取的話填地址的欄位會隱藏
    const orderForm = document.getElementById("orderForm");

    if(orderForm) {
        const delivery = document.getElementById("delivery");
        const address = document.getElementById("address");
        const addressCategory = document.getElementById("addressCategory");

        delivery.addEventListener("change", function() {
            if(delivery.value === "home") {
                addressCategory.style.display = "flex";
                address.required = true;
            } else if(delivery.value === "store") {
                addressCategory.style.display = "none";
                address.required = false;
                address.value = "";
            } else {
                addressCategory.style.display = "flex";
                address.required = false;
            }
        });
    }

    // 搜尋關鍵字功能
    const search = document.getElementById("search");
    const productCard = document.querySelectorAll(".product_card");

    if(search && productCard.length > 0) {
        search.addEventListener("input", function() {
            const keyword = search.value.trim().toLowerCase();
            productCard.forEach(function(card) {
                const productName = card.dataset.name.toLowerCase();

                if(productName.includes(keyword)) {
                    card.style.display = "";
                } else {
                    card.style.display = "none";
                }
            });
        });
    }

    // 依商品分類篩選
    const categoryLink = document.querySelectorAll(".category_link");

    categoryLink.forEach(function(link) {
        link.addEventListener("click", function(event) {
            event.preventDefault();

            const category = link.dataset.category;

            productCard.forEach(function(card) {
                const productCategory = card.dataset.category;

                if(category === "all" || productCategory === category) {
                    card.style.display = "";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });
});