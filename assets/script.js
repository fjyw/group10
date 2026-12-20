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

    const search = document.getElementById("search");
    const productCard = document.querySelectorAll(".product_card");
    const categoryLink = document.querySelectorAll(".category_link");

    let selectedCategory = "all";

    function chooseProduct() {
        const keyword = search.value.trim().toLowerCase();

        const selectedFeature = Array.from(
            document.querySelectorAll('input[name="feature"]:checked')
        ) .map(function(input) {
            return input.value;
        });

        const selectedFlavor = Array.from(
            document.querySelectorAll('input[name="flavor"]:checked')
        ) .map(function(input) {
            return input.value;
        });

        const selectedPrice = document.querySelector('input[name="price"]:checked');

        productCard.forEach(function(card){
            const productName = card.dataset.name.toLowerCase();
            const productCategory = card.dataset.category;
            const productFeature = card.dataset.features.split(" ");
            const productFlavor = card.dataset.flavor;
            const productPrice = Number(card.dataset.price);

            const matchName = productName.includes(keyword);
            const matchCategory = selectedCategory === "all" || productCategory === selectedCategory;
            const matchFeature = selectedFeature.length === 0 || selectedFeature.some(function(feature) {
                return productFeature.includes(feature);
            });

            const matchFlavor = selectedFlavor.length === 0 || selectedFlavor.includes(productFlavor);

            let matchPrice = true;

            if(selectedPrice) {
                if(selectedPrice.value === "0-500") {
                    matchPrice = productPrice <= 500;
                } else if(selectedPrice.value === "501-1000") {
                    matchPrice = productPrice >= 501 && productPrice <= 1000;
                } else if(selectedPrice.value === "1001up") {
                    matchPrice = productPrice >= 1001;
                }
            }

            if(matchName && matchCategory && matchFeature && matchFlavor && matchPrice) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }
        });
    }

    if(search && productCard.length > 0) {
        search.addEventListener("input", chooseProduct);
    }

    categoryLink.forEach(function(link) {
        link.addEventListener("click", function(event) {
            event.preventDefault();
            selectedCategory = link.dataset.category;
            chooseProduct();
        });
    });

    const chooseInput = document.querySelectorAll('input[name="feature"], input[name="flavor"], input[name="price"]')

    chooseInput.forEach(function(input) {
        input.addEventListener("change", chooseProduct);
    });
});