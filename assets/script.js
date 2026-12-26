const product = [
    {
        id: 1,
        rating: 4.7,
        reviewCount: 3,
        name: "無麩質減糖生乳捲",
        image: "../assets/images/product1.jpg",
        category: "roll",
        sizes: [
            { name: "單片", price: 90 },
            { name: "整條", price: 500 }
        ],
        flavor: ["原味", "抹茶", "焙茶"],
        features: ["gluten_free", "low_sugar"]
    },

    {
        id: 2,
        rating: 5.0,
        reviewCount: 3,
        name: "北海道鮮乳生乳捲",
        image: "../assets/images/product2.jpg",
        category: "roll",
        sizes: [
            { name: "單片", price: 85 },
            { name: "整條", price: 450 }
        ],
        flavor: ["原味", "抹茶", "焙茶"],
        features: ["recommend", "season"]
    },

    {
        id: 3,
        rating: 4.7,
        reviewCount: 3,
        name: "日式茶香生乳捲",
        image: "../assets/images/product3.jpg",
        category: "roll",
        sizes: [
            { name: "單片", price: 80 },
            { name: "整條", price: 480 }
        ],
        flavor: ["抹茶", "焙茶", "伯爵"],
        features: ["low_sugar", "gluten_free"]
    },

    {
        id: 4,
        rating: 5.0,
        reviewCount: 3,
        name: "黑糖風味生乳捲",
        image: "../assets/images/product4.jpg",
        category: "roll",
        sizes: [
            { name: "單片", price: 90 },
            { name: "整條", price: 490 }
        ],
        flavor: ["黑糖"],
        features: ["recommend"]
    },

    {
        id: 5,
        rating: 4.7,
        reviewCount: 3,
        name: "手作巴斯克蛋糕",
        image: "../assets/images/product5.png",
        category: "cake",
        sizes: [
            { name: "6吋", price: 680 },
            { name: "8吋", price: 880 }
        ],
        flavor: ["原味", "抹茶", "巧克力"],
        features: ["low_sugar", "recommend"]
    },

    {
        id: 6,
        rating: 5.0,
        reviewCount: 3,
        name: "經典糖霜蛋糕",
        image: "../assets/images/product6.png",
        category: "cake",
        sizes: [
            { name: "6吋", price: 610 },
            { name: "8吋", price: 780 }
        ],
        flavor: ["檸檬", "伯爵", "巧克力"],
        features: ["gluten_free"]
    },

    {
        id: 7,
        rating: 4.7,
        reviewCount: 3,
        name: "法式手作甜塔",
        image: "../assets/images/product7.png",
        category: "cake",
        sizes: [
            { name: "6吋", price: 750 },
            { name: "8吋", price: 950 }
        ],
        flavor: ["巧克力", "檸檬", "乳酪"],
        features: ["gluten_free", "season"]
    },

    {
        id: 8,
        rating: 5.0,
        reviewCount: 3,
        name: "經典茶香蛋糕",
        image: "../assets/images/product8.png",
        category: "cake",
        sizes: [
            { name: "6吋", price: 600 },
            { name: "8吋", price: 800 }
        ],
        flavor: ["伯爵", "焙茶", "抹茶"],
        features: ["low_sugar", "gluten_free"]
    },

    {
        id: 9,
        rating: 4.7,
        reviewCount: 3,
        name: "手工鑽石餅乾",
        image: "../assets/images/product9.png",
        category: "cookie",
        sizes: [
            { name: "小包", price: 150 },
            { name: "大包", price: 390 }
        ],
        flavor: ["伯爵", "奶油", "巧克力"],
        features: ["recommend"]
    },

    {
        id: 10,
        rating: 5.0,
        reviewCount: 3,
        name: "法式手工沙布列",
        image: "../assets/images/product10.png",
        category: "cookie",
        sizes: [
            { name: "小包", price: 160 },
            { name: "大包", price: 410 }
        ],
        flavor: ["海鹽可可", "奶油", "抹茶"],
        features: ["season"]
    },

    {
        id: 11,
        rating: 4.7,
        reviewCount: 3,
        name: "無麩質手工餅乾",
        image: "../assets/images/product11.png",
        category: "cookie",
        sizes: [
            { name: "小包", price: 180 },
            { name: "大包", price: 480 }
        ],
        flavor: ["原味", "巧克力", "蔓越莓"],
        features: ["gluten_free"]
    },

    {
        id: 12,
        rating: 5.0,
        reviewCount: 3,
        name: "減糖手工曲奇",
        image: "../assets/images/product12.png",
        category: "cookie",
        sizes: [
            { name: "小包", price: 150 },
            { name: "大包", price: 390 }
        ],
        flavor: ["巧克力", "抹茶", "奶油"],
        features: ["low_sugar", "season"]
    },

    {
        id: 13,
        rating: 5.0,
        reviewCount: 3,
        name: "綜合手作甜點禮盒",
        image: "../assets/images/product13.png",
        category: "gift",
        sizes: [
            { name: "小盒", price: 1100 },
            { name: "大盒", price: 1500 }
        ],
        flavor: ["固定內容"],
        features: ["recommend"]
    },

    {
        id: 14,
        rating: 5.0,
        reviewCount: 3,
        name: "生乳捲雙享禮盒",
        image: "../assets/images/product14.png",
        category: "gift",
        sizes: [
            { name: "小盒", price: 1100 },
            { name: "大盒", price: 1500 }
        ],
        flavor: ["原味", "抹茶" , "焙茶"],
        features: ["season", "low_sugar"]
    },

    {
        id: 15,
        rating: 4.7,
        reviewCount: 3,
        name: "季節限定茶香禮盒",
        image: "../assets/images/product15.png",
        category: "gift",
        sizes: [
            { name: "小盒", price: 650 },
            { name: "大盒", price: 950 }
        ],
        flavor: ["固定內容"],
        features: ["season", "low_sugar"]
    }
];

// 記錄目前的頁數、每頁顯示的數量、目前篩選後的商品
let currentPage = 1;
const productsPerPage = 6;
let currentProducts = product;

// 用DOM動態產生商品卡片和商品資訊
function showProducts(productData) {
    const productList = document.getElementById("productList");
    const productCount = document.getElementById("productCount");

    if (!productList) return;

    productList.innerHTML = "";

    // 計算目前頁面要顯示的商品
    const start = (currentPage - 1) * productsPerPage;
    const end = start + productsPerPage;
    const pageProducts = productData.slice(start, end);

    if (productData.length === 0) {
        productList.innerHTML = "<p class='no_products'>沒有符合條件的商品。</p>";
    
        if (productCount) {
            productCount.textContent = "共0件商品";
        }
    
        showPageNumbers(0);
        return;
    }

    // 更新商品數量
    if (productCount) {
        productCount.textContent = `共${productData.length}件商品`;
    }

    pageProducts.forEach(function(product) {
        const card = document.createElement("div");
        card.className = "product_card";

        card.dataset.productId = product.id;
        card.dataset.name = product.name;
        card.dataset.category = product.category;
        card.dataset.features = product.features.join(" ");
        card.dataset.flavor = product.flavor.join(" ");
        card.dataset.price = Math.min(...product.sizes.map(size => size.price));

        const featureNames = {
            gluten_free: "無麩質",
            low_sugar: "減糖",
            season: "季節限定",
            recommend: "店家推薦"
        };

        const tags = product.features.map(function(feature) {
            return `<span class="tag">${featureNames[feature]}</span>`;
        }).join("");

        const priceText = product.sizes.map(function(size) {
            return `${size.name} $${size.price}`;
        }).join(" / ");

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <div class="product_info">
                <h3>${product.name}</h3>
                ${tags}
                <p class="rating">
                    <span class="stars" style="--rating: ${product.rating}">★★★★★</span>
                    <span class="rating_number">${product.rating.toFixed(1)}</span>
                    <span class="review_count">（${product.reviewCount} 則評論）</span>
                </p>
                <p class="price">${priceText}</p>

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


// 依照商品總數產生頁碼、上一頁、下一頁、指定頁數
function showPageNumbers(totalProducts) {
    const pageNumber = document.querySelector(".page_number");

    if (!pageNumber) return;

    const totalPages = Math.ceil(totalProducts / productsPerPage);
    pageNumber.innerHTML = "";

    // 沒有商品的話就不顯示頁碼
    if(totalPages === 0) {
        return;
    }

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

// 依照商品編號和口味，取得對應圖片
function getFlavorImage(productId, flavor) {

    const flavorImages = {
        1: {
            "抹茶": "../assets/images/product1_matcha.png",
            "焙茶": "../assets/images/product1_roastedtea.jpg"
        },
        2: {
            "抹茶": "../assets/images/product2_matcha.jpg",
            "焙茶": "../assets/images/product2_roastedtea.jpg"
        },
        3: {
            "伯爵": "../assets/images/product3_earl.jpg",
            "焙茶": "../assets/images/product3_roastedtea.jpg"
        },
        5: {
            "巧克力": "../assets/images/product5_chocolate.jpg",
            "抹茶": "../assets/images/product5_matcha.jpg"
        },
        6: {
            "巧克力": "../assets/images/product6_chocolate.jpg",
            "伯爵": "../assets/images/product6_earl.jpg"
        },
        7: {
            "乳酪": "../assets/images/product7_cheese.jpg",
            "巧克力": "../assets/images/product7_chocolate.jpg"
        },
        8: {
            "抹茶": "../assets/images/product8_matcha.jpg",
            "焙茶": "../assets/images/product8_roastedtea.jpg"
        },
        9: {
            "巧克力": "../assets/images/product9_chocolate.jpg",
            "伯爵": "../assets/images/product9_earl.jpg"
        },
        10: {
            "抹茶": "../assets/images/product10_matcha.jpg",
            "海鹽可可": "../assets/images/product10_seasaltcocoa.jpg"
        },
        11: {
            "蔓越莓": "../assets/images/product11_cranberry.jpg",
            "原味": "../assets/images/product11_origin.jpg"
        },
        12: {
            "巧克力": "../assets/images/product12_chocolate.jpg",
            "抹茶": "../assets/images/product12_matcha.jpg"
        },
        14: {
            "抹茶": "../assets/images/product14_matcha.jpg",
            "焙茶": "../assets/images/product14_roastedTea.jpg"
        }
    };

    const matchedProduct = product.find(function(item) {
        return item.id === Number(productId);
    });

    if (!matchedProduct) return "";

    return flavorImages[productId]?.[flavor] || matchedProduct.image;
}

document.addEventListener("DOMContentLoaded", function() {

    // 讀取購物車，統一商品名稱和圖片
    function getCartData() {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];

        const updatedCart = cart.map(function(item) {
            const matchedProduct = product.find(function(p) {
                return p.id === Number(item.id);
            });

            if (matchedProduct) {
                return {
                    ...item,
                    name: matchedProduct.name,
                    image: getFlavorImage(matchedProduct.id, item.flavor)
                };
            }

            return item;
        });

        localStorage.setItem("cart", JSON.stringify(updatedCart));

        return updatedCart;
    }

    // 讀取LocalStorage，計算購物車內的商品總數量
    function updateCartCount() {
        const cartCount = document.getElementById("cartCount");
    
        if(!cartCount) return;
    
        const cart = getCartData();
    
        const totalQuantity = cart.reduce(function(total, item) {
            return total + Number(item.quantity);
        }, 0);
    
        cartCount.textContent = totalQuantity;
    }

    // 讀取購物車的資料，動態顯示商品和總金額
    function showCart() {
        const cartList = document.getElementById("cartList");
        const cartTotal = document.getElementById("cartTotal");
        const cartSubtotal = document.getElementById("cartSubtotal");
        const cartShipping = document.getElementById("cartShipping");

        // 如果目前頁面沒有購物車清單，就不執行
        if (!cartList || !cartTotal) return;

        // 讀取購物車資料
        const cart = getCartData();

        // 購物車沒有商品
        if (cart.length === 0) {
            cartList.innerHTML = "<p>目前購物車沒有商品。</p>";

            if (cartSubtotal) cartSubtotal.textContent = 0;
            if (cartShipping) cartShipping.textContent = 0;
            cartTotal.textContent = 0;

            return;
        }

        // 顯示商品資料
        cartList.innerHTML = cart.map(function(item) {
            const itemSubtotal = item.price * item.quantity;

            return `
                <div class="cart_item">

                    <img class="cart_product_image"
                        src="${item.image}"
                        alt="${item.name}">

                    <div class="cart_product_info">
                        <h3>${item.name}</h3>
                        <p>規格：${item.size}</p>
                        <p>口味：${item.flavor}</p>
                        <p>單價：$${item.price}</p>

                        <div class="cart_quantity">
                            <span>數量</span>
                            <button type="button" class="minusCart"
                                data-id="${item.id}"
                                data-size="${item.size}"
                                data-flavor="${item.flavor}">－</button>

                            <span>${item.quantity}</span>

                            <button type="button" class="plusCart"
                                data-id="${item.id}"
                                data-size="${item.size}"
                                data-flavor="${item.flavor}">＋</button>
                        </div>
                    </div>

                    <div class="cart_item_action">
                        <p class="cart_subtotal">$${itemSubtotal}</p>
                        <button type="button" class="deleteCart"
                            data-id="${item.id}"
                            data-size="${item.size}"
                            data-flavor="${item.flavor}">
                            刪除商品
                        </button>
                    </div>
                </div>
            `;
        }).join("");

        // 計算商品小計
        const subtotal = cart.reduce(function(sum, item) {
            return sum + item.price * item.quantity;
        }, 0);

        // 計算運費：滿1000免運，未滿1000收120元
        const shipping = subtotal >= 1000 ? 0 : 120;

        // 計算應付金額
        const total = subtotal + shipping;

        // 顯示金額
        if (cartSubtotal) cartSubtotal.textContent = subtotal;
        if (cartShipping) cartShipping.textContent = shipping;
        cartTotal.textContent = total;
    }

    const cartList = document.getElementById("cartList");
    
    // 商品數量增減和刪除
    if(cartList) {
        cartList.addEventListener("click", function(e) {

        const button = e.target;
    
        // 判斷是否為增加、減少或刪除按鈕
        if(!button.classList.contains("plusCart") && !button.classList.contains("minusCart") && !button.classList.contains("deleteCart")) {
            return;
        }
    
        const id = Number(button.dataset.id);
        const size = button.dataset.size;
        const flavor = button.dataset.flavor;
    
        // 讀取購物車
        let cart = getCartData();
    
        // 找到對應商品
        const item = cart.find(function(item) {
            return item.id === id &&
                   item.size === size &&
                   item.flavor === flavor;
        });
    
        if(!item) return;
    
        // 修改數量或刪除商品
        if(button.classList.contains("plusCart")) {
            item.quantity++;
        } else if(button.classList.contains("minusCart")) {
            if(item.quantity > 1) {
                item.quantity--;
            }
        } else if(button.classList.contains("deleteCart")) {
            cart = cart.filter(function(cartItem) {
                return !(cartItem.id === id && cartItem.size === size && cartItem.flavor === flavor);
            });
        }
    
        // 儲存並更新畫面
        localStorage.setItem("cart", JSON.stringify(cart));
    
        showCart();
        updateCartCount();
    });
}

    updateCartCount();
    showCart();
    showProducts(product);

    // 取得加入購物車視窗、商品尺寸、口味、數量
    const cartModal = document.getElementById("cartModal");
    const modalProductName = document.getElementById("modalProductName");
    const sizeOptions = document.getElementById("sizeOptions");
    const flavorOptions = document.getElementById("flavorOptions");
    const cartQuantity = document.getElementById("cartQuantity");
    const closeCartModal = document.getElementById("closeCartModal");

    let selectedProduct = null;

    // 點加入購物車，開啟商品選擇視窗
    const productList = document.getElementById("productList");

    if(productList) {
        productList.addEventListener("click", function(event) {

            if(!event.target.classList.contains("addCart")) return;

            const productId = Number(event.target.dataset.productId);

            selectedProduct = product.find(function(item) {
                return item.id === productId;
            });

            if(!selectedProduct) return;

            // 顯示商品名稱
            modalProductName.textContent = selectedProduct.name;

            // 尺寸選項
            sizeOptions.innerHTML = selectedProduct.sizes.map(function(size, index) {
                return `
                    <label>
                        <input type="radio" name="size" value="${index}"
                            ${index === 0 ? "checked" : ""} required>
                        ${size.name} $${size.price}
                    </label>
                `;
            }).join("");

            // 口味選項
            if(selectedProduct.flavor.length > 1 ||
               selectedProduct.flavor[0] !== "固定內容") {

                flavorOptions.innerHTML = selectedProduct.flavor.map(function(flavor, index) {
                    return `
                        <label>
                            <input type="radio" name="flavor" value="${flavor}"
                                ${index === 0 ? "checked" : ""} required>
                            ${flavor}
                        </label>
                    `;
                }).join("");

            } else {
                flavorOptions.innerHTML = "<p>固定內容，無須選擇口味</p>";
            }

            // 數量恢復成1
            cartQuantity.value = 1;

            // 開啟視窗
            cartModal.showModal();
        });
    }

    // 關閉視窗
    if(closeCartModal) {
        closeCartModal.addEventListener("click", function() {
            cartModal.close();
        });
    }

    // 取得使用者選擇的商品規格和數量，儲存到LocalStorage
    const productChooseForm = document.getElementById("productChooseForm");

    if(productChooseForm) {
        productChooseForm.addEventListener("submit", function(event) {
            event.preventDefault();

            if(!selectedProduct) return;

            // 取得選擇的尺寸
            const selectedSize = productChooseForm.querySelector(
                'input[name="size"]:checked'
            );

            const size = selectedProduct.sizes[Number(selectedSize.value)];

            // 取得選擇的口味
            const selectedFlavor = productChooseForm.querySelector(
                'input[name="flavor"]:checked'
            );

            const flavor = selectedFlavor
                ? selectedFlavor.value
                : "固定內容";

            // 取得數量
            const quantity = Number(cartQuantity.value);

            if(!Number.isInteger(quantity) || quantity < 1) {
                alert("請輸入正確的商品數量！");
                return;
            }

            // 讀取原本的購物車資料
            let cart = getCartData();

            // 檢查是否已有相同商品、尺寸和口味
            const existingProduct = cart.find(function(item) {
                return item.id === selectedProduct.id &&
                       item.size === size.name &&
                       item.flavor === flavor;
            });

            if(existingProduct) {
                existingProduct.quantity += quantity;
            } else {
                cart.push({
                    id: selectedProduct.id,
                    name: selectedProduct.name,
                    image: getFlavorImage(selectedProduct.id, flavor),
                    size: size.name,
                    flavor: flavor,
                    price: size.price,
                    quantity: quantity
                });
            }

            // 儲存購物車
            localStorage.setItem("cart", JSON.stringify(cart));
            updateCartCount();

            alert("商品已加入購物車！");
            cartModal.close();
        });
    }

    // 配送方式固定宅配、地址、日期、表單送出
const orderForm = document.getElementById("orderForm");

if(orderForm) {

    // 收件地址設為必填
    const address = document.getElementById("address");

    if(address) {
        address.required = true;
    }

    // 設定最早可選的送達日期
    const orderDate = document.getElementById("date");

    if(orderDate) {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");
        orderDate.min = `${year}-${month}-${day}`;
    }

    // 表單送出
    orderForm.addEventListener("submit", function(event) {
        event.preventDefault();

        // 讀取購物車資料
        const cart = JSON.parse(localStorage.getItem("cart")) || [];

        // 確認購物車有沒有商品
        if(cart.length === 0) {
            alert("購物車目前沒有商品，請先選購商品！");
            return;
        }

        // 儲存收件資訊
        const orderInfo = {
            recipient: document.getElementById("recipient").value,
            phone: document.getElementById("phone").value,
            email: document.getElementById("email").value,
            delivery: "home",
            address: document.getElementById("address").value,
            date: document.getElementById("date").value,
            other: document.getElementById("other").value
        };

        localStorage.setItem("orderInfo", JSON.stringify(orderInfo));

        // 前往付款頁面
        window.location.href = "Checkout.html";
    });
}

    // 取得搜尋欄、商品分類、清除條件、排序選單
    const search = document.getElementById("search");
    const categoryLink = document.querySelectorAll(".category_link");
    const clear = document.getElementById("clear");
    const sortSelect = document.getElementById("sortSelect");

    // 讀取網址中的商品分類和搜尋關鍵字
    const urlParams = new URLSearchParams(window.location.search);
    const urlCategory = urlParams.get("category");
    const urlKeyword = urlParams.get("keyword");

    if(search && urlKeyword) {
        search.value = urlKeyword;
    }

    const validCategories = ["all", "roll", "cake", "cookie", "gift"];

    let selectedCategory = validCategories.includes(urlCategory)? urlCategory: "all";

    // 依照關鍵字、分類、特色、口味、價格去篩選商品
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
                lemon: ["檸檬"],
                cheese: ["乳酪"],
                origin: ["原味"],
                matcha: ["抹茶"],
                tea: ["焙茶", "伯爵"],
                chocolate: ["巧克力"],
                black_sugar: ["黑糖"],
                butter: ["奶油"],
                sea_salt_cocoa: ["海鹽可可"],
                cranberry: ["蔓越莓"],
                fixed: ["固定內容"]
            };

            const matchFlavor = selectedFlavor.length === 0 || selectedFlavor.some(function(flavor) {
                const flavorNames = flavorMap[flavor] || [];
                return flavorNames.some(function(name) {
                    return item.flavor.includes(name);
                });
            });

            let matchPrice = true;

            if(selectedPrice) {
                matchPrice = item.sizes.some(function(size) {
                    if(selectedPrice.value === "0-500") {
                        return size.price >= 0 && size.price <= 500;
                    } else if(selectedPrice.value === "501-1000") {
                        return size.price >= 501 && size.price <= 1000;
                    } else if(selectedPrice.value === "1001up") {
                        return size.price >= 1001;
                    }
                });
            }

            return matchName && matchCategory && matchFeature &&
                   matchFlavor && matchPrice;
        });

        const sortType = sortSelect ? sortSelect.value : "";

        // 取得商品最低價格去排序
        function getLowestPrice(item) {
            return Math.min(...item.sizes.map(function(size) {
                return size.price;
            }));
        }
        
        // 價格排序
        if(sortType === "price_LtoH") {
            filteredProducts.sort(function(a, b) {
                return getLowestPrice(a) - getLowestPrice(b);
            });
        } else if(sortType === "price_HtoL") {
            filteredProducts.sort(function(a, b) {
                return getLowestPrice(b) - getLowestPrice(a);
            });
        }

        // 篩選後回到第一頁
        currentPage = 1;
        currentProducts = filteredProducts;
        showProducts(currentProducts);
    }

    // 搜尋
    if(search) {

        // 在商品全覽頁搜尋，並且直接篩選
        if(document.getElementById("productList")) {
            search.addEventListener("input", chooseProduct);
        }
    
        // 在購物車頁面搜尋商品，按Enter之後會跳轉到商品全覽頁符合的商品
        else {
            search.addEventListener("keydown", function(event) {
    
                if(event.key === "Enter") {
                    event.preventDefault();
    
                    const keyword = search.value.trim();
    
                    window.location.href =
                        `AllProducts.html?keyword=${encodeURIComponent(keyword)}`;
                }
            });
        }
    }

    // 點商品分類後會更新網址和顯示的商品
    categoryLink.forEach(function(link) {
        link.addEventListener("click", function(event) {
            event.preventDefault();
    
            selectedCategory = link.dataset.category;
    
            const newUrl = new URL(window.location.href);
            newUrl.searchParams.set("category", selectedCategory);
            window.history.pushState({}, "", newUrl);
    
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

    // 把搜尋、分類、特色、口味、價格條件恢復預設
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

            const newUrl = new URL(window.location.href);
            newUrl.searchParams.set("category", "all");
            window.history.pushState({}, "", newUrl);
            
            if(sortSelect) {
                sortSelect.value = "";
            }

            currentPage = 1;
            currentProducts = product;
    
            showProducts(currentProducts);
        });
    }

    // 使用者按了瀏覽器上一頁或下一頁時，重新讀取分類、更新商品
    window.addEventListener("popstate", function() {
        const params = new URLSearchParams(window.location.search);
        const category = params.get("category");

        selectedCategory = validCategories.includes(category)
            ? category
            : "all";

        currentPage = 1;
        chooseProduct();
    });
    
    chooseProduct();
});

// Footer 購物須知與配送須知彈出視窗
document.addEventListener("DOMContentLoaded", function() {

    const modal = document.getElementById("infoModal");
    const modalTitle = document.getElementById("modalTitle");
    const modalBody = document.getElementById("modalBody");
    const closeModal = document.getElementById("closeModal");

    // 點擊須知連結，開啟視窗
    document.querySelectorAll(".open_modal").forEach(function(link) {
        link.addEventListener("click", function(event) {
            event.preventDefault();

            if (!modal || !modalTitle || !modalBody) return;

            modalTitle.textContent = link.dataset.title;
            modalBody.innerHTML = link.dataset.body;

            modal.classList.add("open");
        });
    });

    // 點擊關閉按鈕
    if (closeModal && modal) {
        closeModal.addEventListener("click", function() {
            modal.classList.remove("open");
        });

        // 點擊視窗外部也可以關閉
        modal.addEventListener("click", function(event) {
            if (event.target === modal) {
                modal.classList.remove("open");
            }
        });
    }
});