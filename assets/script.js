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
        flavor: ["原味", "抹茶", "焙茶"],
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

const detailExtra = {
    1: { tag: "減糖、無麩質", desc: "採用純米粉取代傳統麵粉，搭配減糖鮮奶油，口感綿密清爽。", reviews: [["陳小姐", 5, "無麩質版本吃起來完全不乾，減糖鮮奶油非常清爽。"], ["林先生", 5, "家裡有麩質過敏的長輩，終於能安心一起吃生乳捲。"], ["周同學", 4, "退冰十分鐘再切口感最好，配黑咖啡剛剛好。"]] },
    2: { tag: "店家推薦、季節限定", desc: "使用北海道鮮乳製作濃醇內餡，搭配鬆軟戚風蛋糕體。", reviews: [["王太太", 5, "奶香濃郁但不膩口，小朋友一次可以吃兩片。"], ["許小姐", 5, "蛋糕體很蓬鬆，鮮乳內餡像在吃霜淇淋。"], ["趙先生", 5, "冰冷凍半退冰吃起來超驚艷，回購第二次了。"]] },
    3: { tag: "減糖、無麩質", desc: "嚴選日式茶粉融入蛋糕與鮮奶油中，茶香回甘。", reviews: [["葉小姐", 5, "抹茶尾韻帶點微苦回甘，不是死甜的那種。"], ["吳先生", 5, "焙茶香氣很突出，配熱煎茶很搭。"], ["劉同學", 4, "伯爵茶味很優雅，推薦給喜歡茶系甜點的人。"]] },
    4: { tag: "店家推薦", desc: "黑糖香氣搭配滑順鮮奶油，溫潤不膩。", reviews: [["蔡小姐", 5, "黑糖味道很溫潤順口，長輩一吃就愛上。"], ["張先生", 5, "不會太甜，黑糖與鮮奶油比例拿捏得很好。"], ["郭小姐", 5, "冷藏隔天吃風味更融合，下午茶首選。"]] },
    5: { tag: "減糖、店家推薦", desc: "高溫烘烤焦香外層，內裡半熟綿密滑順。", reviews: [["鄭小姐", 5, "表層焦香微苦，裡面滑順綿密，口感層次很棒。"], ["謝先生", 5, "慶生買了 8 吋，大家一致說比外面咖啡廳好吃。"], ["何小姐", 4, "巧克力口味濃郁不厚重，減糖吃起來沒負擔。"]] },
    6: { tag: "無麩質", desc: "紮實濕潤磅蛋糕體淋上薄脆糖霜。", reviews: [["蘇小姐", 5, "檸檬糖霜酸甜剛好，外層脆脆的口感很加分。"], ["彭先生", 5, "磅蛋糕體不會乾硬，常溫回溫一下超香。"], ["賴太太", 5, "伯爵香氣迷人，帶去野餐大家都問哪家買的。"]] },
    7: { tag: "無麩質、季節限定", desc: "香酥塔皮搭配滑順內餡。", reviews: [["江小姐", 5, "塔皮烤得很酥香，切開不會馬上散掉。"], ["洪先生", 5, "乳酪內餡細緻，搭配塔皮的奶香很順口。"], ["潘同學", 4, "檸檬塔酸度夠味，夏天吃很消暑。"]] },
    8: { tag: "減糖、無麩質", desc: "茶葉研磨入糕體，充滿淡雅茶香。", reviews: [["廖小姐", 5, "每一口都吃得到茶葉細末的香氣，非常耐吃。"], ["戴先生", 5, "減糖設計很貼心，單吃不配飲料也不膩。"], ["朱小姐", 5, "焙茶口味溫和順口，很適合拿來送長輩。"]] },
    9: { tag: "店家推薦", desc: "外圈裹上細砂糖，酥脆帶有奶油香氣。", reviews: [["胡同學", 5, "外圈砂糖顆粒咬起來喀滋喀滋，超涮嘴。"], ["鍾小姐", 5, "奶油香氣很純粹，放在辦公室一下子就被搶光。"], ["莊先生", 4, "大包份量很夠，夾鏈包裝保存方便。"]] },
    10: { tag: "季節限定", desc: "微鹹海鹽襯托奶油與可可風味。", reviews: [["蕭小姐", 5, "海鹽可可鹹甜平衡得超好，可可味很濃厚。"], ["呂先生", 5, "質地酥鬆化口，配美式咖啡很享受。"], ["田小姐", 5, "抹茶沙布列不會太甜，茶香停留在嘴裡很久。"]] },
    11: { tag: "無麩質", desc: "專為無麩質飲食設計，酥香不刮口。", reviews: [["曾太太", 5, "無麩質餅乾通常容易粉粉的，這款意外酥脆。"], ["孫小姐", 5, "蔓越莓果乾給得很大方，酸甜很好吃。"], ["羅先生", 4, "買給小孩當點心很放心，成分單純。"]] },
    12: { tag: "減糖、季節限定", desc: "低糖配方依然保有入口即化的綿酥口感。", reviews: [["丁小姐", 5, "真的入口即化，減糖版吃多也不會覺得負擔。"], ["涂先生", 5, "巧克力曲奇香濃不膩，一下就嗑掉半包。"], ["沈同學", 5, "奶油口味很經典，追劇必備點心。"]] },
    13: { tag: "店家推薦", desc: "精選人氣生乳捲與手工餅乾組合，送禮體面。", reviews: [["魏小姐", 5, "禮盒設計很有質感，送客戶非常體面。"], ["袁先生", 5, "一次可以吃到生乳捲跟多種餅乾，很划算。"], ["方太太", 5, "包裝防護做得很到位，宅配來完全沒碎。"]] },
    14: { tag: "季節限定、減糖", desc: "一次擁有兩條人氣生乳捲。", reviews: [["馮小姐", 5, "家庭聚會買雙享禮盒剛剛好，兩種口味都滿足。"], ["宋先生", 5, "冷凍宅配很新鮮，提袋也很漂亮。"], ["曹小姐", 5, "原味搭抹茶最受歡迎，下次節日再回購。"]] },
    15: { tag: "季節限定、減糖", desc: "集結抹茶、焙茶與伯爵系列茶香甜點。", reviews: [["施小姐", 5, "茶控一定會愛這盒，三種茶香各有特色。"], ["柯先生", 4, "送給喜歡喝茶的朋友，對方說非常合口味。"], ["余太太", 5, "甜度控制得很剛好，配烏龍茶超絕配。"]] }
};

// 記錄目前的頁數、每頁顯示的數量、目前篩選後的商品
let currentPage = 1;
const productsPerPage = 6;
let currentProducts = product;

// 路徑輔助（首頁在根目錄、其餘頁面在 pages/）
function isInPagesDir() {
    return window.location.pathname.indexOf("/pages/") !== -1;
}

function toHomeImgPath(imgPath) {
    if (!imgPath) return "";
    return imgPath.replace("../assets/images/", "assets/images/");
}

function getAllProductsUrl() {
    return isInPagesDir() ? "AllProducts.html" : "pages/AllProducts.html";
}

function getProductDetailUrl(id, flavor) {
    const base = isInPagesDir() ? "ProductDetail.html" : "pages/ProductDetail.html";
    let url = `${base}?id=${id}`;
    if (flavor) {
        url += `&flavor=${encodeURIComponent(flavor)}`;
    }
    return url;
}

// 把商品資料放進商品卡片中顯示
function showProducts(productData) {
    const productList = document.getElementById("productList");
    const productCount = document.getElementById("productCount");

    if (!productList) return;

    productList.innerHTML = "";

    const start = (currentPage - 1) * productsPerPage;
    const end = start + productsPerPage;
    const pageProducts = productData.slice(start, end);

    if (productData.length === 0) {
        productList.innerHTML = "<p class='no_products'>沒有符合條件的商品。</p>";
        if (productCount) productCount.textContent = "共0件商品";
        showPageNumbers(0);
        return;
    }

    if (productCount) {
        productCount.textContent = `共${productData.length}件商品`;
    }

    pageProducts.forEach(function (item) {
        const card = document.createElement("div");
        card.className = "product_card";

        card.dataset.productId = item.id;
        card.dataset.name = item.name;
        card.dataset.category = item.category;
        card.dataset.features = item.features.join(" ");
        card.dataset.flavor = item.flavor.join(" ");
        card.dataset.price = Math.min(...item.sizes.map(size => size.price));

        const featureNames = {
            gluten_free: "無麩質",
            low_sugar: "減糖",
            season: "季節限定",
            recommend: "店家推薦"
        };

        const tags = item.features.map(function (feature) {
            return `<span class="tag">${featureNames[feature]}</span>`;
        }).join("");

        const priceText = item.sizes.map(function (size) {
            return `${size.name} $${size.price}`;
        }).join(" / ");

        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}">

            <div class="product_info">
                <h3>${item.name}</h3>
                ${tags}
                <p class="rating">
                    <span class="stars" style="--rating: ${item.rating}">★★★★★</span>
                    <span class="rating_number">${item.rating.toFixed(1)}</span>
                    <span class="review_count">（${item.reviewCount} 則評論）</span>
                </p>
                <p class="price">${priceText}</p>

                <div class="product_button">
                    <a href="ProductDetail.html?id=${item.id}">查看資訊</a>
                    <button type="button" class="addCart" data-product-id="${item.id}">加入購物車</button>
                </div>
            </div>
        `;

        productList.appendChild(card);
    });

    showPageNumbers(productData.length);
}

// 根據商品數量產生頁碼
function showPageNumbers(totalProducts) {
    const pageNumber = document.querySelector(".page_number");
    if (!pageNumber) return;

    const totalPages = Math.ceil(totalProducts / productsPerPage);
    pageNumber.innerHTML = "";

    if (totalPages === 0) return;

    const prev = document.createElement("a");
    prev.href = "#";
    prev.textContent = "＜";
    prev.addEventListener("click", function (event) {
        event.preventDefault();
        if (currentPage > 1) {
            currentPage--;
            showProducts(currentProducts);
        }
    });
    pageNumber.appendChild(prev);

    for (let i = 1; i <= totalPages; i++) {
        const page = document.createElement("a");
        page.href = "#";
        page.textContent = i;
        if (i === currentPage) page.classList.add("now_page");

        page.addEventListener("click", function (event) {
            event.preventDefault();
            currentPage = i;
            showProducts(currentProducts);
        });
        pageNumber.appendChild(page);
    }

    const next = document.createElement("a");
    next.href = "#";
    next.textContent = "＞";
    next.addEventListener("click", function (event) {
        event.preventDefault();
        if (currentPage < totalPages) {
            currentPage++;
            showProducts(currentProducts);
        }
    });
    pageNumber.appendChild(next);
}

// 根據商品編號和口味更換圖片
function getFlavorImage(productId, flavor, forHome = false) {
    const idNum = Number(productId);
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
            "焙茶": "../assets/images/product14_roastedtea.jpg"
        }
    };

    const matchedProduct = product.find(function (item) {
        return item.id === idNum;
    });
    if (!matchedProduct) return "";

    const rawPath = (flavorImages[idNum] && flavorImages[idNum][flavor]) || matchedProduct.image;
    return forHome ? toHomeImgPath(rawPath) : rawPath;
}

document.addEventListener("DOMContentLoaded", function () {
    // 更新購物車內的商品名稱和圖片
    function getCartData() {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];

        const updatedCart = cart.map(function (item) {
            const matchedProduct = product.find(function (p) {
                return p.id === Number(item.id);
            });

            if (matchedProduct) {
                return {
                    ...item,
                    name: matchedProduct.name,
                    image: getFlavorImage(matchedProduct.id, item.flavor, false)
                };
            }
            return item;
        });

        localStorage.setItem("cart", JSON.stringify(updatedCart));
        return updatedCart;
    }

    // 更新頁面右上角購物車的商品總數量
    function updateCartCount() {
        const cartCount = document.getElementById("cartCount");
        if (!cartCount) return;

        const cart = getCartData();
        const totalQuantity = cart.reduce(function (total, item) {
            return total + Number(item.quantity || 0);
        }, 0);
        cartCount.textContent = totalQuantity;
    }

    // 把購物車商品和金額顯示出來
    function showCart() {
        const cartList = document.getElementById("cartList");
        const cartTotal = document.getElementById("cartTotal");
        const cartSubtotal = document.getElementById("cartSubtotal");
        const cartShipping = document.getElementById("cartShipping");

        if (!cartList || !cartTotal) return;

        const cart = getCartData();

        if (cart.length === 0) {
            cartList.innerHTML = "<p>目前購物車沒有商品。</p>";
            if (cartSubtotal) cartSubtotal.textContent = 0;
            if (cartShipping) cartShipping.textContent = 0;
            cartTotal.textContent = 0;
            return;
        }

        cartList.innerHTML = cart.map(function (item) {
            const itemSubtotal = item.price * item.quantity;
            return `
                <div class="cart_item">
                    <img class="cart_product_image" src="${item.image}" alt="${item.name}">

                    <div class="cart_product_info">
                        <h3>${item.name}</h3>
                        <p>規格：${item.size}</p>
                        <p>口味：${item.flavor}</p>
                        <p>單價：$${item.price}</p>

                        <div class="cart_quantity">
                            <span>數量</span>
                            <button type="button" class="minusCart"
                                data-id="${item.id}" data-size="${item.size}" data-flavor="${item.flavor}">－</button>
                            <span>${item.quantity}</span>
                            <button type="button" class="plusCart"
                                data-id="${item.id}" data-size="${item.size}" data-flavor="${item.flavor}">＋</button>
                        </div>
                    </div>

                    <div class="cart_item_action">
                        <p class="cart_subtotal">$${itemSubtotal}</p>
                        <button type="button" class="deleteCart"
                            data-id="${item.id}" data-size="${item.size}" data-flavor="${item.flavor}">
                            刪除商品
                        </button>
                    </div>
                </div>
            `;
        }).join("");

        const subtotal = cart.reduce(function (sum, item) {
            return sum + item.price * item.quantity;
        }, 0);
        const shipping = subtotal >= 1000 ? 0 : 120;
        const total = subtotal + shipping;

        if (cartSubtotal) cartSubtotal.textContent = subtotal;
        if (cartShipping) cartShipping.textContent = shipping;
        cartTotal.textContent = total;
    }

    const cartList = document.getElementById("cartList");
    if (cartList) {
        cartList.addEventListener("click", function (e) {
            const button = e.target;
            if (
                !button.classList.contains("plusCart") &&
                !button.classList.contains("minusCart") &&
                !button.classList.contains("deleteCart")
            ) {
                return;
            }

            const id = Number(button.dataset.id);
            const size = button.dataset.size;
            const flavor = button.dataset.flavor;
            let cart = getCartData();

            const item = cart.find(function (c) {
                return c.id === id && c.size === size && c.flavor === flavor;
            });
            if (!item) return;

            if (button.classList.contains("plusCart")) {
                item.quantity++;
            } else if (button.classList.contains("minusCart")) {
                if (item.quantity > 1) item.quantity--;
            } else if (button.classList.contains("deleteCart")) {
                cart = cart.filter(function (c) {
                    return !(c.id === id && c.size === size && c.flavor === flavor);
                });
            }

            localStorage.setItem("cart", JSON.stringify(cart));
            showCart();
            updateCartCount();
        });
    }

    updateCartCount();
    showCart();
    showProducts(product);

    // 商品全覽頁加入購物車彈窗
    const cartModal = document.getElementById("cartModal");
    const modalProductName = document.getElementById("modalProductName");
    const sizeOptions = document.getElementById("sizeOptions");
    const flavorOptions = document.getElementById("flavorOptions");
    const cartQuantity = document.getElementById("cartQuantity");
    const closeCartModal = document.getElementById("closeCartModal");
    let selectedProduct = null;

    const productList = document.getElementById("productList");
    if (productList) {
        productList.addEventListener("click", function (event) {
            if (!event.target.classList.contains("addCart")) return;

            const productId = Number(event.target.dataset.productId);
            selectedProduct = product.find(function (item) {
                return item.id === productId;
            });
            if (!selectedProduct) return;

            modalProductName.textContent = selectedProduct.name;
            sizeOptions.innerHTML = selectedProduct.sizes.map(function (size, index) {
                return `
                    <label>
                        <input type="radio" name="size" value="${index}" ${index === 0 ? "checked" : ""} required>
                        ${size.name} $${size.price}
                    </label>
                `;
            }).join("");

            if (selectedProduct.flavor.length > 1 || selectedProduct.flavor[0] !== "固定內容") {
                flavorOptions.innerHTML = selectedProduct.flavor.map(function (flavor, index) {
                    return `
                        <label>
                            <input type="radio" name="flavor" value="${flavor}" ${index === 0 ? "checked" : ""} required>
                            ${flavor}
                        </label>
                    `;
                }).join("");
            } else {
                flavorOptions.innerHTML = "<p>固定內容，無須選擇口味</p>";
            }

            cartQuantity.value = 1;
            cartModal.showModal();
        });
    }

    if (closeCartModal && cartModal) {
        closeCartModal.addEventListener("click", function () {
            cartModal.close();
        });
    }

    const productChooseForm = document.getElementById("productChooseForm");
    if (productChooseForm) {
        productChooseForm.addEventListener("submit", function (event) {
            event.preventDefault();
            if (!selectedProduct) return;

            const selectedSize = productChooseForm.querySelector('input[name="size"]:checked');
            const size = selectedProduct.sizes[Number(selectedSize.value)];
            const selectedFlavor = productChooseForm.querySelector('input[name="flavor"]:checked');
            const flavor = selectedFlavor ? selectedFlavor.value : "固定內容";
            const quantity = Number(cartQuantity.value);

            if (!Number.isInteger(quantity) || quantity < 1) {
                alert("請輸入正確的商品數量！");
                return;
            }

            let cart = getCartData();
            const existingProduct = cart.find(function (item) {
                return item.id === selectedProduct.id && item.size === size.name && item.flavor === flavor;
            });

            if (existingProduct) {
                existingProduct.quantity += quantity;
            } else {
                cart.push({
                    id: selectedProduct.id,
                    name: selectedProduct.name,
                    image: getFlavorImage(selectedProduct.id, flavor, false),
                    size: size.name,
                    flavor: flavor,
                    price: size.price,
                    quantity: quantity
                });
            }

            localStorage.setItem("cart", JSON.stringify(cart));
            updateCartCount();
            alert("商品已加入購物車！");
            cartModal.close();
        });
    }

    // 配送方式固定宅配、地址、日期、表單送出
    const orderForm = document.getElementById("orderForm");
    if (orderForm) {
        const address = document.getElementById("address");
        if (address) address.required = true;

        const orderDate = document.getElementById("date");
        if (orderDate) {
            const today = new Date();
            const year = today.getFullYear();
            const month = String(today.getMonth() + 1).padStart(2, "0");
            const day = String(today.getDate()).padStart(2, "0");
            orderDate.min = `${year}-${month}-${day}`;
        }

        orderForm.addEventListener("submit", function (event) {
            event.preventDefault();
            const cart = JSON.parse(localStorage.getItem("cart")) || [];
            if (cart.length === 0) {
                alert("購物車目前沒有商品，請先選購商品！");
                return;
            }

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
            window.location.href = "Checkout.html";
        });
    }

    // 搜尋、分類、清除條件、排序（支援 #search 與 #searchInput）
    const search = document.getElementById("search") || document.getElementById("searchInput");
    const categoryLink = document.querySelectorAll(".category_link");
    const clear = document.getElementById("clear");
    const sortSelect = document.getElementById("sortSelect");

    const urlParams = new URLSearchParams(window.location.search);
    const urlCategory = urlParams.get("category");
    const urlKeyword = urlParams.get("keyword");

    if (search && urlKeyword) {
        search.value = urlKeyword;
    }

    const validCategories = ["all", "roll", "cake", "cookie", "gift"];
    let selectedCategory = validCategories.includes(urlCategory) ? urlCategory : "all";

    function chooseProduct() {
        const keyword = search ? search.value.trim().toLowerCase() : "";
        const selectedFeature = Array.from(document.querySelectorAll('input[name="feature"]:checked')).map(input => input.value);
        const selectedFlavor = Array.from(document.querySelectorAll('input[name="flavor"]:checked')).map(input => input.value);
        const selectedPrice = document.querySelector('input[name="price"]:checked');

        let filteredProducts = product.filter(function (item) {
            const matchName = item.name.toLowerCase().includes(keyword);
            const matchCategory = selectedCategory === "all" || item.category === selectedCategory;
            const matchFeature = selectedFeature.length === 0 || selectedFeature.some(f => item.features.includes(f));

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

            const matchFlavor = selectedFlavor.length === 0 || selectedFlavor.some(function (flavor) {
                const flavorNames = flavorMap[flavor] || [];
                return flavorNames.some(name => item.flavor.includes(name));
            });

            let matchPrice = true;
            if (selectedPrice) {
                matchPrice = item.sizes.some(function (size) {
                    if (selectedPrice.value === "0-500") return size.price >= 0 && size.price <= 500;
                    if (selectedPrice.value === "501-1000") return size.price >= 501 && size.price <= 1000;
                    if (selectedPrice.value === "1001up") return size.price >= 1001;
                    return true;
                });
            }

            return matchName && matchCategory && matchFeature && matchFlavor && matchPrice;
        });

        const sortType = sortSelect ? sortSelect.value : "";
        function getLowestPrice(item) {
            return Math.min(...item.sizes.map(size => size.price));
        }
        if (sortType === "price_LtoH") {
            filteredProducts.sort((a, b) => getLowestPrice(a) - getLowestPrice(b));
        } else if (sortType === "price_HtoL") {
            filteredProducts.sort((a, b) => getLowestPrice(b) - getLowestPrice(a));
        }

        currentPage = 1;
        currentProducts = filteredProducts;
        showProducts(currentProducts);
    }

    if (search) {
        if (document.getElementById("productList")) {
            search.addEventListener("input", chooseProduct);
        } else {
            search.addEventListener("keydown", function (event) {
                if (event.key === "Enter") {
                    event.preventDefault();
                    const keyword = search.value.trim();
                    window.location.href = `${getAllProductsUrl()}?keyword=${encodeURIComponent(keyword)}`;
                }
            });
        }
    }

    categoryLink.forEach(function (link) {
        link.addEventListener("click", function (event) {
            event.preventDefault();
            selectedCategory = link.dataset.category;
            const newUrl = new URL(window.location.href);
            newUrl.searchParams.set("category", selectedCategory);
            window.history.pushState({}, "", newUrl);
            chooseProduct();
        });
    });

    document.querySelectorAll('input[name="feature"], input[name="flavor"], input[name="price"]').forEach(function (input) {
        input.addEventListener("change", chooseProduct);
    });

    if (sortSelect) {
        sortSelect.addEventListener("change", chooseProduct);
    }

    if (clear) {
        clear.addEventListener("click", function () {
            if (search) search.value = "";
            document.querySelectorAll('input[name="feature"], input[name="flavor"], input[name="price"]').forEach(input => {
                input.checked = false;
            });
            selectedCategory = "all";
            const newUrl = new URL(window.location.href);
            newUrl.searchParams.set("category", "all");
            window.history.pushState({}, "", newUrl);
            if (sortSelect) sortSelect.value = "";
            currentPage = 1;
            currentProducts = product;
            showProducts(currentProducts);
        });
    }

    window.addEventListener("popstate", function () {
        const params = new URLSearchParams(window.location.search);
        const category = params.get("category");
        selectedCategory = validCategories.includes(category) ? category : "all";
        currentPage = 1;
        chooseProduct();
    });

    chooseProduct();

    // 首頁輪播、口味切圖與熱銷加購物車
    const ads = document.querySelectorAll(".ad_item");
    if (ads.length > 0) {
        let now = 0;
        const dots = document.querySelectorAll(".dot");

        function showAd(i) {
            now = (i + ads.length) % ads.length;
            ads.forEach((el, idx) => el.classList.toggle("show", idx === now));
            dots.forEach((el, idx) => el.classList.toggle("on", idx === now));
        }

        const prevBtn = document.getElementById("prevBtn");
        const nextBtn = document.getElementById("nextBtn");
        if (prevBtn) prevBtn.addEventListener("click", () => showAd(now - 1));
        if (nextBtn) nextBtn.addEventListener("click", () => showAd(now + 1));
        dots.forEach(dot => {
            dot.addEventListener("click", () => showAd(Number(dot.dataset.index)));
        });
        setInterval(() => showAd(now + 1), 4000);

        document.querySelectorAll(".ad_flavors .flavor_btn").forEach(function (btn) {
            btn.addEventListener("click", function () {
                const flavor = btn.dataset.flavor;
                const imgEl = document.getElementById("adTeaImg");
                const linkEl = document.getElementById("adTeaLink");
                const base = product.find(p => p.id === 3);

                document.querySelectorAll(".ad_flavors .flavor_btn").forEach(b => b.classList.remove("on"));
                btn.classList.add("on");
                if (imgEl && base) {
                    imgEl.onerror = () => { imgEl.src = toHomeImgPath(base.image); };
                    imgEl.src = getFlavorImage(3, flavor, true);
                }
                if (linkEl) {
                    linkEl.href = getProductDetailUrl(3, flavor);
                }
            });
        });

        document.querySelectorAll(".rec_card .flavor_btn").forEach(function (btn) {
            btn.addEventListener("click", function () {
                const card = btn.closest(".rec_card");
                const id = Number(card.dataset.id);
                const flavor = btn.dataset.flavor;
                const imgEl = card.querySelector("img");
                const base = product.find(p => p.id === id);

                card.querySelectorAll(".flavor_btn").forEach(b => b.classList.remove("on"));
                btn.classList.add("on");
                if (imgEl && base) {
                    imgEl.onerror = () => { imgEl.src = toHomeImgPath(base.image); };
                    imgEl.src = getFlavorImage(id, flavor, true);
                }
                card.dataset.flavor = flavor;
                const detailLink = card.querySelector(".detail_link");
                if (detailLink) detailLink.href = getProductDetailUrl(id, flavor);
            });
        });

        document.querySelectorAll(".rec_card .add_cart").forEach(function (btn) {
            btn.addEventListener("click", function () {
                const card = btn.closest(".rec_card");
                const id = Number(card.dataset.id);
                const item = product.find(p => p.id === id);
                if (!item) return;

                const bigSize = item.sizes[item.sizes.length - 1];
                const flavor = card.dataset.flavor || item.flavor[0];
                let cart = getCartData();
                const hit = cart.find(c => c.id === id && c.size === bigSize.name && c.flavor === flavor);

                if (hit) {
                    hit.quantity += 1;
                } else {
                    cart.push({
                        id: id,
                        name: item.name,
                        image: getFlavorImage(id, flavor, false),
                        size: bigSize.name,
                        flavor: flavor,
                        price: bigSize.price,
                        quantity: 1
                    });
                }

                localStorage.setItem("cart", JSON.stringify(cart));
                btn.textContent = "已加入 ✓";
                updateCartCount();
            });
        });
    }

    // 商品詳情頁初始化
    const detailBox = document.querySelector(".product_detail_page .detail_box");
    if (detailBox) {
        const params = new URLSearchParams(window.location.search);
        const id = Number(params.get("id")) || 1;
        const item = product.find(p => p.id === id) || product[0];
        const extra = detailExtra[item.id] || { tag: "", desc: "", reviews: [] };
        const flavorParam = params.get("flavor");
        let currentFlavor = item.flavor.includes(flavorParam) ? flavorParam : item.flavor[0];
        let selectedSize = item.sizes[item.sizes.length - 1];

        const pImg = document.getElementById("pImg");
        function applyImg(flavor) {
            pImg.onerror = () => { pImg.src = item.image; };
            pImg.src = getFlavorImage(item.id, flavor, false);
        }

        document.getElementById("pName").textContent = item.name;
        document.getElementById("pNamePath").textContent = item.name;
        document.getElementById("pTag").textContent = "特色：" + extra.tag;
        document.getElementById("pDesc").textContent = extra.desc;
        document.getElementById("tabDesc").textContent = extra.desc;
        document.getElementById("pPrice").textContent = "$" + selectedSize.price;
        applyImg(currentFlavor);

        const sizeArea = document.getElementById("sizeArea");
        sizeArea.innerHTML = item.sizes.map((s, idx) => {
            const active = idx === item.sizes.length - 1 ? " on" : "";
            return `<button type="button" class="opt_btn size_b${active}" data-idx="${idx}">${s.name}</button>`;
        }).join("");
        sizeArea.addEventListener("click", function (e) {
            if (!e.target.classList.contains("size_b")) return;
            sizeArea.querySelectorAll(".size_b").forEach(b => b.classList.remove("on"));
            e.target.classList.add("on");
            selectedSize = item.sizes[Number(e.target.dataset.idx)];
            document.getElementById("pPrice").textContent = "$" + selectedSize.price;
        });

        const flavorArea = document.getElementById("flavorArea");
        flavorArea.innerHTML = item.flavor.map(f => {
            const active = f === currentFlavor ? " on" : "";
            return `<button type="button" class="opt_btn flav_b${active}" data-flavor="${f}">${f}</button>`;
        }).join("");
        flavorArea.addEventListener("click", function (e) {
            if (!e.target.classList.contains("flav_b")) return;
            currentFlavor = e.target.dataset.flavor;
            flavorArea.querySelectorAll(".flav_b").forEach(b => b.classList.remove("on"));
            e.target.classList.add("on");
            applyImg(currentFlavor);
            const url = new URL(window.location.href);
            url.searchParams.set("flavor", currentFlavor);
            window.history.replaceState(null, "", url.toString());
        });

        const qtyEl = document.getElementById("qty");
        document.getElementById("minusBtn").addEventListener("click", function () {
            const n = Number(qtyEl.value);
            if (n > 1) qtyEl.value = n - 1;
        });
        document.getElementById("plusBtn").addEventListener("click", function () {
            const n = Number(qtyEl.value);
            if (n < 20) qtyEl.value = n + 1;
        });

        document.getElementById("addCartBtn").addEventListener("click", function () {
            const qty = Number(qtyEl.value) || 1;
            let cart = getCartData();
            const hit = cart.find(c => c.id === item.id && c.size === selectedSize.name && c.flavor === currentFlavor);

            if (hit) {
                hit.quantity += qty;
            } else {
                cart.push({
                    id: item.id,
                    name: item.name,
                    image: getFlavorImage(item.id, currentFlavor, false),
                    size: selectedSize.name,
                    flavor: currentFlavor,
                    price: selectedSize.price,
                    quantity: qty
                });
            }

            localStorage.setItem("cart", JSON.stringify(cart));
            updateCartCount();
            document.getElementById("msg").textContent = `已加入購物車（${currentFlavor}・${selectedSize.name} ×${qty}）！`;
        });

        const tabBtns = document.querySelectorAll(".tab_btn");
        const panes = document.querySelectorAll(".tab_content");
        tabBtns.forEach(function (btn) {
            btn.addEventListener("click", function () {
                tabBtns.forEach(b => b.classList.remove("on"));
                panes.forEach(p => p.classList.remove("show"));
                btn.classList.add("on");
                document.getElementById(btn.dataset.target).classList.add("show");
            });
        });

        document.getElementById("t3").innerHTML = extra.reviews.map(function (r) {
            return `<div class="review_box"><b>${r[0]} (${r[1]}星)</b>：${r[2]}</div>`;
        }).join("");

        document.getElementById("backBtn").addEventListener("click", function () {
            if (window.history.length > 1) {
                window.history.back();
            } else {
                window.location.href = "AllProducts.html";
            }
        });
    }
});

// Footer 購物須知和配送須知的視窗
document.addEventListener("DOMContentLoaded", function () {
    const modal = document.getElementById("infoModal");
    const modalTitle = document.getElementById("modalTitle");
    const modalBody = document.getElementById("modalBody");
    const closeModal = document.getElementById("closeModal");

    document.querySelectorAll(".open_modal").forEach(function (link) {
        link.addEventListener("click", function (event) {
            event.preventDefault();
            if (!modal || !modalTitle || !modalBody) return;
            modalTitle.textContent = link.dataset.title;
            modalBody.innerHTML = link.dataset.body;
            modal.classList.add("open");
        });
    });

    if (closeModal && modal) {
        closeModal.addEventListener("click", function () {
            modal.classList.remove("open");
        });
        modal.addEventListener("click", function (event) {
            if (event.target === modal) {
                modal.classList.remove("open");
            }
        });
    }
});