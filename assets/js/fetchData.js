//get posts
async function getPosts() {
    let posts = await fetch("https://dummyjson.com/posts")
    posts = await posts.json()
    return posts.posts
}

//get users
async function getUsers() {
    let users = await fetch("https://dummyjson.com/users?limit=208")
    users = await users.json()
    return users.users

}
