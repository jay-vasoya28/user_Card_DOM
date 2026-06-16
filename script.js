let form = document.querySelector("form");
let inp1 = document.querySelector("#name");
let inp2 = document.querySelector("#email");
let url = document.querySelector("#img");
let cardSection = document.querySelector(".userCard-section");
let editIdx = null

let userData = [
  {
    "id": 1,
    "name": "John Smith",
    "email": "john.smith@example.com",
    "image": "https://images.unsplash.com/photo-1503443207922-dff7d543fd0e?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    "id": 2,
    "name": "Emma Johnson",
    "email": "emma.johnson@example.com",
    "image": "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    "id": 3,
    "name": "Michael Brown",
    "email": "michael.brown@example.com",
    "image": "https://images.unsplash.com/photo-1559893088-c0787ebfc084?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
]

const cards = () => {
    cardSection.innerHTML = ""
    userData.forEach((elem, index) => {
        cardSection.innerHTML += `<div class="userCard">
                <div class="userimg">
                    <img src="${elem.image}" alt="image here">
                </div>
                <div class="userdata">
                    <h2>${elem.name}</h2>
                    <p>${elem.email}</p>
                </div>
                <div class="hr"></div>
                <div class="userbtn">
                    <button onclick="editCard(${index})" class="editbtn"><span><i class="bx bx-pencil"></i></span><span>Edit</span></button>
                    <button onclick="deleteCard(${index})" class="deletebtn"><span><i class="bx bx-trash"></i></span><span>Delete</span></button>
                </div>
            </div>`
    })
}
cards()

form.addEventListener("submit",(events) => {
    events.preventDefault();

    let name = inp1.value;
    let email = inp2.value;
    let image = url.value;

    if(name.trim() === "" || email.trim() === "" || image.trim() === "") return;

    if(editIdx !== null){
        userData[editIdx].name = name;
        userData[editIdx].email = email;
        userData[editIdx].image = image;

        editIdx = null;

        document.querySelector(".incontainer3 button").innerHTML =
        `<span><i class="bx bx-plus"></i></span><span>Create</span>`;
    }else{
        userData.push({
        name: name,
        email: email,
        image: image
    })
    }
    
    cards();

    form.reset()
})

let deleteCard = (index) => {
    userData.splice(index, 1)
    cards()
}

let editCard = (index) => {
    editIdx = index;

    inp1.value = userData[index].name
    inp2.value = userData[index].email
    url.value = userData[index].image

    document.querySelector(".incontainer3 button").innerHTML =
    `<span><i class="bx bx-save"></i></span><span>Update</span>`;
}