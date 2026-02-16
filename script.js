const users = [
    {
        name:"Prajwal Tijare",
        pic: "https://images.unsplash.com/photo-1656268637320-90490a1d51fc?w=300&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDk5fHx8ZW58MHx8fHx8",
        bio: "Love fiercely, laugh often, and never say no to dessert. ",
    },
    {
        name:"Sumit Devdhagle",
        pic: "https://images.unsplash.com/photo-1705944910791-887c4ed535c8?w=300&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEwMXx8fGVufDB8fHx8fA%3D%3D",
        bio: "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    },
    {
        name:"Abhishek Bawankar",
        pic: "https://images.unsplash.com/photo-1610316526263-b811be6cd6d9?w=300&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTIzfHxwZXJzb24lMjBwaG90b3Nob290JTIwd2l0aCUyMHNpbmdsZSUyMGNvbG9yJTIwYmFja2dyb3VuZHxlbnwwfHwwfHx8MA%3D%3D",
        bio: "It does not matter how slowly you go as long as you do not stop.",
    },
    {
        name:"Chetan Padole",
        pic: "https://images.unsplash.com/photo-1711677370361-cc92822e5db6?w=300&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDZ8fHxlbnwwfHx8fHw%3D",
        bio: "Do not go where the path may lead; go instead where there is no path and leave a trail",
    },
    {
        name:"Shahid Kapoor",
        pic: "https://images.unsplash.com/photo-1590482406805-80a6b95cf5ab?w=300&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTR8fHBlcnNvbiUyMHBob3Rvc2hvb3QlMjB3aXRoJTIwc29saWQlMjBjb2xvciUyMGJhY2tncm91bmR8ZW58MHx8MHx8fDA%3D",
        bio: "Life isn’t about waiting for the storm to pass, it’s about learning how to dance in the rain.",
    },
    {
        name:"Alia Bhatt",
        pic: "https://images.unsplash.com/photo-1757351122515-21a7b61d682e?w=300&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDEwfHRvd0paRnNrcEdnfHxlbnwwfHx8fHw%3D",
        bio: "I like hashtags because they look like the number sign.",
    },
    {
        name:"Kiara Advani",
        pic: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=388&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        bio: "Running on caffeine and dry shampoo.",
    },
]

function showUsers(arr) {
  const container = document.querySelector(".cards");
  const fragment = document.createDocumentFragment(); // improves performance

  arr.forEach(({ name, bio, pic }) => {
    // Create elements
    const card = document.createElement("div");
    card.className = "card";

    const img = document.createElement("img");
    img.src = pic;
    img.className = "bg-img";

    const blurredLayer = document.createElement("div");
    blurredLayer.className = "blurred-layer";
    blurredLayer.style.backgroundImage = `url(${pic})`;

    const content = document.createElement("div");
    content.className = "content";

    const heading = document.createElement("h3");
    heading.textContent = name;

    const para = document.createElement("p");
    para.textContent = bio;

    // Build card structure
    content.append(heading, para);
    card.append(img, blurredLayer, content);
    fragment.appendChild(card);
  });

  // Replace old cards efficiently
  container.innerHTML = "";
  container.appendChild(fragment);
}

// Initial render
showUsers(users);

// Search input handling
const inp = document.querySelector(".inp");
inp.addEventListener("input", (e) => {
  const val = e.target.value.trim().toLowerCase();
  const filtered = users.filter((u) => u.name.toLowerCase().startsWith(val));
  
  
  showUsers(filtered);
  
});
