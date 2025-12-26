let card = document.querySelector('.card')
let search = window.location.search
let params = new URLSearchParams(search)
let postId = params.get('id')
let edit = document.querySelector('#edit')


async function getComments(postId) {
    let comments = await fetch(`https://dummyjson.com/posts/${postId}/comments`)
    comments = await comments.json()
    return comments.comments
}

//read more about post
async function read(postId) {
    let users = await getUsers()
    let posts = await getPosts()
    let comment = await getComments(postId)
    let user
    posts.forEach(post => {
        if (post.id == postId) {
            user = users.find(user => user.id == post.id)
            card.innerHTML += `
            <div class="card">
                <h1 class="title" style = font-size: 30px;'>${post.title}</h1>
                <p class="full">${post.body}</p>
                <p class="likes">${post.reactions.likes} likes</p>
                <h2 class="name">${user.firstName} ${user.maidenName} ${user.lastName}</h2>
                <p>comments:</p>
                <p class="comments">${comment.map(comment => comment.body).join('<br>')}</p>
            </div>
            <td><button onclick="location.href='../edit-post.html?id=${post.id}'" id="edit">edit</button></td>
            <td><button onclick="deletePost(${post.id})" id="delete"> delete</button></td>
        `
        }

    })
}

read(postId)


//delete post
async function deletePost(postId) {
    try {
        let response = await fetch(`https://dummyjson.com/posts/${postId}`, {
            method: "DELETE"
        })
        let data = await response.json()
        console.log("deleted post:", data)
        window.location.href = "../index.html"

    } catch (error) {
        console.error("found error deleting post:", error)
    }
}

