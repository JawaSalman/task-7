let submit = document.querySelector('#submit')
let text = document.querySelector('#text')
let title = document.querySelector('#title')
let select = document.querySelector('select')
let form = document.querySelector('form')

//fill select and table
useridselect()
userselect()

//add new post
async function addNewPost() {
    let newPost = {
        'title': title.value,
        'body': text.value,
        'userId': select.value
    }
    try {
        let response = await fetch(' https://dummyjson.com/posts/add', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newPost)
        })
        response = await response.json()
        console.log(response)
        window.location.href = "../index.html"
    }
    catch (error) {
        console.error('erroe creatind new post:', error)
    }

}

form.addEventListener("submit", (event) => {
    event.preventDefault()
    addNewPost()
})
