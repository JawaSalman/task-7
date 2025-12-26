let submit = document.querySelector('#submit')
let text = document.querySelector('#text')
let title = document.querySelector('#title')
let select = document.querySelector('select')
let form = document.querySelector('form')
let search = window.location.search
let params = new URLSearchParams(search)
let postId = params.get('id')


//fill select and table
useridselect()
userselect()

//GET post
async function getPostValues(postId) {
    let post = await fetch(`https://dummyjson.com/posts/${postId}`)
    post = await post.json()
    return post
}


//fill form with old values
let oldPost
async function fillForm() {
    oldPost = await getPostValues(postId)
    title.value = oldPost.title
    text.value = oldPost.body
    select.value = oldPost.id
}
fillForm()


//edit post
async function editPost() {
    let newValues = {
        'title': title.value,
        'body': text.value,
        'userId': select.value
    }
    if (newValues.title == oldPost.title || newValues.body == oldPost.body) {
        console.log("enter new title")
    }
    else {
        try {
            let response = await fetch(` https://dummyjson.com/posts/${postId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newValues)
            })
            response = await response.json()
            console.log(response)
            window.location.href = "../index.html"
        }
        catch (error) {
            console.error('erroe editing post:', error)
        }

    }
}

form.addEventListener("submit", (event) => {
    event.preventDefault()
    editPost()
})
