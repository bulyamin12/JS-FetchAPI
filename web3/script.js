const cardContainer = document.getElementById("card-container");
const addBtn = document.getElementById("add-card");
const fetchBtn = document.getElementById("fetch-card");

// ข้อมูลโมเดลบ้านเบื้องต้น
const houses = [
  { name: "Modern House", img: "https://res.cloudinary.com/brickandbatten/images/f_auto,q_auto/v1641000863/wordpress_assets/22826-ModContemporary-Accents_w-GauntletGray-a-ok/22826-ModContemporary-Accents_w-GauntletGray-a-ok.jpg?_i=AA=1" },
  { name: "Luxury Villa", img: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/367980480.jpg?k=5ef459e33492388e26ef9e9b7839f2891fc67e19898ecd9f4815151fa927e92e&o=&hp=1=2" },
  { name: "Small Cottage", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSb7cshs4ubtY92p_j7qm6n34E4RAsAP5PXUw&s=3" }
];

// ฟังก์ชันสร้างการ์ด
function createCard(house) {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <img src="${house.img}" alt="${house.name}">
    <h3>${house.name}</h3>
  `;
  cardContainer.appendChild(card);
}

// ➤ ใช้ Higher Order Method (map) เพื่อเพิ่มการ์ดใหม่
addBtn.addEventListener("click", () => {
  houses.map(house => createCard(house));
});

// ➤ ใช้ FetchAPI เพื่อดึงข้อมูลโมเดลบ้าน (ทดลองจาก API ฟรี)
fetchBtn.addEventListener("click", () => {
  fetch("https://jsonplaceholder.typicode.com/photos?_limit=3")
    .then(response => response.json())
    .then(data => {
      data.forEach(item => {
        createCard({ name: `House ID: ${item.id}`, img: item.url });
      });
    })
    .catch(err => console.log("Error: ", err));
});
