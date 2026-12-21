const product = [
    {
        id: 1,
        name: "招牌無麩質減糖生乳捲",
        category: "roll",
        price: 500,
        flavor: ["奶香"],
        features: ["gluten_free", "low_sugar"]
    },

    {
        id: 2,
        name: "北海道十勝原味生乳捲",
        category: "roll",
        price: 450,
        flavor: ["奶香"],
        features: ["gluten_free", "low_sugar"]
    },

    {
        id: 3,
        name: "靜岡抹茶生乳捲",
        category: "roll",
        price: 400,
        flavor: ["抹茶"],
        features: ["low_sugar", "season"]
    },

    {
        id: 4,
        name: "宇治焙茶黑糖生乳捲",
        category: "roll",
        price: 520,
        flavor: ["焙茶", "伯爵"],
        features: ["popular", "season"]
    },

    {
        id: 5,
        name: "焦香巴斯克乳酪蛋糕",
        category: "cake",
        price: 680,
        flavor: ["乳酪"],
        features: ["popular"]
    },

    {
        id: 6,
        name: "檸檬糖霜老奶奶蛋糕",
        category: "cake",
        price: 580,
        flavor: ["檸檬"],
        features: ["season"]
    },

    {
        id: 7,
        name: "法式生巧克力塔",
        category: "cake",
        price: 750,
        flavor: ["巧克力"],
        features: ["low_sugar"]
    },

    {
        id: 8,
        name: "經典伯爵紅茶蛋糕",
        category: "cake",
        price: 300,
        flavor: ["焙茶", "伯爵"],
        features: ["gluten_free", "low_sugar"]
    },

    {
        id: 9,
        name: "伯爵紅茶鑽石餅乾",
        category: "cookie",
        price: 390,
        flavor: ["焙茶", "伯爵"],
        features: ["popular", "gluten_free"]
    },

    {
        id: 10,
        name: "法式海鹽可可沙布列",
        category: "cookie",
        price: 410,
        flavor: ["巧克力"],
        features: ["low_sugar", "gluten_free"]
    },

    {
        id: 11,
        name: "燕麥手工餅乾",
        category: "cookie",
        price: 580,
        flavor: ["燕麥"],
        features: ["low_sugar", "popular"]
    },

    {
        id: 12,
        name: "減糖巧克力曲奇",
        category: "cookie",
        price: 390,
        flavor: ["巧克力"],
        features: ["low_sugar", "gluten_free"]
    },

    {
        id: 13,
        name: "綜合烘焙禮盒",
        category: "gift",
        price: 1200,
        flavor: ["焙茶", "伯爵"],
        features: ["low_sugar", "popular"]
    },

    {
        id: 14,
        name: "午茶雙享生乳捲禮盒",
        category: "gift",
        price: 1100,
        flavor: ["奶香"],
        features: ["gluten_free", "popular"]
    },

    {
        id: 15,
        name: "季節限定茶香甜點禮盒",
        category: "gift",
        price: 650,
        flavor: ["焙茶", "伯爵"],
        features: ["season", "low_sugar"]
    }
];

let currentPage = 1;
const productsPerPage = 6;
let currentProducts = product;

function showProducts(productData) {
    const productList = document.getElementById("productList");
    const productCount = document.getElementById("productCount");

    if (!productList) return;

    productList.innerHTML = "";

    // 計算目前頁面要顯示的商品
    const start = (currentPage - 1) * productsPerPage;
    const end = start + productsPerPage;
    const currentProducts = productData.slice(start, end);

    // 更新商品數量
    if (productCount) {
        productCount.textContent = `共${productData.length}件商品`;
    }

    currentProducts.forEach(function(product) {
        const card = document.createElement("div");
        card.className = "product_card";

        card.dataset.productId = product.id;
        card.dataset.name = product.name;
        card.dataset.category = product.category;
        card.dataset.features = product.features.join(" ");
        card.dataset.flavor = product.flavor.join(" ");
        card.dataset.price = product.price;

        const featureNames = {
            gluten_free: "無麩質",
            low_sugar: "減糖",
            season: "季節限定",
            popular: "人氣推薦"
        };

        const tags = product.features.map(function(feature) {
            return `<span class="tag">${featureNames[feature]}</span>`;
        }).join("");

        card.innerHTML = `
            <img src="" alt="${product.name}">

            <div class="product_info">
                <h3>${product.name}</h3>
                ${tags}
                <p class="rating">★★★★★5.0 (100則評論)</p>
                <p class="price">$${product.price}</p>

                <div class="product_button">
                    <a href="ProductDetail.html?id=${product.id}">查看資訊</a>
                    <button type="button" class="addCart"
                        data-product-id="${product.id}">加入購物車</button>
                </div>
            </div>
        `;

        productList.appendChild(card);
    });

    // 產生頁碼
    showPageNumbers(productData.length);
}

function showPageNumbers(totalProducts) {
    const pageNumber = document.querySelector(".page_number");

    if (!pageNumber) return;

    const totalPages = Math.ceil(totalProducts / productsPerPage);

    pageNumber.innerHTML = "";

    // 上一頁
    const prev = document.createElement("a");
    prev.href = "#";
    prev.textContent = "＜";
    prev.addEventListener("click", function(event) {
        event.preventDefault();

        if (currentPage > 1) {
            currentPage--;
            showProducts(currentProducts);
        }
    });
    pageNumber.appendChild(prev);

    // 頁碼
    for (let i = 1; i <= totalPages; i++) {
        const page = document.createElement("a");
        page.href = "#";
        page.textContent = i;

        if (i === currentPage) {
            page.classList.add("now_page");
        }

        page.addEventListener("click", function(event) {
            event.preventDefault();
            currentPage = i;
            showProducts(currentProducts);
        });

        pageNumber.appendChild(page);
    }

    // 下一頁
    const next = document.createElement("a");
    next.href = "#";
    next.textContent = "＞";
    next.addEventListener("click", function(event) {
        event.preventDefault();

        if (currentPage < totalPages) {
            currentPage++;
            showProducts(currentProducts);
        }
    });
    pageNumber.appendChild(next);
}

document.addEventListener("DOMContentLoaded", function() {

    showProducts(product);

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
    const categoryLink = document.querySelectorAll(".category_link");
    const clear = document.getElementById("clear");
    const sortSelect = document.getElementById("sortSelect");

    let selectedCategory = "all";

    function chooseProduct() {

        const keyword = search ? search.value.trim().toLowerCase() : "";

        const selectedFeature = Array.from(
            document.querySelectorAll('input[name="feature"]:checked')
        ).map(function(input) {
            return input.value;
        });

        const selectedFlavor = Array.from(
            document.querySelectorAll('input[name="flavor"]:checked')
        ).map(function(input) {
            return input.value;
        });

        const selectedPrice = document.querySelector('input[name="price"]:checked');

        // 從商品陣列篩選
        let filteredProducts = product.filter(function(item) {

            const matchName = item.name.toLowerCase().includes(keyword);

            const matchCategory = selectedCategory === "all" ||
                item.category === selectedCategory;

            const matchFeature = selectedFeature.length === 0 ||
                selectedFeature.some(function(feature) {
                    return item.features.includes(feature);
                });

            const flavorMap = {
                strawberry: ["草莓"],
                matcha: ["抹茶"],
                tea: ["焙茶", "伯爵"],
                chocolate: ["巧克力"]
            };

            const matchFlavor = selectedFlavor.length === 0 || selectedFlavor.some(function(flavor) {
                const flavorNames = flavorMap[flavor] || [];
                return flavorNames.some(function(name) {
                    return item.flavor.includes(name);
                });
            });

            let matchPrice = true;

            if(selectedPrice) {
                if(selectedPrice.value === "0-500") {
                    matchPrice = item.price <= 500;
                } else if(selectedPrice.value === "501-1000") {
                    matchPrice = item.price >= 501 && item.price <= 1000;
                } else if(selectedPrice.value === "1001up") {
                    matchPrice = item.price >= 1001;
                }
            }

            return matchName && matchCategory && matchFeature &&
                   matchFlavor && matchPrice;
        });

        const sortType = sortSelect ? sortSelect.value : "recommend";

        if(sortType === "price_LtoH") {
            filteredProducts.sort(function(a, b) {
                return a.price - b.price;
            });
        } else if(sortType === "price_HtoL") {
            filteredProducts.sort(function(a, b) {
                return b.price - a.price;
            });
        } else if(sortType === "popular") {
            filteredProducts.sort(function(a, b) {
                return Number(b.features.includes("popular")) - Number(a.features.includes("popular"));
            });
        }

        // 篩選後回到第一頁
        currentPage = 1;
        showProducts(filteredProducts);
        showProducts(currentProducts);
    }

    // 搜尋
    if(search) {
        search.addEventListener("input", chooseProduct);
    }

    // 商品分類
    categoryLink.forEach(function(link) {
        link.addEventListener("click", function(event) {
            event.preventDefault();
            selectedCategory = link.dataset.category;
            chooseProduct();
        });
    });

    // 特色、口味、價格篩選
    const chooseInput = document.querySelectorAll(
        'input[name="feature"], input[name="flavor"], input[name="price"]'
    );

    chooseInput.forEach(function(input) {
        input.addEventListener("change", chooseProduct);
    });

    if(sortSelect) {
        sortSelect.addEventListener("change", chooseProduct);
    }

    if(clear) {
        clear.addEventListener("click", function() {
    
            if(search) {
                search.value = "";
            }
    
            document.querySelectorAll(
                'input[name="feature"], input[name="flavor"], input[name="price"]'
            ).forEach(function(input) {
                input.checked = false;
            });
    
            selectedCategory = "all";
            currentPage = 1;
            currentProducts = product;
    
            showProducts(currentProducts);
        });
    }
});