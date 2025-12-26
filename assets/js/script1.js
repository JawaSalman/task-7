let container = document.querySelector(".container")
let addNewPost = document.querySelector("#addNewPost")



//read data

async function read() {
    let users = await getUsers()
    let posts = await getPosts()
    posts.forEach(post => {
        let user = users.find(user => user.id == post.userId)
        container.innerHTML += `     
            <div class="card">
                <h1 class="title" style = font-size: 30px;'>${post.title}</h1>
                <p class="intro">${post.body}</p>
                <p class="likes">${post.reactions.likes} likes</p>
                <h2 class="writer">${user.firstName} ${user.maidenName} ${user.lastName}</h2>
                <button id="readMore"  onclick="location.href='../post.html?id=${post.id}'">Read more</button>
            </div>
        `
    })
}

read()






