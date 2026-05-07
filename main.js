const products = [

  {
    name: "",
    category: "coffee",
    price: "18 دينار",
    image: "images/2image1.jpg"
  },
  {
    name: "",
    category: "cold",
    price: "13 دينار",
    image: "images/3image2.jpg",
  },
  {
    name: "",
    category: "coffee",
    price: "20 دينار",
    image: "images/2image2.jpg"
  },

  {
    name: "",
    category: "dessert",
    price: "25 دينار",
    image: "images/image1.jpg"
  },
  {
    name: "",
    category: "dessert",
    price: "25 دينار",
    image: "images/image2.jpg"
  },
  {
    name: "",
    category: "cold",
    price: "22 دينار",
    image: "images/3image1.jpg",
  },
  {
    name: "",
    category: "dessert",
    price: "20 دينار",
    image: "images/image3.jpg"
  },
  {
    name: "",
    category: "cold",
    price: "19 دينار",
    image: "images/3image3.jpg",
  },

  {
    name: "",
    category: "coffee",
    price: "28 دينار",
    image: "images/2image3.jpg"
  },

    {
    name: "",
    category: "dessert",
    price: "25 دينار",
    image: "images/image5.jpg"
  },
  {
    name: "",
    category: "cold",
    price: "20 دينار",
    image: "images/3image4.jpg",
  },
    {
    name: "",
    category: "dessert",
    price: "20 دينار",
    image: "images/image6.jpg"
  },
  {
    name: "",
    category: "coffee",
    price: "12 دينار",
    image: "images/2image3.jpg"
  },
    {
    name: "",
    category: "dessert",
    price: "12 دينار",
    image: "images/image7.jpg"
  },
  {
    name: "",
    category: "cold",
    price: "12 دينار",
    image: "images/3image7.jpg",
  },

    {
    name: "",
    category: "cold",
    price: "15 دينار",
    image: "images/3image5.jpg",
  },
    {
    name: "",
    category: "dessert",
    price: "28 دينار",
    image: "images/image8.jpg"
  },
  {
    name: "",
    category: "coffee",
    price: "4 دينار",
    image: "images/2image5.jpg"
  },
    {
    name: "",
    category: "cold",
    price: "17 دينار",
    image: "images/3image6.jpg",
  },
    {
    name: "",
    category: "coffee",
    price: "8 دينار",
    image: "images/2image4.jpg"
  },
    {
    name: "",
    category: "dessert",
    price: "30 دينار",
    image: "images/image9.jpg"
  },
  {
    name: "",
    category: "cold",
    price: "14 دينار",
    image: "images/3image9.jpg",
  },
    {
    name: "",
    category: "dessert",
    price: "15 دينار",
    image: "images/image10.jpg"
  },
  {
    name: "",
    category: "coffee",
    price: "16 دينار",
    image: "images/2image6.jpg"
  },
];

const container = document.getElementById("productsContainer");


// إنشاء البطاقات
function displayProducts(items){

  container.innerHTML = "";

  items.forEach(product => {

    container.innerHTML += `

      <div class="card">

        <img src="${product.image}" alt="">

        <div class="card-content">

          <h3>${product.name}</h3>

          <p class="price">${product.price}</p>

        </div>

      </div>

    `;

  });

}


// فلترة المنتجات
function filterProducts(category, event) {
    // 1. الفلترة الأصلية
    if (category === "all") {
        displayProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        displayProducts(filtered);
    }

    // 2. تمييز الزر النشط (إضافة اللون للزر الذي ضغطت عليه)
    const buttons = document.querySelectorAll('.buttons button');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    if(event) {
        event.currentTarget.classList.add('active');
    }
}


// عرض الكل أول ما الصفحة تفتح
displayProducts(products);