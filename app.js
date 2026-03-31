const cards = document.querySelector("#cards");
const loader = document.querySelector("#loader");
const skeleton = `
  <div class="relative h-[200px] grid mx-4 mt-4 overflow-hidden text-gray-700 bg-gray-300 bg-clip-border rounded-xl place-items-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
          class="w-12 h-12 text-gray-500"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
          ></path>
        </svg>
      </div>
`
fetch("https://dummyjson.com/products")
.then((res)=> res.json())
.then((data)=>{
    setTimeout(()=>{
        loader.classList.add("hidden")
        cards.classList.remove("hidden")
    }, 3000);
    console.log(data.products.length);
    data.products.forEach((product) => {
        const card = document.createElement("div");
        card.classList.add("card");
        setTimeout(()=>{
            card.innerHTML = `
               <img class="w-[200px]" src="${product.images[0]}" alt="${product.title}"/>
            `;
        }, 5000);
        card.innerHTML = skeleton;
        cards.appendChild(card)
    });
})
.catch((err)=>{
    loader.classList.remove("hidden");
    cards.classList.add("hidden");
    console.error(err);
})