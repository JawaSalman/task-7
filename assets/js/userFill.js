let table = document.querySelector('table')


//fill user id select 
async function useridselect() {
    let users = await getUsers()
    users.forEach(user => {
        select.innerHTML += `
            <option value ='${user.id}'> ${user.id} ${user.firstName} ${user.lastName}</option>
        `
    })
}

//fill user info
//so you can check the user before you choose him زيادة مني
async function userselect() {
    let users = await getUsers()
    users.forEach(user => {
        table.innerHTML += `
            <tr>
                <td>${user.firstName} ${user.lastName}</td>
                <td>${user.age} </td>
                <td>${user.gender} </td>
                <td>${user.company.department} </td>
                <td>${user.company.name} </td>
                <td>${user.company.title} </td>
            </tr>
        `
    })
}